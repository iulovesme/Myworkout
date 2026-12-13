/* Myworkout 2.3 */
(()=>{"use strict";
/* ===== 基本工具 ===== */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const r0=x=>Math.round(+x||0),r1=x=>Math.round((+x||0)*10)/10;
const fmtN=x=>r0(x).toLocaleString('en-US');
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=s=>{const[a,b,c]=String(s).split('-').map(Number);return new Date(a,b-1,c)};
const addDays=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d)};
const todayISO=()=>iso(new Date());
const dn=s=>Math.round(parse(s).getTime()/864e5);
const md=s=>{const d=parse(s);return (d.getMonth()+1)+'/'+d.getDate()};
const WK='日一二三四五六';
const fmtDate=s=>{const d=parse(s);return (d.getMonth()+1)+'月'+d.getDate()+'日'};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const tsOf=id=>{const t=parseInt(String(id||'').slice(0,8),36);return t>1.5e12&&t<4e12?t:0};
const clone=o=>JSON.parse(JSON.stringify(o));
const fq=q=>{q=+q;const w=Math.floor(q),f=Math.round((q-w)*100)/100,fr={0.25:'¼',0.5:'½',0.75:'¾'}[f];if(fr)return (w||'')+fr;return String(Math.round(q*100)/100)};
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
const lsSet=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const MEALS=[['b','早餐','sunrise'],['l','午餐','sun'],['d','晚餐','moon'],['s','加餐','apple']];
const MEALN=Object.fromEntries(MEALS.map(m=>[m[0],m[1]]));
const guessMeal=()=>{const h=new Date().getHours();return h<11?'b':h<15?'l':h>=17&&h<22?'d':'s'};

/* ===== 圖標（單色線條） ===== */
const P={
  bed:'<path d="M3 5v15M3 16h18v4M21 16v-2a4 4 0 0 0-4-4h-7v6"/><circle cx="6.5" cy="12.5" r="1.8"/>',
  trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4"/>',
  target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
flame:'<path d="M12 3c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/>',
carb:'<path d="M5 11a4 4 0 0 1 2-7h10a4 4 0 0 1 2 7v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/>',
protein:'<path d="M12 3c3.5 0 6 5 6 9.5A6 6 0 0 1 6 12.5C6 8 8.5 3 12 3z"/>',
fat:'<path d="M12 2.8c2.4 0 3.6 2.6 4.3 5 .5 1.7 2.7 3.5 2.7 6.9a7 7 0 0 1-14 0c0-3.4 2.2-5.2 2.7-6.9.7-2.4 1.9-5 4.3-5z"/><circle cx="12" cy="15" r="2.8"/>',
water:'<path d="M6 4h12l-1.5 15a2 2 0 0 1-2 1.8h-5a2 2 0 0 1-2-1.8z"/><path d="M6.6 9h10.8"/>',
scale:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 10a4 4 0 0 1 6 0"/><path d="M12 10l1-1.6"/>',
sunrise:'<path d="M4 18h16"/><path d="M7 18a5 5 0 0 1 10 0"/><path d="M12 6v3M5.6 10.6 7 12M18.4 10.6 17 12"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',
moon:'<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',
apple:'<path d="M12 7c-2-1.5-6-1-6 4 0 4 2.5 8 4.5 8 1 0 1-.5 1.5-.5s.5.5 1.5.5c2 0 4.5-4 4.5-8 0-5-4-5.5-6-4z"/><path d="M12 7c0-2 1-3.5 2.5-4"/>',
home:'<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>',
chart:'<path d="M5 20V10M12 20V4M19 20v-7"/>',
camera:'<path d="M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.5"/>',
friends:'<circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2a4.5 4.5 0 0 1 5 4.8"/>',
dumbbell:'<path d="M6 7v10M18 7v10M3 9.5v5M21 9.5v5M6 12h12"/>',
person:'<circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/>',
plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',
check:'<path d="M5 12.5 10 17.5 19 7"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',
left:'<path d="M15 6l-6 6 6 6"/>',right:'<path d="M9 6l6 6-6 6"/>',down:'<path d="M6 9l6 6 6-6"/>',up:'<path d="M6 15l6-6 6 6"/>',
timer:'<circle cx="12" cy="13.5" r="7"/><path d="M12 10v3.5l2.2 1.6M10 3h4"/>',
skip:'<path d="M6 6l8 6-8 6z"/><path d="M18 6v12"/>',
figure:'<circle cx="12" cy="4.5" r="2"/><path d="M12 7v7M12 9l-4.5 3M12 9l4.5-2.5M12 14l-3.5 6.5M12 14l3.5 6.5"/>',
pencil:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
sparkle:'<path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z"/><path d="M19 15.5c.2 1.4.9 2.1 2.3 2.3-1.4.2-2.1.9-2.3 2.3-.2-1.4-.9-2.1-2.3-2.3 1.4-.2 2.1-.9 2.3-2.3z"/>',
heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
steps:'<path d="M8 3c2 0 3 2 3 5s-1 4-3 4-3-1-3-4 1-5 3-5zM6 15h4l-.5 3a2 2 0 0 1-3 0z"/><path d="M16 7c2 0 3 2 3 5s-1 4-3 4-3-1-3-4 1-5 3-5zM14 19h4l-.5 2"/>',
run:'<circle cx="14" cy="4.5" r="2"/><path d="M8 21l3-6 3 2v4M6 12l3-4 4 1 2 3 3 1M11 15l1-5"/>',
pill:'<rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M9.5 8.4l5 7.2"/>',
copy:'<rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
download:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',upload:'<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',
cloud:'<path d="M7 18h10a4 4 0 0 0 .6-8 6 6 0 0 0-11.4 1.5A3.3 3.3 0 0 0 7 18z"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
play:'<path d="M7 5v14l12-7z"/>',swap:'<path d="M7 7h12l-3-3M17 17H5l3 3"/>',
book:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3Z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
image:'<rect x="4" y="5" width="16" height="14" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M5 17l5-4 4 3 2-2 3 3"/>',
cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',
trend:'<path d="M4 7l6 6 4-4 6 6"/><path d="M20 11v4h-4"/>',
logout:'<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 8l-4 4 4 4M6 12h10"/>',
ruler:'<rect x="3" y="8" width="18" height="8" rx="2"/><path d="M7 8v3M11 8v4M15 8v3M19 8v3"/>',
};
const ic=(k,s=22,sw=1.7,extra='')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${P[k]||''}</svg>`;
const illo=(k)=>ILLO[k]?`<div class="ill"><svg viewBox="0 0 160 100" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ILLO[k]}</svg></div>`:'';

/* ===== 介面設定（只存於此裝置） ===== */
const UI=Object.assign({theme:'lt',font:'Manrope',acc:'#FF9F5A',mascot:'rice',showMascot:true},lsGet('mw-ui')||{});
function applyUI(){
  const h=document.documentElement;h.classList.remove('lt','dk','bl');h.classList.add(UI.theme==='dk'?'dk':UI.theme==='bl'?'bl':'lt');
  h.style.setProperty('--font',`'${UI.font}'`);h.style.setProperty('--acc',UI.acc);
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=UI.theme==='lt'?'#ffffff':UI.theme==='bl'?'#0A0C16':'#000000';
}
function saveUI(p){Object.assign(UI,p);lsSet('mw-ui',UI);applyUI();render()}
applyUI();

/* ===== 提示 ===== */
let tt;function toast(m,undo){const e=$('#toast');e.textContent=m;e.classList.toggle('act',!!undo);
  if(undo){const b=document.createElement('button');b.className='tu';b.textContent='還原';b.onclick=ev=>{ev.stopPropagation();clearTimeout(tt);e.classList.remove('show','act');undo()};e.append(b)}
  e.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('show','act'),undo?5000:2400)}
function confirm2(b,fn){if(b.dataset.armed){fn()}else{b.dataset.armed='1';const t=b.innerHTML;b.textContent='再按一次確認';setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.innerHTML=t}},3000)}}
async function copyText(t){try{await navigator.clipboard.writeText(t);toast('已複製');return true}catch(e){return false}}
/* ===== 狀態 ===== */
const S={docs:{},sel:todayISO(),tab:'today',draft:lsGet('fl-draft'),mode:'local',uid:null,email:'',
  fb:null,db:null,auth:null,authReady:false,cloudLoaded:{},prof:null,team:null,teamDoc:null,mates:{},mateMeals:{},matePhotos:{},likes:{},teamKey:'',
  prog:'槓鈴臥推',range:7,ptab:null,libcat:0,illo:{},open:{},migrate:null};
const DEF={targets:{k:2100,p:160,c:210,f:65},water:2500,steps:7000,custom:[],combos:[],tpl:{},pb:{'槓鈴臥推':80},startKg:{},plans:null,rot:null,body:null,aiKey:'',shareMeals:true};
function st(){const s=S.docs.settings||{};return Object.assign({},DEF,s,{targets:Object.assign({},DEF.targets,s.targets||{}),pb:Object.assign({},DEF.pb,s.pb||{}),startKg:Object.assign({},STARTKG,s.startKg||{})})}
function saveSt(p){return save('settings',Object.assign({},S.docs.settings||{},p))}
const dayKey=d=>'d'+d;
const SUPPDEF=[{k:'cr',n:'一水肌酸 3–5 g'},{k:'mg',n:'複合鎂 300 mg'}];
const supps=()=>{const s=st();return Array.isArray(s.supps)?s.supps:SUPPDEF},suppOn=()=>st().showSupp!==false&&supps().length>0;
const day=d=>S.docs[dayKey(d)]?clone(S.docs[dayKey(d)]):{date:d,food:[],supp:{},cardio:[]};
const saveDay=(d,o)=>{o.date=d;return save(dayKey(d),o)};
function totals(dd){const t={k:0,p:0,c:0,f:0};(dd&&dd.food||[]).forEach(x=>{const q=+x.q||0;t.k+=(+x.k||0)*q;t.p+=(+x.p||0)*q;t.c+=(+x.c||0)*q;t.f+=(+x.f||0)*q});return t}
function workouts(){return Object.keys(S.docs).filter(k=>k[0]==='w').map(k=>Object.assign({key:k},S.docs[k])).sort((a,b)=>a.date!==b.date?String(b.date).localeCompare(String(a.date)):(b.ts||0)-(a.ts||0))}
function series(f){return Object.keys(S.docs).filter(k=>k[0]==='d').map(k=>S.docs[k]).filter(x=>x&&typeof x[f]==='number').map(x=>({d:x.date,v:x[f]})).sort((a,b)=>a.d.localeCompare(b.d))}
const rollAvg=(W,d)=>mean(W.filter(x=>x.d>=addDays(d,-6)&&x.d<=d).map(x=>x.v));
const saveDraft=()=>lsSet('fl-draft',S.draft);

/* ===== 儲存：本機 ===== */
const LOCALKEY='fl-docs';
function loadLocal(){S.docs=lsGet(LOCALKEY)||{}}
let renderQ=false;function soon(){if(renderQ)return;renderQ=true;requestAnimationFrame(()=>{renderQ=false;render()})}

/* ===== 儲存：雲端（Firebase） ===== */
const FB={};
function fbConfig(){return (window.MW_CONFIG&&window.MW_CONFIG.firebase)||lsGet('mw-fbconfig')}
function pathOf(key){const u='users/'+S.uid;
  if(key==='settings')return u+'/data/settings';
  if(key[0]==='d')return u+'/days/'+key.slice(1);
  if(key[0]==='w')return u+'/workouts/'+key.slice(1);
  if(key[0]==='p')return u+'/photos/'+key.slice(1);
  return null}
const pure=o=>JSON.parse(JSON.stringify(o));
function mealMirror(key,data){
  if(key[0]!=='d'||!S.uid)return;
  const date=key.slice(1),ref=FB.doc(S.db,'users/'+S.uid+'/meals/'+date);
  const share=st().shareMeals!==false;
  if(!share||!data||!(data.food||[]).length){FB.deleteDoc(ref).catch(()=>{});return}
  const t=totals(data),mts={};(data.food||[]).forEach(x=>{const ts=tsOf(x.id);if(ts>(mts[x.m]||0))mts[x.m]=ts});
  FB.setDoc(ref,pure({date,food:data.food.map(({id,n,u,q,k,p,c,f,m})=>({id,n,u,q,k,p,c,f,m})),t:{k:r0(t.k),p:r0(t.p),c:r0(t.c),f:r0(t.f)},mts,ts:Date.now()})).catch(e=>console.warn(e));
}
function save(key,data){
  if(data===null||data===undefined)delete S.docs[key];else S.docs[key]=data;
  soon();
  if(S.mode!=='cloud'){const o=Object.assign({},S.docs);Object.keys(o).forEach(k=>{if(k[0]==='p')delete o[k]});lsSet(LOCALKEY,o);return Promise.resolve()}
  const path=pathOf(key);if(!path)return Promise.resolve();
  const ref=FB.doc(S.db,path);
  const pr=data==null?FB.deleteDoc(ref):FB.setDoc(ref,pure(data));
  mealMirror(key,data);
  return pr.catch(e=>{console.warn(e);toast(e&&e.code==='permission-denied'?'沒有權限儲存':'暫未能同步，稍後自動重試')});
}
async function loadFirebase(){
  const cfg=fbConfig();if(!cfg)return false;
  try{Object.assign(FB,await import('./firebase.js'))}catch(e){console.warn(e);return false}
  S.fb=FB.initializeApp(cfg);
  S.auth=FB.getAuth(S.fb);
  try{S.db=FB.initializeFirestore(S.fb,{localCache:FB.persistentLocalCache({tabManager:FB.persistentMultipleTabManager()})})}
  catch(e){S.db=FB.initializeFirestore(S.fb,{localCache:FB.memoryLocalCache()})}
  if(lsGet('mw-emu')){FB.connectAuthEmulator(S.auth,'http://127.0.0.1:9099',{disableWarnings:true});FB.connectFirestoreEmulator(S.db,'127.0.0.1',8080)}
  FB.onAuthStateChanged(S.auth,u=>{S.authReady=true;if(u)startCloud(u);else{stopCloud();if(!lsGet('mw-localonly')){S.mode='login';render()}}});
  return true;
}
let unsubs=[];
function stopCloud(){unsubs.forEach(f=>{try{f()}catch(e){}});unsubs=[];stopTeam();pgStop();S.uid=null;S.prof=null;S.cloudLoaded={};if(S.mode==='cloud'){S.docs={};S.mode='login'}}
function startCloud(u){
  stopCloud();S.uid=u.uid;S.email=u.email||'';S.mode='cloud';S.docs={};S.cloudLoaded={};render();
  const base='users/'+u.uid;
  const watch=(col,prefix)=>unsubs.push(FB.onSnapshot(FB.collection(S.db,base+'/'+col),{includeMetadataChanges:false},snap=>{
    snap.docChanges().forEach(ch=>{const k=prefix+ch.doc.id;if(ch.type==='removed')delete S.docs[k];else S.docs[k]=ch.doc.data()});
    if(!snap.metadata.fromCache){S.cloudLoaded[col]=true;checkMigrate()}soon();
  },e=>{console.warn(e);toast('未能讀取雲端記錄')}));
  watch('days','d');watch('workouts','w');
  unsubs.push(FB.onSnapshot(FB.doc(S.db,base+'/data/settings'),snap=>{if(snap.exists())S.docs.settings=snap.data();else delete S.docs.settings;if(!snap.metadata.fromCache){S.cloudLoaded.settings=true;checkMigrate()}soon()},e=>console.warn(e)));
  unsubs.push(FB.onSnapshot(FB.doc(S.db,'profiles/'+u.uid),snap=>{
    const was=S.prof&&S.prof.team;S.prof=snap.exists()?snap.data():null;
    if(!snap.metadata.fromCache&&!S.prof){const nm=lsGet('mw-pendingname')||(S.email||'我').split('@')[0].slice(0,12);saveProf({name:nm,col:'#FF9F5A',team:''})}
    if(S.prof&&(S.prof.team||'')!==(was||'')){startTeam(S.prof.team)}else if(S.prof&&S.prof.team&&!S.team)startTeam(S.prof.team);
    soon()},e=>console.warn(e)));
}
function saveProf(p){if(S.mode!=='cloud')return;const s=st();const d=Object.assign({name:'我',col:'#FF9F5A',team:''},S.prof||{},p,{tk:s.targets.k,tp:s.targets.p,updated:Date.now()});S.prof=d;soon();return FB.setDoc(FB.doc(S.db,'profiles/'+S.uid),pure(d)).catch(e=>{console.warn(e);toast('未能更新個人資料')})}
function syncProfTargets(){if(S.mode==='cloud'&&S.prof){const s=st();if(S.prof.tk!==s.targets.k||S.prof.tp!==s.targets.p)saveProf({})}}

/* ===== 搬遷舊記錄 ===== */
function localOld(){const o=lsGet(LOCALKEY);if(!o||typeof o!=='object')return null;const n=Object.keys(o).filter(k=>/^(d\d{4}-\d\d-\d\d|w[a-z0-9]+|settings)$/.test(k)).length;return n?{docs:o,n}:null}
function checkMigrate(){
  if(S.mode!=='cloud'||!S.cloudLoaded.days||!S.cloudLoaded.settings||!S.cloudLoaded.workouts)return;
  if(lsGet('mw-migrated-'+S.uid)){S.migrate=null;return}
  const cloudEmpty=!Object.keys(S.docs).some(k=>k==='settings'||k[0]==='d'||k[0]==='w');
  const old=localOld();S.migrate=old&&cloudEmpty?old:null;soon();
}
async function importDocs(o,{silent}={}){
  let n=0;const keys=Object.keys(o).filter(k=>/^(d\d{4}-\d\d-\d\d|w[a-z0-9]+|settings)$/.test(k)&&o[k]&&typeof o[k]==='object');
  if(S.mode!=='cloud'){keys.forEach(k=>{S.docs[k]=o[k];n++});save('settings',S.docs.settings||null);return n}
  for(let i=0;i<keys.length;i+=200){const b=FB.writeBatch(S.db);
    keys.slice(i,i+200).forEach(k=>{b.set(FB.doc(S.db,pathOf(k)),pure(o[k]));S.docs[k]=o[k];n++});
    await b.commit()}
  keys.filter(k=>k[0]==='d').forEach(k=>mealMirror(k,o[k]));
  syncProfTargets();soon();return n;
}
function parseBackup(txt){let o;try{o=JSON.parse(txt)}catch(e){return null}
  if(o&&o.docs&&typeof o.docs==='object')o=o.docs;
  if(!o||typeof o!=='object')return null;return o}
/* ===== 小隊與好友動態 ===== */
let tUnsubs=[],mUnsubs={};
function stopTeam(){S._teamExtra=false;tUnsubs.forEach(f=>{try{f()}catch(e){}});tUnsubs=[];Object.values(mUnsubs).forEach(a=>a.forEach(f=>{try{f()}catch(e){}}));mUnsubs={};S.team=null;S.teamDoc=null;S.mates={};S.mateMeals={};S.matePhotos={};S.likes={};S.teamKey=''}
function startTeam(code){
  stopTeam();if(!code||S.mode!=='cloud')return;S.team=code;
  const since=addDays(todayISO(),-3),since60=addDays(todayISO(),-60);
  tUnsubs.push(FB.onSnapshot(FB.doc(S.db,'teams/'+code),snap=>{
    if(!snap.exists()){S.teamDoc=null;soon();return}
    S.teamDoc=snap.data();const mem=S.teamDoc.members||[];
    if(!mem.includes(S.uid)){S.teamDoc=null;soon();return}
    if(!S._teamExtra){S._teamExtra=true;
      const lsn=(mk,fn,tries=0)=>{const u=FB.onSnapshot(mk(),fn,e=>{if(e.code==='permission-denied'&&tries<6&&S.team===code)setTimeout(()=>{if(S.team===code)lsn(mk,fn,tries+1)},1500*(tries+1));else console.warn(e)});tUnsubs.push(u)};
      lsn(()=>FB.query(FB.collection(S.db,'teams/'+code+'/likes'),FB.where('d','>=',since)),s=>{S.likes={};s.docs.forEach(d=>S.likes[d.id]=d.data().u||{});soon()});
      lsn(()=>FB.doc(S.db,'teams/'+code+'/secret/ai'),s=>{S.teamKey=s.exists()?(s.data().key||''):'';soon()});}
    Object.keys(mUnsubs).forEach(m=>{if(!mem.includes(m)){mUnsubs[m].forEach(f=>f());delete mUnsubs[m];delete S.mates[m];delete S.mateMeals[m];delete S.matePhotos[m]}});
    mem.forEach(m=>{if(mUnsubs[m])return;const a=mUnsubs[m]=[];
      a.push(FB.onSnapshot(FB.doc(S.db,'profiles/'+m),s=>{if(s.exists())S.mates[m]=s.data();soon()},e=>console.warn(e)));
      const sub=(col,fn,tries=0)=>{const u=FB.onSnapshot(FB.query(FB.collection(S.db,'users/'+m+'/'+col),FB.where('date','>=',col==='meals'?since60:since)),fn,e=>{if(e.code==='permission-denied'&&tries<6&&mUnsubs[m]){setTimeout(()=>{if(mUnsubs[m])sub(col,fn,tries+1)},2000*(tries+1))}else console.warn(col,m,e.code)});a.push(u)};
      sub('meals',s=>{S.mateMeals[m]=s.docs.map(d=>d.data());soon()});
      sub('photos',s=>{S.matePhotos[m]=s.docs.map(d=>Object.assign({id:d.id},d.data()));soon()});
    });soon();
  },e=>{console.warn(e);S.teamDoc=null;soon()}));
}
const CODECH='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),b=>CODECH[b%CODECH.length]).join('');
const fmtCode=c=>c?c.slice(0,4)+'-'+c.slice(4):'';
async function createTeam(){
  for(let i=0;i<4;i++){const c=newCode();
    try{await FB.setDoc(FB.doc(S.db,'teams/'+c),{owner:S.uid,members:[S.uid],created:Date.now()});await saveProf({team:c});toast('已建立小隊');return}
    catch(e){console.warn(e)}}
  toast('未能建立小隊，請稍後再試');
}
async function joinTeam(raw){
  const c=String(raw||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(c.length!==6){toast('邀請碼是 6 個字');return}
  try{const s=await FB.getDoc(FB.doc(S.db,'teams/'+c));if(!s.exists()){toast('找不到這個小隊');return}
    await saveProf({team:c});await FB.updateDoc(FB.doc(S.db,'teams/'+c),{members:FB.arrayUnion(S.uid)});toast('已加入小隊')}
  catch(e){console.warn(e);toast('未能加入：'+(e.code||''))}
}
async function leaveTeam(){const c=S.team;if(!c)return;
  try{await FB.updateDoc(FB.doc(S.db,'teams/'+c),{members:FB.arrayRemove(S.uid)})}catch(e){console.warn(e)}
  await saveProf({team:''});toast('已離開小隊')}
async function toggleLike(id,d){if(!S.team)return;const on=!!(S.likes[id]||{})[S.uid];
  const ref=FB.doc(S.db,'teams/'+S.team+'/likes/'+id);
  try{await FB.setDoc(ref,{d,u:{[S.uid]:on?FB.deleteField():true}},{merge:true})}catch(e){console.warn(e);toast('未能讚好')}}
async function shareKey(on){if(!S.team)return;const ref=FB.doc(S.db,'teams/'+S.team+'/secret/ai');
  try{if(on){const k=st().aiKey;if(!k){toast('先填寫你的 DeepSeek 金鑰');return}if(isOldKey(k)){toast('你儲存的是 Gemini 金鑰，請先換成 DeepSeek 金鑰');return}await FB.setDoc(ref,{key:k,by:S.uid,ts:Date.now()})}else await FB.deleteDoc(ref);toast(on?'已分享給小隊':'已停止分享')}catch(e){console.warn(e);toast('未能更新')}}
function feedPosts(){
  const posts=[],since=addDays(todayISO(),-3);
  Object.entries(S.mateMeals).forEach(([m,docs])=>docs.filter(d=>d.date>=since).forEach(d=>{
    MEALS.forEach(([mk])=>{const it=(d.food||[]).filter(x=>x.m===mk);const ph=(S.matePhotos[m]||[]).filter(p=>p.date===d.date&&p.m===mk);
      if(!it.length&&!ph.length)return;const t=totals({food:it});
      const ts=Math.max((d.mts||{})[mk]||0,...ph.map(p=>p.ts||0))||parse(d.date).getTime()+12*36e5;
      posts.push({m,date:d.date,meal:mk,items:it,t,ph,ts,id:m+'_'+d.date+'_'+mk})})}));
  return posts.sort((a,b)=>b.ts-a.ts);
}

function teamBoard(){const mem=(S.teamDoc&&S.teamDoc.members)||[],today=todayISO(),mon=addDays(today,-((parse(today).getDay()+6)%7)),nd=dn(today)-dn(mon)+1;
  return mem.map(m=>{let has,pOk,shared=true;
    if(m===S.uid){const tp=st().targets.p;has=d=>{const x=S.docs[dayKey(d)];return !!(x&&(x.food||[]).length)};pOk=d=>{const x=S.docs[dayKey(d)];return !!(x&&(x.food||[]).length&&totals(x).p>=tp*0.9)}}
    else{const docs=S.mateMeals[m]||[],map={};docs.forEach(x=>map[x.date]=x);const tp=(S.mates[m]||{}).tp||0;shared=docs.length>0;
      has=d=>!!(map[d]&&(map[d].food||[]).length);pOk=d=>!!(map[d]&&tp>0&&map[d].t&&map[d].t.p>=tp*0.9)}
    let sk=0;for(let i=has(today)?0:1;i<=61&&has(addDays(today,-i));i++)sk++;
    let pd=0;for(let i=0;i<nd;i++)if(pOk(addDays(mon,i)))pd++;
    return {m,sk,pd,nd,shared}}).sort((a,b)=>(b.shared-a.shared)||(b.sk-a.sk)||(b.pd-a.pd))}
/* ===== DeepSeek ===== */
const DS_API='https://api.deepseek.com',DS_MODEL='deepseek-flash';
const isOldKey=k=>/^AIza/.test((k||'').trim());
const aiKey=()=>{const a=(st().aiKey||'').trim(),t=(S.teamKey||'').trim();return a&&!isOldKey(a)?a:(t&&!isOldKey(t)?t:'')};
function parseJSON(txt){txt=String(txt||'').trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,'');
  try{return JSON.parse(txt)}catch(e){}
  const i=txt.indexOf('{'),j=txt.lastIndexOf('}');if(i>=0&&j>i){try{return JSON.parse(txt.slice(i,j+1))}catch(e){}}
  return null}
async function dsFetch(path,opt,signal){
  let r;try{r=await fetch(DS_API+path,Object.assign({signal},opt))}catch(e){if(e.name==='AbortError')throw e;const x=new Error('network');x.code='net';throw x}
  const j=await r.json().catch(()=>({}));
  if(!r.ok){const e=new Error((j.error&&j.error.message)||('HTTP '+r.status));e.status=r.status;throw e}
  return j}
async function deepseek(content,{json=true,signal,maxTokens=1600}={}){
  const key=aiKey();if(!key){const e=new Error('未設定 DeepSeek 金鑰');e.code='nokey';throw e}
  const body={model:DS_MODEL,messages:(json?[{role:'system',content:'只輸出一個 json 物件，不要加任何其他文字。'}]:[]).concat([{role:'user',content}]),thinking:{type:'disabled'},temperature:0.2,max_tokens:maxTokens,stream:false};
  if(json)body.response_format={type:'json_object'};
  const send=b=>dsFetch('/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+key},body:JSON.stringify(b)},signal);
  let j;try{j=await send(body)}catch(e){
    if(e.status===400&&body.response_format){delete body.response_format;j=await send(body)}else throw e}
  const txt=(j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content)||'';
  if(!json)return txt;
  const out=parseJSON(txt);if(!out){const e=new Error('結果格式錯誤');e.code='fmt';throw e}
  return out}
async function dsBalance(){const key=aiKey();if(!key){const e=new Error('未設定 DeepSeek 金鑰');e.code='nokey';throw e}
  const j=await dsFetch('/user/balance',{headers:{'Authorization':'Bearer '+key}});
  const infos=j.balance_infos||[],sym=c=>c==='USD'?'US$':c==='CNY'?'¥':c+' ',nz=infos.filter(x=>parseFloat(x.total_balance)>0);
  return{ok:j.is_available!==false,txt:(nz.length?nz:infos.slice(0,1)).map(x=>sym(x.currency)+x.total_balance).join(' / ')}}
const aiErr=e=>{if(e.name==='AbortError')return'已停止';
  if(e.code==='nokey')return'未設定 DeepSeek 金鑰，請到設定填寫。';
  if(e.code==='net')return'連接不到 DeepSeek，請檢查網絡後再試。';
  if(e.code==='fmt')return'AI 回覆的格式有誤，請再試一次。';
  const m=String(e.message||'');
  switch(e.status){
    case 401:return'DeepSeek 金鑰不正確，請到設定重新貼上。';
    case 402:return'DeepSeek 餘額不足，請到 platform.deepseek.com 充值。';
    case 429:return'請求太頻密，請稍後再試。';
    case 400:return/image/i.test(m)?'DeepSeek 未能讀取這張相片，請換一張再試。':'請求有誤：'+m.slice(0,80);
    case 422:return'參數有誤：'+m.slice(0,80);
    case 500:case 502:case 503:return'DeepSeek 伺服器繁忙，請稍後再試。'}
  return'AI 分析失敗：'+m.slice(0,80)};
async function toJpeg(file,max=1280,q=.82){try{const bmp=await createImageBitmap(file);const sc=Math.min(1,max/Math.max(bmp.width,bmp.height));const c=document.createElement('canvas');c.width=Math.round(bmp.width*sc);c.height=Math.round(bmp.height*sc);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);return await new Promise(r=>c.toBlob(b=>r(b||file),'image/jpeg',q))}catch(e){return file}}
const blobB64=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(String(f.result).split(',')[1]);f.readAsDataURL(b)});
const blobURL=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(String(f.result));f.readAsDataURL(b)});
function foodRef(){const s=st(),seen=new Set(),out=[];
  recentFoods(40).concat((s.custom||[])).concat(FOODS.filter(f=>f.cat==='known'||f.cat==='pack')).forEach(f=>{if(seen.has(f.n))return;seen.add(f.n);out.push(`${f.n}|${f.u}|${r1(f.k)}/${r1(f.p)}/${r1(f.c)}/${r1(f.f)}`)});
  return out.slice(0,120).join('\n')}
async function aiFood(blobs,note,signal){
  const parts=[];for(const b of blobs)parts.push({type:'image_url',image_url:{url:await blobURL(b)}});
  parts.push({type:'text',text:`你是營養估算助手。${blobs.length?'相片是用戶這一餐的食物，可能有幾張。':'用戶用文字描述了這一餐。'}請辨認每樣食物，估算他實際吃的份量。
