// Only public homepage fields. Never serialize an API response verbatim.
export function sanitize(home,ui) {
 const str=(v,n=500)=>typeof v==='string'?v.trim().slice(0,n):'';
 const obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
 const arr=(v,n=40)=>Array.isArray(v)?v.slice(0,n):[];
 const url=v=>{try{
   const s=str(v,2048),u=new URL(s);
   if(!/^https?:$/.test(u.protocol)||u.username||u.password||/[<>"'\\]/.test(s))return '';
   if([...u.searchParams.keys()].some(k=>/token|secret|password|credential|auth|email|student|session|signature|api.?key/i.test(k)))return '';
   return u.href;
 }catch{return '';}};
 const i=obj(home.images),n=obj(i.mainNavMenus||i.navMenus),b=obj(home.boss),a=obj(home.about),h=obj(a.hero),c=obj(a.contact),f=obj(a.footer);
 const links=v=>arr(v,80).map(x=>({name:str(Array.isArray(x)?x[0]:x?.name||x?.title),url:url(Array.isArray(x)?x[1]:x?.url||x?.href)})).filter(x=>x.name&&x.url);
 const out={
  images:{brandIcon:url(i.brandIcon),siteTitle:str(i.siteTitle),heroImage:url(i.heroImage),heroTitle1:str(i.heroTitle1),heroTitle2:str(i.heroTitle2),
   settingMenus:arr(i.settingMenus||i.menus).map(x=>({title:str(x?.title),subtitle:str(x?.subtitle),icon:url(x?.icon)})).filter(x=>x.title||x.subtitle||x.icon),
   mainNavMenus:{districtTitle:str(n.districtTitle||n.subdistrictTitle),libraryTitle:str(n.libraryTitle),districts:links(n.districts||n.subdistricts),libraries:links(n.libraries)}},
  about:{hero:{kicker:str(h.kicker),title:str(h.title),description:str(h.description,1500)},
   contact:{organization:str(c.organization),announcementText:str(c.announcementText,1500),announcementUrl:url(c.announcementUrl),address:str(c.address),phone:str(c.phone,100),facebook:url(c.facebook),line:url(c.line),youtube:url(c.youtube),coordinate:str(c.coordinate,200)},
   footer:{organization:str(f.organization),address:str(f.address),phone:str(f.phone,100),description:str(f.description,1500)},
   vision:{title:str(a.vision?.title),kicker:str(a.vision?.kicker),sections:arr(a.vision?.sections).map(x=>({title:str(x?.title),detail:str(x?.detail,1500)}))}},
  news:{mode:home.news?.mode==='block'?'block':'none',slides:arr(home.news?.slides,30).map((x,j)=>({newsNo:j+1,title:str(x?.title),image:url(x?.image),detail:str(x?.detail,3200),detailUrl:url(x?.detailUrl),date:str(x?.date,80)})).filter(x=>x.image)},
  boss:{name:str(b.name),position:str(b.position),image:url(b.image),popupImage:url(b.popupImage),popupUrl:url(b.popupUrl),popupMode:str(b.popupMode,30)}
 };
 if(!/^Template[1-9]$/.test(String(ui?.template)))throw Error('Invalid template');
 const p=Number(ui.color?.palette);
 if(!Number.isInteger(p)||p<1||p>6)throw Error('Missing palette');
 if(!ui.hero||typeof ui.hero!=='object')throw Error('Missing hero settings');
 const src=ui.hero,r={configured:src.configured!==false,template:ui.template};
 for(const k of ['visible','overlayConfigured'])if(typeof src[k]==='boolean')r[k]=src[k];
 for(const k of ['xPct','yPct','widthPct','titleSize','kickerSize','descriptionSize','overlayOpacity'])if(src[k]!==''&&src[k]!=null&&Number.isFinite(Number(src[k])))r[k]=Number(src[k]);
 for(const k of ['titleColor','kickerColor','descriptionColor','overlayColor'])if(/^#[0-9a-f]{6}$/i.test(src[k]))r[k]=src[k];
 for(const [k,allowed] of Object.entries({align:['left','center','right'],titleWeight:['normal','bold','template'],titleStyle:['normal','italic','template'],overlayMode:['left','right','uniform']}))if(allowed.includes(src[k]))r[k]=src[k];
 out.ui={template:ui.template,color:{palette:p},hero:r};return out;
}
