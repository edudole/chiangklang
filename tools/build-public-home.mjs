import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import {sanitize} from './public-snapshot.mjs';
const root=process.cwd(),check=process.argv.includes('--check');
const src=await fs.readFile(path.join(root,'sites-config.js'),'utf8'),window={};
vm.runInNewContext(src,{window,document:{currentScript:{src:'https://example.invalid/sites-config.js'},head:{querySelector:()=>null,appendChild:()=>{}},createElement:()=>({setAttribute(){}})},location:{pathname:'/'},URL},{timeout:1000});
const sites=window.LP360_SITES_CONFIG;
if(!sites?.district)throw Error('Invalid sites-config');
const apiOK=/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/;
const marker=/<script type="application\/json" id="lp360-public-home">[\s\S]*?<\/script>/;
const styleMarker='<!-- LP360_V5_PREPAINT -->';
const esc=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const literal=o=>JSON.stringify(o).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026');
const palettes=[['#f1663c','#ff873f','#fff2e9','#30343a'],['#087e91','#20b5c2','#e9f8fa','#123d50'],['#287b53','#71b86e','#ebf7ed','#1d4739'],['#d65a31','#f6aa4d','#fff1e2','#593b30'],['#7148ad','#ad79d8','#f3ebfc','#392e58'],['#c45479','#e791a4','#fff0f5','#624153']];
const sizeUrl=(value,w)=>{const s=String(value||'');let m=s.match(/lh3\.googleusercontent\.com\/d\/([-\w]{25,})/i);if(!m&&/drive\.google\.com/i.test(s))m=s.match(/[-\w]{25,}/);return m?'https://lh3.googleusercontent.com/d/'+m[1]+'=w'+w:s;};
async function json(api,mode,params={}){
 const u=new URL(api);u.searchParams.set('mode',mode);u.searchParams.set('_ts',String(Date.now()));for(const [k,v] of Object.entries(params))u.searchParams.set(k,String(v));
 const res=await fetch(u,{signal:AbortSignal.timeout(45000),redirect:'follow',headers:{Accept:'application/json'},cache:'no-store'});
 if(!res.ok)throw Error('HTTP '+res.status);
 const body=await res.text();if(body.length>4000000)throw Error('oversize');
 const r=JSON.parse(body);if(r.success!==true||!r.data||typeof r.data!=='object')throw Error('API unavailable');return r.data;
}
async function fresh(api){
 let home,ui;
 try{
  const r=await json(api,'homev4');
  if(!r.home||!r.ui)throw Error('missing mode');
  home=r.home;ui=r.ui;
 }catch{
  [home,ui]=await Promise.all([json(api,'homefast',{fresh:1}),json(api,'uicritical',{fresh:1})]);
  if(!ui.template)ui.template=ui.templateSetting?.template;
  if(!ui.hero)ui.hero=ui.heroContent;
  if(!ui.color)ui.color=await json(api,'templatecolorsetting',{template:ui.template});
 }
 if(!home?.images||!home?.about||!home?.news||!home?.boss)throw Error('Incomplete public home schema');
 return sanitize(home,ui);
}
function textAt(html,id,text){
 const re=new RegExp('(<([a-z][a-z0-9]*)\\b[^>]*\\bid="'+id+'"[^>]*>)[\\s\\S]*?(<\\/\\2>)','i');
 return html.replace(re,(_,open,tag,close)=>{
  const clean=open.replace(/\s+hidden(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?(?=\s|>)/i,'');
  return (text?clean:clean.slice(0,-1)+' hidden>')+esc(text)+close;
 });
}
export function prepaint(html,data){
 const i=data.images,h=data.about.hero,t=Number(data.ui.template.slice(8)),p=data.ui.color.palette;
 const pv=palettes[p-1],u=sizeUrl(i.heroImage,1800),mobile=sizeUrl(i.heroImage,960),logo=sizeUrl(i.brandIcon,320);
 // Only sanitized URLs and constant CSS declarations. No executable code from spreadsheet text.
 let css='body{--lp-color-primary:'+pv[0]+';--lp-color-secondary:'+pv[1]+';--lp-color-soft:'+pv[2]+';--lp-color-dark:'+pv[3]+'}';
 const bg=(url)=>'linear-gradient(90deg,rgba(5,28,44,.96) 0%,rgba(5,28,44,.79) 40%,rgba(5,28,44,.1) 78%),url('+JSON.stringify(url)+')';
 if(u)css+='#websiteHeroOverlay{opacity:1;visibility:visible;background-image:'+bg(u)+';background-size:cover;background-position:center;background-repeat:no-repeat}@media(max-width:768px){#websiteHeroOverlay{background-image:'+bg(mobile)+'}}';
 if(logo)css+='[data-website-brand-icon]{background-image:url('+JSON.stringify(logo)+');background-size:cover;background-position:center;background-repeat:no-repeat;color:transparent}';
 const hc=data.ui.hero,clamp=(v,min,max,d)=>Number.isFinite(Number(v))?Math.min(max,Math.max(min,Number(v))):d;
 if(hc.configured){
  const x=clamp(hc.xPct,0,98,5),y=clamp(hc.yPct,0,98,20),a=['left','center','right'].includes(hc.align)?hc.align:'left';
  css+='#home .hero-content{position:absolute!important;left:'+x+'%!important;top:'+y+'%!important;width:max-content!important;max-width:'+Math.max(2,100-x)+'%!important;min-width:0!important;min-height:0!important;height:auto!important;margin:0!important;padding:0!important;transform:none!important;box-sizing:border-box!important;overflow:visible!important;display:'+(hc.visible===false?'none':'flex')+'!important;flex-direction:column!important;align-items:stretch!important;gap:8px!important}';
  for(const [id,k,col,min,max,d] of [['heroTitleText','titleSize','titleColor',12,140,56],['heroKickerText','kickerSize','kickerColor',8,56,12],['heroDescriptionText','descriptionSize','descriptionColor',9,72,16]])
   css+='#'+id+'{font-size:'+clamp(hc[k],min,max,d)+'px!important;text-align:'+a+'!important;color:'+(hc[col]||'#ffffff')+'!important;white-space:pre-line!important;overflow-wrap:break-word!important}';
 }
 let pre='<style id="lp360V5PrepaintStyle">'+css+'</style>';
 if(t>1)pre+='<link id="lp360V5TemplateBoot" rel="stylesheet" href="template'+t+'.css?v=20260925-template5-remove-learning-v1">';
 if(u)pre+='<link rel="preload" as="image" href="'+esc(u)+'" media="(min-width:769px)" fetchpriority="high"><link rel="preload" as="image" href="'+esc(mobile)+'" media="(max-width:768px)" fetchpriority="high">';
 html=html.replace(styleMarker,()=>pre+styleMarker);
 if(u)html=html.replace(/(<div\b[^>]*id="websiteHeroOverlay"[^>]*class=")([^"]*)(")/i,(_,a,c,b)=>a+c+' website-hero-ready'+b);
 html=html.replace(/<html\b([^>]*)>/i,(_,a)=>'<html'+a.replace(/\sdata-lp-template="[^"]*"/gi,'')+' data-lp-template="'+data.ui.template+'">');
 html=html.replace(/<body\b([^>]*)>/i,(_,a)=>{
  const cl=['lp-template'+t,...(p!==1?['lp-color-themed']:[])].filter(x=>x!=='lp-template1').join(' ');
  a=a.replace(/\sdata-lp-color-theme="[^"]*"/gi,'');
  if(/\bclass="/.test(a))a=a.replace(/\bclass="([^"]*)"/,(_,c)=>'class="'+c+' '+cl+'"');else a+=' class="'+cl+'"';
  return '<body'+a+' data-lp-color-theme="'+p+'">';
 });
 if(i.siteTitle)html=html.replace(/(<span\b[^>]*\bdata-website-brand-name(?:\s*=[^ >]+)?[^>]*>)[\s\S]*?(<\/span>)/gi,(_,a,b)=>a+esc(i.siteTitle)+b);
 const fmt=v=>String(v||'').replace(/\s*\/\s*/g,'\n');
 html=textAt(html,'heroKickerText',fmt(h.kicker));html=textAt(html,'heroTitleText',fmt(h.title));html=textAt(html,'heroDescriptionText',fmt(h.description));
 html=textAt(html,'heroTitleLine1',i.heroTitle1);html=textAt(html,'heroTitleLine2',i.heroTitle2);
 return html;
}
const list=Object.entries(sites);let next=0,success=0,fail=0,configured=0,unconfigured=0;
const cacheDir=path.join(root,'.lp360-snapshots');
async function build(key,site){
 if(!/^[a-z0-9_-]+$/.test(key)){console.error('[invalid site key]',key);fail++;return;}
 const file=path.join(root,key==='district'?'index.html':key+'/index.html');
 let html;try{html=await fs.readFile(file,'utf8')}catch{console.error('[failed: no index]',key);fail++;return;}
 if(!marker.test(html)||!html.includes(styleMarker)){console.error('[failed: no V5 marker]',key);fail++;return;}
 if(check){console.log('[check]',key);success++;return;}
 if(!site.MAIN_EXEC_URL){unconfigured++;console.log('[waiting for MAIN_EXEC_URL]',key);return;}
 if(!apiOK.test(site.MAIN_EXEC_URL)){fail++;console.error('[invalid MAIN_EXEC_URL]',key);return;}
 configured++;
 try{
  let payload;
  const cacheFile=path.join(cacheDir,key+'.json');
  try{
    const data=await fresh(site.MAIN_EXEC_URL);
    payload={version:5,siteKey:key,api:site.MAIN_EXEC_URL,generatedAt:Date.now(),data};
    const val=literal(payload);
    if(Buffer.byteLength(val)>250000)throw Error('Snapshot too large');
    await fs.mkdir(cacheDir,{recursive:true});await fs.writeFile(cacheFile,val);
  }catch(err){
    // Retain only the last already-sanitized snapshot for this exact site/API.
    try{
      const prev=JSON.parse(await fs.readFile(cacheFile,'utf8'));
      if(prev.version!==5||prev.siteKey!==key||prev.api!==site.MAIN_EXEC_URL||!prev.data?.images||!prev.data?.about||!prev.data?.news||!prev.data?.boss)throw Error('wrong cached site');
      payload={version:5,siteKey:key,api:site.MAIN_EXEC_URL,generatedAt:prev.generatedAt,data:sanitize(prev.data,prev.data.ui)};
      console.warn('[using last published snapshot]',key);
    }catch{fail++;console.warn('[live fallback]',key,'public API unavailable');return;}
  }
  const val=literal(payload);
  if(Buffer.byteLength(val)>250000)throw Error('Snapshot too large');
  const output=prepaint(html,payload.data).replace(marker,()=>'<script type="application/json" id="lp360-public-home">'+val+'</script>');
  await fs.writeFile(file,output);success++;console.log('[snapshot OK]',key,Buffer.byteLength(val));
 }catch(e){fail++;console.error('[snapshot failed]',key,e.message);}
}
await Promise.all(Array.from({length:2},async()=>{while(next<list.length){const [k,s]=list[next++];await build(k,s);}}));
console.log('Snapshots:',success,'failed:',fail,'unconfigured:',unconfigured);
// If every API/cache fails, keep the previous Pages deployment. A single failure cannot block the other sites.
if((check && fail) || (!check && !success && (configured || fail)))process.exitCode=1;