規則：
- 用香港家用份量單位：碗、掌心（熟肉約100g）、隻、片、湯匙、茶匙、杯、件、盒、碟、包。
- 每樣食物一個項目。外賣、茶餐廳或明顯有油光的菜，另加一項「食油」（1茶匙=40kcal，脂肪4.5g）。
- k、p、c、f 是「每 1 份單位」的熱量 kcal、蛋白質 g、碳水 g、脂肪 g；q 是份數，可用 0.5 的倍數。
- 名稱用繁體中文書面語。同名或相近的食物，盡量沿用下表（名稱|單位|kcal/蛋白質/碳水/脂肪）：
${foodRef()}
${note?'- 用戶補充：'+note.slice(0,300):''}
只回覆 JSON：{"items":[{"n":"白飯","u":"1碗（約200g）","q":1,"k":260,"p":5,"c":57,"f":0.5}],"comment":"一句說明最不確定的地方"}
沒有食物時 items 為空陣列，comment 說明原因。`});
  const r=await deepseek(parts,{signal});const num=v=>{v=+v;return isFinite(v)&&v>=0?v:0};
  return{items:(Array.isArray(r&&r.items)?r.items:[]).slice(0,20).map(x=>({n:String(x.n||'食物').slice(0,40),u:String(x.u||'1份').slice(0,30),q:Math.max(0.25,num(x.q)||1),k:num(x.k),p:num(x.p),c:num(x.c),f:num(x.f),on:true})).filter(x=>x.k>0||x.p>0),comment:String(r&&r.comment||'').slice(0,200)};
}
async function aiRecipes(rem){
  const b=st().body||{};
  const r=await deepseek([{type:'text',text:`你是香港的營養師。用戶正在減脂，今天尚餘 ${r0(rem.k)} kcal、蛋白質 ${r0(rem.p)} g、碳水 ${r0(rem.c)} g、脂肪 ${r0(rem.f)} g。${(b.diet||[]).length?'飲食限制：'+b.diet.join('、')+'。':''}
推薦 3 個在香港容易做或容易買到的下一餐，熱量不超過尚餘熱量，優先補足蛋白質。名稱和材料用繁體中文書面語，簡潔。
只回覆 JSON：{"recipes":[{"n":"名稱","k":500,"p":40,"c":50,"f":12,"ing":["材料和份量"],"how":"一至兩句做法或點餐方法"}]}`}]);
  return (r&&Array.isArray(r.recipes)?r.recipes:[]).slice(0,3);
}
async function aiReview(){
  const r=await deepseek([{type:'text',text:`你是減脂教練。以下是用戶近四星期的記錄摘要。請用繁體中文書面語，簡潔地：
1. 用兩三句總結進度（體重趨勢、熱量和蛋白質是否達標、訓練次數）。
2. 給出每日目標建議（kcal、蛋白質、碳水、脂肪 g）。規則：每星期減 0.3–0.5 kg 維持；超過 0.8 kg 每天加 150–200 kcal；停滯兩星期而腰圍無變化，每天減 100–150 kcal 或增加活動量；蛋白質約每公斤體重 1.8–2.2 g。
只回覆 JSON：{"summary":"…","tips":["…","…"],"targets":{"k":2100,"p":160,"c":200,"f":70}}

