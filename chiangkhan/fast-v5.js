/* LP360 FAST V5.1 - published first paint + isolated fresh public reads.
   No GitHub token/trigger is required for the live display. Never gate a valid snapshot. */
(function(){
  'use strict';
  var root=document.documentElement;
  var cfg=window.APP_CONFIG||{};
  var api=String(cfg.API_URL||cfg.EXEC_URL||'');
  if(!api)return; // waiting for this site's new MAIN_EXEC_URL
  var key=String(cfg.CACHE_PREFIX||'')+'FAST_V5_HOME:'+encodeURIComponent(api);
  function adminSession(){try{return !!sessionStorage.getItem(String(cfg.CACHE_PREFIX||'')+'mysiteAdminToken');}catch(_){return false;}}
  var snapshot=null;
  try{
    var s=JSON.parse(document.getElementById('lp360-public-home')?.textContent||'null');
    if(s?.version===5&&s.siteKey===cfg.SITE_KEY&&s.api===api&&s.data?.images&&s.data?.about&&s.data?.news&&s.data?.boss&&s.data?.ui?.hero&&/^Template[1-9]$/.test(s.data.ui.template)&&Number.isInteger(s.data.ui.color?.palette)&&s.data.ui.color.palette>=1&&s.data.ui.color.palette<=6&&!adminSession())snapshot=s.data;
  }catch(_){}
  function published(){return snapshot&&!adminSession()&&!invalidated?snapshot:null;}
  function clearPrepaint(){document.getElementById('lp360V5PrepaintStyle')?.remove();}

  var ready=new Set(), gateTimer, revealed=false, invalidated=false;
  var parts=new Map(), freshParts=new Map(), listeners=new Map(), debug={mode:'progressive',ready:[],released:false,errors:[],refresh:{}};
  var refreshGeneration=0;
  var GATE_MS=1000, REQUEST_MS=14000, LOCAL_MAX_MS=10*60*1000;

  function storageGet(k){try{return sessionStorage.getItem(k);}catch(_){return null;}}
  function storageSet(k,v){try{sessionStorage.setItem(k,v);}catch(_){}}
  function invalidate(){invalidated=true;refreshGeneration++;parts.clear();freshParts.clear();clearPrepaint();try{sessionStorage.removeItem(key);}catch(_){}}
  function note(message){debug.errors.push(String(message||'unknown error'));console.warn('LP360 FAST V5.1:',message);}
  function reveal(reason){
    if(revealed)return;
    revealed=true;clearTimeout(gateTimer);
    debug.released=true;debug.releaseReason=reason;
    root.classList.remove('lp360-v4-ui-pending','lp360-v4-top-pending','lp360-ui-critical-booting');
    // A late callback must never put the gates back.
  }
  function mark(name){
    ready.add(name);debug.ready=Array.from(ready);
    if(['template','palette','heroStyle','images','text','heroImage'].every(x=>ready.has(x))){clearPrepaint();reveal('critical-ready');}
  }
  function fail(message){note(message);reveal('degraded');}
  function getJson(mode,params,timeout){
    if(!api)return Promise.reject(Error('MAIN_EXEC_URL is empty'));
    var url=new URL(api);url.searchParams.set('mode',mode);
    Object.entries(params||{}).forEach(([k,v])=>url.searchParams.set(k,String(v)));
    var controller=typeof AbortController!=='undefined'?new AbortController():null;
    var timer;
    return Promise.race([
      fetch(url.toString(),{method:'GET',credentials:'omit',cache:'no-store',signal:controller?controller.signal:undefined})
        .then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json();}),
      new Promise((_,reject)=>{timer=setTimeout(()=>{if(controller)controller.abort();reject(Error(mode+' timeout'));},timeout||REQUEST_MS);})
    ]).finally(()=>clearTimeout(timer));
  }
  function unwrap(r){
    if(!r||typeof r!=='object'||r.success===false)throw Error(r?.message||'Invalid public data');
    return r.data&&typeof r.data==='object'?r.data:r;
  }
  function validHome(h){return !!(h&&typeof h==='object'&&h.images&&h.about);}
  function readRecent(){
    try{
      var v=JSON.parse(storageGet(key)||'null');
      return v&&Date.now()-v.at<=LOCAL_MAX_MS&&validHome(v.home)?v.home:null;
    }catch(_){return null;}
  }

  // Normal homefast uses the existing server cache. Don't force heavy full-home spreadsheet
  // scans or require a revision round-trip to show the website. Keep fresh header/UI separate.
  var homePromise=getJson('homefast',{},REQUEST_MS).then(unwrap).then(h=>{
    if(!validHome(h))throw Error('homefast response incomplete');
    if(!invalidated)storageSet(key,JSON.stringify({at:Date.now(),home:h}));
    return {success:true,data:h};
  }).catch(err=>{
    var h=readRecent();if(h){note('homefast fallback to recent public cache');return {success:true,data:h};}
    throw err;
  });

  // Template, hero position and theme do not depend on the full home payload.
  var uiPromise=published()?Promise.resolve({success:true,data:published().ui}):getJson('uicritical',{fresh:1,_ts:Date.now()},REQUEST_MS).then(unwrap).then(ui=>{
    if(!ui.template&&ui.templateSetting)ui.template=ui.templateSetting.template;
    if(!ui.hero&&ui.heroContent)ui.hero=ui.heroContent;
    if(!/^Template[1-9]$/.test(String(ui.template)))throw Error('Invalid template setting');
    if(!ui.hero)ui.hero={configured:false,template:ui.template};
    // Older deployments omit color; the template-color renderer can read it independently.
    return {success:true,data:ui};
  });

  // Header/logo/menu and header/footer text read the small existing public modes directly.
  // They aren't tied to the long-lived homefast cache. Missing/failed modes fall back to homefast.
  function getPart(name){
    if(published()&&freshParts.has(name))return Promise.resolve(freshParts.get(name));
    if(published()&&['images','about','news','boss'].includes(name))return Promise.resolve(published()[name]);
    if(name!=='images'&&name!=='about')return null;
    if(parts.has(name))return parts.get(name);
    var mode=name==='images'?'images':'aboutPages';
    var p=getJson(mode,{fresh:1,_ts:Date.now()},REQUEST_MS).then(unwrap).then(value=>{
      if(name==='images'){
        if(!['brandIcon','siteTitle','heroImage','heroTitle1','settingMenus'].some(k=>Object.prototype.hasOwnProperty.call(value,k)))throw Error('images response incomplete');
      } else if(!['hero','contact','footer','vision'].some(k=>Object.prototype.hasOwnProperty.call(value,k)))throw Error('aboutPages response incomplete');
      return value;
    }).catch(err=>{parts.delete(name);throw err;});
    parts.set(name,p);return p;
  }

  // Compare only public fields represented by the published snapshot; ignore transport metadata.
  function sameView(a,b){
    if(Array.isArray(a))return Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>sameView(v,b[i]));
    if(a&&typeof a==='object')return !!b&&typeof b==='object'&&Object.keys(a).every(k=>sameView(a[k],b[k]));
    if(a===b)return true;
    if(a==null||a==='')return b==null||b==='';
    if(typeof a==='boolean')return a===b;
    if(typeof a==='number')return Number.isFinite(Number(b))&&a===Number(b);
    var av=String(a).trim(),bv=String(b??'').trim();
    if(/^https?:\/\//i.test(av)&&/^https?:\/\//i.test(bv)){try{return new URL(av).href===new URL(bv).href;}catch(_){}}
    return av===bv;
  }
  function subscribe(name,listener){
    if(typeof listener!=='function')return;
    if(!listeners.has(name))listeners.set(name,new Set());
    listeners.get(name).add(listener);
  }
  function notifyFresh(name,value,generation){
    if(generation!==refreshGeneration||!published()||adminSession())return;
    var old=freshParts.has(name)?freshParts.get(name):snapshot[name];
    freshParts.set(name,value);
    var unchanged=sameView(old,value);
    if(name==='ui'&&unchanged){
      // Optional Hero settings may be absent in the previous snapshot.
      var heroKeys=['configured','visible','overlayConfigured','xPct','yPct','widthPct','titleSize','kickerSize','descriptionSize','titleColor','kickerColor','descriptionColor','align','titleWeight','titleStyle','overlayColor','overlayOpacity','overlayMode'];
      unchanged=heroKeys.every(k=>sameView(old?.hero?.[k],value.hero?.[k]));
    }
    if(unchanged){debug.refresh[name]='unchanged';return;}
    debug.refresh[name]='updated';
    (listeners.get(name)||[]).forEach(function(listener){
      try{Promise.resolve(listener(value)).catch(e=>note(name+' refresh renderer: '+e.message));}catch(e){note(name+' refresh renderer: '+e.message);}
    });
  }
  async function readFreshPart(name){
    var modes={images:'images',about:'aboutPages',news:'news',boss:'boss',ui:'uicritical'};
    var result=await getJson(modes[name],{fresh:1,_ts:Date.now()},REQUEST_MS);
    var value=unwrap(result);
    if(name==='images'){
      if(!Object.prototype.hasOwnProperty.call(value,'heroImage')||!Object.prototype.hasOwnProperty.call(value,'siteTitle'))throw Error('images response incomplete');
    }else if(name==='about'){
      if(!value.hero||typeof value.hero!=='object'||!Object.prototype.hasOwnProperty.call(value.hero,'title'))throw Error('aboutPages response incomplete');
    }else if(name==='news'){
      if(!Array.isArray(value.slides))throw Error('news response incomplete');
    }else if(name==='boss'){
      value=value.boss||value;
      if(!Array.isArray(value)&&!['name','image','position','popupMode'].some(k=>Object.prototype.hasOwnProperty.call(value,k)))throw Error('boss response incomplete');
    }else if(name==='ui'){
      value.template=value.template||value.templateSetting?.template;
      value.hero=value.hero||value.heroContent;
      if(!/^Template[1-9]$/.test(String(value.template))||!value.hero||typeof value.hero!=='object')throw Error('UI response incomplete');
      if(!value.color||!Number.isInteger(Number(value.color.palette))){
        value.color=unwrap(await getJson('templatecolorsetting',{template:value.template,_ts:Date.now()},REQUEST_MS));
      }
      if(!Number.isInteger(Number(value.color?.palette))||Number(value.color.palette)<1||Number(value.color.palette)>6)throw Error('palette response incomplete');
      value.color.palette=Number(value.color.palette);
    }
    return value;
  }
  // Only visitors with a valid published snapshot need this refresh. One pass per page load;
  // two lightweight reads at a time, with Header and text ahead of the rest.
  var refreshStarted=false;
  function refreshPublished(){
    if(refreshStarted||!published()||!api)return Promise.resolve();
    refreshStarted=true;
    var generation=refreshGeneration;
    var queue=['images','about','ui','news','boss'];
    async function worker(){
      while(queue.length && generation===refreshGeneration && published()){
        var name=queue.shift();
        try{notifyFresh(name,await readFreshPart(name),generation);}
        catch(e){debug.refresh[name]='snapshot-kept';note(name+' refresh: '+e.message);}
      }
    }
    return Promise.all([worker(),worker()]);
  }
  function scheduleRefresh(){
    if(!published())return;
    // Let the initial render/listeners complete, then fetch without hiding content.
    if(typeof requestAnimationFrame==='function')requestAnimationFrame(function(){setTimeout(refreshPublished,0);});
    else setTimeout(refreshPublished,0);
  }

  // The main page is never hidden. A brief top-only neutral placeholder is optional;
  // the watchdog releases it even when a CSS, image, API or editor callback fails.
  root.classList.remove('lp360-v4-ui-pending');
  if(published()){
    debug.mode='hybrid-snapshot';reveal('published-snapshot');
  }else{
    clearPrepaint();
    document.getElementById('lp360V5TemplateBoot')?.remove();
    root.classList.add('lp360-v4-top-pending');
    gateTimer=setTimeout(()=>reveal('deadline'),GATE_MS);
  }
  // Safety if DOMContentLoaded/window load are delayed indefinitely by third-party assets.
  document.addEventListener('DOMContentLoaded',()=>{if(revealed)root.classList.remove('lp360-v4-ui-pending','lp360-v4-top-pending');},{once:true});

  window.LP360_PUBLIC_HOME=undefined;
  window.LP360_V4={homePromise:homePromise,uiPromise:uiPromise,getPart:getPart,published:published,mark:mark,fail:fail,invalidate:invalidate,subscribe:subscribe,refreshPublished:refreshPublished,debug:debug};
  window.__SITE_HOMEFAST_PREFETCH=homePromise;
  document.addEventListener('click',function(e){
    if(adminSession())clearPrepaint();
  },true);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scheduleRefresh,{once:true});
  else scheduleRefresh();
  homePromise.catch(e=>fail(e.message));
  uiPromise.catch(e=>fail(e.message));
})();