${summary()}`}]);
  return r;
}
/* ===== 食物 ===== */
const FOODS=[];for(const c in FOODRAW)for(const a of FOODRAW[c])FOODS.push({id:c+':'+a[0],cat:c,n:a[0],u:a[1],k:a[2],p:a[3],c:a[4],f:a[5],note:a[6]||''});
function recentFoods(n=30){const seen=new Map();
  Object.keys(S.docs).filter(k=>k[0]==='d').sort().reverse().slice(0,45).forEach(k=>(S.docs[k].food||[]).slice().reverse().forEach(x=>{const key=x.n+'|'+x.u;if(!seen.has(key))seen.set(key,{id:'recent:'+key,cat:'recent',n:x.n,u:x.u,k:+x.k,p:+x.p,c:+x.c,f:+x.f,q:+x.q||1,note:''})}));
  return [...seen.values()].slice(0,n)}
function sumItems(items){const t=totals({food:items});return{k:t.k,p:t.p,c:t.c,f:t.f}}
function allFoods(){const s=st();return recentFoods().concat(FOODS,(s.custom||[]).map(x=>Object.assign({},x,{cat:'mine'})),(s.combos||[]).map(c=>Object.assign({},c,sumItems(c.items),{cat:'mine',combo:1,u:'組合',note:c.items.map(i=>i.n).join('、')})))}
const toItem=(f,q,m)=>({id:uid(),n:f.n,u:f.u,q:r1(q*100)/100,k:+f.k,p:+f.p,c:+f.c,f:+f.f,m});
function addItems(items,d=S.sel){const dd=day(d);dd.food=(dd.food||[]).concat(items);return saveDay(d,dd)}

/* ===== Claude 匯入碼 ===== */
function applyImport(txt){
  let o;try{o=JSON.parse(String(txt).trim().replace(/^```(json)?|```$/g,''))}catch(e){return '格式不正確'}
  if(!o||o.myworkout!==1)return '不是 Myworkout 匯入碼';
  const byDay={};const get=d=>byDay[d]||(byDay[d]=day(d));const num=v=>isFinite(+v)?+v:0;let nA=0,nR=0;
  (o.remove||[]).forEach(r=>{if(!r.d||!r.n)return;const dd=get(r.d);const b=dd.food.length;dd.food=dd.food.filter(x=>!(x.n===r.n&&(!r.m||x.m===r.m)));nR+=b-dd.food.length});
  if(o.replace)(o.add||[]).forEach(a=>{const dd=get(a.d||todayISO());const b=dd.food.length;dd.food=dd.food.filter(x=>!(x.n===a.n&&x.m===a.m));nR+=b-dd.food.length});
  (o.add||[]).forEach(a=>{const d=a.d||todayISO();if(!/^\d{4}-\d\d-\d\d$/.test(d))return;const dd=get(d);
    dd.food.push({id:uid(),n:String(a.n||'食物').slice(0,40),u:String(a.u||'1份').slice(0,30),q:num(a.q)||1,k:num(a.k),p:num(a.p),c:num(a.c),f:num(a.f),m:['b','l','d','s'].includes(a.m)?a.m:guessMeal()});nA++});
  Object.entries(byDay).forEach(([d,dd])=>saveDay(d,dd));
  return `已加入 ${nA} 項${nR?`，取代或刪除 ${nR} 項`:''}`;
}

/* ===== 摘要（給 Claude／AI 分析） ===== */
function summary(){
  const end=todayISO(),s=st(),from=addDays(end,-27),L=[`Myworkout 摘要（${from} 至 ${end}）`,`目標：${s.targets.k} kcal，蛋白質 ${s.targets.p} g，碳水 ${s.targets.c} g，脂肪 ${s.targets.f} g，步數 ${s.steps}，飲水 ${s.water} ml`,'','日期|體重|腰圍|kcal|蛋白質|碳水|脂肪|步數|有氧分鐘|飲水ml|補充劑|睡眠小時'];
  for(let i=27;i>=0;i--){const d=addDays(end,-i),x=S.docs[dayKey(d)];if(!x)continue;const t=totals(x),h=(x.food||[]).length;
    L.push([d,x.weight??'',x.waist??'',h?r0(t.k):'',h?r0(t.p):'',h?r0(t.c):'',h?r0(t.f):'',x.steps??'',(x.cardio||[]).reduce((a,c)=>a+(+c.min||0),0)||'',x.water??'',Object.keys(x.supp||{}).filter(k=>x.supp[k]).map(k=>String((supps().find(s=>s.k===k)||{}).n||k).replace(/[|+]/g,' ')).join('+'),x.sleep??''].join('|'))}
  L.push('','訓練記錄：');
  workouts().filter(w=>w.date>=from).reverse().forEach(w=>L.push(`${w.date} ${w.name}：`+(w.ex||[]).map(e=>e.n+' '+e.sets.map(x=>(x.kg?(x.kg<0?'輔助'+r1(-x.kg):r1(x.kg))+'×':'')+r0(x.reps)).join('、')).join('；')));
  return L.join('\n');
}

/* ===== 訓練計劃 ===== */
function plans(){const s=st();let p=s.plans;if(!p||!p.length){p=clone(DEFPLANS);Object.entries(s.tpl||{}).forEach(([k,ex])=>{const d=p.find(x=>x.id===k);if(d&&ex&&ex.length)d.ex=ex})}return p}
function rot(){const s=st(),p=plans();return (s.rot&&s.rot.length?s.rot:DEFROT).filter(id=>p.some(x=>x.id===id))}
const planOf=id=>plans().find(p=>p.id===id);
const pname=id=>{const p=planOf(id);return p?p.name:id==='REST'?'休息':id};
function nextPlan(){const R=rot();if(!R.length)return (plans()[0]||{}).id;const w=workouts().find(x=>R.includes(x.tpl));return w?R[(R.indexOf(w.tpl)+1)%R.length]:R[0]}
const libOf=n=>{const L=LIB.find(x=>x.n===n);if(L)return L.k;return ILLOALIAS[n]||(LIB.find(x=>n.includes(x.n)||x.n.includes(n))||{}).k||null};
function lastPerf(n,ws){for(const w of ws){const e=(w.ex||[]).find(x=>x.n===n);if(e&&e.sets&&e.sets.length)return{date:w.date,sets:e.sets}}return null}
const e1=s=>s.kg>0&&s.reps>0?s.kg*(1+Math.min(s.reps,15)/30):0;
const restTxt=s=>s>=120?r1(s/60)+' 分':s+' 秒';
const r25=x=>Math.round(x/2.5)*2.5;
function sugg(e,lp,s){
  if(!lp)return{kg:()=>s.startKg[e.n]??(e.bw?0:''),reps:()=>e.r[1],hint:s.pb[e.n]?`由 ${s.startKg[e.n]} kg 開始，每組達 ${e.r[1]} 下便加 ${e.inc} kg（PB ${s.pb[e.n]} kg）`:''};
  const top=lp.sets.slice(0,e.s),allTop=top.length>=e.s&&top.every(x=>x.reps>=e.r[1]),maxKg=Math.max(...lp.sets.map(x=>+x.kg||0));
  const at=j=>lp.sets[j]||lp.sets[lp.sets.length-1];
  const assisted=lp.sets.every(x=>(+x.kg||0)<0);
  if(assisted){const mn=Math.min(...lp.sets.map(x=>+x.kg)),nx=Math.min(0,mn+(e.inc||2.5));
    return{kg:j=>allTop?nx:at(j).kg,reps:j=>allTop?e.r[0]:at(j).reps,hint:allTop?(nx===0?`上次每組均達 ${e.r[1]} 下，今次試不用輔助`:`上次每組均達 ${e.r[1]} 下，輔助減至 ${-nx} kg`):`維持輔助 ${-mn} kg，每組爭取多 1 下`}}
  let hint;
  if(allTop&&maxKg>0&&e.inc)hint=`上次每組均達 ${e.r[1]} 下，今次試 ${r1(maxKg+e.inc)} kg`;
  else if(allTop)hint='上次每組均達上限，今次每組多做 1 下';
  else if(top.filter(x=>x.reps<e.r[0]).length>=2)hint=`上次有組數少於 ${e.r[0]} 下，維持重量`;
  else hint='維持重量，每組爭取多 1 下';
  if(s.pb[e.n])hint+=` · PB ${s.pb[e.n]} kg`;
  return{kg:j=>allTop&&maxKg>0&&e.inc?r1(maxKg+e.inc):at(j).kg,reps:j=>allTop?(maxKg>0&&e.inc?e.r[0]:at(j).reps+1):at(j).reps,hint};
}
function kgTxt(e,kg){kg=kg===''||kg==null?null:+kg;if(e.bw&&!(kg>0))return kg<0?`輔助 ${-kg} kg`:'自身體重';if(kg==null)return '—';return (e.per?'每邊 ':'')+r1(kg)+' kg'}
function startWorkout(id){
  if(S.draft){go('train');toast('已有一課進行中');return}
  const p=planOf(id);if(!p)return;
  S.draft={id:uid(),tpl:id,name:p.name+'日',date:S.sel,ts:Date.now(),note:'',ex:p.ex.map(e=>Object.assign(clone(e),{sets:Array.from({length:e.s},()=>({kg:'',reps:'',ok:false}))}))};
  saveDraft();go('train');
}
function savePlans(p,extra={}){return saveSt(Object.assign({plans:p},extra))}

/* ===== 消耗估算 ===== */
function burn(dd,d){const s=st(),W=series('weight');const kg=(W.length?W[W.length-1].v:(s.body&&s.body.w))||70;
  let k=(dd.cardio||[]).reduce((a,c)=>{const met=(CARDIO.find(x=>x[0]===c.t)||[0,5])[1];return a+met*kg*(+c.min||0)/60},0);
  workouts().filter(w=>w.date===d).forEach(w=>{const mins=w.dur||Math.min(90,Math.max(30,(w.ex||[]).reduce((a,e)=>a+e.sets.length,0)*2.5));k+=5*kg*mins/60});
  return r0(k)}

/* ===== 目標計算（Mifflin-St Jeor） ===== */
function calcTargets(b){
  const bmr=10*b.w+6.25*b.h-5*b.age+(b.sex==='f'?-161:5),tdee=bmr*(+b.act||1.45);
  const def={slow:330,std:500,fast:660}[b.speed||'std'];
  const k=Math.max(b.sex==='f'?1300:1500,Math.round((tdee-def)/50)*50);
  const p=Math.round(b.w*2/5)*5,f=Math.round(Math.max(0.8*b.w,k*0.25/9)/5)*5,c=Math.max(50,Math.round((k-p*4-f*9)/4/5)*5);
  return{k,p,c,f,tdee:Math.round(tdee),water:Math.round(b.w*35/250)*250};
}

/* ===== 調整建議（兩星期比較） ===== */
function advice(){
  const W=series('weight'),end=todayISO();
  if(W.length<2)return{c:'',t:'先連續記錄兩星期',b:'每天早上量體重，每星期量一次腰圍。滿兩星期後顯示建議。'};
  const win=(a,b)=>W.filter(x=>x.d>=addDays(end,-b)&&x.d<=addDays(end,-a)).map(x=>x.v);
  const now=win(0,6),prev=win(14,20);
  if(now.length<3||prev.length<3)return{c:'',t:'數據未夠兩星期',b:`最近 7 天及兩星期前的 7 天各需最少 3 次體重記錄（現有 ${now.length}／${prev.length} 次）。`};
  const rate=(mean(now)-mean(prev))/2,loss=-rate;
  const Wa=series('waist'),wl=Wa.filter(x=>x.d>=addDays(end,-10)).pop(),we=Wa.filter(x=>x.d<=addDays(end,-12)&&x.d>=addDays(end,-28)).pop();
  const wd=wl&&we?wl.v-we.v:null;
  const meta=`兩星期平均每週${rate<=0?'減':'增'} ${r1(Math.abs(rate))} kg${wd!==null?`，腰圍${wd<=0?'少':'多'}了 ${r1(Math.abs(wd))} cm`:''}。`;
  if(loss>0.8)return{c:'bad',t:'減得太快',b:meta+'每天增加 150–200 kcal，以保留肌肉。'};
  if(loss>0.5)return{c:'',t:'略快，可以接受',b:meta+'留意力量；主要動作重量下降的話，每天加 100–150 kcal。'};
  if(loss>=0.3)return{c:'ok',t:'進度理想',b:meta+'維持原方案。'};
  if(loss>=0.15)return{c:'',t:'進度稍慢',b:meta+'可維持；想加快可每天多走 2,000 步。'};
  if(wd!==null&&wd<=-0.5)return{c:'ok',t:'體重未變，腰圍縮小',b:meta+'維持原方案，可能是減脂同時增肌。'};
  return{c:'bad',t:rate>0.15?'體重上升':'停滯了兩星期',b:meta+'先確認記錄完整；如無遺漏，每天減 100–150 kcal 或增加活動量。'};
}
/* ===== 吉祥物 ===== */
const MASCOTS={
rice:'<svg width="76" height="76" viewBox="0 0 72 72" aria-hidden="true"><path d="M36 10c6 0 26 30 26 40 0 8-6 12-26 12S10 58 10 50c0-10 20-40 26-40z" fill="#F7F4EE" stroke="rgba(0,0,0,.14)" stroke-width="1.5"/><rect x="25" y="47" width="22" height="15" rx="3" fill="#2B2F3A"/><circle cx="29" cy="37" r="2.6" fill="#2B2F3A"/><circle cx="43" cy="37" r="2.6" fill="#2B2F3A"/><ellipse cx="24" cy="42" rx="3.4" ry="2.2" fill="#FF9FA0"/><ellipse cx="48" cy="42" rx="3.4" ry="2.2" fill="#FF9FA0"/><path d="M33 40.5q3 2.6 6 0" fill="none" stroke="#2B2F3A" stroke-width="1.6" stroke-linecap="round"/></svg>',
drop:'<svg width="76" height="76" viewBox="0 0 72 72" aria-hidden="true"><path d="M36 8s22 24 22 38a22 22 0 0 1-44 0C14 32 36 8 36 8z" fill="#8FD3FF"/><ellipse cx="25" cy="38" rx="3" ry="6" fill="#fff" opacity=".6" transform="rotate(20 25 38)"/><circle cx="30" cy="46" r="2.6" fill="#16324A"/><circle cx="42" cy="46" r="2.6" fill="#16324A"/><ellipse cx="25" cy="51" rx="3.2" ry="2" fill="#FF9FA0"/><ellipse cx="47" cy="51" rx="3.2" ry="2" fill="#FF9FA0"/><path d="M33 50q3 2.6 6 0" fill="none" stroke="#16324A" stroke-width="1.6" stroke-linecap="round"/></svg>',
flame:'<svg width="76" height="76" viewBox="0 0 72 72" aria-hidden="true"><path d="M36 6c4 10 20 17 20 34a20 20 0 0 1-40 0c0-8 5-13 9-16 0 6 4 9 7 9-1-10 0-19 4-27z" fill="#FF9F5A"/><path d="M36 34c2 5 9 8 9 15a9 9 0 0 1-18 0c0-6 5-9 9-15z" fill="#FFD29A"/><circle cx="31" cy="45" r="2.6" fill="#3A1C0A"/><circle cx="41" cy="45" r="2.6" fill="#3A1C0A"/><ellipse cx="26" cy="50" rx="3.2" ry="2" fill="#FF7B7B"/><ellipse cx="46" cy="50" rx="3.2" ry="2" fill="#FF7B7B"/><path d="M33.5 49q2.5 2.4 5 0" fill="none" stroke="#3A1C0A" stroke-width="1.6" stroke-linecap="round"/></svg>'};
const MORDER=['rice','drop','flame','custom'];
function mascotHTML(){
  if(!UI.showMascot)return '';
  let m=UI.mascot;const img=m==='custom'?lsGet('mw-mascot-img'):null;
  if(m==='custom'&&!img)m='rice';
  const inner=m==='custom'?`<img src="${esc(img)}" alt="">`:MASCOTS[m]||MASCOTS.rice;
  return `<button class="mascot" data-a="mascot" aria-label="換一隻吉祥物"><span class="m">${inner}</span><span class="sh"></span></button>`;
}

/* ===== 共用 ===== */
function topBar(){const d=S.sel,t=todayISO();
  const me=S.mode==='cloud'&&S.prof?S.prof:{name:'',col:'#FF9F5A'};
  return `<div class="top"><div class="datebtn"><button data-a="day" data-n="-1" aria-label="前一日">${ic('left',20)}</button><b>${d===t?'今天 · ':''}${fmtDate(d)}</b>${d<t?`<button data-a="day" data-n="1" aria-label="後一日">${ic('right',20)}</button>`:''}</div>
<button class="ib" data-a="settings" aria-label="設定" style="${me.name?`background:${esc(me.col)};color:#140C06;font-weight:700`:''}">${me.name?esc(me.name[0]):ic('person',20)}</button></div>`}
function macroCard(t,T){
  const M=[['carb','碳水','c'],['protein','蛋白質','p'],['fat','脂肪','f']];
  return `<div class="card g3">${M.map(([k,l,f])=>`<div class="macro"><span style="color:var(--${k})" role="img" aria-label="${l}">${ic(k,22,1.6)}</span><div class="v">${r0(t[f])}<small> /${T[f]}g</small></div><div class="bar"><i style="width:${Math.min(100,t[f]/T[f]*100)}%;background:var(--${k})"></i></div></div>`).join('')}</div>`}

/* ===== 今日 ===== */
function vToday(){
  const d=S.sel,dd=day(d),t=totals(dd),s=st(),T=s.targets,rem=T.k-t.k,pct=Math.min(1,t.k/T.k);
  const C=2*Math.PI*90;
  const W=series('weight'),wToday=dd.weight,lastW=W.length?W[W.length-1]:null,avg=lastW?rollAvg(W,lastW.d):null;
  const wk=W.filter(x=>x.d<=addDays(todayISO(),-7)).pop(),delta=avg&&wk?r1(avg-rollAvg(W,wk.d)):null;
  const spark=(()=>{const pts=W.slice(-14);if(pts.length<2)return '';const lo=Math.min(...pts.map(p=>p.v)),hi=Math.max(...pts.map(p=>p.v)),sp=hi-lo||1;
    return `<svg width="100%" height="24" viewBox="0 0 140 24" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts.map((p,i)=>`${(i/(pts.length-1)*136+2).toFixed(1)},${(3+(hi-p.v)/sp*18).toFixed(1)}`).join(' ')}" fill="none" stroke="rgba(var(--ink),.45)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`})();
  const cups=Math.max(4,Math.min(12,Math.round(s.water/250))),wml=dd.water||0,filled=Math.round(wml/250);
  const mealsHTML=MEALS.map(([m,l,icn])=>{const it=(dd.food||[]).filter(x=>x.m===m),k=totals({food:it}).k;
    return `<button class="meal ${it.length?'':'empty'}" data-a="meal" data-m="${m}" aria-label="${l}"><span class="c">${ic(icn,22,1.6)}</span><span>${it.length?fmtN(k):ic('plus',14,2)}</span></button>`}).join('');
  const bk=burn(dd,d),steps=dd.steps,SL=supps(),suppN=SL.filter(x=>(dd.supp||{})[x.k]).length,showS=suppOn();
  return `${topBar()}
${S.migrate?`<div class="banner">${ic('upload',20)}<div style="flex:1"><b>此裝置有 ${S.migrate.n} 項舊記錄</b><p class="sm mute">搬到雲端後，換手機或在電腦也能看到。</p><button class="btn pri sm" style="margin-top:8px" data-a="migrate">搬到雲端</button></div></div>`:''}
${S.mode==='cloud'&&S.cloudLoaded.settings&&!S.docs.settings&&!S.migrate?`<div class="banner">${ic('flame',20)}<div style="flex:1"><b>先設定你的每日目標</b><p class="sm mute">輸入身高、體重和活動量，App 會計算熱量和營養。</p><button class="btn pri sm" style="margin-top:8px" data-a="settings">設定目標</button></div></div>`:''}
<div class="hero ${rem<0?'over':''}">
<svg class="ring" width="210" height="210" viewBox="0 0 210 210" aria-hidden="true"><circle cx="105" cy="105" r="90" fill="none" stroke="rgba(var(--ink),.08)" stroke-width="14"/><circle cx="105" cy="105" r="90" fill="none" stroke="${rem<0?'var(--bad)':'var(--acc)'}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${(pct*C).toFixed(1)} ${C.toFixed(1)}"/></svg>
<div class="mid"><span style="color:${rem<0?'var(--bad)':'var(--acc)'}">${ic('flame',22,1.8)}</span><span class="big">${rem<0?'+':''}${fmtN(Math.abs(rem))}</span><span class="tiny mute">${fmtN(t.k)} / ${fmtN(T.k)} kcal</span></div>
${mascotHTML()}</div>
<div class="stack">
${macroCard(t,T)}
<div class="g2">
<div class="card tile"><div class="between"><span style="color:var(--water)" role="img" aria-label="飲水">${ic('water',22,1.6)}</span><button class="ib sm" data-a="water" data-n="-250" aria-label="減一杯">${ic('minus',16,2)}</button></div>
<div class="cups">${Array.from({length:cups},(_,i)=>`<i class="${i<filled?'on':''}" data-a="cup" data-i="${i}" role="button" aria-label="${(i+1)*250} ml"></i>`).join('')}</div>
<div class="macro"><div class="v">${r1(wml/1000)}<small> /${r1(s.water/1000)} L</small></div></div></div>
<button class="card tile" data-a="body" aria-label="體重"><span>${ic('scale',22,1.6)}</span>${spark||'<span class="tiny mute">—</span>'}
<div class="macro"><div class="v">${typeof wToday==='number'?r1(wToday).toFixed(1):lastW?`<span class="mute">${r1(lastW.v).toFixed(1)}</span>`:'—'}<small> kg${delta!=null?` ${delta<=0?'−':'+'}${Math.abs(delta)}`:''}</small></div></div></button>
</div>
<div class="card"><div class="meals">${mealsHTML}</div></div>
<div class="card ${showS?'g4':'g3'}" style="text-align:center">
<button data-a="steps" class="stack" style="gap:4px;align-items:center"><span>${ic('steps',22,1.6)}</span><b class="num">${steps!=null?fmtN(steps):'—'}</b><span class="tiny mute">/${fmtN(s.steps)}</span></button>
<button data-a="cardio" class="stack" style="gap:4px;align-items:center"><span style="color:var(--acc)">${ic('run',22,1.6)}</span><b class="num">${bk||'—'}</b><span class="tiny mute">kcal</span></button>
<button data-a="sleep" class="stack" style="gap:4px;align-items:center" aria-label="睡眠"><span>${ic('bed',22,1.6)}</span><b class="num">${typeof dd.sleep==='number'?r1(dd.sleep):'—'}</b><span class="tiny mute">小時</span></button>
${showS?`<button data-a="supp" class="stack" style="gap:4px;align-items:center" aria-label="補充劑"><span>${ic('pill',22,1.6)}</span><b class="num">${suppN}/${SL.length}</b><span class="tiny mute">&nbsp;</span></button>`:''}
</div>
${trainCard(d)}
<button class="card between" data-a="recipes" style="text-align:left"><span class="row"><span style="color:var(--acc)">${ic('sparkle',22,1.6)}</span><span><b>推薦下一餐</b><span class="tiny mute" style="display:block">尚餘 ${fmtN(Math.max(0,rem))} kcal · 蛋白質 ${r0(Math.max(0,T.p-t.p))} g</span></span></span>${ic('right',18)}</button>
</div>`;
}
function trainCard(d){
  if(S.draft)return `<button class="card between" data-a="tab" data-t="train" style="text-align:left"><span class="row">${ic('dumbbell',22)}<span><b>${esc(S.draft.name)}</b><span class="tiny mute" style="display:block">進行中</span></span></span><span class="ib on">${ic('play',18,2)}</span></button>`;
  const done=workouts().filter(w=>w.date===d);
  if(done.length)return `<div class="card between"><span class="row">${ic('dumbbell',22)}<span><b>${done.map(w=>esc(w.name)).join('、')}</b><span class="tiny mute" style="display:block">${done.reduce((a,w)=>a+(w.ex||[]).reduce((b,e)=>b+e.sets.length,0),0)} 組</span></span></span><span class="ib on" aria-label="已完成">${ic('check',18,2.2)}</span></div>`;
  const dd=day(d),id=dd.plan||nextPlan();
  if(id==='REST')return `<button class="card between" data-a="tab" data-t="train" style="text-align:left"><span class="row">${ic('moon',22)}<b>休息日</b></span>${ic('right',18)}</button>`;
  const p=planOf(id);if(!p)return '';
  return `<div class="card between"><button class="row" data-a="tab" data-t="train" style="text-align:left">${ic('dumbbell',22)}<span><b>${esc(p.name)}日</b><span class="tiny mute" style="display:block">${p.ex.length} 個動作</span></span></button><button class="ib on" data-a="start" data-id="${esc(id)}" aria-label="開始訓練">${ic('play',18,2)}</button></div>`;
}
/* ===== 底部面板 ===== */
const sheet=$('#sheet');let SH={};
function showSheet(html,full){sheet.innerHTML=`<div class="bg" data-a="close"></div><div class="in ${full?'full':''}" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;sheet.classList.add('show');document.body.style.overflow='hidden'}
function closeSheet(){if(SH.ctl)SH.ctl.abort();(SH.urls||[]).forEach(u=>URL.revokeObjectURL(u));sheet.classList.remove('show');sheet.innerHTML='';document.body.style.overflow='';SH={};render()}
const shHead=(t,extra='')=>`<div class="sh-h"><b>${t}</b><span class="row">${extra}<button class="ib sm" data-a="close" aria-label="關閉">${ic('x',18,2)}</button></span></div>`;

/* --- 一餐 --- */
function openMeal(m){SH={mode:'meal',meal:m};renderMeal()}
const myPhotos=(d,m)=>S.mode==='cloud'&&S.uid?(S.matePhotos[S.uid]||[]).filter(p=>p.date===d&&p.m===m):[];
function renderMeal(){const m=SH.meal,dd=day(S.sel),it=(dd.food||[]).filter(x=>x.m===m),t=totals({food:it}),ph=myPhotos(S.sel,m);const [,l,icn]=MEALS.find(x=>x[0]===m);
  showSheet(shHead(`<span class="row">${ic(icn,22)}${l}</span>`)+`<div class="sh-b">
<div class="between"><span class="num" style="font-size:28px">${fmtN(t.k)}<small class="mute" style="font-size:13px"> kcal</small></span><span class="row sm mute"><span style="color:var(--protein)">${ic('protein',16)}</span>${r0(t.p)}g <span style="color:var(--carb)">${ic('carb',16)}</span>${r0(t.c)}g <span style="color:var(--fat)">${ic('fat',16)}</span>${r0(t.f)}g</span></div>
<div class="list">${it.length?it.map(x=>`<div class="li"><button class="t" data-a="editf" data-id="${esc(x.id)}" aria-label="修改 ${esc(x.n)}"><b>${esc(x.n)}</b><small>${fq(x.q)} × ${esc(x.u)}</small></button><span class="k">${r0(x.k*x.q)}</span><button class="ib sm" data-a="fdelq" data-id="${esc(x.id)}" aria-label="刪除 ${esc(x.n)}">${ic('trash',16)}</button></div>`).join(''):'<p class="empty">未有記錄。按「加食物」手動輸入，或拍照。</p>'}</div>
${ph.length?`<div class="stack" style="gap:8px"><span class="tiny mute">已分享給小隊的相片</span><div class="photo-prev">${ph.map(p=>`<span class="phx"><img src="${esc(String(p.img).startsWith('data:image/')?p.img:'')}" alt="相片"><button class="ib sm" data-a="phdel" data-id="${esc(p.id)}" aria-label="刪除相片">${ic('trash',16)}</button></span>`).join('')}</div></div>`:''}
<div class="g2"><button class="btn pri" data-a="addfood">${ic('plus',18,2)}加食物</button><button class="btn" data-a="photo" data-m="${m}">${ic('camera',18)}拍照</button></div>
<div class="row" style="flex-wrap:wrap;gap:8px"><button class="btn sm" data-a="copyy">${ic('copy',16)}複製昨天</button>${it.length?`<button class="btn sm" data-a="combo">存為組合</button>`:''}<button class="btn sm" data-a="import">匯入碼</button>${it.length||ph.length?`<button class="btn sm danger" data-a="mclear">${ic('trash',16)}清空這餐</button>`:''}</div>
</div>`)}

/* --- 加食物 --- */
function openAdd(){SH.mode='add';SH.cat=recentFoods().length?'recent':'known';SH.q='';SH.pick=null;SH.qty=1;
  showSheet(shHead('加到'+MEALN[SH.meal])+`<div class="sh-b" style="padding-bottom:6px;flex:none"><div class="fld">${ic('search',18)}<input id="fsearch" type="search" placeholder="搜尋食物" autocomplete="off"></div><div class="chips" id="fchips"></div></div><div class="sh-b" id="flist"></div><div class="pick" id="fpick" hidden></div>`,true);renderList()}
function renderList(){
  $('#fchips').innerHTML=FOODCATS.map(([k,l])=>`<button class="chip ${!SH.q&&SH.cat===k?'on':''}" data-a="cat" data-c="${k}">${l}</button>`).join('');
  const q=SH.q.toLowerCase(),seen=new Set();
  const list=allFoods().filter(f=>q?f.n.toLowerCase().includes(q):f.cat===SH.cat).filter(f=>{if(!q)return true;const k=f.n+'|'+f.u;if(seen.has(k))return false;seen.add(k);return true}).slice(0,150);
  $('#flist').innerHTML=`<div class="list">${list.length?list.map(f=>`<button class="li" data-a="pick" data-id="${esc(f.id)}"><span class="t"><b>${esc(f.n)}</b><small>${esc(f.u)}${f.note?' · '+esc(f.note):''}</small></span><span class="k">${r0(f.k)}<small class="mute"> kcal</small></span></button>`).join(''):`<p class="empty">${SH.cat==='mine'&&!q?'未有自訂食物或組合':'找不到'}</p>`}</div><button class="btn wide" data-a="custom">${ic('plus',18,2)}自訂食物${q?`「${esc(SH.q)}」`:''}</button>`;
}
function curFood(){return SH.mode==='edit'?SH.item:allFoods().find(f=>f.id===SH.pick)}
function pickHTML(f,btn){const q=SH.qty;return `<div class="between"><b>${esc(f.n)}</b><span class="sm mute">${esc(f.u)}</span></div>
<div class="qty"><button class="q" data-a="qm" aria-label="減">−</button><input id="qin" inputmode="decimal" value="${q}" aria-label="份數"><button class="q" data-a="qp" aria-label="加">＋</button>${[0.5,1,1.5,2].map(v=>`<button class="chip" data-a="qset" data-v="${v}">${fq(v)}</button>`).join('')}</div>
<div class="sm" id="pv"></div>${btn}`}
function renderPV(f){const q=SH.qty;const e=$('#pv');if(e)e.innerHTML=`<b class="num" style="font-size:20px">${r0(f.k*q)}</b> kcal · 蛋白質 ${r1(f.p*q)} g · 碳水 ${r1(f.c*q)} g · 脂肪 ${r1(f.f*q)} g`}
function openEdit(id){const dd=day(S.sel),it=(dd.food||[]).find(x=>x.id===id);if(!it)return;SH={mode:'edit',meal:it.m,item:it,qty:+it.q};
  showSheet(shHead('修改份量')+`<div class="pick" style="border-top:0">${pickHTML(it,`<div class="g2"><button class="btn pri" data-a="upd">更新</button><button class="btn danger" data-a="fdel">${ic('trash',18)}刪除</button></div>`)}</div>`);renderPV(it)}
function openCustom(){const pre=SH.q||'';SH.mode='custom';SH.per='serv';$('#fpick').hidden=true;
  $('#flist').innerHTML=`<form id="cform" class="stack">
<div class="seg"><button type="button" class="on" data-a="per" data-v="serv">按每份</button><button type="button" data-a="per" data-v="100">按每 100 g／ml</button></div>
<label class="lb">名稱<span class="fld"><input name="n" required value="${esc(pre)}"></span></label>
<label class="lb" id="ulab">每份份量<span class="fld"><input name="u" required placeholder="例如：1包、1碗"></span></label>
<label class="lb" id="glab" hidden>實際份量<span class="fld r"><input name="g" inputmode="decimal" placeholder="250"><span>g／ml</span></span></label>
<div class="g4"><label class="lb">kcal<span class="fld"><input name="k" inputmode="decimal" required></span></label><label class="lb">蛋白質<span class="fld"><input name="p" inputmode="decimal" value="0"></span></label><label class="lb">碳水<span class="fld"><input name="c" inputmode="decimal" value="0"></span></label><label class="lb">脂肪<span class="fld"><input name="f" inputmode="decimal" value="0"></span></label></div>
<label class="row sm"><input type="checkbox" name="keep" checked style="width:20px;height:20px;accent-color:var(--acc)"> 儲存到「自訂」</label>
<button class="btn pri wide">加入${MEALN[SH.meal]}</button></form>`}

/* --- 拍照／AI --- */
function openPhoto(m){SH={mode:'photo',meal:m||guessMeal(),blobs:[],urls:[],res:null,busy:false,ctl:null,note:'',share:true};
  showSheet(shHead(`<span class="row">${ic('camera',22)}拍照記錄</span>`)+`<div class="sh-b" id="phb"></div>`,true);renderPhoto()}
function renderPhoto(){const b=$('#phb');if(!b)return;
  const seg=MEALS.map(([k,l,icn])=>`<button class="${k===SH.meal?'on':''}" data-a="phmeal" data-m="${k}" aria-label="${l}">${ic(icn,20)}</button>`).join('');
  let out='';
  if(SH.busy)out=`<div class="banner"><span class="ai-spin"></span><div style="flex:1">AI 分析中…</div><button class="btn sm" data-a="phstop">停止</button></div>`;
  else if(SH.err)out=`<div class="banner bad-t">${esc(SH.err)}</div>`;
  if(SH.res){const its=SH.res.items,on=its.filter(x=>x.on),t=totals({food:on});
    out+=its.length?`<div>${its.map((x,i)=>`<div class="prow ${x.on?'':'off'}"><input type="checkbox" data-pon="${i}" ${x.on?'checked':''} aria-label="包括${esc(x.n)}"><span><b class="sm">${esc(x.n)}</b><small class="tiny mute" style="display:block">${esc(x.u)} · ${r0(x.k)} kcal</small></span><input class="pq" data-pq="${i}" inputmode="decimal" value="${x.q}" aria-label="份數"><span class="k num" style="text-align:right">${r0(x.k*x.q)}</span></div>`).join('')}</div>
${SH.res.comment?`<p class="sm mute">${esc(SH.res.comment)}</p>`:''}
<div class="between"><span class="num" style="font-size:24px">${r0(t.k)}<small class="mute" style="font-size:13px"> kcal</small></span><span class="sm mute">P ${r0(t.p)} · C ${r0(t.c)} · F ${r0(t.f)}</span></div>
${S.mode==='cloud'&&S.team&&SH.blobs.length?`<label class="row sm"><input type="checkbox" id="phshare" ${SH.share?'checked':''} style="width:20px;height:20px;accent-color:var(--acc)"> 相片分享給小隊</label>`:''}
<button class="btn pri wide" data-a="phadd" ${on.length?'':'disabled'}>${ic('check',18,2.2)}加入${MEALN[SH.meal]}</button>`
    :`<p class="empty">${esc(SH.res.comment||'未能辨認食物')}</p>`}
  const hasKey=!!aiKey();
  b.innerHTML=`<label class="drop">${SH.urls.length?`<span class="photo-prev">${SH.urls.map(u=>`<img src="${esc(u)}" alt="">`).join('')}</span>`:`${ic('camera',32,1.5)}<span class="sm mute">拍照或選擇相片</span>`}<input type="file" id="phfile" accept="image/*" multiple aria-label="選擇相片"></label>
<div class="seg">${seg}</div>
<div class="fld">${ic('pencil',18)}<input id="phnote" placeholder="補充，例如：飯吃了一半" value="${esc(SH.note)}"></div>
${SH.res||SH.busy?'':`<button class="btn sm" data-a="phmanual" style="align-self:center">${ic('search',16)}改為手動輸入</button>`}
${hasKey?`<button class="btn wide" data-a="phgo" ${(SH.blobs.length||SH.note)&&!SH.busy?'':'disabled'}>${ic('sparkle',18)}AI 分析</button>`:`<div class="banner">${ic('sparkle',20)}<div style="flex:1"><b>未設定 DeepSeek 金鑰</b><p class="sm mute">到設定填寫後，即可用 AI 估算熱量。也可以把相片傳給 Claude，再用匯入碼加入。</p><button class="btn sm" style="margin-top:8px" data-a="settings">打開設定</button></div></div>`}
${out}`;
}
async function runPhoto(){SH.busy=true;SH.err='';SH.res=null;renderPhoto();SH.ctl=new AbortController();
  try{SH.res=await aiFood(SH.blobs,SH.note,SH.ctl.signal)}catch(e){console.warn(e);SH.err=aiErr(e)}
  SH.busy=false;SH.ctl=null;if(SH.mode==='photo')renderPhoto()}
async function addPhoto(){const on=SH.res.items.filter(x=>x.on&&x.q>0);if(!on.length)return;
  const items=on.map(x=>toItem(x,x.q,SH.meal));await addItems(items);
  if(S.mode==='cloud'&&SH.blobs.length&&SH.share){try{const small=await toJpeg(SH.blobs[0],560,.6);const url=await blobURL(small);if(url.length<700000)save('p'+uid(),{date:S.sel,m:SH.meal,img:url,ts:Date.now()})}catch(e){console.warn(e)}}
  toast(`已加入 ${on.length} 項`);closeSheet()}

/* --- 匯入碼 --- */
function openImport(){SH={mode:'import'};showSheet(shHead('匯入 Claude 分析結果')+`<div class="sh-b"><p class="sm mute">把 Claude 回覆的匯入碼整段貼上。</p><textarea class="ta" id="imptxt" placeholder='{"myworkout":1,"add":[…]}'></textarea><button class="btn pri wide" data-a="doimport">${ic('download',18)}匯入</button></div>`)}

/* --- 體重／腰圍 --- */
function openBody(){const dd=day(S.sel);SH={mode:'body'};showSheet(shHead(`<span class="row">${ic('scale',22)}${fmtDate(S.sel)}</span>`)+`<div class="sh-b"><form id="bodyf" class="stack">
<label class="lb">晨重<span class="fld r"><input name="weight" inputmode="decimal" value="${dd.weight??''}" placeholder="例如 79.6"><span>kg</span></span></label>
<label class="lb">腰圍（每週一次，肚臍水平）<span class="fld r"><input name="waist" inputmode="decimal" value="${dd.waist??''}"><span>cm</span></span></label>
<p class="tiny mute">起床如廁後、早餐前量度。</p><button class="btn pri wide">${ic('check',18,2.2)}儲存</button>${dd.weight!=null||dd.waist!=null?`<button type="button" class="btn danger wide" data-a="bdel">${ic('trash',18)}刪除這天的記錄</button>`:''}</form></div>`)}
function openSteps(){const dd=day(S.sel);SH={mode:'steps'};showSheet(shHead(`<span class="row">${ic('steps',22)}步數</span>`)+`<div class="sh-b"><form id="stepf" class="stack"><span class="fld r"><input name="steps" inputmode="numeric" value="${dd.steps??''}" placeholder="${st().steps}" aria-label="步數"><span>步</span></span><button class="btn pri wide">${ic('check',18,2.2)}儲存</button>${dd.steps!=null?`<button type="button" class="btn danger wide" data-a="sdel">${ic('trash',18)}刪除這天的步數</button>`:''}</form></div>`)}
function openCardio(){const dd=day(S.sel);SH={mode:'cardio'};
  showSheet(shHead(`<span class="row">${ic('run',22)}運動消耗</span>`)+`<div class="sh-b">
<div class="list">${(dd.cardio||[]).length?dd.cardio.map((c,i)=>`<div class="li"><span class="t"><b>${esc(c.t)}</b><small>${r0(c.min)} 分鐘${c.note?' · '+esc(c.note):''}</small></span><button class="ib sm" data-a="cdel" data-i="${i}" aria-label="刪除">${ic('trash',16)}</button></div>`).join(''):'<p class="empty">未有有氧記錄</p>'}</div>
<form id="cardiof" class="stack"><div class="chips">${CARDIO.map(([n],i)=>`<button type="button" class="chip ${i===0?'on':''}" data-a="ctype" data-v="${esc(n)}">${esc(n)}</button>`).join('')}</div><input type="hidden" name="t" value="${esc(CARDIO[0][0])}">
<div class="g2"><span class="fld r"><input name="m" inputmode="numeric" placeholder="30" aria-label="分鐘"><span>分鐘</span></span><span class="fld"><input name="nt" placeholder="備註" aria-label="備註"></span></div>
<button class="btn pri wide">${ic('plus',18,2)}記錄</button></form>
<p class="tiny mute">消耗按體重和運動類型估算，重訓按訓練時間計算；只作參考，不會加到可吃熱量。</p></div>`)}
function openSleep(){const dd=day(S.sel);SH={mode:'sleep'};showSheet(shHead(`<span class="row">${ic('bed',22)}睡眠 · ${fmtDate(S.sel)}</span>`)+`<div class="sh-b"><form id="sleepf" class="stack">
<span class="fld r"><input name="h" inputmode="decimal" value="${dd.sleep??''}" placeholder="7.5" aria-label="睡眠時數"><span>小時</span></span>
<div class="chips">${[6,6.5,7,7.5,8,8.5,9].map(v=>`<button type="button" class="chip ${dd.sleep===v?'on':''}" data-a="slset" data-v="${v}">${v}</button>`).join('')}</div>
<p class="tiny mute">記錄前一晚睡了多久。一般建議成年人每晚睡 7 小時或以上。</p>
<button class="btn pri wide">${ic('check',18,2.2)}儲存</button>${typeof dd.sleep==='number'?`<button type="button" class="btn danger wide" data-a="sldel">${ic('trash',18)}刪除這天的睡眠</button>`:''}</form></div>`)}
function openGoal(){const s=st();SH={mode:'goal'};showSheet(shHead(`<span class="row">${ic('target',22)}目標體重</span>`)+`<div class="sh-b"><form id="goalf" class="stack">
<span class="fld r"><input name="g" inputmode="decimal" value="${s.goalW??''}" placeholder="例如 70" aria-label="目標體重"><span>kg</span></span>
<p class="tiny mute">App 會按最近四星期的體重走勢，推算大約幾時達標。</p>
<button class="btn pri wide">${ic('check',18,2.2)}儲存</button>${s.goalW!=null?`<button type="button" class="btn danger wide" data-a="goaldel">${ic('trash',18)}清除目標</button>`:''}</form></div>`)}
function openSupp(){const dd=day(S.sel);SH={mode:'supp'};const L=supps();
  showSheet(shHead(`<span class="row">${ic('pill',22)}補充劑</span>`)+`<div class="sh-b"><div class="list">${L.length?L.map(x=>`<div class="li"><button class="t" data-a="suppt" data-k="${esc(x.k)}" style="flex-direction:row;align-items:center;gap:12px"><b style="flex:1">${esc(x.n)}</b><span class="chk" style="${dd.supp&&dd.supp[x.k]?'background:var(--acc);color:var(--acc-ink)':''}">${ic('check',18,2.2)}</span></button><button class="ib sm" data-a="suppdel" data-k="${esc(x.k)}" aria-label="移除 ${esc(x.n)}">${ic('trash',16)}</button></div>`).join(''):'<p class="empty">未有補充劑</p>'}</div>
<form id="suppf" class="row"><span class="fld" style="flex:1"><input name="n" maxlength="30" placeholder="新增，例如：魚油 1 粒" aria-label="補充劑名稱"></span><button class="btn sm">${ic('plus',16,2)}加入</button></form>
<button class="btn wide" data-a="supphide">不需要補充劑，隱藏這一格</button>
<p class="tiny mute" style="text-align:center">隱藏後可在「設定 → 外觀」重新顯示。</p></div>`)}

/* --- 推薦菜譜 --- */
async function openRecipes(){const d=S.sel,t=totals(day(d)),T=st().targets,rem={k:Math.max(0,T.k-t.k),p:Math.max(0,T.p-t.p),c:Math.max(0,T.c-t.c),f:Math.max(0,T.f-t.f)};
  SH={mode:'recipes'};const head=shHead(`<span class="row">${ic('sparkle',22)}推薦下一餐</span>`);
  if(!aiKey()){showSheet(head+`<div class="sh-b"><div class="banner">${ic('sparkle',20)}<div style="flex:1">需要 DeepSeek 金鑰。<button class="btn sm" style="margin-top:8px" data-a="settings">打開設定</button></div></div></div>`);return}
  const cache=lsGet('mw-rec');
  const show=list=>showSheet(head+`<div class="sh-b">${list.length?list.map(r=>`<div class="card stack" style="gap:6px"><div class="between"><b>${esc(r.n)}</b><span class="num">${r0(r.k)}<small class="mute"> kcal</small></span></div><p class="sm mute">蛋白質 ${r0(r.p)} g · 碳水 ${r0(r.c)} g · 脂肪 ${r0(r.f)} g</p><p class="sm">${(r.ing||[]).map(esc).join('、')}</p><p class="sm mute">${esc(r.how||'')}</p></div>`).join(''):'<p class="empty">沒有結果</p>'}<button class="btn wide" data-a="recagain">${ic('sparkle',18)}換一批</button></div>`);
  if(cache&&cache.d===d&&cache.k===r0(rem.k)&&!SH.force){show(cache.list);return}
  showSheet(head+`<div class="sh-b"><div class="banner"><span class="ai-spin"></span>AI 正在構思…</div></div>`);
  try{const list=await aiRecipes(rem);lsSet('mw-rec',{d,k:r0(rem.k),list});if(SH.mode==='recipes')show(list)}catch(e){if(SH.mode==='recipes')showSheet(head+`<div class="sh-b"><div class="banner bad-t">${esc(aiErr(e))}</div></div>`)}
}
/* ===== 數據 ===== */
function lineSVG(pts,{w=320,h=110,avg,goal,yfmt=v=>v}={}){
  if(pts.length<2)return '<p class="empty">記錄兩次後顯示走勢</p>';
  const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]).concat(avg?avg.map(p=>p[1]):[]).concat(goal!=null?[goal]:[]);
  const x0=Math.min(...xs),x1=Math.max(...xs),lo=Math.min(...ys),hi=Math.max(...ys),pd=(hi-lo)*0.15||1,y0=lo-pd,y1=hi+pd;
  const L=30,R=6,T=6,B=16,X=x=>L+(x-x0)/((x1-x0)||1)*(w-L-R),Y=y=>T+(y1-y)/((y1-y0)||1)*(h-T-B);
  const pl=a=>a.map(p=>X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1)).join(' ');
  const ticks=[y0+pd,(y0+y1)/2,y1-pd];
  return `<div class="chart"><svg viewBox="0 0 ${w} ${h}" aria-hidden="true">
${ticks.map(t=>`<line x1="${L}" x2="${w-R}" y1="${Y(t)}" y2="${Y(t)}" stroke="rgba(var(--ink),.08)"/><text x="${L-4}" y="${Y(t)+3}" text-anchor="end">${yfmt(t)}</text>`).join('')}
${goal!=null?`<line x1="${L}" x2="${w-R}" y1="${Y(goal)}" y2="${Y(goal)}" stroke="var(--acc)" stroke-dasharray="4 4"/>`:''}
${avg?`<polyline points="${pl(pts)}" fill="none" stroke="rgba(var(--ink),.25)" stroke-width="1.4"/>${pts.map(p=>`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="2" fill="rgba(var(--ink),.35)"/>`).join('')}<polyline points="${pl(avg)}" fill="none" stroke="var(--fat)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`
:`<polyline points="${pl(pts)}" fill="none" stroke="var(--acc)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>${pts.map(p=>`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3" fill="var(--acc)"/>`).join('')}`}
<text x="${L}" y="${h-3}">${md(iso(new Date(x0*864e5)))}</text><text x="${w-R}" y="${h-3}" text-anchor="end">${md(iso(new Date(x1*864e5)))}</text></svg></div>`}
function vStats(){
  const R=S.range,end=todayISO(),from=addDays(end,-(R-1)),s=st(),T=s.targets;
  const W=series('weight').filter(x=>x.d>=from),Wall=series('weight');
  const avgNow=Wall.length?rollAvg(Wall,Wall[Wall.length-1].d):null,first=W[0];
  const wpts=W.map(p=>[dn(p.d),p.v]),apts=W.map(p=>[dn(p.d),rollAvg(Wall,p.d)]);
  const days=[];for(let i=R-1;i>=0;i--){const d=addDays(end,-i),x=S.docs[dayKey(d)];days.push({d,t:x&&(x.food||[]).length?totals(x):null})}
  const logged=days.filter(x=>x.t),avg=k=>mean(logged.map(x=>x.t[k]));
  const has=d=>{const x=S.docs[dayKey(d)];return !!(x&&(x.food||[]).length)};let streak=0;for(let i=has(end)?0:1;i<500&&has(addDays(end,-i));i++)streak++;
  const bars=days.slice(-Math.min(R,30));const bw=320,bh=110,maxK=Math.max(T.k*1.3,...bars.map(b=>b.t?b.t.k:0)),bwid=(bw-10)/bars.length;
  const barsSVG=`<div class="chart"><svg viewBox="0 0 ${bw} ${bh}" aria-hidden="true"><line x1="0" x2="${bw}" y1="${(bh-16)*(1-T.k/maxK)}" y2="${(bh-16)*(1-T.k/maxK)}" stroke="rgba(var(--ink),.35)" stroke-dasharray="4 4"/>
${bars.map((b,i)=>{const k=b.t?b.t.k:0,hh=(bh-16)*k/maxK,x=5+i*bwid+bwid*0.2,ww=Math.max(3,bwid*0.6),today=b.d===end;return `<rect x="${x.toFixed(1)}" y="${(bh-16-hh).toFixed(1)}" width="${ww.toFixed(1)}" height="${Math.max(0,hh).toFixed(1)}" rx="${Math.min(6,ww/2).toFixed(1)}" fill="${today?'var(--acc)':k>T.k*1.05?'var(--bad)':'rgba(var(--ink),.75)'}"/>`+(bars.length<=7?`<text x="${(x+ww/2).toFixed(1)}" y="${bh-3}" text-anchor="middle">${WK[parse(b.d).getDay()]}</text>`:'')}).join('')}</svg></div>`;
  // 目標體重
  const goal=s.goalW;let goalHTML='';
  {const recent=Wall.filter(x=>x.d>=addDays(end,-27));let slope=null;
    if(recent.length>=4&&dn(recent[recent.length-1].d)-dn(recent[0].d)>=10){const xs=recent.map(x=>dn(x.d)),ys=recent.map(x=>x.v),mx=mean(xs),my=mean(ys);let num=0,den=0;xs.forEach((x,i)=>{num+=(x-mx)*(ys[i]-my);den+=(x-mx)*(x-mx)});slope=den?num/den:null}
    if(goal!=null&&avgNow!=null){const need=goal-avgNow,start=Wall[0].v,prog=start!==goal?Math.max(0,Math.min(1,(start-avgNow)/(start-goal))):1;let eta;
      if(Math.abs(need)<0.3)eta='已經達到目標體重';
      else if(slope==null)eta='記錄多兩星期體重後，可推算達標日期';
      else if(Math.sign(slope)!==Math.sign(need)||Math.abs(slope)<0.005)eta=`最近四星期${need<0?'未見下降':'未見上升'}，暫時未能推算`;
      else{const dd_=Math.round(need/slope);eta=dd_>730?'按目前速度需要超過兩年':`按最近四星期每週 ${slope<0?'−':'+'}${r1(Math.abs(slope*7)).toFixed(1)} kg，約 ${(e=>e.slice(0,4)!==end.slice(0,4)?e.slice(0,4)+'年':'')(addDays(end,dd_))}${fmtDate(addDays(end,dd_))}達標`}
      goalHTML=`<button class="stack" data-a="goalset" style="gap:6px;text-align:left;width:100%"><div class="between"><span class="row sm">${ic('target',18)}目標 ${r1(goal).toFixed(1)} kg</span><span class="sm mute">${Math.abs(need)<0.3?'':(need<0?'尚差 ':'尚欠 ')+r1(Math.abs(need)).toFixed(1)+' kg'}</span></div><div class="bar"><i style="width:${(prog*100).toFixed(0)}%;background:var(--ok)"></i></div><span class="tiny mute">${eta}</span></button>`}
    else goalHTML=`<button class="btn sm" data-a="goalset" style="align-self:flex-start">${ic('target',16)}設定目標體重</button>`}
  // 睡眠
  const SL=days.map(x=>{const doc=S.docs[dayKey(x.d)];return {d:x.d,v:doc&&typeof doc.sleep==='number'?doc.sleep:null}}),slv=SL.filter(x=>x.v!=null),slAvg=slv.length?mean(slv.map(x=>x.v)):null;
  const sb=SL.slice(-Math.min(R,30)),sbw=(bw-10)/sb.length,sMax=10,sY=v=>(bh-16)*(1-Math.min(v,sMax)/sMax);
  const sleepSVG=slv.length?`<div class="chart"><svg viewBox="0 0 ${bw} ${bh}" aria-hidden="true"><line x1="0" x2="${bw}" y1="${sY(7)}" y2="${sY(7)}" stroke="rgba(var(--ink),.35)" stroke-dasharray="4 4"/>${sb.map((b,i)=>{if(b.v==null)return '';const x=5+i*sbw+sbw*0.2,ww=Math.max(3,sbw*0.6),y=sY(b.v);return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${ww.toFixed(1)}" height="${(bh-16-y).toFixed(1)}" rx="${Math.min(6,ww/2).toFixed(1)}" fill="${b.v<6?'var(--bad)':'var(--protein)'}"/>`+(sb.length<=7?`<text x="${(x+ww/2).toFixed(1)}" y="${bh-3}" text-anchor="middle">${WK[parse(b.d).getDay()]}</text>`:'')}).join('')}</svg></div>`:'<p class="empty">未有睡眠記錄</p>';
  // 進度相片
  ensurePg();const pg=pgList(),pgLast=pg[pg.length-1];
  const a=advice(),ws=workouts(),names=[...new Set(ws.flatMap(w=>(w.ex||[]).map(e=>e.n)))];
  if(!names.includes(S.prog)&&names.length)S.prog=names[0];
  let prog='';if(names.length){const pts=[],pb=s.pb[S.prog];let bw_=true;ws.forEach(w=>{const e=(w.ex||[]).find(x=>x.n===S.prog);if(e&&e.sets.some(x=>x.kg>0))bw_=false});
    ws.slice().reverse().forEach(w=>{const e=(w.ex||[]).find(x=>x.n===S.prog);if(!e||!e.sets.length)return;const v=bw_?Math.max(...e.sets.map(x=>+x.reps||0)):Math.max(...e.sets.map(e1));if(v>0)pts.push([dn(w.date),r1(v)])});
    prog=`<div class="card stack"><div class="between"><span class="row">${ic('trend',22)}<div class="fld" style="height:36px;padding:0 8px"><select id="progsel" aria-label="動作">${names.map(n=>`<option ${n===S.prog?'selected':''}>${esc(n)}</option>`).join('')}</select></div></span>${pb?`<span class="tag acc">PB ${pb} kg</span>`:''}</div>${lineSVG(pts,{goal:bw_?null:pb})}<p class="tiny mute">${bw_?'每課最多次數':'每課最佳估算 1RM＝重量 ×（1＋次數÷30）'}</p></div>`}
  return `<div class="top"><span role="img" aria-label="數據">${ic('chart',24)}</span><div class="seg" style="width:180px">${[7,30,90].map(r=>`<button class="${r===R?'on':''}" data-a="range" data-r="${r}">${r}</button>`).join('')}</div></div>
<div class="stack">
<div class="card stack"><div class="between"><span class="row">${ic('scale',22)}<span class="num" style="font-size:28px">${avgNow?r1(avgNow).toFixed(1):'—'}</span><span class="sm mute">kg</span></span>${first&&avgNow?`<span class="row sm" style="color:${avgNow-first.v<=0?'var(--ok)':'var(--bad)'}">${ic('trend',16)}${avgNow-first.v<=0?'−':'+'}${r1(Math.abs(avgNow-first.v))}</span>`:''}</div>${lineSVG(wpts,{avg:apts,yfmt:v=>r1(v)})}${goalHTML}</div>
<div class="card stack ${a.c}"><b>${esc(a.t)}</b><p class="sm mute">${esc(a.b)}</p></div>
<div class="card stack"><div class="between"><span class="row"><span style="color:var(--acc)">${ic('flame',22)}</span><span class="num" style="font-size:22px">${logged.length?fmtN(avg('k')):'—'}</span><span class="sm mute">kcal</span></span><span class="sm mute row"><span style="width:14px;border-top:1.5px dashed currentColor"></span>${fmtN(T.k)}</span></div>${barsSVG}</div>
<div class="g3">${[['carb','c'],['protein','p'],['fat','f']].map(([k,f])=>`<div class="card macro"><span style="color:var(--${k})">${ic(k,20)}</span><div class="v">${logged.length?r0(avg(f)):'—'}<small> g</small></div><div class="bar"><i style="width:${Math.min(100,avg(f)/T[f]*100)}%;background:var(--${k})"></i></div></div>`).join('')}</div>
<div class="card between"><span class="row">${ic('cal',22)}<span class="num" style="font-size:22px">${streak}</span><span class="sm mute">天連續記錄</span></span><span class="row" style="gap:5px">${Array.from({length:7},(_,i)=>{const x=S.docs[dayKey(addDays(end,i-6))];return `<i class="dot" style="width:12px;height:12px;border-radius:6px;background:${x&&(x.food||[]).length?'var(--acc)':'rgba(var(--ink),.12)'}"></i>`}).join('')}</span></div>
<div class="card stack"><div class="between"><span class="row">${ic('bed',22)}<span class="num" style="font-size:22px">${slAvg!=null?r1(slAvg).toFixed(1):'—'}</span><span class="sm mute">小時</span></span><span class="sm mute row"><span style="width:14px;border-top:1.5px dashed currentColor"></span>7</span></div>${sleepSVG}</div>
<button class="card between" data-a="pgopen" style="width:100%;text-align:left"><span class="row">${ic('image',22)}<span><b class="sm">進度相片</b><small class="tiny mute" style="display:block">${pg.length?pg.length+' 張 · 最近 '+fmtDate(pgLast.date):'只有你自己看得到'}</small></span></span>${pgLast?`<img class="pgthumb" src="${esc(pgSafe(pgLast.img))}" alt="">`:`<span class="ib sm">${ic('plus',18,2)}</span>`}</button>
${prog}
<div class="card stack"><b class="row">${ic('dumbbell',20)}訓練記錄</b>${ws.length?ws.slice(0,30).map(w=>`<details><summary class="between" style="min-height:44px;cursor:pointer;list-style:none"><span><b class="sm">${esc(w.name)}</b><small class="tiny mute" style="display:block">${fmtDate(w.date)}（${WK[parse(w.date).getDay()]}）</small></span><span class="sm mute">${(w.ex||[]).length} 動作 · ${(w.ex||[]).reduce((a,e)=>a+e.sets.length,0)} 組</span></summary><div class="stack sm" style="gap:4px;padding:4px 0 10px">${(w.ex||[]).map(e=>`<span><b>${esc(e.n)}</b>　${e.sets.map(x=>(x.kg?(x.kg<0?'輔助'+r1(-x.kg):r1(x.kg))+'×':'')+r0(x.reps)).join('、')}</span>`).join('')}${w.note?`<span class="mute">${esc(w.note)}</span>`:''}<button class="btn sm danger" style="align-self:flex-start" data-a="wdel" data-k="${esc(w.key)}">${ic('trash',16)}刪除</button></div></details>`).join(''):'<p class="empty">未有記錄</p>'}</div>
</div>`;
}

/* ===== 進度相片（只存自己帳戶） ===== */
let pgUnsub=null,pgOwner=null;S.pgs=[];
const pgSafe=u=>String(u||'').startsWith('data:image/')?u:'';
function pgStop(){if(pgUnsub){try{pgUnsub()}catch(e){}pgUnsub=null}pgOwner=null;S.pgs=[]}
const pgList=()=>S.pgs.slice().sort((a,b)=>a.date.localeCompare(b.date)||a.ts-b.ts);
function ensurePg(){const owner=S.mode==='cloud'&&S.uid?S.uid:'local';if(pgOwner===owner)return;
  if(pgUnsub){try{pgUnsub()}catch(e){}pgUnsub=null}pgOwner=owner;S.pgs=[];
  if(owner==='local'){S.pgs=lsGet('mw-progress')||[];return}
  pgUnsub=FB.onSnapshot(FB.collection(S.db,'users/'+S.uid+'/progress'),s=>{S.pgs=s.docs.map(d=>Object.assign({id:d.id},d.data()));soon();if(SH.mode==='pg')renderPg()},e=>console.warn('progress',e.code))}
async function pgSave(p){const {id,...r}=p;
  if(pgOwner==='local'){const L=(lsGet('mw-progress')||[]).filter(x=>x.id!==id).concat(p);try{localStorage.setItem('mw-progress',JSON.stringify(L))}catch(e){toast('裝置空間不足，請先刪除一些相片');return false}S.pgs=L;return true}
  try{await FB.setDoc(FB.doc(S.db,'users/'+S.uid+'/progress/'+id),r);return true}catch(e){console.warn(e);toast('未能上載相片');return false}}
async function pgRemove(id){S.pgs=S.pgs.filter(x=>x.id!==id);
  if(pgOwner==='local'){lsSet('mw-progress',S.pgs);return}
  try{await FB.deleteDoc(FB.doc(S.db,'users/'+S.uid+'/progress/'+id))}catch(e){console.warn(e);toast('未能刪除')}}
async function addPg(files){const f=files&&files[0];if(!f)return;SH.busy=true;renderPg();
  try{let b=await toJpeg(f,960,.72),url=await blobURL(b);if(url.length>900000){b=await toJpeg(f,720,.6);url=await blobURL(b)}
    const p={id:'g'+uid(),date:todayISO(),img:url,ts:Date.now()};
    if(await pgSave(p)){if(!S.pgs.find(x=>x.id===p.id))S.pgs=S.pgs.concat(p);SH.pick=[];toast('已加入進度相片')}}
  catch(e){console.warn(e);toast('未能讀取相片')}
  SH.busy=false;if(SH.mode==='pg')renderPg()}
function openPg(){ensurePg();SH={mode:'pg',pick:[]};renderPg()}
function renderPg(){const L=pgList(),pick=SH.pick.map(id=>L.find(x=>x.id===id)).filter(Boolean);
  let cmp=pick.length===2?pick.sort((a,b)=>a.date.localeCompare(b.date)):L.length>=2?[L[0],L[L.length-1]]:L.slice(-1);
  const wOf=d=>{const x=S.docs[dayKey(d)];return x&&typeof x.weight==='number'?x.weight:null};
  const cap=p=>{const w=wOf(p.date);return `<figcaption class="tiny mute">${fmtDate(p.date)}${w!=null?' · '+r1(w).toFixed(1)+' kg':''}</figcaption>`};
  let diff='';if(cmp.length===2){const days=dn(cmp[1].date)-dn(cmp[0].date),w0=wOf(cmp[0].date),w1=wOf(cmp[1].date);diff=`<p class="sm mute" style="text-align:center">相隔 ${days} 天${w0!=null&&w1!=null?'，體重 '+(w1-w0<=0?'−':'+')+r1(Math.abs(w1-w0)).toFixed(1)+' kg':''}</p>`}
  showSheet(shHead(`<span class="row">${ic('image',22)}進度相片</span>`)+`<div class="sh-b">
${cmp.length?`<div class="${cmp.length===2?'g2':''} cmp">${cmp.map(p=>`<figure><img src="${esc(pgSafe(p.img))}" alt="進度相片">${cap(p)}</figure>`).join('')}</div>${diff}`:`<p class="empty">每星期或每個月同一時間、同一位置影一張，就可以比較身形變化。</p>`}
<label class="btn pri wide" style="position:relative">${SH.busy?'處理中…':ic('camera',18)+'新增相片'}<input type="file" id="pgfile" accept="image/*" ${SH.busy?'disabled':''} style="position:absolute;inset:0;opacity:0" aria-label="新增進度相片"></label>
<p class="tiny mute" style="text-align:center">只有你自己看得到，不會分享給小隊。${L.length>2?'按其中兩張相片作比較。':''}</p>
${L.length?`<div class="pgrid">${L.slice().reverse().map(p=>`<span class="phx ${SH.pick.includes(p.id)?'on':''}"><button data-a="pgsel" data-id="${esc(p.id)}" aria-label="選擇 ${fmtDate(p.date)}"><img src="${esc(pgSafe(p.img))}" alt=""></button><button class="ib sm" data-a="pgdel" data-id="${esc(p.id)}" aria-label="刪除相片">${ic('trash',16)}</button><small class="tiny mute">${fmtDate(p.date)}</small></span>`).join('')}</div>`:''}
</div>`,true)}
/* ===== 好友 ===== */
const AVC=['#FF9F5A','#B9A8FF','#7FE6D6','#8FD3FF','#FFC08A','#F4A3B4','#C6F432','#E0E0E0'];
const avatar=(p,s=36)=>`<span class="av-c" style="width:${s}px;height:${s}px;background:${esc((p&&p.col)||'#ccc')};font-size:${Math.round(s*.4)}px">${esc(((p&&p.name)||'?')[0])}</span>`;
function relTime(ts){const m=Math.round((Date.now()-ts)/6e4);if(m<1)return '剛剛';if(m<60)return m+' 分鐘前';const h=Math.round(m/60);if(h<24)return h+' 小時前';return md(iso(new Date(ts)))}
function vFriends(){
  const head=`<div class="top"><span role="img" aria-label="好友">${ic('friends',24)}</span>${S.team&&S.teamDoc?`<button class="ib" data-a="teamsheet" aria-label="小隊設定">${ic('gear',20)}</button>`:''}</div>`;
  if(S.mode!=='cloud')return head+`<div class="card stack" style="align-items:center;text-align:center;padding:28px 18px">${ic('cloud',40,1.4)}<b>登入雲端後才能和朋友一起記錄</b><p class="sm mute">設定好 Firebase 並登入，就可以建立小隊，互相看到吃了甚麼。</p><button class="btn pri" data-a="settings">打開設定</button></div>`;
  if(!S.team||!S.teamDoc){
    if(S.team&&!S.teamDoc)return head+'<p class="empty">載入中…</p>';
    return head+`<div class="stack"><div class="card stack" style="align-items:center;text-align:center;padding:24px 18px">${ic('friends',40,1.4)}<b>建立或加入小隊</b><p class="sm mute">小隊成員會互相看到每餐吃了甚麼和熱量。體重、腰圍和訓練記錄不會分享。</p><button class="btn pri wide" data-a="mkteam">${ic('plus',18,2)}建立小隊</button></div>
<form id="joinf" class="card stack"><b class="sm">輸入朋友的邀請碼</b><div class="row"><span class="fld" style="flex:1"><input name="code" placeholder="例如 8K3F-Q2" autocapitalize="characters" autocomplete="off" aria-label="邀請碼"></span><button class="btn pri">加入</button></div></form></div>`}
  const mem=S.teamDoc.members||[],today=todayISO();
  const ring=m=>{const p=m===S.uid?Object.assign({},S.prof,{tk:st().targets.k}):S.mates[m]||{};const d=(S.mateMeals[m]||[]).find(x=>x.date===today);
    const k=d?d.t.k:(m===S.uid?totals(day(today)).k:0),pct=Math.min(1,k/(p.tk||2000)),C=2*Math.PI*30;
    return `<div class="pp"><span class="av"><svg width="66" height="66" viewBox="0 0 66 66" aria-hidden="true"><circle cx="33" cy="33" r="30" fill="none" stroke="rgba(var(--ink),.1)" stroke-width="3"/><circle cx="33" cy="33" r="30" fill="none" stroke="${esc(p.col||'var(--acc)')}" stroke-width="3" stroke-linecap="round" stroke-dasharray="${(pct*C).toFixed(1)} ${C.toFixed(1)}"/></svg>${avatar(p,52)}</span><span>${esc(m===S.uid?'我':p.name||'…')}</span><span class="tiny mute" style="margin-top:-6px">${fmtN(k)}</span></div>`};
  const posts=feedPosts();
  const board=teamBoard();
  const boardHTML=`<div class="card stack" style="gap:0"><div class="between" style="margin-bottom:4px"><b class="row sm">${ic('trophy',18)}本週</b><span class="row tiny mute" style="gap:10px"><span class="row" style="gap:3px"><span style="color:var(--acc)">${ic('flame',14)}</span>連續記錄</span><span class="row" style="gap:3px"><span style="color:var(--protein)">${ic('protein',14)}</span>蛋白質達標</span></span></div>
${board.map((r,i)=>{const p=r.m===S.uid?S.prof:S.mates[r.m]||{};return `<div class="li" style="min-height:48px"><span class="tiny mute num" style="width:14px;text-align:center">${i+1}</span>${avatar(p,32)}<span class="t"><b>${esc(r.m===S.uid?'我':p.name||'…')}</b>${r.shared?'':'<small>未分享飲食</small>'}</span><span class="row num" style="gap:3px;min-width:50px;justify-content:flex-end"><span style="color:var(--acc)">${ic('flame',16)}</span>${r.shared?(r.sk>60?'60+':r.sk):'—'}</span><span class="row num" style="gap:3px;min-width:54px;justify-content:flex-end"><span style="color:var(--protein)">${ic('protein',16)}</span>${r.shared?r.pd+'/'+r.nd:'—'}</span></div>`}).join('')}
<p class="tiny mute" style="margin-top:6px">蛋白質達到每日目標九成即計為達標。</p></div>`;
  return head+`<div class="stack"><div class="ppl">${[S.uid,...mem.filter(m=>m!==S.uid)].map(ring).join('')}</div>
${boardHTML}
${posts.length?posts.map(p=>{const who=p.m===S.uid?S.prof:S.mates[p.m]||{};const L=S.likes[p.id]||{},n=Object.values(L).filter(Boolean).length,mine=!!L[S.uid];const [,ml,icn]=MEALS.find(x=>x[0]===p.meal);
  return `<div class="card stack post"><div class="row">${avatar(who,36)}<span style="flex:1;display:flex;flex-direction:column"><b class="sm">${esc(p.m===S.uid?'我':who.name||'…')}</b><span class="tiny mute">${p.date===today?relTime(p.ts):fmtDate(p.date)}</span></span><span role="img" aria-label="${ml}">${ic(icn,20)}</span>${p.m===S.uid?`<button class="ib sm" data-a="postedit" data-d="${p.date}" data-m="${p.meal}" aria-label="編輯或刪除這餐">${ic('pencil',16)}</button>`:''}</div>
${p.ph.length?p.ph.slice(0,1).map(x=>`<img src="${esc(String(x.img).startsWith('data:image/')?x.img:'')}" alt="${ml}相片" loading="lazy">`).join(''):''}
${p.items.length?`<p class="foodline">${p.items.map(x=>esc(x.n)).join('、')}</p>`:''}
<div class="between"><span class="row"><span class="num" style="font-size:18px">${fmtN(p.t.k)}</span><span class="tiny mute">kcal</span><span class="row tiny" style="gap:4px;color:var(--protein)">${ic('protein',15)}${r0(p.t.p)}g</span></span>
<button class="row" data-a="like" data-id="${esc(p.id)}" data-d="${p.date}" aria-label="讚好" style="min-height:44px;gap:4px;color:${mine?'var(--bad)':'rgba(var(--ink),.6)'}">${ic('heart',20,1.8,mine?'fill="currentColor"':'')}<span class="sm">${n||''}</span></button></div></div>`}).join(''):`<p class="empty">最近三天未有記錄</p>`}
</div>`;
}
function openTeam(){const t=S.teamDoc;if(!t)return;SH={mode:'team'};const owner=t.owner===S.uid,shared=!!S.teamKey;
  showSheet(shHead(`<span class="row">${ic('friends',22)}小隊</span>`)+`<div class="sh-b">
<div class="card between"><span><span class="tiny mute" style="display:block">邀請碼</span><b class="num" style="font-size:26px;letter-spacing:.06em">${fmtCode(S.team)}</b></span><button class="btn sm" data-a="copycode">${ic('copy',16)}複製</button></div>
<p class="sm mute">把邀請碼傳給朋友，他們登入後在「好友」頁輸入即可加入。</p>
<div class="list">${(t.members||[]).map(m=>{const p=m===S.uid?S.prof:S.mates[m]||{};return `<div class="li">${avatar(p,32)}<span class="t"><b>${esc(m===S.uid?'我':p.name||'…')}</b>${m===t.owner?'<small>建立者</small>':''}</span></div>`}).join('')}</div>
<div class="card stack"><div class="between"><span><b class="sm">分享我的 DeepSeek 金鑰</b><small class="tiny mute" style="display:block">未有金鑰的隊友可借用，費用從你的餘額扣除</small></span><button class="btn sm ${shared?'pri':''}" data-a="sharekey" data-on="${shared?0:1}">${shared?'已分享':'分享'}</button></div></div>
<button class="btn danger wide" data-a="leaveteam">${ic('logout',18)}離開小隊</button></div>`)}
/* ===== 訓練 ===== */
const showIllo=n=>{const v=S.illo[n];return v===undefined?!!lsGet('mw-illo-def'):v};
function exHead(e,i,extra=''){const k=libOf(e.n),on=showIllo(e.n);
  return `<div class="exh"><button class="t" data-a="exopen" data-i="${i}"><b>${esc(e.n)}${e.opt?' <span class="tag">可選</span>':''}</b><small>${e.s||e.sets&&e.sets.length} 組 × ${e.r[0]}–${e.r[1]} ${e.sec?'秒':'下'} · 休息 ${restTxt(e.rest)}</small></button>${extra}${k?`<button class="ib sm ${on?'on':''}" data-a="illo" data-n="${esc(e.n)}" aria-label="示例圖">${ic('figure',18)}</button>`:''}</div>${k&&on?illo(k):''}`}
function vTrain(){
  if(S.draft)return vEditor();
  const P_=plans(),dd=day(S.sel),nx=nextPlan(),cur=S.ptab||dd.plan||nx,p=planOf(cur),ws=workouts(),s=st();
  const tabs=P_.map(x=>`<button class="chip ${x.id===cur?'on':''}" data-a="ptab" data-id="${esc(x.id)}">${esc(x.name)}${x.id===nx?' ·':''}</button>`).join('')+`<button class="chip ${cur==='REST'?'on':''}" data-a="ptab" data-id="REST">休息</button>`;
  let body;
  if(cur==='REST')body=`<div class="card stack" style="align-items:center;text-align:center;padding:24px">${ic('moon',36,1.4)}<b>休息日</b><p class="sm mute">可做 30–40 分鐘斜坡步行或單車，或步行 ${fmtN(s.steps)} 步。</p><button class="btn" data-a="setplan" data-id="REST">設為${S.sel===todayISO()?'今天':md(S.sel)}的安排</button></div>`;
  else if(!p)body='<p class="empty">找不到這個訓練日</p>';
  else{let mins=10;
    const cards=p.ex.map((e,i)=>{const lp=lastPerf(e.n,ws),g=sugg(e,lp,s),kg=g.kg(0);mins+=e.s*(e.rest+40)/60;
      return `<div class="card ex">${exHead(e,i,`<span class="num sm" style="white-space:nowrap">${kgTxt(e,kg)}</span>`)}${lp?`<p class="tiny mute">上次 ${md(lp.date)}：${lp.sets.map(x=>(x.kg?(x.kg<0?'輔助'+r1(-x.kg):r1(x.kg))+'×':'')+x.reps).join('、')}</p>`:''}${lp&&g.hint?`<p class="tiny" style="color:var(--acc)">${esc(g.hint)}</p>`:''}${e.alt?`<p class="tiny mute">${esc(e.alt)}</p>`:''}</div>`}).join('');
    body=`<div class="between"><span class="sm mute">${p.ex.length} 個動作 · 約 ${Math.round(mins/5)*5} 分鐘${cur===nx?' · 按輪替':''}</span><button class="btn sm" data-a="editplan" data-id="${esc(cur)}">${ic('pencil',16)}編輯</button></div>${cards}
<button class="btn pri wide" data-a="start" data-id="${esc(cur)}">${ic('play',18,2)}開始訓練</button>`}
  return `<div class="top"><span role="img" aria-label="訓練">${ic('dumbbell',24)}</span><span class="row"><button class="ib" data-a="lib" aria-label="動作庫">${ic('figure',20)}</button><button class="ib" data-a="newplan" aria-label="新增訓練日">${ic('plus',20,2)}</button></span></div>
<div class="stack"><div class="chips">${tabs}</div>${body}</div>`;
}
function vEditor(){
  const D=S.draft,ws=workouts(),s=st();
  return `<div class="top"><span class="row">${ic('dumbbell',24)}<b>${esc(D.name)}</b></span><span class="sm mute">${fmtDate(D.date)}</span></div><div class="stack">
${D.ex.map((e,i)=>{const lp=lastPerf(e.n,ws),g=sugg(e,lp,s);if(e.bw&&e.assist===undefined)e.assist=!!(lp&&lp.sets.every(x=>(+x.kg||0)<0));const ab=v=>e.assist&&v!==''&&v!=null?Math.abs(v):v;
return `<div class="card ex">${exHead(Object.assign({},e,{s:e.sets.length}),i,`<button class="ib sm ghost" data-a="exdel" data-i="${i}" aria-label="移除動作">${ic('x',16)}</button>`)}
${lp?`<p class="tiny mute">上次 ${md(lp.date)}：${lp.sets.map(x=>(x.kg?(x.kg<0?'輔助'+r1(-x.kg):r1(x.kg))+'×':'')+x.reps).join('、')}</p>`:''}
${g.hint?`<p class="hint">${esc(g.hint)}</p>`:''}
${e.bw?`<div class="row"><button class="chip ${e.assist?'on':''}" data-a="assist" data-i="${i}">${e.assist?'輔助模式 ✓':'使用輔助機'}</button><span class="tiny mute">${e.assist?'填輔助機重量':'自身體重填 0'}</span></div>`:''}
${e.sets.map((x,j)=>`<div class="set ${x.ok?'ok':''}"><span class="n">${j+1}</span><label class="fld r"><input data-i="${i}" data-j="${j}" data-k="kg" inputmode="decimal" placeholder="${esc(ab(g.kg(j)))}" value="${esc(x.kg)}" aria-label="第${j+1}組重量"><span>${e.assist?'輔助':e.per?'每邊':''}kg</span></label><label class="fld r"><input data-i="${i}" data-j="${j}" data-k="reps" inputmode="numeric" placeholder="${esc(g.reps(j))}" value="${esc(x.reps)}" aria-label="第${j+1}組次數"><span>${e.sec?'秒':'次'}</span></label><button class="chk" data-a="ok" data-i="${i}" data-j="${j}" aria-label="完成這組">${ic('check',18,2.2)}</button></div>`).join('')}
<div class="row" style="justify-content:center"><button class="ib sm" data-a="setdel" data-i="${i}" aria-label="減一組">${ic('minus',16,2)}</button><button class="ib sm" data-a="setadd" data-i="${i}" aria-label="加一組">${ic('plus',16,2)}</button></div></div>`}).join('')}
<button class="btn wide" data-a="lib" data-to="draft" style="border:1.5px dashed rgba(var(--ink),.25);background:none">${ic('figure',18)}${ic('plus',16,2)}</button>
<textarea class="ta" id="dnote" placeholder="備註：精神、睡眠、身體狀況…">${esc(D.note)}</textarea>
<label class="row sm"><input type="checkbox" id="setdef" style="width:20px;height:20px;accent-color:var(--acc)"> 把今次的動作和組數存為「${esc(D.name.replace(/日$/,''))}」的預設</label>
<div class="g2"><button class="btn danger" data-a="discard">放棄</button><button class="btn pri" data-a="finish">${ic('check',18,2.2)}完成</button></div></div>`;
}
function finishWorkout(){const D=S.draft;
  const ex=D.ex.map(e=>({n:e.n,r:e.r,...(e.bw?{bw:1}:{}),...(e.sec?{sec:1}:{}),sets:e.sets.filter(x=>x.reps!==''&&!isNaN(parseFloat(x.reps))).map(x=>{const k=parseFloat(x.kg)||0;return{kg:e.assist?-Math.abs(k):k,reps:parseFloat(x.reps)}})})).filter(e=>e.sets.length);
  if(!ex.length){toast('未有已填次數的組');return}
  const s=st(),pb=Object.assign({},s.pb),patch={};let m='';
  ex.forEach(e=>{const mx=Math.max(...e.sets.map(x=>x.kg));if(pb[e.n]!==undefined&&mx>pb[e.n]){pb[e.n]=mx;m=`新 PB：${e.n} ${mx} kg！`}});
  if(m)patch.pb=pb;
  if($('#setdef')&&$('#setdef').checked){const P_=plans(),p=P_.find(x=>x.id===D.tpl);if(p){p.ex=D.ex.map(e=>{const o={n:e.n,s:e.sets.length||e.s,r:e.r,rest:e.rest,inc:e.inc};['bw','sec','opt','per','alt'].forEach(f=>{if(e[f])o[f]=e[f]});return o});patch.plans=P_}}
  const dur=Math.min(180,Math.max(10,Math.round((Date.now()-D.ts)/6e4)));
  S.draft=null;saveDraft();stopTimer();
  save('w'+D.id,{date:D.date,ts:D.ts,tpl:D.tpl,name:D.name,ex,note:D.note||'',dur:dur<180?dur:undefined});
  if(Object.keys(patch).length)saveSt(patch);
  S.ptab=null;go('train');toast(m||'已儲存這一課 ✓')}

/* --- 動作庫 --- */
function openLib(to){SH={mode:'lib',to,cat:S.libcat||0,q:''};renderLib()}
function renderLib(){const cat=LIBCATS[SH.cat];const q=SH.q;
  const list=LIB.filter(x=>q?x.n.includes(q):x.cat===cat);
  const target=SH.to==='draft'?S.draft:SH.to?planOf(SH.to):null;
  const has=n=>target&&(target.ex||[]).some(e=>e.n===n||libOf(e.n)===LIB.find(x=>x.n===n).k);
  showSheet(shHead(`<span class="row">${ic('figure',22)}動作庫</span>`)+`<div class="sh-b" style="flex:none;padding-bottom:6px"><div class="seg">${LIBCATS.map((c,i)=>`<button class="${i===SH.cat&&!q?'on':''}" data-a="libcat" data-i="${i}">${c}</button>`).join('')}</div></div>
<div class="sh-b"><div class="libgrid">${list.map(x=>`<div class="card libc">${illo(x.k)}<div class="between" style="padding:0 2px 0 6px"><span class="sm" style="font-weight:600">${esc(x.n)}</span>${target?`<button class="ib sm ${has(x.n)?'on':''}" data-a="libadd" data-k="${x.k}" aria-label="加入 ${esc(x.n)}">${ic(has(x.n)?'check':'plus',16,2.2)}</button>`:''}</div></div>`).join('')}</div>
${target?`<form id="exnamef" class="row"><span class="fld" style="flex:1"><input name="n" placeholder="其他動作名稱" aria-label="其他動作名稱"></span><button class="btn">${ic('plus',18,2)}</button></form>`:''}</div>`,true)}
function libAdd(k,name){const L=k?LIB.find(x=>x.k===k):null;const e=L?{n:L.n,s:L.s,r:L.r.slice(),rest:L.rest,inc:L.inc}:{n:name,s:3,r:[8,12],rest:90,inc:2.5};
  if(L)['bw','per','sec'].forEach(f=>{if(L[f])e[f]=1});
  if(SH.to==='draft'){S.draft.ex.push(Object.assign(e,{sets:Array.from({length:e.s},()=>({kg:'',reps:'',ok:false}))}));saveDraft();toast('已加入：'+e.n);closeSheet();return}
  const P_=plans(),p=P_.find(x=>x.id===SH.to);if(!p)return;
  const i=p.ex.findIndex(x=>x.n===e.n||(L&&libOf(x.n)===L.k));if(i>=0)p.ex.splice(i,1);else p.ex.push(e);
  savePlans(P_);setTimeout(renderLib,0)}

/* --- 編輯訓練日 --- */
function openPlanEdit(id){SH={mode:'plan',id};renderPlanEdit()}
function renderPlanEdit(){const P_=plans(),p=P_.find(x=>x.id===SH.id);if(!p){closeSheet();return}const R=rot();
  showSheet(shHead(`<span class="row">${ic('pencil',22)}編輯訓練日</span>`)+`<div class="sh-b">
<label class="lb">名稱<span class="fld"><input id="pname" value="${esc(p.name)}" maxlength="12"></span></label>
<div class="list">${p.ex.map((e,i)=>`<div class="li"><span class="t"><b>${esc(e.n)}</b><small>${e.s} 組 × ${e.r[0]}–${e.r[1]}</small></span>
<span class="row" style="gap:4px"><button class="ib sm" data-a="pes" data-i="${i}" data-d="-1" aria-label="減一組">${ic('minus',14,2)}</button><button class="ib sm" data-a="pes" data-i="${i}" data-d="1" aria-label="加一組">${ic('plus',14,2)}</button><button class="ib sm" data-a="pem" data-i="${i}" data-d="-1" aria-label="上移" ${i?'':'disabled'}>${ic('up',14,2)}</button><button class="ib sm" data-a="pedel" data-i="${i}" aria-label="刪除">${ic('trash',14)}</button></span></div>`).join('')||'<p class="empty">未有動作</p>'}</div>
<button class="btn wide" data-a="lib" data-to="${esc(p.id)}">${ic('figure',18)}從動作庫加入</button>
<label class="row sm"><input type="checkbox" id="prot" ${R.includes(p.id)?'checked':''} style="width:20px;height:20px;accent-color:var(--acc)"> 放入輪替（完成後自動安排下一課）</label>
<button class="btn danger wide" data-a="pdel">${ic('trash',18)}刪除這個訓練日</button></div>`,true)}

/* --- 休息計時 --- */
let ti=null,actx=null;const tEl=$('#timer');
function beep(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();[0,.35,.7].forEach(t=>{const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=880;o.connect(g);g.connect(actx.destination);g.gain.setValueAtTime(.25,actx.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+t+.25);o.start(actx.currentTime+t);o.stop(actx.currentTime+t+.26)})}catch(e){}try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}
function stopTimer(){clearInterval(ti);ti=null;tEl.className='';tEl.innerHTML=''}
function startTimer(sec){stopTimer();try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume()}catch(e){}
  const end=Date.now()+sec*1000;tEl.className='show';
  const tick=()=>{const l=Math.round((end-Date.now())/1000);if(l<=0){tEl.innerHTML=`${ic('check',20,2.2)}<b>休息完畢</b><button data-a="tstop" aria-label="關閉">${ic('x',16,2)}</button>`;tEl.className='show done';clearInterval(ti);beep();return}
    tEl.innerHTML=`${ic('timer',20)}<b>${Math.floor(l/60)}:${pad(l%60)}</b><button data-a="tstop" aria-label="略過休息">${ic('skip',16)}</button>`};tick();ti=setInterval(tick,500)}
/* ===== 登入 ===== */
function vLogin(){const reg=S.reg;
  return `<div class="login"><div style="display:flex;justify-content:center;color:var(--acc)">${ic('dumbbell',48,1.6)}</div>
<h2 class="h" style="text-align:center">${reg?'建立帳戶':'登入'}</h2>
<form id="loginf" class="stack">${reg?`<label class="lb">暱稱（好友會看到）<span class="fld"><input name="name" maxlength="12" required autocomplete="nickname"></span></label>`:''}
<label class="lb">電郵<span class="fld"><input name="email" type="email" required autocomplete="email"></span></label>
<label class="lb">密碼${reg?'（最少 6 個字元）':''}<span class="fld"><input name="pw" type="password" required minlength="6" autocomplete="${reg?'new-password':'current-password'}"></span></label>
${S.loginErr?`<p class="sm bad-t" role="alert">${esc(S.loginErr)}</p>`:''}
<button class="btn pri wide" ${S.loginBusy?'disabled':''}>${reg?'建立帳戶':'登入'}</button></form>
<button class="btn wide" data-a="regtog">${reg?'已有帳戶？登入':'未有帳戶？建立帳戶'}</button>
${reg?'':'<button class="btn sm" style="align-self:center;background:none" data-a="forgot">忘記密碼</button>'}
<button class="btn sm" style="align-self:center;background:none;color:rgba(var(--ink),.5)" data-a="localonly">暫時只在此裝置使用</button></div>`}
const AUTHERR={'auth/invalid-credential':'電郵或密碼不正確','auth/wrong-password':'電郵或密碼不正確','auth/user-not-found':'找不到這個帳戶','auth/email-already-in-use':'這個電郵已經註冊','auth/weak-password':'密碼最少 6 個字元','auth/invalid-email':'電郵格式不正確','auth/network-request-failed':'網絡連線失敗','auth/too-many-requests':'嘗試次數太多，請稍後再試','auth/operation-not-allowed':'Firebase 未啟用電郵登入'};
async function doLogin(f){S.loginBusy=true;S.loginErr='';render();
  try{if(S.reg){lsSet('mw-pendingname',f.name.value.trim().slice(0,12));await FB.createUserWithEmailAndPassword(S.auth,f.email.value.trim(),f.pw.value)}
    else await FB.signInWithEmailAndPassword(S.auth,f.email.value.trim(),f.pw.value);lsSet('mw-localonly',null)}
  catch(e){S.loginErr=AUTHERR[e.code]||('登入失敗：'+(e.code||e.message))}
  S.loginBusy=false;render()}

/* ===== 設定 ===== */
function openSettings(){SH={mode:'settings'};renderSettings()}
function renderSettings(){const s=st(),T=s.targets,b=s.body||{},cloud=S.mode==='cloud',cfg=!!fbConfig(),me=S.prof||{};
  const seg=(k,opts,cur)=>`<div class="seg">${opts.map(([v,l])=>`<button class="${v===cur?'on':''}" data-a="ui" data-k="${k}" data-v="${esc(v)}">${l}</button>`).join('')}</div>`;
  const old=localOld();
  showSheet(shHead(`<span class="row">${ic('gear',22)}設定</span>`)+`<div class="sh-b">
${cloud?`<div class="card stack"><div class="row">${avatar(me,44)}<span style="flex:1"><b>${esc(me.name||'')}</b><small class="tiny mute" style="display:block">${esc(S.email)}</small></span></div>
<form id="proff" class="row"><span class="fld" style="flex:1"><input name="name" value="${esc(me.name||'')}" maxlength="12" aria-label="暱稱"></span><button class="btn sm">儲存</button></form>
<div class="row" style="flex-wrap:wrap">${AVC.map(c=>`<button class="swatch ${c===me.col?'on':''}" style="background:${c}" data-a="col" data-v="${c}" aria-label="顏色"></button>`).join('')}</div>
<label class="row sm"><input type="checkbox" id="sharemeals" ${s.shareMeals!==false?'checked':''} style="width:20px;height:20px;accent-color:var(--acc)"> 讓小隊看到我的飲食</label></div>`:''}

<b class="row">${ic('flame',20)}每日目標</b>
<form id="tgtf" class="card stack"><div class="g3"><label class="lb">kcal<span class="fld"><input name="k" inputmode="numeric" value="${T.k}"></span></label><label class="lb">蛋白質 g<span class="fld"><input name="p" inputmode="numeric" value="${T.p}"></span></label><label class="lb">碳水 g<span class="fld"><input name="c" inputmode="numeric" value="${T.c}"></span></label><label class="lb">脂肪 g<span class="fld"><input name="f" inputmode="numeric" value="${T.f}"></span></label><label class="lb">飲水 ml<span class="fld"><input name="water" inputmode="numeric" value="${s.water}"></span></label><label class="lb">步數<span class="fld"><input name="steps" inputmode="numeric" value="${s.steps}"></span></label><label class="lb">目標體重 kg<span class="fld"><input name="goal" inputmode="decimal" value="${s.goalW??''}" placeholder="選填"></span></label></div><button class="btn sm pri">儲存目標</button></form>
<details class="card"><summary class="between" style="cursor:pointer;list-style:none;min-height:36px"><b class="sm">按身體資料計算</b>${ic('down',18)}</summary>
<form id="bodyplan" class="stack" style="margin-top:10px"><div class="seg"><button type="button" class="${b.sex!=='f'?'on':''}" data-a="bsex" data-v="m">男</button><button type="button" class="${b.sex==='f'?'on':''}" data-a="bsex" data-v="f">女</button></div><input type="hidden" name="sex" value="${b.sex||'m'}">
<div class="g3"><label class="lb">年齡<span class="fld"><input name="age" inputmode="numeric" value="${b.age||22}"></span></label><label class="lb">身高 cm<span class="fld"><input name="h" inputmode="decimal" value="${b.h||173}"></span></label><label class="lb">體重 kg<span class="fld"><input name="w" inputmode="decimal" value="${b.w||(series('weight').pop()||{}).v||80}"></span></label></div>
<label class="lb">活動量<span class="fld"><select name="act">${[['1.3','少動'],['1.45','每週運動 3–4 天'],['1.6','每週運動 5 天以上'],['1.75','體力勞動或每天高強度']].map(([v,l])=>`<option value="${v}" ${String(b.act||'1.45')===v?'selected':''}>${l}</option>`).join('')}</select></span></label>
<label class="lb">速度<span class="fld"><select name="speed">${[['slow','每週約 0.3 kg'],['std','每週約 0.45 kg'],['fast','每週約 0.6 kg']].map(([v,l])=>`<option value="${v}" ${(b.speed||'std')===v?'selected':''}>${l}</option>`).join('')}</select></span></label>
<div id="calcout"></div><button class="btn sm">計算</button></form></details>
<div class="card stack"><div class="between"><span class="row"><span style="color:var(--acc)">${ic('sparkle',20)}</span><b class="sm">AI 檢討近四星期</b></span><button class="btn sm" data-a="review">開始</button></div><div id="revout"></div></div>

<b class="row">${ic('image',20)}外觀</b>
<div class="card stack">${seg('theme',[['lt','白'],['dk','黑'],['bl','色塊']],UI.theme)}
${seg('font',[['Manrope','Manrope'],['Outfit','Outfit'],['DM Sans','DM Sans'],['Sora','Sora']],UI.font)}
<div class="row" style="flex-wrap:wrap">${['#FF9F5A','#6A4FE0','#13997F','#2E8FD9','#E0457B','#111114'].map(c=>`<button class="swatch ${c===UI.acc?'on':''}" style="background:${c}" data-a="ui" data-k="acc" data-v="${c}" aria-label="主色"></button>`).join('')}</div>
<div class="seg">${[['rice','飯糰'],['drop','水滴'],['flame','火苗'],['custom','自訂'],['off','關']].map(([v,l])=>`<button class="${(v==='off'?!UI.showMascot:UI.showMascot&&UI.mascot===v)?'on':''}" data-a="mascotset" data-v="${v}">${l}</button>`).join('')}</div>
${UI.mascot==='custom'&&UI.showMascot?`<label class="btn sm" style="position:relative">${ic('upload',16)}上載圖片或 GIF<input type="file" id="mascotfile" accept="image/*" style="position:absolute;inset:0;opacity:0"></label>`:''}
<label class="row sm"><input type="checkbox" id="showsupp" ${s.showSupp!==false?'checked':''} style="width:20px;height:20px;accent-color:var(--acc)"> 今日頁顯示補充劑</label>
<label class="row sm"><input type="checkbox" id="illodef" ${lsGet('mw-illo-def')?'checked':''} style="width:20px;height:20px;accent-color:var(--acc)"> 訓練動作預設顯示示例圖</label></div>

<b class="row">${ic('sparkle',20)}DeepSeek AI</b>
<div class="card stack"><p class="sm mute">用於拍照估算、推薦菜譜和檢討。到 platform.deepseek.com 充值，再建立 API 金鑰（sk- 開頭）。估算一次約港幣一仙。</p>
${isOldKey(s.aiKey)?'<p class="sm bad-t">現在儲存的是 Gemini 金鑰，香港用不到，請換成 DeepSeek 金鑰。</p>':''}
<form id="keyf" class="row"><span class="fld" style="flex:1"><input name="key" type="password" value="${esc(isOldKey(s.aiKey)?'':(s.aiKey||''))}" placeholder="${S.teamKey&&!isOldKey(S.teamKey)?'正使用小隊的金鑰':'貼上 sk- 開頭的金鑰'}" autocomplete="off" aria-label="DeepSeek 金鑰"></span><button class="btn sm">儲存</button></form>
<div class="between"><span class="tiny mute">型號：${DS_MODEL}${lsGet('mw-dsbal')?' · 餘額 '+esc(lsGet('mw-dsbal')):''}</span><button class="btn sm" data-a="testai">測試</button></div></div>

<b class="row">${ic('cloud',20)}雲端與帳戶</b>
<div class="card stack">${cloud?`<p class="sm">已登入，記錄會同步到雲端。</p><button class="btn sm" data-a="logout">${ic('logout',16)}登出</button>`
:cfg?`<p class="sm mute">現時只儲存於此裝置。</p><button class="btn sm pri" data-a="gologin">登入或建立帳戶</button>`
:`<p class="sm mute">未設定 Firebase。把 Firebase 的設定貼到 GitHub 的 config.js（見教學）；或暫時貼在下面，只對此裝置有效。</p><textarea class="ta" id="fbcfg" placeholder='{"apiKey":"…","authDomain":"…","projectId":"…"}'></textarea><button class="btn sm" data-a="savecfg">儲存並重新載入</button>`}</div>

<b class="row">${ic('book',20)}資料</b>
<div class="card stack">
<button class="btn sm" data-a="import">${ic('download',16)}匯入 Claude 分析結果</button>
<button class="btn sm" data-a="copysum">${ic('copy',16)}複製近四星期摘要（給 Claude）</button>
<button class="btn sm" data-a="dlbak">${ic('download',16)}下載備份檔</button>
<label class="btn sm" style="position:relative">${ic('upload',16)}從備份檔還原<input type="file" id="bakfile" accept=".json,application/json,text/plain" style="position:absolute;inset:0;opacity:0"></label>
<details><summary class="sm mute" style="cursor:pointer;min-height:36px">貼上記錄還原</summary><textarea class="ta" id="restore" placeholder='{"settings":…}'></textarea><button class="btn sm" data-a="restore">還原</button></details>
${cloud&&old?`<button class="btn sm pri" data-a="migrate">${ic('upload',16)}把此裝置的 ${old.n} 項舊記錄搬到雲端</button>`:''}
<p class="tiny mute">${cloud?'記錄儲存在你的 Firebase；只有你和小隊（飲食部分）看到。':'記錄只儲存於此裝置，刪除主畫面圖示會令記錄消失，請定期下載備份。'}</p></div>

<details class="card"><summary class="between" style="cursor:pointer;list-style:none;min-height:36px"><b class="sm">份量估算參考</b>${ic('down',18)}</summary><table class="tbl" style="margin-top:8px"><tbody>
<tr><td>1 掌心</td><td>熟肉／魚約 100 g</td></tr><tr><td>1 碗飯（平碗）</td><td>約 200 g、260 kcal</td></tr><tr><td>1 拳頭</td><td>約 150 g 熟菜或 250 ml</td></tr><tr><td>1 拇指</td><td>約 1 湯匙醬汁</td></tr><tr><td>1 茶匙油</td><td>約 40 kcal</td></tr><tr><td>燕麥 1 湯匙</td><td>約 10 g</td></tr></tbody></table><p class="tiny mute">外賣及茶餐廳通常多 1–3 茶匙油，可另加「食油」。</p></details>
<p class="tiny mute" style="text-align:center">Myworkout 2.3</p></div>`,true)}
function restorePhotos(list){if(!list.length)return;list.forEach(({id,...r})=>save('p'+id,r));const cur=S.matePhotos[S.uid]||[],ids=new Set(cur.map(x=>x.id));S.matePhotos[S.uid]=cur.concat(list.filter(x=>!ids.has(x.id)));if(SH.mode==='meal')renderMeal()}
function undoFood(d,m,items){const d2=day(d),have=new Set((d2.food||[]).map(x=>x.id));d2.food=(d2.food||[]).concat(items.filter(x=>!have.has(x.id)));saveDay(d,d2);if(SH.mode==='meal'&&SH.meal===m&&S.sel===d)renderMeal()}
/* ===== 畫面 ===== */
const VIEWS={today:vToday,stats:vStats,friends:vFriends,train:vTrain};
let pend=false;
function render(force){
  const a=document.activeElement;
  if(!force&&a&&a.closest&&a.closest('#app')&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)){pend=true;return}
  pend=false;
  const nav=$('#nav');
  if(S.mode==='login'){$('#app').innerHTML=vLogin();nav.style.display='none';return}
  if(S.mode==='boot'){$('#app').innerHTML='<p class="empty" style="margin-top:40vh">載入中…</p>';nav.style.display='none';return}
  nav.style.display='';
  try{$('#app').innerHTML=VIEWS[S.tab]()}catch(e){console.error(e);$('#app').innerHTML='<p class="empty">頁面出錯，請重新載入。</p>'}
  nav.querySelectorAll('button[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===S.tab));
  if(SH.mode==='team'&&S.teamDoc)openTeam();
}
function go(t){S.tab=t;if(sheet.classList.contains('show'))closeSheet();render(true);scrollTo(0,0)}
document.addEventListener('focusout',()=>setTimeout(()=>{if(pend)render()},0));
$('#nav').innerHTML=[['today','今日','home'],['stats','數據','chart'],['cam','拍照記錄','camera'],['friends','好友','friends'],['train','訓練','dumbbell']].map(([t,l,i])=>t==='cam'?`<button class="cam" data-a="photo" aria-label="${l}">${ic(i,24,1.8)}</button>`:`<button data-a="tab" data-t="${t}" aria-label="${l}">${ic(i,22)}</button>`).join('');

/* ===== 動作 ===== */
const ACT={
tab:b=>go(b.dataset.t),
day:b=>{const n=addDays(S.sel,+b.dataset.n);if(n>todayISO())return;S.sel=n;S.ptab=null;render(true)},
settings:()=>openSettings(),
close:()=>closeSheet(),
mascot:()=>{const i=MORDER.indexOf(UI.mascot);let n=MORDER[(i+1)%MORDER.length];if(n==='custom'&&!lsGet('mw-mascot-img'))n='rice';saveUI({mascot:n})},
mascotset:b=>{const v=b.dataset.v;if(v==='off')saveUI({showMascot:false});else saveUI({showMascot:true,mascot:v});renderSettings()},
ui:b=>{saveUI({[b.dataset.k]:b.dataset.v});renderSettings()},
cup:b=>{const i=+b.dataset.i,dd=day(S.sel),cur=Math.round((dd.water||0)/250);dd.water=(i+1===cur?i:i+1)*250;saveDay(S.sel,dd)},
water:b=>{const dd=day(S.sel);dd.water=Math.max(0,(dd.water||0)+(+b.dataset.n));saveDay(S.sel,dd)},
sleep:()=>openSleep(),
slset:b=>{const d=S.sel,dd=day(d);dd.sleep=+b.dataset.v;saveDay(d,dd);closeSheet();toast('已記錄睡眠 '+b.dataset.v+' 小時')},
sldel:()=>{const d=S.sel,dd=day(d),o=dd.sleep;delete dd.sleep;saveDay(d,dd);closeSheet();toast('已刪除',()=>{const d2=day(d);d2.sleep=o;saveDay(d,d2)})},
goalset:()=>openGoal(),
goaldel:()=>{const o=st().goalW;saveSt({goalW:null});closeSheet();toast('已清除目標',()=>saveSt({goalW:o}))},
pgopen:()=>openPg(),
pgsel:b=>{const id=b.dataset.id,p=SH.pick;if(p.includes(id))SH.pick=p.filter(x=>x!==id);else SH.pick=p.concat(id).slice(-2);renderPg()},
pgdel:b=>{const p=S.pgs.find(x=>x.id===b.dataset.id);if(!p)return;pgRemove(p.id);SH.pick=SH.pick.filter(x=>x!==p.id);renderPg();toast('已刪除相片',async()=>{if(await pgSave(p)){if(!S.pgs.find(x=>x.id===p.id))S.pgs=S.pgs.concat(p);if(SH.mode==='pg')renderPg()}})},
body:()=>openBody(),steps:()=>openSteps(),cardio:()=>openCardio(),supp:()=>openSupp(),
suppdel:b=>{const L=supps(),x=L.find(y=>y.k===b.dataset.k);if(!x)return;saveSt({supps:L.filter(y=>y!==x)});setTimeout(openSupp,0);toast('已移除「'+x.n+'」',()=>{saveSt({supps:supps().concat(x)});if(SH.mode==='supp')setTimeout(openSupp,0)})},
supphide:()=>{saveSt({showSupp:false});closeSheet();toast('已隱藏補充劑',()=>saveSt({showSupp:true}))},
suppt:b=>{const dd=day(S.sel);dd.supp=dd.supp||{};dd.supp[b.dataset.k]=!dd.supp[b.dataset.k];saveDay(S.sel,dd).then(()=>{});setTimeout(openSupp,0)},
ctype:b=>{const f=$('#cardiof');f.t.value=b.dataset.v;f.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===b))},
cdel:b=>{const d=S.sel,dd=day(d),i=+b.dataset.i,[x]=dd.cardio.splice(i,1);saveDay(d,dd);setTimeout(openCardio,0);toast('已刪除',()=>{const d2=day(d);d2.cardio=(d2.cardio||[]).concat(x);saveDay(d,d2);if(SH.mode==='cardio')setTimeout(openCardio,0)})},
bdel:()=>{const d=S.sel,dd=day(d),o={weight:dd.weight,waist:dd.waist};delete dd.weight;delete dd.waist;saveDay(d,dd);closeSheet();toast('已刪除',()=>{const d2=day(d);['weight','waist'].forEach(k=>{if(o[k]!=null)d2[k]=o[k]});saveDay(d,d2)})},
sdel:()=>{const d=S.sel,dd=day(d),o=dd.steps;delete dd.steps;saveDay(d,dd);closeSheet();toast('已刪除',()=>{const d2=day(d);d2.steps=o;saveDay(d,d2)})},
meal:b=>openMeal(b.dataset.m),
addfood:()=>openAdd(),
editf:b=>openEdit(b.dataset.id),
copyy:()=>{const m=SH.meal,y=day(addDays(S.sel,-1)),it=(y.food||[]).filter(x=>x.m===m);if(!it.length){toast('昨天'+MEALN[m]+'未有記錄');return}addItems(it.map(x=>Object.assign({},x,{id:uid()})));toast('已複製昨天'+MEALN[m]);setTimeout(renderMeal,0)},
combo:()=>{const m=SH.meal;showSheet(shHead('存為常用組合')+`<div class="sh-b"><form id="combof" class="stack"><span class="fld"><input name="n" required placeholder="例如：平日早餐" aria-label="組合名稱"></span><p class="sm mute">儲存這一餐的所有食物，之後在「自訂」一次加入。</p><button class="btn pri wide">儲存</button></form></div>`)},
cat:b=>{SH.cat=b.dataset.c;SH.q='';const i=$('#fsearch');if(i)i.value='';$('#fpick').hidden=true;renderList()},
pick:b=>{SH.pick=b.dataset.id;const f=curFood();if(!f)return;SH.qty=f.q||1;const p=$('#fpick');p.hidden=false;p.innerHTML=pickHTML(f,`<button class="btn pri wide" data-a="addpick">${ic('plus',18,2)}加入${MEALN[SH.meal]}</button>${f.cat==='mine'?`<button class="btn sm danger" data-a="mdel">${ic('trash',16)}刪除這個自訂項目</button>`:''}`);renderPV(f)},
qm:()=>{SH.qty=Math.max(0.5,r1(SH.qty-0.5));$('#qin').value=SH.qty;renderPV(curFood())},
qp:()=>{SH.qty=r1(SH.qty+0.5);$('#qin').value=SH.qty;renderPV(curFood())},
qset:b=>{SH.qty=+b.dataset.v;$('#qin').value=SH.qty;renderPV(curFood())},
addpick:()=>{const f=curFood();if(!f||!(SH.qty>0))return;const m=SH.meal;
  if(f.combo)addItems(f.items.map(x=>Object.assign({},x,{id:uid(),m,q:r1(x.q*SH.qty*100)/100})));else addItems([toItem(f,SH.qty,m)]);
  toast('已加入：'+f.n);openMeal(m)},
mdel:b=>confirm2(b,()=>{const f=curFood(),s=st();if(f.combo)saveSt({combos:s.combos.filter(c=>c.id!==f.id)});else saveSt({custom:s.custom.filter(c=>c.id!==f.id)});$('#fpick').hidden=true;setTimeout(renderList,0)}),
custom:()=>openCustom(),
per:b=>{SH.per=b.dataset.v;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));$('#ulab').hidden=SH.per==='100';$('#glab').hidden=SH.per!=='100'},
upd:()=>{if(!(SH.qty>0))return;const dd=day(S.sel),it=dd.food.find(x=>x.id===SH.item.id);if(it)it.q=r1(SH.qty*100)/100;saveDay(S.sel,dd);openMeal(SH.meal)},
fdel:()=>{const d=S.sel,m=SH.meal,x=SH.item,dd=day(d);dd.food=dd.food.filter(y=>y.id!==x.id);saveDay(d,dd);openMeal(m);toast('已刪除「'+x.n+'」',()=>undoFood(d,m,[x]))},
fdelq:b=>{const d=S.sel,m=SH.meal,dd=day(d),x=(dd.food||[]).find(y=>y.id===b.dataset.id);if(!x)return;dd.food=dd.food.filter(y=>y!==x);saveDay(d,dd);renderMeal();toast('已刪除「'+x.n+'」',()=>undoFood(d,m,[x]))},
mclear:b=>confirm2(b,()=>{const d=S.sel,m=SH.meal,dd=day(d),gone=(dd.food||[]).filter(x=>x.m===m),ph=myPhotos(d,m);dd.food=(dd.food||[]).filter(x=>x.m!==m);saveDay(d,dd);ph.forEach(p=>save('p'+p.id,null));if(ph.length&&S.matePhotos[S.uid])S.matePhotos[S.uid]=S.matePhotos[S.uid].filter(p=>!ph.includes(p));renderMeal();
  toast('已清空'+MEALN[m],()=>{restorePhotos(ph);undoFood(d,m,gone)})}),
phdel:b=>{const p=(S.matePhotos[S.uid]||[]).find(x=>x.id===b.dataset.id);if(!p)return;save('p'+p.id,null);S.matePhotos[S.uid]=S.matePhotos[S.uid].filter(x=>x!==p);renderMeal();toast('已刪除相片',()=>restorePhotos([p]))},
phmanual:()=>{const m=SH.meal;closeSheet();openMeal(m);openAdd()},
postedit:b=>{S.sel=b.dataset.d;openMeal(b.dataset.m)},
photo:b=>openPhoto(b.dataset.m||(SH.mode==='meal'?SH.meal:null)),
phmeal:b=>{SH.meal=b.dataset.m;renderPhoto()},
phgo:()=>{if(!SH.busy)runPhoto()},
phstop:()=>{if(SH.ctl)SH.ctl.abort()},
phadd:()=>addPhoto(),
import:()=>openImport(),
doimport:()=>{const r=applyImport($('#imptxt').value);toast(r);if(r.startsWith('已'))closeSheet()},
recipes:()=>openRecipes(),
recagain:()=>{lsSet('mw-rec',null);openRecipes()},
start:b=>startWorkout(b.dataset.id),
ptab:b=>{S.ptab=b.dataset.id;render(true)},
setplan:b=>{const dd=day(S.sel);dd.plan=b.dataset.id;saveDay(S.sel,dd);toast('已更新')},
illo:b=>{const n=b.dataset.n;S.illo[n]=!showIllo(n);render(true)},
exopen:()=>{},
lib:b=>openLib(b.dataset.to||null),
libcat:b=>{SH.cat=+b.dataset.i;S.libcat=SH.cat;SH.q='';renderLib()},
libadd:b=>libAdd(b.dataset.k),
editplan:b=>openPlanEdit(b.dataset.id),
newplan:()=>{const P_=plans(),id='P'+uid().slice(-6);P_.push({id,name:'新訓練日',ex:[]});savePlans(P_);S.ptab=id;openPlanEdit(id)},
pes:b=>{const P_=plans(),p=P_.find(x=>x.id===SH.id),e=p.ex[+b.dataset.i];e.s=Math.max(1,Math.min(8,e.s+(+b.dataset.d)));savePlans(P_);setTimeout(renderPlanEdit,0)},
pem:b=>{const P_=plans(),p=P_.find(x=>x.id===SH.id),i=+b.dataset.i;if(i<1)return;[p.ex[i-1],p.ex[i]]=[p.ex[i],p.ex[i-1]];savePlans(P_);setTimeout(renderPlanEdit,0)},
pedel:b=>{const P_=plans(),p=P_.find(x=>x.id===SH.id);p.ex.splice(+b.dataset.i,1);savePlans(P_);setTimeout(renderPlanEdit,0)},
pdel:b=>confirm2(b,()=>{const P_=plans().filter(x=>x.id!==SH.id);savePlans(P_,{rot:rot().filter(x=>x!==SH.id)});S.ptab=null;closeSheet()}),
assist:b=>{const e=S.draft.ex[+b.dataset.i];e.assist=!e.assist;saveDraft();render(true)},
ok:b=>{const i=+b.dataset.i,j=+b.dataset.j,e=S.draft.ex[i],x=e.sets[j],row=b.closest('.set'),[ik,ir]=row.querySelectorAll('input');
  if(!x.ok){if(ik.value==='')ik.value=ik.placeholder;if(ir.value==='')ir.value=ir.placeholder;if(ir.value===''){toast('請輸入次數');return}x.kg=ik.value;x.reps=ir.value;x.ok=true;row.classList.add('ok');startTimer(e.rest)}
  else{x.ok=false;row.classList.remove('ok')}saveDraft()},
setadd:b=>{const e=S.draft.ex[+b.dataset.i],l=e.sets[e.sets.length-1];e.sets.push({kg:l?l.kg:'',reps:'',ok:false});saveDraft();render(true)},
setdel:b=>{const e=S.draft.ex[+b.dataset.i];if(e.sets.length>1){e.sets.pop();saveDraft();render(true)}},
exdel:b=>{S.draft.ex.splice(+b.dataset.i,1);saveDraft();render(true)},
discard:b=>confirm2(b,()=>{S.draft=null;saveDraft();stopTimer();render(true);toast('已放棄')}),
finish:()=>finishWorkout(),
tstop:()=>stopTimer(),
wdel:b=>confirm2(b,()=>{save(b.dataset.k,null);toast('已刪除')}),
range:b=>{S.range=+b.dataset.r;render(true)},
mkteam:()=>createTeam(),
teamsheet:()=>openTeam(),
copycode:()=>copyText(fmtCode(S.team)),
leaveteam:b=>confirm2(b,()=>{leaveTeam();closeSheet()}),
sharekey:b=>shareKey(b.dataset.on==='1'),
like:b=>toggleLike(b.dataset.id,b.dataset.d),
col:b=>{saveProf({col:b.dataset.v});setTimeout(renderSettings,50)},
bsex:b=>{const f=$('#bodyplan');f.sex.value=b.dataset.v;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))},
applytgt:b=>{const t=JSON.parse(b.dataset.t);saveSt({targets:{k:t.k,p:t.p,c:t.c,f:t.f},...(t.water?{water:t.water}:{})}).then(syncProfTargets);toast('已更新目標');setTimeout(renderSettings,50)},
review:async()=>{const o=$('#revout');o.innerHTML='<div class="banner"><span class="ai-spin"></span>AI 分析中…</div>';
  try{const r=await aiReview();const t=r&&r.targets||{};o.innerHTML=`<p class="sm">${esc(r.summary||'')}</p>${(r.tips||[]).length?`<ul class="sm" style="margin:6px 0;padding-left:18px">${r.tips.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${t.k?`<div class="between"><span class="sm num">${r0(t.k)} kcal · P ${r0(t.p)} · C ${r0(t.c)} · F ${r0(t.f)}</span><button class="btn sm pri" data-a="applytgt" data-t='${esc(JSON.stringify({k:r0(t.k),p:r0(t.p),c:r0(t.c),f:r0(t.f)}))}'>採用</button></div>`:''}`}
  catch(e){o.innerHTML=`<p class="sm bad-t">${esc(aiErr(e))}</p>`}},
testai:async b=>{b.disabled=true;try{const bal=await dsBalance();lsSet('mw-dsbal',bal.txt||null);const r=await deepseek('只回覆 JSON：{"ok":true}',{maxTokens:30});toast(r&&r.ok?'DeepSeek 運作正常'+(bal.txt?'，餘額 '+bal.txt:''):'有回應，但格式不符')}catch(e){toast(aiErr(e))}b.disabled=false;if(SH.mode==='settings')renderSettings()},
logout:b=>confirm2(b,async()=>{closeSheet();lsSet('mw-localonly',null);await FB.signOut(S.auth)}),
gologin:()=>{lsSet('mw-localonly',null);closeSheet();if(S.auth){S.mode='login';render(true)}else boot()},
savecfg:()=>{let c;try{c=JSON.parse($('#fbcfg').value.trim().replace(/^[^{]*/,'').replace(/;?\s*$/,'').replace(/(\w+)\s*:/g,'"$1":').replace(/""/g,'"').replace(/'/g,'"'))}catch(e){toast('格式不正確');return}if(!c.apiKey||!c.projectId){toast('缺少 apiKey 或 projectId');return}lsSet('mw-fbconfig',c);location.reload()},
copysum:()=>copyText(summary()).then(ok=>{if(!ok){$('#restore').value=summary();toast('請手動複製')}}),
dlbak:()=>{const o=Object.assign({},S.docs);Object.keys(o).forEach(k=>{if(k[0]==='p')delete o[k]});const blob=new Blob([JSON.stringify({myworkoutBackup:2,date:todayISO(),docs:o})],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Myworkout-'+todayISO()+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)},
restore:b=>{const o=parseBackup($('#restore').value);if(!o){toast('格式不正確');return}confirm2(b,async()=>{const n=await importDocs(o);toast(`已還原 ${n} 項記錄`)})},
migrate:async b=>{const old=localOld();if(!old)return;b.disabled=true;b.textContent='搬遷中…';
  try{const n=await importDocs(old.docs);lsSet('mw-migrated-'+S.uid,true);S.migrate=null;toast(`已搬 ${n} 項記錄到雲端`);render(true);if(SH.mode==='settings')renderSettings()}
  catch(e){console.warn(e);toast('搬遷失敗：'+(e.code||e.message));b.disabled=false}},
regtog:()=>{S.reg=!S.reg;S.loginErr='';render(true)},
forgot:async()=>{const em=($('#loginf')||{}).email;const v=em&&em.value.trim();if(!v){S.loginErr='先輸入電郵';render(true);return}try{await FB.sendPasswordResetEmail(S.auth,v);toast('已寄出重設密碼電郵')}catch(e){S.loginErr=AUTHERR[e.code]||e.code;render(true)}},
localonly:()=>{lsSet('mw-localonly',true);S.mode='local';loadLocal();render(true)},
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const f=ACT[b.dataset.a];if(f){if(b.tagName!=='LABEL')e.preventDefault();f(b)}});
document.addEventListener('input',e=>{const el=e.target;
  if(el.id==='phnote'){SH.note=el.value;const g=document.querySelector('[data-a=phgo]');if(g)g.disabled=!(SH.blobs.length||SH.note)||SH.busy;return}
  if(el.id==='fsearch'){SH.q=el.value.trim();$('#fpick').hidden=true;renderList();return}
  if(el.id==='qin'){const v=parseFloat(el.value);if(v>0){SH.qty=v;renderPV(curFood())}return}
  if(el.dataset.k&&S.draft&&el.dataset.i!==undefined){const x=S.draft.ex[+el.dataset.i].sets[+el.dataset.j];x[el.dataset.k]=el.value;saveDraft();return}
  if(el.id==='dnote'&&S.draft){S.draft.note=el.value;saveDraft()}});
document.addEventListener('change',async e=>{const el=e.target;
  if(el.id==='phfile'){const fs=[...el.files].slice(0,4);if(!fs.length)return;(SH.urls||[]).forEach(u=>URL.revokeObjectURL(u));SH.urls=fs.map(f=>URL.createObjectURL(f));SH.res=null;SH.err='';renderPhoto();SH.blobs=await Promise.all(fs.map(f=>toJpeg(f)));renderPhoto();return}
  if(el.dataset.pon!==undefined){SH.res.items[+el.dataset.pon].on=el.checked;renderPhoto();return}
  if(el.dataset.pq!==undefined){const v=parseFloat(el.value);if(v>0)SH.res.items[+el.dataset.pq].q=v;renderPhoto();return}
  if(el.id==='phshare'){SH.share=el.checked;return}
  if(el.id==='progsel'){S.prog=el.value;el.blur();render(true);return}
  if(el.id==='sharemeals'){await saveSt({shareMeals:el.checked});Object.keys(S.docs).filter(k=>k[0]==='d'&&k>=dayKey(addDays(todayISO(),-7))).forEach(k=>mealMirror(k,S.docs[k]));toast(el.checked?'小隊會看到你的飲食':'已停止分享');return}
  if(el.id==='pgfile'){addPg(el.files);return}
  if(el.id==='showsupp'){await saveSt({showSupp:el.checked});toast(el.checked?'今日頁會顯示補充劑':'已隱藏補充劑');return}
  if(el.id==='illodef'){lsSet('mw-illo-def',el.checked||null);S.illo={};return}
  if(el.id==='prot'){const R=rot().filter(x=>x!==SH.id);if(el.checked)R.push(SH.id);saveSt({rot:R});return}
  if(el.id==='pname'){const P_=plans(),p=P_.find(x=>x.id===SH.id);p.name=el.value.trim().slice(0,12)||p.name;savePlans(P_);return}
  if(el.id==='mascotfile'){const f=el.files[0];if(!f)return;if(f.size>2.5e6){toast('圖片太大（最多 2.5 MB）');return}const url=await blobURL(f);try{localStorage.setItem('mw-mascot-img',JSON.stringify(url));saveUI({mascot:'custom',showMascot:true});toast('已更換吉祥物')}catch(x){toast('圖片太大，未能儲存')}return}
  if(el.id==='bakfile'){const f=el.files[0];if(!f)return;const o=parseBackup(await f.text());if(!o){toast('檔案格式不正確');return}const n=await importDocs(o);toast(`已還原 ${n} 項記錄`);return}});
document.addEventListener('submit',async e=>{e.preventDefault();const f=e.target;const num=k=>parseFloat(f[k]&&f[k].value);
  if(f.id==='loginf'){doLogin(f);return}
  if(f.id==='cform'){const g=k=>parseFloat(f[k].value)||0;let it={id:'c'+uid(),n:f.n.value.trim(),u:f.u.value.trim(),k:g('k'),p:g('p'),c:g('c'),f:g('f')};let q=1;
    if(SH.per==='100'){const gr=g('g');if(!(gr>0)){toast('請填實際份量');return}it=Object.assign(it,{u:'100g／ml'});q=gr/100}
    if(!it.n||!it.u)return;if(f.keep.checked){const s=st();saveSt({custom:(s.custom||[]).concat(it)})}addItems([toItem(it,q,SH.meal)]);toast('已加入：'+it.n);openMeal(SH.meal);return}
  if(f.id==='combof'){const n=f.n.value.trim();if(!n)return;const it=(day(S.sel).food||[]).filter(x=>x.m===SH.meal).map(({id,m,...r})=>r);const s=st();saveSt({combos:(s.combos||[]).concat({id:'m'+uid(),n,items:it})});toast('已儲存組合：'+n);openMeal(SH.meal);return}
  if(f.id==='bodyf'){const dd=day(S.sel);['weight','waist'].forEach(k=>{const v=num(k);if(isNaN(v))delete dd[k];else dd[k]=v});saveDay(S.sel,dd);toast('已記錄');closeSheet();return}
  if(f.id==='stepf'){const dd=day(S.sel),v=num('steps');if(isNaN(v))delete dd.steps;else dd.steps=v;saveDay(S.sel,dd);closeSheet();return}
  if(f.id==='cardiof'){const m=num('m');if(!(m>0)){toast('請輸入分鐘');return}const dd=day(S.sel);dd.cardio=(dd.cardio||[]).concat({t:f.t.value,min:m,note:f.nt.value.trim()});saveDay(S.sel,dd);toast('已記錄');setTimeout(openCardio,0);return}
  if(f.id==='tgtf'){const t={k:num('k'),p:num('p'),c:num('c'),f:num('f')};if(!(t.k>0&&t.p>0)){toast('請填寫熱量和蛋白質');return}const g=num('goal');if(!isNaN(g)&&(g<30||g>250)){toast('請檢查目標體重');return}await saveSt({targets:t,water:num('water')||2500,steps:num('steps')||7000,goalW:isNaN(g)?null:r1(g)});syncProfTargets();toast('已更新目標');return}
  if(f.id==='bodyplan'){const b={sex:f.sex.value,age:num('age'),h:num('h'),w:num('w'),act:f.act.value,speed:f.speed.value};if(!(b.age>10&&b.h>100&&b.w>30)){toast('請檢查資料');return}
    const t=calcTargets(b);saveSt({body:b});$('#calcout').innerHTML=`<div class="banner" style="flex-direction:column"><span class="sm">維持熱量約 ${fmtN(t.tdee)} kcal，建議：</span><span class="num">${fmtN(t.k)} kcal · P ${t.p} · C ${t.c} · F ${t.f} · 水 ${r1(t.water/1000)} L</span><button type="button" class="btn sm pri" data-a="applytgt" data-t='${esc(JSON.stringify(t))}'>採用</button></div>`;return}
  if(f.id==='keyf'){const k=f.key.value.trim();if(isOldKey(k)){toast('這是 Gemini 金鑰，請貼上 DeepSeek 金鑰（sk- 開頭）');return}await saveSt({aiKey:k});lsSet('mw-dsbal',null);lsSet('mw-models',null);lsSet('mw-model',null);toast(k?'已儲存金鑰，可按「測試」檢查':'已清除金鑰');if(SH.mode==='settings')renderSettings();return}
  if(f.id==='proff'){const n=f.name.value.trim().slice(0,12);if(n){await saveProf({name:n});toast('已更新');renderSettings()}return}
  if(f.id==='sleepf'){const d=S.sel,dd=day(d),v=num('h');if(isNaN(v))delete dd.sleep;else if(v<0||v>16){toast('請輸入 0–16 小時');return}else dd.sleep=r1(v);saveDay(d,dd);closeSheet();return}
  if(f.id==='goalf'){const v=num('g');if(!isNaN(v)&&(v<30||v>250)){toast('請檢查目標體重');return}await saveSt({goalW:isNaN(v)?null:r1(v)});closeSheet();toast('已更新目標體重');return}
  if(f.id==='suppf'){const n=f.n.value.trim().slice(0,30);if(!n)return;await saveSt({supps:supps().concat({k:'s'+uid().slice(-8),n}),showSupp:true});openSupp();return}
  if(f.id==='joinf'){joinTeam(f.code.value);return}
  if(f.id==='exnamef'){const n=f.n.value.trim();if(n)libAdd(null,n);return}
});
addEventListener('keydown',e=>{if(e.key==='Escape'&&sheet.classList.contains('show'))closeSheet()});

/* ===== 啟動 ===== */
async function boot(){
  if(fbConfig()&&!lsGet('mw-localonly')){S.mode='boot';render(true);const ok=await loadFirebase();if(!ok){S.mode='local';loadLocal();toast('未能載入雲端，暫用本機記錄')}
    setTimeout(()=>{if(S.mode==='boot'){S.mode='login';render(true)}},8000)}
  else{S.mode='local';loadLocal()}
  render(true);
}
boot();
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
