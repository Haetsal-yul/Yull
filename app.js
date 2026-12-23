/* 율 테이블 · 화면 동작 (index.html에서 떼어냄) */
{
const t=(k,v={})=>String(TEXT[k]??k).replace(/\{([^{}]+)\}/g,(m,n)=>n in v?v[n]:m);
const tH=(k,v={})=>String(TEXT[k]??k).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])).replace(/\{([^{}]+)\}/g,(m,n)=>n in v?v[n]:m);
function applyText(){
  document.querySelectorAll('[data-t]').forEach(el=>{el.textContent=t(el.dataset.t)});
  document.querySelectorAll('[data-tp]').forEach(el=>{el.placeholder=t(el.dataset.tp)});
  document.querySelectorAll('[data-ta]').forEach(el=>{el.setAttribute('aria-label',t(el.dataset.ta))});
}

const KEY='rpt.v2',VKEY='rpt.view';
const SAMPLE=`제목: 마지막 열차

// 예시 시나리오 · 지우고 직접 작성 가능

## 폐역의 밤
지향점: 비 오는 밤, 두 사람은 운행이 끊긴 간이역에 갇혔다.
서로 처음 보는 사이인 척하지만, 사실은 아는 얼굴이다.
목표: 왜 이 역에 왔는지 하나씩 털어놓기.
다음: 창고 탐색

## 창고 탐색
탐색: 11
지향점: 역무실 뒤 창고에 비상 열쇠가 있다는 메모를 찾았다. 둘이 함께 창고를 뒤진다.
성공: 녹슨 철제 상자 안에서 열쇠와 오래된 편지 한 장이 나왔다. → 열차가 온다
실패: 선반이 무너지며 랜턴이 꺼졌다. 어둠 속에서 서로의 손만 겨우 잡혔다. → 철길을 걷다

## 열차가 온다
지향점: 열쇠로 신호실 문을 열자 멀리서 불빛이 다가온다. 편지의 수신인은 둘 중 한 사람이다.
다음: 새벽

## 철길을 걷다
지향점: 랜턴 없이 철길을 따라 다음 역까지 걷기로 한다. 어둠 속이라 오히려 솔직한 말이 나온다.
다음: 새벽

## 새벽
지향점: 날이 밝는다. 밤사이 한 말을 없던 일로 할지, 이어갈지 정하기.`;
const COLORS=['#ff7a6b','#b49cf0','#6fd3c1','#f2c45a','#7fb2ff','#f28cc0'];
const FONTS=[['Gowun Batang','고운바탕'],['Noto Serif KR','본명조 (Noto Serif KR)'],['Gowun Dodum','고운돋움'],['IBM Plex Sans KR','IBM Plex Sans KR']];   /* 나눔명조 · 함렛은 목록에서만 뺌 (소품 카드 · 방 카드 숫자에 그대로 씀) */
const SITE_GROUPS=[['site_g_dark',['plum','deep','graphite','indigo']],['site_g_light',['day','baekja','apricot','lime']],['site_g_sepia',['photo','lamp']]];
const SITES=[['plum','site_dark','#1b1424','#f3eef8','#e78174','#eee9f3'],['day','site_light','#f6f3fa','#efe8f7','#b8574a','#231a2e'],['deep','site_deep','#081523','#e8f1fc','#ef8f7c','#e5ecf5'],['graphite','site_graphite','#101419','#edf0f4','#e8b36a','#e9ebee'],['indigo','site_indigo','#0c112a','#ebf0fe','#7fd1c4','#e7ebf6'],['baekja','site_baekja','#f5f7f9','#e9edf2','#8a3b5c','#181b1f'],['apricot','site_apricot','#fff2ec','#fce6db','#b23f2f','#26160e'],['lime','site_lime','#f4f7ea','#e9efd6','#9a4a2a','#191c0c'],['photo','site_photo','#f6efe8','#f0e4d7','#6e5236','#23180d'],['lamp','site_lamp','#1c1107','#f7eee7','#e5a85c','#f0eae4']];
const PAPERS=['soft','bold'];   /* '선만'은 뺌: 예전에 고른 사람은 '은은하게'로 */
const CARDS=[['glass','유리 패널'],['receipt','영수증'],['ticks','모서리 눈금'],['type','타자기'],['slab','석판']];
/* 소품: 쪽지·구겨진 쪽지·노트·편지·문서·휴대폰(메시지·잠금화면) · 처음엔 접힌 카드, 보는 사람마다 눌러서 펼침 */
const PROPOPEN=(()=>{try{return new Set(JSON.parse(localStorage.getItem('yull.propopen')||'[]'))}catch(e){return new Set()}})(),PROPANIM=new Set();
const propSave=()=>{try{const old=JSON.parse(localStorage.getItem('yull.propopen')||'[]');old.forEach(x=>PROPOPEN.add(x));localStorage.setItem('yull.propopen',JSON.stringify([...PROPOPEN].slice(-400)))}catch(e){}};
const PROP_IC={paper:'<svg viewBox="0 0 24 24" aria-hidden="true"><path class="s" d="M6 3h8l4 4v14H6z"/><path class="s" d="M14 3v4h4M9 12h6M9 15h6M9 18h4"/></svg>',
  letter:'<svg viewBox="0 0 24 24" aria-hidden="true"><path class="s" d="M3 6h18v12H3z"/><path class="s" d="M3 6l9 7 9-7"/></svg>',
  phone:'<svg viewBox="0 0 24 24" aria-hidden="true"><path class="s" d="M7 2.5h10a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 20V4A1.5 1.5 0 0 1 7 2.5z"/><path class="s" d="M10 5h4M11 18.5h2"/></svg>'};
const propIc=k=>PROP_IC[k==='letter'?'letter':k==='msg'||k==='lock'?'phone':'paper'];
const RL=x=>YullEditor.richLine(x,esc),RT=x=>YullEditor.rich(x||'',esc);
function propBody(e){const f=e.f||{},k=e.kind;
  if(k==='memo')return`<div class="pr-memo-w"><span class="ptape"></span><div class="pr-memo rich">${RT(f.body)}</div></div>`;
  if(k==='crumple')return`<div class="pr-cr-w"><div class="pr-cr rich">${RT(f.body)}</div></div>`;
  if(k==='note')return`<div class="pr-nb"><span class="prip"></span><span class="pholes"><i></i><i></i><i></i><i></i></span>${f.date?`<span class="pdate">${RL(f.date)}</span>`:''}<div class="rich">${RT(f.body)}</div></div>`;
  if(k==='letter'||k==='doc')needFont('myeongjo');
  if(k==='letter')return`<div class="pr-letter">${f.to?`<p class="pto">${RL(f.to)}</p>`:''}<div class="rich">${RT(f.body)}</div>${f.from?`<p class="pfrom">${RL(f.from)}</p>`:''}${f.seal?`<span class="pwax">${esc(f.seal)}</span>`:''}</div>`;
  if(k==='doc')return`<div class="pr-doc">${f.title||f.org?`<div class="phd">${f.title?`<b>${RL(f.title)}</b>`:''}${f.org?`<small>${RL(f.org)}</small>`:''}</div>`:''}<div class="rich">${RT(f.body)}</div>${f.stamp?`<span class="pstamp">${esc(f.stamp).split(/\s+/).join('<br>')}</span>`:''}</div>`;
  const sbar=`<div class="psbar"><span>${esc(k==='lock'?'':f.time||'')}</span><span>${esc(f.batt||'')}</span></div>`;
  if(k==='msg'){const nm=YullEditor.fill(f.name||''),ini=[...YullEditor.plain(nm).trim()][0]||'';
    const rows=String(f.lines||'').split('\n').map(l=>l.trim()).filter(Boolean).map(l=>l[0]==='>'?`<div class="pbb pout">${RL(l.slice(1).trim())}</div>`:l[0]==='@'?`<span class="ptm">${RL(l.slice(1).trim())}</span>`:l[0]==='#'?`<span class="prd">${RL(l.slice(1).trim())}</span>`:`<div class="pbb pin">${RL(l)}</div>`).join('');
    return`<div class="pr-phone"><span class="pisl"></span><div class="pscr pmsg">${sbar}${nm.trim()?`<div class="ptop"><span class="pav">${esc(ini)}</span><b>${RL(f.name)}</b></div>`:''}<div class="plist">${rows}</div>${f.inp?`<div class="pinp">${RL(f.inp)}</div>`:''}</div></div>`}
  const nts=String(f.notes||'').split('\n').map(l=>l.trim()).filter(Boolean).slice(0,6).map(l=>{const hot=l[0]==='!',p=(hot?l.slice(1):l).split('|').map(x=>x.trim());return`<div class="pnt${hot?' phot':''}"><b>${RL(p[0]||'')}</b>${p[2]?`<span>${RL(p[2])}</span>`:''}${p[1]?`<br>${RL(p[1])}`:''}</div>`}).join('');
  return`<div class="pr-phone"><span class="pisl"></span><div class="pscr plock bg-${['night','dawn','dark'].includes(f.bg)?f.bg:'night'}"><span class="psnow"></span>${sbar}${f.date?`<div class="pdt">${RL(f.date)}</div>`:''}${f.clock?`<div class="pclk">${esc(f.clock)}</div>`:''}<div class="pnts">${nts}</div><span class="pbot"></span></div></div>`}
function propHTML(e,live){
  if(e.peek){const rl=(ROOM&&ROOM.state&&ROOM.state.roles)||{},w=rl.A===e.role?'A':rl.B===e.role?'B':null;
    return`<div class="coinlog"><span class="pd" aria-hidden="true"></span><span class="ct">${tH('prop_peek',{누가:esc(w?slotNick(w):t('rg_partner'))})}</span></div>`}
  if(live&&!PROPOPEN.has(e.id))return`<div class="propc"><span class="pic">${propIc(e.kind)}</span><span class="pt"><b>${NT(e.label||t('prop_closed_'+e.kind))}</b><small>${tH('prop_hint')}</small></span><button class="hot cut" data-prop-open="${esc(e.id)}">${tH('prop_open')}</button></div>`;
  const an=live&&PROPANIM.has(e.id);if(an)setTimeout(()=>PROPANIM.delete(e.id),700);
  return`<div class="propv k-${esc(e.kind)}${an?' unfold':''}">${propBody(e)}</div>`}
const CR='<i class="cr"></i><i class="cr"></i><i class="cr"></i><i class="cr"></i>';
/* 선택지 조건: 지금 방 상태로 고를 수 있는지 (안 맞으면 흐리게 보이고 못 누름) */
const optCtx=s=>({items:s.items,roles:s.roles,vars:s.vars,clues:s.clues,vdefs:(scen(s.src).vars)||[]});
const optOkS=(o,s)=>YullEditor.optOk(o,optCtx(s));
function choicePair(log){const pk=new Map(),hid=new Set();let cur=null;
  log.forEach(e=>{if(e.t==='scene'){cur=e.opts?e:null;return}if(e.t==='pick'&&cur){pk.set(cur.id,e.label);hid.add(e.id);cur=null}});return{pk,hid}}
/* 얼굴 사진은 이 사이트가 만든 사진 데이터만 (규칙 4-35와 같은 조건) · 그 밖의 값은 없는 것으로 */
const okImg=v=>typeof v==='string'&&/^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(v)?v:'';
const ICD=k=>{const v=YullEditor.icon(k||'');return v?`<div class="ic">${v}</div>`:'<div class="ic nil" aria-hidden="true"></div>'};
const DIE='<svg width="56" height="60" viewBox="0 0 56 60" aria-hidden="true"><path class="f2" d="M28 3l23 13v28L28 57 5 44V16z"/><path class="f1" d="M28 15L45 41H11z"/><path class="ed" d="M28 15V3M28 15L51 16M28 15L5 16M45 41L51 16M45 41L51 44M45 41L28 57M11 41L5 16M11 41L5 44M11 41L28 57"/></svg>';
/* 던지기: 왼쪽 위에서 굴러 들어와 두 번 튀고, 살짝 눌리며 착지 */
const ROLL_MS=1500,LAND=.84;
const KF=[
  {offset:0,transform:'translate(-38px,-30px) rotate(-560deg) scale(.7)',opacity:0,easing:'cubic-bezier(.3,0,.7,1)'},
  {offset:.12,opacity:1},
  {offset:.38,transform:'translate(-16px,0) rotate(-250deg) scale(1)',easing:'cubic-bezier(.2,.8,.4,1)'},
  {offset:.52,transform:'translate(-7px,-14px) rotate(-110deg) scale(1)',easing:'cubic-bezier(.6,0,.8,.6)'},
  {offset:.66,transform:'translate(-2px,0) rotate(-30deg) scale(1)',easing:'cubic-bezier(.2,.8,.4,1)'},
  {offset:.75,transform:'translate(0,-4px) rotate(-8deg) scale(1)',easing:'ease-in'},
  {offset:LAND,transform:'translate(0,0) rotate(0deg) scale(1.1,.9)',easing:'ease-out'},
  {offset:1,transform:'translate(0,0) rotate(0deg) scale(1)',opacity:1}];
const SKF=[
  {offset:0,opacity:0,transform:'translateX(-38px) scale(.4)'},
  {offset:.38,opacity:.9,transform:'translateX(-16px) scale(1)'},
  {offset:.52,opacity:.35,transform:'translateX(-7px) scale(.6)'},
  {offset:.66,opacity:.9,transform:'translateX(-2px) scale(1)'},
  {offset:.75,opacity:.7,transform:'scale(.85)'},
  {offset:LAND,opacity:1,transform:'scale(1.12)'},
  {offset:1,opacity:.8,transform:'scale(1)'}];

const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const col=c=>{const i=COLORS.indexOf(c);return`var(--p${i<0?1:i})`};
const hm=t=>{const d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const day=t=>{const d=new Date(t);return `${d.getFullYear()}. ${d.getMonth()+1}. ${d.getDate()}.`};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const d20=()=>{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%20+1};
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let toastT;
function toast(msg){const el=$('#toast');el.textContent=msg;el.style.display='block';clearTimeout(toastT);toastT=setTimeout(()=>{el.style.display='none'},3200)}

function parse(srcText){
  const sc={title:t('untitled'),scenes:[],errors:[]};let cur=null,last=null;
  String(srcText).split(/\r?\n/).forEach((raw,i)=>{
    const l=raw.trim();if(!l||l.startsWith('//'))return;
    if(l.startsWith('##')){cur={name:l.replace(/^#+/,'').trim(),goal:'',next:'',check:null,ok:null,no:null};sc.scenes.push(cur);last='goal';return}
    const m=l.match(/^(제목|지향점|다음|탐색|성공|실패)\s*[:：]\s*(.*)$/);
    if(m&&m[1]==='제목'){sc.title=m[2]||sc.title;return}
    if(!cur){sc.errors.push(t('err_before',{줄:i+1}));return}
    if(!m){
      if(last==='goal')cur.goal+=(cur.goal?'\n':'')+l;
      else if(last==='ok'&&cur.ok)cur.ok.text+='\n'+l;
      else if(last==='no'&&cur.no)cur.no.text+='\n'+l;
      else sc.errors.push(t('err_unknown',{줄:i+1,내용:l}));
      return}
    const k=m[1],v=m[2];
    if(k==='지향점'){cur.goal=v;last='goal'}
    else if(k==='다음'){cur.next=v;last=null}
    else if(k==='탐색'){
      const d=v.match(/(\d+)\s*(?:이상)?\s*$/);
      if(d&&+d[1]>=1&&+d[1]<=20)cur.check={target:+d[1]};
      else sc.errors.push(t('err_target',{줄:i+1}));
      last=null}
    else{
      const p=v.split(/\s*(?:→|->)\s*/);const next=p.length>1?p.pop():'';
      const o={text:p.join(' → '),next};
      if(k==='성공'){cur.ok=o;last='ok'}else{cur.no=o;last='no'}}
  });
  const names=sc.scenes.map(s=>s.name);
  if(!sc.scenes.length)sc.errors.push(t('err_none'));
  names.forEach((n,i)=>{if(names.indexOf(n)!==i)sc.errors.push(t('err_dup',{장면:n}))});
  sc.scenes.forEach(s=>{
    [s.next,s.ok&&s.ok.next,s.no&&s.no.next].filter(Boolean).forEach(r=>{if(!names.includes(r))sc.errors.push(t('err_missing',{장면:s.name,대상:r}))});
    if(s.check&&(!s.ok||!s.no))sc.errors.push(t('err_check',{장면:s.name}));
    if(!s.goal)sc.errors.push(t('err_goal',{장면:s.name}));
  });
  return sc;
}

function segs(msgText){
  const src=String(msgText).replace(/\\\(/g,'').replace(/\\\)/g,'');
  const out=[],re=/\*\*([\s\S]+?)\*\*|\(([^()\n]*)\)/g;let i=0,m;
  const add=(k,x)=>{x=x.replace(//g,'(').replace(//g,')').trim();if(!x)return;const p=out[out.length-1];if(p&&p.k===k)p.text+=' '+x;else out.push({k,text:x})};
  while((m=re.exec(src))){add('say',src.slice(i,m.index));add('act',m[1]??m[2]);i=re.lastIndex}
  add('say',src.slice(i));return out;
}

/* state */
let S=null,V={site:'auto',card:'glass',fs:'Gowun Batang',fa:'Gowun Dodum',oocSeen:{}};
try{S=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
try{Object.assign(V,JSON.parse(localStorage.getItem(VKEY)||'{}'))}catch(e){}
{const OLD={hanji:'baekja',film:'graphite',sakura:'apricot',olive:'lamp',mint:'lime',sepia:'photo',cocoa:'lamp'};if(OLD[V.site])V.site=OLD[V.site]}   /* 지운 테마를 쓰던 사람은 가장 비슷한 새 테마로 */
if(V.site!=='auto'&&!SITES.some(x=>x[0]===V.site))V.site='auto';if(!FONTS.some(f=>f[0]===V.fs))V.fs='Gowun Batang';if(!FONTS.some(f=>f[0]===V.fa))V.fa='Gowun Dodum';if(!CARDS.some(x=>x[0]===V.card))V.card='glass';if(!PAPERS.includes(V.paper))V.paper='soft';if(!PAPERS.includes(V.paper))V.paper='soft';delete V.skin;if(!V.oocSeen||typeof V.oocSeen!=='object')V.oocSeen={};
function saveV(){try{localStorage.setItem(VKEY,JSON.stringify(V))}catch(e){}}
/* ===== 방 상태 ===== */
let ROOM=null,ROOMLOG=[],ROOMOOC=[],MYROOMS=[],SCENARIOS=[],PROFS=new Map(),seenLog=new Set(),logLoaded=false;
let unRoom=null,unLog=null,unOoc=null,unMyRooms=null,unScen=null,unTyp=null;
const curS=()=>ROOM?{id:ROOM.id,title:ROOM.title,src:ROOM.src,started:ROOM.createdAt,scene:ROOM.state.scene,ready:ROOM.state.ready||{A:false,B:false},check:ROOM.state.check,ended:ROOM.state.ended,clues:ROOM.state.clues||[],pick:ROOM.state.pick||{A:null,B:null},duel:ROOM.state.duel||{A:null,B:null},roles:ROOM.state.roles||{A:null,B:null},cast:ROOM.state.cast||null,pos:ROOM.state.pos||null,myRole:speaker&&ROOM.state.roles?ROOM.state.roles[speaker]:null,tries:ROOM.state.tries||0,items:ROOM.state.items||null,vars:ROOM.state.vars||null,sp:ROOM.state.sp||null,mute:!!ROOM.state.mute,log:ROOMLOG,ooc:ROOMOOC,sound:ROOM.sound||{},players:ROOM.players,code:ROOM.code}:null;
/* 시나리오 읽기: 노드 형식이면 편집기 해석, 예전 글 형식이면 장면 이름을 id로 사용 */
const SCEN=new Map();
function scen(src){
  if(SCEN.has(src))return SCEN.get(src);
  const d=YullEditor.readSrc(src)||YullEditor.fromText(parse(src),true);
  const r=YullEditor.compile(d,t);
  if(SCEN.size>20)SCEN.clear();SCEN.set(src,r);return r;
}
const sceneOf=s=>scen(s.src).scenes.find(x=>x.id===s.scene);
const chkW=s=>{const g=ROOM&&ROOM.graph&&ROOM.graph[s.scene];return g&&g.k==='c'&&Number.isInteger(g.w)?g.w:0};
const prof=id=>S.profiles.find(p=>p.id===id)||PROFS.get(id);
const slotP=w=>{const pl=ROOM&&ROOM.players&&ROOM.players[w];if(!pl)return null;const key=pl.uid+'/'+pl.pid,live=PROFS.get(key)||{};return{id:key,name:pl.name,nick:pl.nick||'',color:live.color||pl.color,img:live.img||''}};
const legacy=()=>!!ROOM&&(!ROOM.graph||Object.values(ROOM.graph).some(g=>!g||!g.k)||!Array.isArray(ROOM.state.clues));
const other=w=>w==='A'?'B':'A';
const roleOf=u=>ROOM&&ROOM.players?(ROOM.players.A&&ROOM.players.A.uid===u?'A':ROOM.players.B&&ROOM.players.B.uid===u?'B':null):null;
const slotName=w=>(slotP(w)||{}).name||w;
const slotNick=w=>{const p=slotP(w)||{};return(p.nick||'').trim()||p.name||w};
let speaker=null;
const anim=new Map();


/* 얼굴 사진 글자열(약 9KB)을 대사마다 복사해 넣지 않고, 이 브라우저 안의 짧은 주소 하나로 바꿔 함께 씀 · 내보내기 파일에는 원본을 넣음 */
const IMGURL=new Map();
function imgSrc(d){if(!okImg(d))return'';if(EXPV)return d;let u=IMGURL.get(d);if(u)return u;
  try{const[h,b]=d.split(','),s=atob(b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);u=URL.createObjectURL(new Blob([a],{type:h.slice(5,h.indexOf(';'))}))}catch(e){u=d}
  IMGURL.set(d,u);return u}
function av(pid,name,color,cls){
  const p=prof(pid);
  if(p&&okImg(p.img))return`<img class="av ${cls||''}" src="${esc(imgSrc(p.img))}" alt="">`;
  const n=(p&&p.name)||name||'?';
  return`<span class="av ${cls||''}" style="background:${col((p&&p.color)||color)}" aria-hidden="true">${esc([...n][0]||'?')}</span>`;
}
/* 두 사람을 나란히 보여줄 때 순서: 공수가 정해졌으면 공 → 수 (리버시블 · 포지션 없음이면 A → B) */
const ORDP=p=>p&&!p.r&&p.g==='B'?['B','A']:['A','B'];
const ORD=s=>ORDP((s&&s.pos)||(ROOM&&ROOM.state&&ROOM.state.pos)||null);
let JPOS=null;   /* 판정 카드 좌우: 지금 그리는 카드가 굴려진 때의 포지션 */
/* 기록의 포지션 줄(posc)을 따라가며 판정마다 '굴린 때의 공수'를 기억 → 나중에 공수가 바뀌어도 옛 카드 좌우는 그대로
   마지막 포지션 줄 뒤의 판정은 지금 상태(cur)를 따름 (시험 방의 공수 바꾸기 포함) */
const posTrack=(log,cur)=>{const m=new Map();let p=null,last=-1;log.forEach((e,i)=>{if(e.t==='posc')last=i});
  log.forEach((e,i)=>{if(e.t==='posc'){if(e.why==='revset')p={g:e.g,r:true};else if(e.why==='set'||e.why==='flip')p={g:e.g,r:!!(p&&p.r)}}
    if(e.t==='dice'||e.t==='sdice')m.set(e.id,i>last?(cur||p):p)});return m};
const jLeft=()=>JPOS&&!JPOS.r&&JPOS.g?JPOS.g:'A';
const jDie=(v,roll,side)=>`<div class="die${roll?' rolling':''}" data-side="${side}"><span class="shd"></span><div class="body">${DIE}<span class="num" data-v="${esc(String(v))}">${roll?'':esc(String(v))}</span></div></div>`;
const jSlot=(v,roll,side,nm)=>`<div class="jd ${side}">${jDie(v,roll,side)}<span class="jn">${esc(nm||'')}</span></div>`;
const jEmpty=side=>`<div class="jd ${side} empty"><svg class="jgh" width="56" height="60" viewBox="0 0 56 60" aria-hidden="true"><path d="M28 3l23 13v28L28 57 5 44V16z"/></svg><span class="jn"></span></div>`;
function entry(e,live){
  if(e.t==='scene'&&e.mission!=null&&live&&!MREV.has(e.id))return`<div class="mgate"><button class="hot cut" data-mrev="${esc(e.id)}">${tH('mission_open')}</button><small>${tH('mission_arrived')}</small></div>`;
  if(e.t==='scene'&&e.mission!=null){
    let coin='';
    if(live&&ROOM){const s=curS(),sc=s&&sceneOf(s),ml=s&&missionLog(s);
      if(sc&&sc.parts&&ml&&ml.id===e.id&&!s.cast&&!s.ended)coin=`<div class="mcoin"><button class="cut" data-coin${!speaker?' disabled':''}>${tH('coin_btn',{가:esc(sc.parts[0]),나:esc(sc.parts[1])})}</button><small>${tH('coin_tip')}</small></div>`}
    return`<div class="syswin mission">${CORNERS}${sysHead(e,e.name,'mission_label')}${e.goal?`<div class="mgoal rich">${YullEditor.rich(e.goal,esc)}</div>`:''}${sysBody(e.mission||'')}${coin}</div>`}
  if(e.t==='rpick'){const pl=(NAMEVIEW||(ROOM&&ROOM.players))||{},nm=esc((pl[e.g]&&((pl[e.g].nick||'').trim()||pl[e.g].name))||e.g);
    return`<div class="coinlog"><span class="${e.why==='alt'?'pd':'cn'}" aria-hidden="true"></span><span class="ct">${tH(e.why==='alt'?'rpick_alt':'rpick_coin',{이름:nm})}</span></div>`}
  if(e.t==='posc'){const pl=(NAMEVIEW||(ROOM&&ROOM.players))||{};
    return`<div class="coinlog posl"><span class="pd" aria-hidden="true"></span><span class="ct">${tH(e.why==='revset'?'posc_revset':'posc_'+(e.why==='flip'?'flip':e.why==='rev'?'rev':'set'),posNames(e.g,pl))}</span></div>`}
  if(e.t==='rcoin'){const st=COINANIM.get(e.id),el=st?Date.now()-st:1e9,spin=live&&el<COIN_MS,pl=(NAMEVIEW||(ROOM&&ROOM.players))||{},nmx=w=>esc((pl[w]&&((pl[w].nick||'').trim()||pl[w].name))||w),o=e.win==='A'?'B':'A';
    return`<div class="coinlog${spin?' spin':''}" style="--d:-${Math.min(el,COIN_MS)}ms"><span class="cn" aria-hidden="true"></span><span class="ct">${tH('rcoin_line',{이름1:nmx(e.win),역할1:esc(e.r0),이름2:nmx(o),역할2:esc(e.r1)})}</span></div>`}
  if(e.t==='coin'){const st=COINANIM.get(e.id),el=st?Date.now()-st:1e9,spin=live&&el<COIN_MS;
    return`<div class="coinlog${spin?' spin':''}" style="--d:-${Math.min(el,COIN_MS)}ms"><span class="cn" aria-hidden="true"></span><span class="ct">${tH('coin_result',coinNames(e))}</span></div>`}
  if(e.t==='done')return`<p class="sys">${tH('log_done',{미션:NT(e.label)})}</p>`;
  if(e.t==='scene'&&(e.look==='rail'||e.look==='chap')&&!e.opts&&e.mission==null)return sceneHTML(e,live);
  if(e.t==='scene'&&e.lock)return lockCard(e,live);
  if(e.t==='end')return endHTML(e);
  if(e.t==='notice')return noticeHTML(e);
  if(e.t==='try'){const pl=(NAMEVIEW||(ROOM&&ROOM.players))||{},nm=(pl[e.who]&&((pl[e.who].nick||'').trim()||pl[e.who].name))||e.name;
    return`<div class="tryl ${e.ok?'ok':e.fail?'bad':''}"><span class="ct">${tH(e.ok?'try_ok':e.fail?'try_fail':e.f?'try_no_n':'try_no',{이름:esc(nm),답:esc(e.g),번호:Number(e.n),최대:Number(e.f||0)})}</span></div>${e.hint?`<div class="lhint"><b>${tH('lock_hint')}</b><div class="rich">${YullEditor.rich(e.hint,esc)}</div></div>`:''}`}
  if(e.t==='scene'&&e.opts){   /* 선택지: 고르기 전(진행 중)엔 항목을 아래 고르는 카드에만 · 고른 뒤 기록엔 고른 것만 */
    const ch=e._pick!=null?e.opts.filter(o=>o===e._pick):null,os=e._hold?[]:ch&&ch.length?ch:e.opts;
    return`<div class="card scene choice-c bare${ch&&ch.length?' picked':''}"><div class="tx"><span class="lab">${tH('choice_label')}</span><h3>${NT(e.name)}</h3><div class="goal rich">${YullEditor.rich(e.goal,esc)}</div>${os.length?`<ul class="feed-opts">${os.map(o=>`<li>${NT(o)}</li>`).join('')}</ul>`:''}</div></div>`}
  if(e.t==='scene')return`<div class="card scene">${ICD(e.icon)}<div class="tx"><span class="lab">${tH(e.opts?'choice_label':'scene_label')}</span><h3>${NT(e.name)}</h3><div class="goal rich">${YullEditor.rich(e.goal,esc)}</div>${e.sx?`<p class="small sxnote">${tH('sx_log_card',{공개:tH(e.sx==='end'?'sx_rv_end':'sx_rv_now')})}</p>`:''}${e.opts?`<ol class="feed-opts">${e.opts.map(o=>`<li>${NT(o)}</li>`).join('')}</ol>`:''}</div>${CR}</div>`;
  if(e.t==='sys')return`<p class="sys">${esc(e.text)}</p>`;
  if(e.t==='system')return sysCard(e,live);
  if(e.t==='wait')return live&&waitLeft(e)>0?(e.q?'<div class="wgate q" aria-hidden="true"></div>':`<div class="wgate" aria-label="${tH('wait_now')}"><i></i><i></i><i></i></div>`):'';
  if(e.t==='open')return`<section class="openv"><span class="ol">${tH('open_lab')}</span><h2>${esc(e.title||'')}</h2><div class="sorn" aria-hidden="true"><i></i><b></b><i></i></div>${Array.isArray(e.cast)&&e.cast.length?`<p class="ocast">${e.cast.map(esc).join('<span>·</span>')}</p>`:''}</section>`;
  if(e.t==='tap')return live&&!TREV.has(e.id)?`<div class="tgate"><button class="hot cut" data-trev="${esc(e.id)}">${NT(e.label||t('tap_btn'))}</button></div>`:'';
  if(e.t==='narr'){
    /* 새로 도착한 문구만 한 번 떠오름 · 화면을 다시 그려도 이어서 (처음 불러온 기록은 그대로) */
    let cls='';
    if(live&&NARRHID.has(e.id)){NARRHID.delete(e.id);NARRT.set(e.id,Date.now())}
    const t0=live?NARRT.get(e.id):0,el=Date.now()-(t0||0);if(t0&&el<600)cls=` in" style="--d:-${el}ms`;
    if(e.look==='body')return`<section class="scn rail nbody narr${cls}"><div class="srl" aria-hidden="true"><i></i></div><div class="stx"><div class="sbody rich">${YullEditor.rich(e.text||'',esc)}</div>${e.goal?`<div class="stag"><b>${tH('goal_tag')}</b><div class="rich">${YullEditor.rich(e.goal,esc)}</div></div>`:''}</div></section>`;
    return`<div class="narr rich${cls}">${YullEditor.rich(e.text||'',esc)}</div>`}
  if(e.t==='prop')return propHTML(e,live);
  if(e.t==='item'){const wh=e.to==='C'?t('item_where_c'):t('bag_me');
    if(e.why==='lose')return`<div class="coinlog"><span class="pd" aria-hidden="true"></span><span class="ct">${esc(e.total>0?t('item_lose',{아이템:e.name,개수:e.n,어디:wh}):t('item_lose_all',{아이템:e.name,어디:wh}))}</span></div>`;
    return`<div class="card clue itm bare"><div class="tx"><span class="lab">${tH(e.to==='C'?'item_get_c':'item_get_me')}</span><h3>${esc(e.name)}${e.n>1?` ×${e.n}`:''}</h3>${e.text?`<div class="goal rich">${YullEditor.rich(e.text,esc)}</div>`:''}</div></div>`}
  if(e.t==='use'){const pl=(NAMEVIEW||(ROOM&&ROOM.players))||{},nm=esc((pl[e.who]&&((pl[e.who].nick||'').trim()||pl[e.who].name))||e.pname||e.who);
    return`<div class="card clue itm use bare${e.miss!=null?' miss':''}"><div class="tx"><span class="lab">${tH('item_use',{이름:nm})}${Array.isArray(e.left)?`<span class="ileft">${tH('item_left',{아이템:esc(e.name),전:e.left[0],후:e.left[1]})}</span>`:''}</span><h3>${esc(e.name)}</h3>${e.text?`<div class="goal rich">${YullEditor.rich(e.text,esc)}</div>`:''}${e.miss?`<p class="imiss">${NT(e.miss)}</p>`:''}${e.go?`<span class="igo">${tH('item_go')}</span>`:''}</div></div>`}
  if(e.t==='give'){const pl=(NAMEVIEW||(ROOM&&ROOM.players))||{},nm=w=>w==='C'?t('item_give_c'):(pl[w]&&((pl[w].nick||'').trim()||pl[w].name))||w;
    return`<div class="coinlog"><span class="pd" aria-hidden="true"></span><span class="ct">${esc(t('item_give_line',{보낸:nm(e.from),받은:nm(e.to),아이템:e.name}))}</span></div>`}
  if(e.t==='secret')return`<div class="card clue secret">${ICD(e.icon)}<div class="tx"><span class="lab">${tH('secret_label')}</span><div class="goal rich">${YullEditor.rich(e.text,esc)}</div></div></div>`;
  if(e.t==='split')return`<div class="coinlog spl"><span class="pd" aria-hidden="true"></span><span class="ct">${tH('sp_log_split')}</span></div>`;
  if(e.t==='joined')return`<div class="coinlog spl"><span class="pd" aria-hidden="true"></span><span class="ct">${tH('sp_log_joined')}</span></div>`;
  if(e.t==='sphead'){const pl=(NAMEVIEW||(ROOM&&ROOM.players))||{};return`<div class="sphead"><span>${tH('sp_log_peer',{이름:esc((pl[e.who]&&((pl[e.who].nick||'').trim()||pl[e.who].name))||e.who)})}</span></div>`}
  if(e.t==='sdice')return entry({...e,t:'dice',one:true,best:e.total},live);
  if(e.t==='spick'){const ps=ROOM&&scen(ROOM.src),rn=r=>esc((EXPV&&EXPV.roles?EXPV.roles[r]:ps&&ps.roles[r])||'');
    const both=e.rv!=='end'||(EXPV&&EXPV.ended),mine=EXPV?EXPV.role:(ROOM&&ROOM.state&&ROOM.state.roles&&speaker?ROOM.state.roles[speaker]:null);
    if(both)return`<div class="coinlog sxl"><span class="pd" aria-hidden="true"></span><span class="ct">${tH(e.rv==='end'?'sx_log_end':'sx_log_now')} · ${rn(0)}: ${NT(e.l0)} / ${rn(1)}: ${NT(e.l1)}</span></div>`;
    return`<div class="coinlog sxl"><span class="pd" aria-hidden="true"></span><span class="ct">${tH('sx_log_end')}${mine===0||mine===1?' · '+tH('sx_log_mine',{선택:NT(mine===0?e.l0:e.l1)}):''}</span></div>`}
  if(e.t==='pick')return`<p class="sys">${tH('log_pick',{선택:NT(e.label)})}</p>`;
  if(e.t==='duel'){const pa=(ROOM&&ROOM.players)||{},na=(pa.A&&pa.A.name)||'A',nb=(pa.B&&pa.B.name)||'B';return`<p class="sys">${tH(e.win?'log_duel':'log_duel_tie',{A:esc(na),B:esc(nb),a:Number(e.a),b:Number(e.b)})}</p>`}
  if(e.t==='clue')return`<div class="card clue">${ICD('key')}<div class="tx"><span class="lab">${tH('clue_label')}</span><h3>${NT(e.name)}</h3>${e.text?`<div class="goal rich">${YullEditor.rich(e.text,esc)}</div>`:''}</div></div>`;
  if(e.t==='dice'){
    /* 판정 카드: 테두리 없이 가운데 정렬 · 왼쪽 자리 = 공(포지션 없거나 리버시블이면 A) · 오른쪽 = 수(B)
       두 사람: 각자 자기 쪽에서 주사위가 굴러오고 둘 사이에 결과 · 혼자: 가운데 주사위가 흐려지고 그 위에 결과 */
    const chk=e.target!=null&&!e.wait,cs=live&&curS();
    const hide=!!(e.wait&&cs&&e.who!==speaker&&!cs.check&&!cs.ended&&(cs.duel||{})[e.who]!=null);
    const a=live&&anim.has(e.id)&&!hide,L=jLeft(),side=w=>w===L?'L':'R';
    const two=(chk&&e._pair)||e.wait;   /* 두 사람 판정은 이름이 주사위 아래에 있으니 위엔 '판정'만 */
    const lab=two?tH('k_chk_lab'):chk?tH('k_chk_lab')+' · '+esc(e.name):e.target!=null?tH('judge_label',{이름:esc(e.name),목표:Number(e.target)}):tH('dice_label',{이름:esc(e.name)});
    const out=e.text?`<div class="goal out rich">${YullEditor.rich(e.text,esc)}</div>`:'';
    const resTxt=e.bl!=null?esc(e.bl):tH(e.ok?'success':'fail');
    const open=cls=>`<div class="card judge jx ${cls}${a||hide?'':' done'}${chk?' res':''}" data-r="${chk?(e.ok?'ok':'bad'):'free'}"${a?` data-anim="${esc(e.id)}"`:''}><span class="lab">${lab}</span>`;
    if(chk&&e._pair){const p=e._pair,sp=side(p.who),se=side(e.who),S={};
      S[sp]=jSlot(Number(p.total),false,sp,p.name);S[se]=jSlot(Number(e.total),a,se,e.name);
      return open('jx-two')+`<div class="jrow">${S.L||jEmpty('L')}<div class="jmid"><span class="res ${e.ok?'ok':'bad'}">${resTxt}</span>${e.best!=null?`<small class="jsub">${tH('judge_best',{숫자:Number(e.best)})}</small>`:''}</div>${S.R||jEmpty('R')}</div>${out}</div>`}
    if(e.wait){const s0=side(e.who),S={};S[s0]=jSlot(hide?'?':Number(e.total),a,s0,e.name);
      return open('jx-two jx-wait')+`<div class="jrow">${S.L||jEmpty('L')}<div class="jmid"><span class="jwait">${tH(hide?'k_peer_rolled':'judge_wait')}</span></div>${S.R||jEmpty('R')}</div>${out}</div>`}
    const big=chk?`<span class="res ${e.ok?'ok':'bad'}">${resTxt}</span>${e.best!=null&&!e.one?`<small class="jsub">${tH('judge_best',{숫자:Number(e.best)})}</small>`:''}${e.one?`<small class="jn2">${Number(e.total)}</small>`:''}`:`<span class="res">${Number(e.total)}</span>`;
    return open('jx-one')+`<div class="jrow"><div class="jd C">${jDie(Number(e.total),a,side(e.who))}<span class="jover">${big}</span></div></div>${out}</div>`}
  if(e.t==='msg'){
    const k=e.pk||e.pid,c=col((prof(k)||{}).color||e.color),nm=e.name||(prof(k)||{}).name;
    return`<div class="msg">${av(k,e.name,e.color)}<div><span class="nm" style="color:${c}">${esc(nm)}<time>${hm(e.at)}</time></span>${segs(e.text).map(g=>`<p class="${g.k}">${esc(g.text)}</p>`).join('')}</div></div>`}
  return'';
}
function startAnims(root){
  root.querySelectorAll('[data-anim]').forEach(el=>{
    if(el._rolling)return;el._rolling=true;   /* 이미 구르는 주사위는 그대로 둠 */
    const id=el.dataset.anim,a=anim.get(id),dz=el.querySelector('.die.rolling')||el.querySelector('.die'),num=dz.querySelector('.num'),fin=num.dataset.v;
    const finish=()=>{num.textContent=fin;el.classList.add('done','pop');anim.delete(id);renderStage()};
    if(!a){num.textContent=fin;el.classList.add('done');return}
    const t0=Date.now()-a.start;if(t0>=a.dur){finish();return}
    try{
      const k1=dz.querySelector('.body').animate(KF,{duration:a.dur,fill:'both'});k1.currentTime=t0;
      const k2=dz.querySelector('.shd').animate(SKF,{duration:a.dur,fill:'both'});k2.currentTime=t0;
      if(el.classList.contains('jx')){const dx=dz.dataset.side==='R'?1:-1,far=el.classList.contains('jx-one')?150:110;   /* 자기 쪽에서 굴러옴 */
        const k3=dz.animate([{transform:`translateX(${dx*far}px) rotate(${dx*300}deg)`,opacity:0},{opacity:1,offset:.25},{transform:`translateX(${-dx*4}px) rotate(${-dx*8}deg)`,offset:.62},{transform:'none',opacity:1}],{duration:a.dur*.7,easing:'cubic-bezier(.2,.7,.25,1)',fill:'both'});k3.currentTime=Math.min(t0,a.dur*.7)}
    }catch(e){}
    let landed=false,prev=0;
    const tick=()=>{
      if(!el.isConnected)return;
      const p=(Date.now()-a.start)/a.dur;
      if(p>=1){finish();return}
      if(p<LAND){let n=d20();if(n===prev)n=n%20+1;prev=n;num.textContent=n}
      else if(!landed){landed=true;num.textContent=fin;try{num.animate([{transform:'scale(1.5)',opacity:.4},{transform:'scale(1)',opacity:1}],{duration:260,easing:'cubic-bezier(.2,.8,.3,1)'})}catch(e){}}
      setTimeout(tick,landed?40:45+300*p*p)};
    tick();
  });
}

/* 동전 결과: 첫 번째 역할을 맡은 사람(win) · 두 번째 역할 */
function coinNames(e){const pl=(ROOM&&ROOM.players)||{},nm=w=>(pl[w]&&(pl[w].nick||pl[w].name))||w,o=e.win==='A'?'B':'A';
  return{이름1:esc(nm(e.win)),역할1:esc(e.p0),이름2:esc(nm(o)),역할2:esc(e.p1)}}
document.addEventListener('click',e=>{if(e.target.closest('[data-coin]')&&!e.target.closest('[data-coin]').disabled)flipCoin()});
/* 미션: '미션 보기'를 눌러야 펼쳐짐 (각자 화면에서만 · 이 브라우저에 기억) */
/* 누르면 다음 카드: 각자 화면에서 한 번 누르면 그 뒤 이야기 카드가 나타남 (이 브라우저에 기억) */
const TREV=new Set((()=>{try{return JSON.parse(localStorage.getItem('yull.trev')||'[]')}catch(e){return[]}})());
const STORY_T=new Set(['scene','clue','system','narr','secret','tap','wait','sys','end','notice','open','rpick','prop','item']);
/* 잠시 멈춤: 화면에 닿은 순간부터 초를 셈 (앞이 가려져 있으면 열린 뒤부터) · 처음 불러온 기록은 바로 열림 */
const WAITLIVE=new Set(),WAITT=new Map(),WAITTM=new Set();
function waitLeft(e){
  if(!WAITT.has(e.id))WAITT.set(e.id,WAITLIVE.has(e.id)?Date.now():0);
  const t0=WAITT.get(e.id);if(!t0)return 0;
  const left=t0+(Math.min(5,Math.max(1,Number(e.sec)||2)))*1000-Date.now();
  if(left>0&&!WAITTM.has(e.id)){WAITTM.add(e.id);setTimeout(()=>{WAITTM.delete(e.id);if($('#play').classList.contains('on')){renderFeed();renderStage()}},left+40)}
  return left;
}
const tapHold=log=>log.find(e=>(e.t==='tap'&&!TREV.has(e.id))||(e.t==='wait'&&waitLeft(e)>0))||null;
const NARRHID=new Set(),ENTT=new Map(),ENTHID=new Set(),ENT_MS=520;   /* 가려졌던 기록은 열릴 때 떠오름 */
function tapCut(log){const h=tapHold(log);if(!h)return log;let on=false;return log.filter(e=>{if(e===h){on=true;return true}const keep=!on||!STORY_T.has(e.t);if(!keep){ENTHID.add(e.id);if(e.t==='narr'&&NARRT.has(e.id))NARRHID.add(e.id)}return keep})}
function revealTap(id){TREV.add(id);try{localStorage.setItem('yull.trev',JSON.stringify([...TREV].slice(-500)))}catch(e){}renderFeed();renderStage()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-trev]');if(b)revealTap(b.dataset.trev)});
const MREV=new Set((()=>{try{return JSON.parse(localStorage.getItem('yull.mrev')||'[]')}catch(e){return[]}})());
function revealMission(id){MREV.add(id);try{localStorage.setItem('yull.mrev',JSON.stringify([...MREV].slice(-300)))}catch(e){}renderFeed();renderStage()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mrev]');if(b)revealMission(b.dataset.mrev)});
const missionLog=s=>[...s.log].reverse().find(e=>e.t==='scene'&&e.node===s.scene&&e.mission!=null);
/* 시스템 창 카드: 여러 장이면 옆으로 넘기기 (넘기는 위치는 각자 화면에서만) */
const SLIDE=new Map();
const sysPagesOf=e=>Array.isArray(e.pages)&&e.pages.length?e.pages:[{title:e.title||'',body:e.body||''}];
const sysHead=(e,title,label)=>`<div class="sh"><span class="sl">${tH(label||(e.role!=null?'sys_label_mine':'sys_label'))}</span><span class="sr"></span>${title?`<b>${NT(title)}</b>`:''}</div>`;
const CORNERS='<i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i>';
function sysCard(e,live){
  const pg=sysPagesOf(e),mine=e.role!=null?' mine':'';
  if(pg.length<2)return`<div class="syswin${mine}">${CORNERS}${sysHead(e,pg[0].title)}${sysBody(pg[0].body||'')}</div>`;
  if(!live)return`<div class="syswin${mine}">${CORNERS}${pg.map((p,i)=>`<div class="sp-static">${sysHead(e,p.title)}${sysBody(p.body||'')}${i<pg.length-1?'<hr>':''}</div>`).join('')}</div>`;
  const i=Math.min(SLIDE.get(e.id)||0,pg.length-1);
  return`<div class="syswin slides${mine}" data-slide="${esc(e.id)}" data-n="${pg.length}">${CORNERS}<div class="sv"><div class="st" style="transform:translateX(${-i*100}%)">${pg.map((p,k)=>`<div class="sp" aria-hidden="${k!==i}">${sysHead(e,p.title)}${sysBody(p.body||'')}</div>`).join('')}</div></div>
    <div class="sn"><button data-sp="-1" aria-label="${tH('sys_prev')}"${i===0?' disabled':''}>‹</button><span class="sc">${i+1} / ${pg.length}</span><button data-sp="1" aria-label="${tH('sys_next')}"${i===pg.length-1?' disabled':''}>›</button></div></div>`;
}
function slideTo(card,d){
  const n=+card.dataset.n,id=card.dataset.slide,i=Math.max(0,Math.min(n-1,(SLIDE.get(id)||0)+d));SLIDE.set(id,i);
  card.querySelector('.st').style.transform=`translateX(${-i*100}%)`;card.querySelector('.sc').textContent=`${i+1} / ${n}`;
  card.querySelectorAll('.sp').forEach((p,k)=>p.setAttribute('aria-hidden',k!==i));
  card.querySelector('[data-sp="-1"]').disabled=i===0;card.querySelector('[data-sp="1"]').disabled=i===n-1;
}
let swipe=null;
document.addEventListener('click',e=>{const b=e.target.closest('[data-sp]');if(!b)return;const c=b.closest('[data-slide]');if(c)slideTo(c,+b.dataset.sp)});
document.addEventListener('pointerdown',e=>{const v=e.target.closest('[data-slide] .sv');if(v)swipe={x:e.clientX,y:e.clientY,card:v.closest('[data-slide]')}});
document.addEventListener('pointerup',e=>{if(!swipe)return;const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5)slideTo(swipe.card,dx<0?1:-1);swipe=null});
/* 노드 글 서식 (편집기와 같은 규칙) */
/* 장면 (카드 없이): rail = 여백 세로선 · chap = 장 표제 · 본문 들여쓰기 · 긴 장면은 뒤에 무언가 뜨면 접힘 */
const FOLD_H=230,FOLDOPEN=new Set(),FOLDED=new Set();
function sceneHTML(e,live){
  const body=e.story||e.goal||'',tag=e.story&&e.goal&&!e.cont?`<div class="stag"><b>${tH('goal_tag')}</b><div class="rich">${YullEditor.rich(e.goal,esc)}</div></div>`:'';
  const ic=YullEditor.icon(e.icon||''),txt=`<div class="sbody rich">${YullEditor.rich(body,esc)}</div>${tag}`;
  const fold=live?`<div class="sfold" data-fold="${esc(e.id)}">${txt}</div><button class="sfbtn" data-fold-t="${esc(e.id)}" hidden></button>`:txt;
  if(e.look==='chap')return`<section class="scn chap">${ic?`<div class="sic">${ic}</div>`:''}<span class="slab">${tH('scene_label')}</span><h3>${NT(e.name)}</h3><div class="sorn" aria-hidden="true"><i></i><b></b><i></i></div>${fold}</section>`;
  return`<section class="scn rail"><div class="srl" aria-hidden="true">${ic?`<div class="sic">${ic}</div>`:'<span class="sdot"></span>'}<i></i></div><div class="stx"><span class="slab">${tH('scene_label')}</span><h3>${NT(e.name)}</h3>${fold}</div></section>`;
}
/* 화면을 그린 뒤: 뒤에 무언가(다른 기록) 뜬 긴 장면을 접음 · 처음 접힐 때만 부드럽게 */
function applyFolds(f){
  const items=[...f.children];
  f.querySelectorAll('.sfold').forEach(el=>{
    const id=el.dataset.fold,sec=el.closest('.scn'),btn=sec.querySelector('.sfbtn');
    const after=items.slice(items.indexOf(sec)+1).some(x=>!x.matches('.wgate,.tgate')&&x.textContent.trim()!=='');
    const tall=el.scrollHeight>FOLD_H+40;
    if(!tall||!after){btn.hidden=true;el.classList.remove('folded');el.style.maxHeight='';return}
    btn.hidden=false;
    const open=FOLDOPEN.has(id);btn.textContent=t(open?'fold_close':'fold_open');btn.setAttribute('aria-expanded',open);
    if(open){el.classList.remove('folded');el.style.maxHeight='';return}
    el.classList.add('folded');
    if(!FOLDED.has(id)&&!reduce()){FOLDED.add(id);el.style.maxHeight=el.scrollHeight+'px';el.getBoundingClientRect();requestAnimationFrame(()=>{el.style.maxHeight=FOLD_H+'px'})}
    else{FOLDED.add(id);el.style.maxHeight=FOLD_H+'px'}
  });
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-fold-t]');if(!b)return;const id=b.dataset.foldT,el=document.querySelector(`.sfold[data-fold="${CSS.escape(id)}"]`);
  if(FOLDOPEN.has(id)){FOLDOPEN.delete(id);if(el&&!reduce()){el.style.maxHeight=el.scrollHeight+'px';el.getBoundingClientRect();el.classList.add('folded');requestAnimationFrame(()=>{el.style.maxHeight=FOLD_H+'px'})}else applyFolds($('#feed'))}
  else{FOLDOPEN.add(id);if(el&&!reduce()){el.style.maxHeight=el.scrollHeight+'px';el.classList.remove('folded');setTimeout(()=>{if(FOLDOPEN.has(id))el.style.maxHeight=''},420)}else applyFolds($('#feed'))}
  b.textContent=t(FOLDOPEN.has(id)?'fold_close':'fold_open');b.setAttribute('aria-expanded',FOLDOPEN.has(id))});
/* 공지: 이야기 소개 · 역할 소개 · 주의 태그 */
function noticeHTML(e){
  const rn=ROOM?scen(ROOM.src).roles:[],rd=Array.isArray(e.rd)?e.rd:null;
  const roles=rd&&rn.length===2?`<div class="nroles">${[0,1].map(i=>rd[i]?`<div class="nrole"><b>${esc(rn[i])}</b><div class="rich">${YullEditor.rich(rd[i],esc)}</div></div>`:'').join('')}</div>`:'';
  const tags=Array.isArray(e.tags)&&e.tags.length?`<div class="ntags"><span>${tH('notice_tags')}</span>${e.tags.map(x=>`<i>${esc(x)}</i>`).join('')}</div>`:'';
  return`<section class="notice"><div class="nh"><span class="nlab">${tH('notice_label')}</span>${e.title?`<h3>${NT(e.title)}</h3>`:''}</div>${e.body?`<div class="nbody rich">${YullEditor.rich(e.body,esc)}</div>`:''}${roles}${tags}</section>`;
}
/* 엔딩 연출: 가운데 큰 화면 · 종류 배지 · 본문 들여쓰기 · 끝 표시 */
function endHTML(e){
  const k=e.kind||'',cls=k.startsWith('c:')?'custom':k,lab=k.startsWith('c:')?k.slice(2):k?k.toUpperCase():'';
  const ic=e.icon?YullEditor.icon(e.icon):'';
  return`<section class="endv${cls?' k-'+cls:''}"><span class="eline" aria-hidden="true"></span>${ic?`<div class="eic">${ic}</div>`:''}<span class="elab">${tH('end_label')}</span>${lab?`<span class="ebadge">${esc(lab)}</span>`:''}<h2>${NT(e.name)}</h2><div class="sorn" aria-hidden="true"><i></i><b></b><i></i></div>${e.body?`<div class="ebody rich">${YullEditor.rich(e.body,esc)}</div>`:''}<p class="efin">${tH('end_fin')}</p><span class="eline" aria-hidden="true"></span></section>`;
}
/* 잠긴 문: 카드 · 협동 단서 조각(내 것만, 끝난 기록에서는 둘 다) · 입력은 하단 서랍에서 */
function myPiece(){if(!ROOM||!speaker)return null;const ps=scen(ROOM.src);return ps.roles.length===2?(ROOM.state.roles||{})[speaker]:(speaker==='A'?0:1)}
const lockDesc=(name,goal)=>`<div class="lk-desc"><b>${NT(name)}</b><div class="rich">${YullEditor.rich(goal||'',esc)}</div></div>`;
/* 진행 중인 자물쇠: 피드 카드와 입력 카드를 한 장으로 */
function lockStage(s,sc){const lk=sc.lock||{},mp=myPiece(),pcs=[lk.c1,lk.c2];
  const pc=mp!=null&&pcs[mp]?`<div class="lpiece"><b>${tH('lock_mine')}</b><div class="rich">${YullEditor.rich(pcs[mp],esc)}</div></div>`:'';
  return`<div class="card scene lockc lk-live">${ICD(sc.icon||'lock')}<div class="tx">${lockHTML(s,sc,lockDesc(sc.name,sc.goal))}${pc}</div></div>`}
function lockCard(e,live){
  const lk=e.lock||{},mp=live?myPiece():null,pcs=[lk.c1,lk.c2];
  const piece=i=>pcs[i]?`<div class="lpiece"><b>${tH(live?'lock_mine':'lock_piece_n',{번호:i+1})}</b><div class="rich">${YullEditor.rich(pcs[i],esc)}</div></div>`:'';
  const pc=live?(mp!=null?piece(mp):''):piece(0)+piece(1);
  return`<div class="card scene lockc">${ICD(e.icon||'lock')}<div class="tx">${lockDesc(e.name,e.goal)}${pc}</div>${CR}</div>`;
}
const LOCKUI={key:'',txt:'',dial:[],ord:[]};
function lockState(s,lk){const k=s.id+'|'+s.scene+'|'+s.log.length;if(LOCKUI.key.split('|').slice(0,2).join('|')!==s.id+'|'+s.scene){LOCKUI.key=k;LOCKUI.txt='';LOCKUI.dial=Array(lk.wheels).fill(0);LOCKUI.ord=[]}return LOCKUI}
function lockHTML(s,sc,desc=''){
  const lk=sc.lock,u=lockState(s,lk),left=lk.failAt?Math.max(0,lk.failAt-s.tries):0,busy=readyBusy?' disabled':'';
  const info=lk.failAt?`<span class="lk-left" role="note" aria-label="${tH('lock_left',{횟수:left})}" title="${tH('lock_left',{횟수:left})}">${Math.min(lk.failAt,lk.failAt-left)}/${lk.failAt}</span>`:'';   /* 쓴 기회 / 전체 · 카드 오른쪽 아래 */
  if(lk.mode==='item')return`<div class="lockui">${desc}<p class="small" style="margin:0">${tH('lock_item_hint')}</p><div class="row"><button class="hot cut" data-bag-open>${tH('bag_open')}</button></div></div>`;
  if(lk.mode==='dial')return`<div class="lockui">${desc}<div class="dial">${u.dial.map((v,i)=>`<div class="wh"><button class="cut" data-dial="${i}" data-d="-1" aria-label="${tH('dial_up')}">▲</button><b>${esc(lk.syms[v]||'')}</b><button class="cut" data-dial="${i}" data-d="1" aria-label="${tH('dial_dn')}">▼</button></div>`).join('')}</div><button id="lockGo" class="hot cut"${busy}>${tH('lock_open')}</button>${info}</div>`;
  if(lk.mode==='order'){const pool=lk.pieces.map((p,i)=>i).filter(i=>!u.ord.includes(i));
    return`<div class="lockui">${desc}<div class="ordset">${u.ord.length?u.ord.map((i,k)=>`<button class="ordc on" data-ord-del="${k}"><i>${k+1}</i>${esc(lk.pieces[i])}</button>`).join(''):`<small>${tH('ord_empty')}</small>`}</div><div class="ordpool">${pool.map(i=>`<button class="ordc" data-ord-add="${i}">${esc(lk.pieces[i])}</button>`).join('')}</div><div class="row"><button class="cut" data-ord-reset${u.ord.length?'':' disabled'}>${tH('ord_reset')}</button><button id="lockGo" class="hot cut"${u.ord.length===lk.pieces.length?busy:' disabled'}>${tH('lock_submit')}</button></div>${info}</div>`}
  return`<div class="lockui">${desc}<div class="row lockrow"><input id="lockIn" maxlength="60" autocomplete="off" value="${esc(u.txt)}" placeholder="${tH('lock_ph')}"><button id="lockGo" class="hot cut"${busy}>${tH('lock_submit')}</button></div>${info}</div>`;
}
/* 지금 내가 풀고 있는 자물쇠 · 갈라진 길에서는 내 길의 장면 (그리기 · 누르기 · 제출이 같은 열쇠를 쓰도록) */
function lockCtx(){const s0=curS();if(!s0||s0.ended)return null;const solo=!!s0.sp,sc=solo?mySub(s0):sceneOf(s0);if(!sc||sc.kind!=='lock')return null;
  return{solo,sc,s:solo?{...s0,scene:sc.id,tries:(s0.sp[speaker]||{}).k||0}:s0}}
async function submitLock(){
  if(!speaker||readyBusy)return;const L=lockCtx();if(!L)return;const{solo,sc,s}=L;
  const lk=sc.lock,u=lockState(s,lk);let v,shown;
  if(lk.mode==='dial'){v=u.dial.slice();shown=u.dial.map(i=>lk.syms[i]).join(lk.syms.some(x=>x.length>1)?' · ':'')}
  else if(lk.mode==='order'){if(u.ord.length!==lk.pieces.length)return;v=u.ord.slice();shown=u.ord.map(i=>lk.pieces[i]).join(' → ')}
  else{v=(u.txt||'').trim();if(!v)return;shown=v}
  const p=slotP(speaker)||{name:speaker};readyBusy=true;renderStage();
  const done=await act(rd=>{
    const st=rd.state;
    if(solo){const sub=st.sp&&st.sp[speaker];if(!sub||sub.s!==sc.id||st.ended)return null;const L=sc.lock,ok=YullEditor.lockOk(L,L.mode,v),n=(sub.k||0)+1;
      const log={t:'try',id:uid(),who:speaker,name:p.name,g:String(shown).slice(0,60),ok,n,...(L.failAt?{f:L.failAt}:{}),sp:speaker,sg:st.sp.g};
      if(ok)return soloMove(rd,sc.ok.next,[],[log]);
      if(L.hintAt&&n===L.hintAt)log.hint=L.hint.slice(0,1000);
      if(L.failAt&&n>=L.failAt){log.fail=true;return soloMove(rd,sc.no?sc.no.next:'',[],[log])}
      return{state:{...st,sp:{...st.sp,[speaker]:{...sub,k:n}}},logs:[log]}}
    const g=rd.graph&&rd.graph[st.scene];if(!g||g.k!=='k'||st.ended||st.scene!==s.scene)return null;
    const sc2=scen(rd.src).scenes.find(x=>x.id===st.scene);if(!sc2||!sc2.lock)return null;
    const L=sc2.lock,ok=YullEditor.lockOk(L,L.mode,v),n=(st.tries||0)+1;
    const log={t:'try',id:uid(),who:speaker,name:p.name,g:String(shown).slice(0,60),ok,n,...(L.failAt?{f:L.failAt}:{})};
    if(ok)return moveTo(rd,sc2.ok.next,[],undefined,undefined,[log]);
    if(L.hintAt&&n===L.hintAt)log.hint=L.hint.slice(0,1000);
    if(L.failAt&&n>=L.failAt){log.fail=true;return moveTo(rd,sc2.no?sc2.no.next:'',[],undefined,undefined,[log])}
    return{state:{...st,tries:n},logs:[log]};
  });
  readyBusy=false;
  if(done&&lk.mode==='text')u.txt='';
  if(done&&lk.mode==='order')u.ord=[];
  renderStage();
}
document.addEventListener('click',e=>{
  if(e.target.closest('#lockGo')){submitLock();return}
  const L=lockCtx();if(!L)return;const{s,sc}=L,u=lockState(s,sc.lock);
  const d=e.target.closest('[data-dial]');if(d){const i=+d.dataset.dial,n=sc.lock.syms.length;u.dial[i]=(u.dial[i]+Number(d.dataset.d)+n)%n;renderStage();return}
  const a=e.target.closest('[data-ord-add]');if(a){u.ord.push(+a.dataset.ordAdd);renderStage();return}
  const r=e.target.closest('[data-ord-del]');if(r){u.ord.splice(+r.dataset.ordDel,1);renderStage();return}
  if(e.target.closest('[data-ord-reset]')){u.ord=[];renderStage()}
});
document.addEventListener('input',e=>{if(e.target.id==='lockIn')LOCKUI.txt=e.target.value});
document.addEventListener('keydown',e=>{if(e.target.id==='lockIn'&&e.key==='Enter'&&!e.isComposing){e.preventDefault();submitLock()}});
/* 이름 자리: 보는 사람 기준 (나 = 내 슬롯, 상대 = 다른 슬롯) */
let NAMEVIEW=null;   /* 기록 보기·내보내기: 그 방의 players로 잠깐 바꿔 끼움 */
YullEditor.setNames(()=>{
  let pl,me;
  if(NAMEVIEW){pl=NAMEVIEW;me=ROOM&&ROOM.local&&speaker&&ROOM.players===pl?speaker:(ME&&pl.A&&pl.A.uid===ME.uid?'A':'B')}
  else{if(!ROOM||!speaker)return null;pl=ROOM.players||{};me=speaker}
  const pk=w=>{const p=pl[w];return p?{nick:p.nick||'',name:p.name||''}:null};
  const gong=!NAMEVIEW&&ROOM&&ROOM.state&&ROOM.state.pos?ROOM.state.pos.g:null;
  return{me:pk(me),you:pk(me==='A'?'B':'A'),A:pk('A'),B:pk('B'),gong}});
const withNames=(pl,fn)=>{const o=NAMEVIEW;NAMEVIEW=pl||null;try{return fn()}finally{NAMEVIEW=o}};
const NT=t0=>esc(YullEditor.fill(t0||''));
const sysBody=t0=>`<div class="sb rich">${YullEditor.rich(t0||'',esc)}</div>`;
const P=t0=>YullEditor.plain(t0||'');
/* 비밀 쪽지 · 역할 지정 시스템 창: 내 역할 몫만 보임 (화면·기록·내보내기 모두) */
const visible=(log,role,slot)=>spView(visible0(log,role,slot),slot);
function spView(log,slot){
  /* 합류하자마자 끝난 판에는 '다시 만남' 줄이 없으므로, 그 갈라진 길의 마지막 기록 뒤에 채움 */
  if(log.some(e=>e.t==='end')){const open=new Set(log.filter(e=>e.t==='split').map(e=>e.sg));log.forEach(e=>{if(e.t==='joined')open.delete(e.sg)});
    open.forEach(g=>{let i=-1;log.forEach((e,k)=>{if(e.sg===g)i=k});log=[...log.slice(0,i+1),{t:'joined',id:'j'+g,sg:g},...log.slice(i+1)]})}
  const joined=new Set(log.filter(e=>e.t==='joined').map(e=>e.sg));if(!log.some(e=>e.sp))return log;
  const hold={},out=[];
  log.forEach(e=>{if(e.sp&&e.sp!==slot){if(joined.has(e.sg))(hold[e.sg]=hold[e.sg]||[]).push(e);return}
    if(e.t==='joined'&&hold[e.sg]&&hold[e.sg].length){out.push({t:'sphead',id:'h'+e.sg,who:hold[e.sg][0].sp},...hold[e.sg])}
    out.push(e)});
  return out;
}
const visible0=(log,role,slot)=>log.filter(e=>e.t==='item'&&(e.to==='A'||e.to==='B')?e.to===slot:!(e.t==='secret'||(e.t==='system'&&e.role!=null))||(role!=null&&e.role===role))
  .map(e=>e.t==='prop'&&e.role!=null&&e.role!==role?{t:'prop',id:e.id,kind:e.kind,role:e.role,peek:true}:e);
/* 지나간 순서대로 기록 항목 만들기 (단서 · 비밀 쪽지 · 시스템 창) */
const icOf=v=>v.icon?{icon:v.icon}:{};
const muteOf=(w,m0)=>{let m=!!m0;(w.events||[]).forEach(v=>{if(v.k==='mute')m=!!v.on});return m};
const eventLogs=w=>w.events.filter(v=>v.k!=='mute').map(v=>v.k==='clue'?{t:'clue',id:uid(),name:v.name.slice(0,30),text:(v.text||'').slice(0,2000),...icOf(v)}
  :v.k==='secret'?{t:'secret',id:uid(),role:v.role,text:v.text.slice(0,2000),...icOf(v)}
  :v.k==='narr'?(v.look==='body'?{t:'narr',id:uid(),text:v.text.slice(0,1000),look:'body'}:{t:'narr',id:uid(),text:v.text.slice(0,1000)})
  :v.k==='notice'?{t:'notice',id:uid(),title:(v.title||'').slice(0,40),body:(v.body||'').slice(0,4000),...(v.rd?{rd:v.rd.map(x=>String(x||'').slice(0,800))}:{}),...(v.tags&&v.tags.length?{tags:v.tags}:{})}
  :v.k==='tap'?{t:'tap',id:uid(),label:(v.label||'').slice(0,20)}
  :v.k==='flip'?{t:'flip'}
  :v.k==='wait'?{t:'wait',id:uid(),sec:Math.min(5,Math.max(1,Math.round(v.sec)||2))}
  :v.k==='item'?{t:'item',id:uid(),it:v.it,name:v.name.slice(0,12),icon:v.icon||'none',n:v.n,total:v.total,to:v.to,why:v.why,...(v.text?{text:v.text.slice(0,300)}:{})}
  :v.k==='prop'?{t:'prop',id:uid(),kind:v.kind,f:v.f,...(v.label?{label:v.label}:{}),...(v.role===0||v.role===1?{role:v.role}:{})}
  :{t:'system',id:uid(),title:v.pages[0].title.slice(0,30),body:v.pages[0].body.slice(0,2000),
     ...(v.pages.length>1?{pages:v.pages.map(p=>({title:p.title.slice(0,30),body:p.body.slice(0,2000)}))}:{}),
     ...(v.role===0||v.role===1?{role:v.role}:{})});
/* 방 상태 바꾸기: 한 번의 거래 안에서 방 상태와 기록을 같이 씀 */
const FRESH={A:false,B:false},NONE={A:null,B:null};
/* 한 거래에서 쓴 기록은 시각이 같아서, 문서 이름 순서로 차례를 지킴 */
const seqIds=logs=>{if(logs.length<2)return logs;const base=Date.now().toString(36),r=Math.random().toString(36).slice(2,6);return logs.map((e,i)=>e.t==='dice'?e:{...e,id:base+String(i).padStart(2,'0')+r})};
/* 서버가 거절한 동작: 무엇을 쓰려 했는지 남겨 두고, 서랍 위에 [오류 정보 복사]를 띄움 (원인 찾기용 · 비밀번호 같은 건 들어 있지 않음) */
let LASTFAIL=null,MYLAST=null,PEERWARN='';
function noteFail(kind,e,info){const s=curS();LASTFAIL={at:new Date().toISOString(),kind,code:(e&&e.code)||'',msg:String(e&&e.message||'').slice(0,300),me:speaker,scene:s&&s.scene,...info};console.warn('[yull] rejected',LASTFAIL);try{renderFailBar()}catch(x){}}
function renderFailBar(){const el=$('#failbar');if(!el)return;el.hidden=!LASTFAIL||!ROOM||ROOM.local;if(!el.hidden){const k=LASTFAIL.kind;el.querySelector('span').textContent=t(k==='self'?'fail_bar_self':k==='peer'?'fail_bar_peer':'fail_bar')}}
async function act(fn,opt){let tried=null;try{return await RAPI().step(ROOM.id,rd=>{const res=fn(rd);if(res)res.logs=seqIds(res.logs||[]);tried=res?{before:rd.state,after:res.state,node:rd.graph&&rd.graph[rd.state&&rd.state.scene],players:rd.players&&{A:rd.players.A&&{name:rd.players.A.name},B:rd.players.B&&{name:rd.players.B.name}},logs:res.logs}:null;
    /* 진행 점검: 실제 방에서는 저장 전에 규칙대로인지 한 번 더 확인 → 안 맞으면 저장하지 않음 */
    if(res&&res.state&&!ROOM.local&&window.YullAudit&&!(opt&&opt.noAudit)){const why=YullAudit.check(rd,rd.state,res.state,speaker);if(why){const er=new Error('self-check: '+why);er.code='self-check';er.why=why;throw er}}
    if(res&&res.state&&ROOM.local&&window.__yullAuditLocal&&window.YullAudit){const why=YullAudit.check(rd,rd.state,res.state,speaker);if(why)(window.__auditFails=window.__auditFails||[]).push({why,me:speaker,before:rd.state,after:res.state})}
    if(res&&res.state)MYLAST=res.state;return res})}
  catch(e){if(e&&e.code==='self-check'){noteFail('self',e,{...(tried||{}),why:e.why});toast(t('err_self'));return null}
    const denied=e&&(e.code==='permission-denied'||e.code==='not-found');
    /* 두 사람이 거의 동시에 진행하면 늦은 쪽 저장은 거절됨(이미 상대가 진행함). 방 상태가 그새 바뀌었으면 새 상태로 한 번만 다시 해 보고, 그래도 거절되면 그때 오류로 알림 */
    if(denied&&!(opt&&opt.again)&&tried&&ROOM&&!ROOM.local&&window.YullAudit){const id=ROOM.id,moved=()=>ROOM&&ROOM.id===id&&!YullAudit.eq(ROOM.state,tried.before);
      for(let i=0;i<12&&ROOM&&ROOM.id===id&&!moved();i++)await new Promise(r=>setTimeout(r,100));
      if(moved())return act(fn,{...(opt||{}),again:true})}
    /* 원인 찾기: 판정이 거절되면 기록 없이 방 상태만 한 번 더 써 봄 → 되면 기록 쪽 규칙 문제(게임은 이어짐), 안 되면 방 상태 쪽 규칙 문제 */
    if(denied&&opt&&opt.retryNoLog&&ROOM&&!ROOM.local&&tried&&(tried.logs||[]).length){
      try{const ok=await RAPI().step(ROOM.id,rd=>{const res=fn(rd);return res?{state:res.state,logs:[]}:null});
        if(ok){noteFail('log',e,{...tried,retry:'state-only-ok'});toast(t('err_log_only'));return true}}
      catch(e2){noteFail('state',e,{...tried,retry:'state-only-denied',code2:(e2&&e2.code)||''});toast(t('err_rule'));return null}}
    if(denied)noteFail('state',e,tried||{});toast(ROOM&&!ROOM.local&&e&&e.code==='permission-denied'?t('err_rule'):errText(e));return null}}
/* 본문을 나눈 장면: 첫 조각은 장면 카드에, 나머지는 멈춤/버튼 + 본문 모양 문구로 · 지향점은 마지막 조각 아래에 */
const sceneLogs=(sc,items,roles)=>{const b=sceneLog(sc,items,roles);if(!sc.sparts||!b.look)return[b];const P=sc.sparts,out=[{...b,story:P[0].text.slice(0,6000),cont:true}];
  P.slice(1).forEach((p,i)=>{const g=p.gate||{k:'wait',sec:2},last=i===P.length-2;out.push(g.k==='tap'?{t:'tap',id:uid(),label:(g.label||'').slice(0,20)}:{t:'wait',id:uid(),sec:Math.min(5,Math.max(1,Math.round(g.sec)||2))});
    out.push({t:'narr',id:uid(),text:p.text.slice(0,1000),look:'body',...(last&&sc.goal?{goal:sc.goal.slice(0,4000)}:{})})});return out};
const sceneLog=(sc,items,roles)=>({t:'scene',id:uid(),node:sc.id,...(sc.icon?{icon:sc.icon}:{}),name:sc.name.slice(0,40),goal:sc.goal.slice(0,4000),...(sc.kind==='choice'&&sc.secret?{sx:sc.secret.reveal}:{}),...(sc.kind==='choice'&&!sc.secret?{opts:sc.opts.map(o=>o.label.slice(0,60))}:{}),...(sc.kind==='mission'?{mission:(sc.body||'').slice(0,2000)}:{}),...(sc.kind==='lock'?{lock:{m:sc.lock.mode,f:sc.lock.failAt,...(sc.lock.clue1?{c1:sc.lock.clue1.slice(0,1000)}:{}),...(sc.lock.clue2?{c2:sc.lock.clue2.slice(0,1000)}:{})}}:{}),...(sc.kind==='scene'&&sc.look&&sc.look!=='card'?{look:sc.look,...(sc.story?{story:sc.story.slice(0,6000)}:{})}:{})});
/* 포지션(공수): 글의 [공]·[수]를 그 순간의 자리([#A]/[#B])로 바꿔 기록에 박음 → 나중에 뒤집혀도 지난 기록은 그대로
   리버시블이면 이번 이동에서 [공]·[수]가 나올 때 동전으로 정하고 한 줄 남김 · 뒤집기 노드는 지나는 순간 자리를 바꿈 */
const POS_RE=/\[\s*(공|수)(\s*이름)?\s*\]/g,POS_HAS=/\[\s*(공|수)(\s*이름)?\s*\]/;
const POS_SKIP=new Set(['t','id','node','role','icon','who','win','g','why']);
function posMap(e,fn){if(Array.isArray(e))return e.map(x=>typeof x==='string'?fn(x):x&&typeof x==='object'?posMap(x,fn):x);
  const o={};for(const k in e){const v=e[k];o[k]=POS_SKIP.has(k)?v:typeof v==='string'?fn(v):v&&typeof v==='object'?posMap(v,fn):v}return o}
function posify(logs,pos){
  if(!pos)return{logs:logs.filter(e=>e.t!=='flip'),pos:null};
  let g=pos.g,used=false;const out=[];
  logs.forEach(e=>posMap(e,v=>{if(POS_HAS.test(v))used=true;return v}));
  let coin=null;if(pos.r){g=Math.random()<.5?'A':'B';if(used)coin={t:'posc',id:uid(),g,why:'rev'}}
  logs.forEach(e=>{if(coin&&!['posc','open','wait','rcoin'].includes(e.t)){out.push(coin);coin=null}
    if(e.t==='flip'){g=other(g);out.push({t:'posc',id:uid(),g,why:'flip'});return}
    out.push(posMap(e,v=>v.replace(POS_RE,(m,w,f)=>`[#${w==='공'?g:other(g)}${f?' 이름':''}]`)))});
  if(coin)out.push(coin);
  return{logs:out,pos:{g,r:!!pos.r}};
}
/* 변수: 글의 {이름}을 그 순간의 값으로 (기록에 굳혀 둠) · 변수가 없는 시나리오는 방 상태에 vars를 두지 않음 */
const varFill=(ps,e,vals)=>ps.vars&&ps.vars.length?posMap(e,v=>YullEditor.fillVars(v,ps.vars,vals)):e;
const varState=(ps,vals)=>ps.vars&&ps.vars.length?{vars:YullEditor.varVals(ps.vars,vals)}:{};
const walkV=(ps,ptr,clues,vals,items,roles)=>YullEditor.walk(ps.nodes,ptr,clues,null,{defs:ps.vars||[],vals,idefs:ps.items||[],items:items||{},roles});
/* 아이템: 시나리오에 아이템이 있을 때만 방 상태에 items */
const itemState=(ps,items)=>ps.items&&ps.items.length?{items:items||{}}:{};
/* 동전·번갈아 판정: 도착하는 순간 굴릴 사람(cast)을 정하고 기록에 한 줄 */
function rollerPick(sc,alt){
  const w=sc&&sc.kind==='check'&&sc.check&&sc.check.who;if(w!=='coin'&&w!=='alt')return null;
  const g=w==='alt'&&(alt==='A'||alt==='B')?other(alt):(Math.random()<.5?'A':'B');
  return{cast:g,log:{t:'rpick',id:uid(),g,why:w}};
}
/* 다음 멈춤 노드까지 지나가며 단서·갈림을 처리 */
function moveTo(rd,ptr,extra,roles,pos0,pre){
  const ps=scen(rd.src),rl=roles||rd.state.roles||{...NONE},it0=rd.state.items||YullEditor.itemStart(ps.items,rl),w=walkV(ps,ptr,[...(rd.state.clues||[]),...(extra||[])],rd.state.vars,it0,rl);
  const raw=[...(pre||[]),...eventLogs(w)];let sc=null,rk=null;
  if(w.split){/* 갈라지기: 각자 길의 첫 멈춤까지 (역할 1의 길 → 역할 2의 길 순서로 지나감) */
    const n=ps.nodes[w.split],sg=uid(),sp={g:sg};let cx={vars:w.vars,items:w.items,clues:w.clues,roles:rl};raw.push({t:'split',id:uid(),sg});
    ['A','B'].forEach(slot=>{const r=rl[slot],res=subWalk(ps,n['p'+(r===1?1:0)],cx,slot,sg,[]);raw.push(...res.logs);cx={...cx,vars:res.vars,items:res.items,clues:res.clues};sp[slot]={s:res.at,c:null,k:0}});
    const pz0=posify(raw,pos0!==undefined?pos0:(rd.state.pos||null));
    return{state:{scene:w.split,ready:{...FRESH},check:null,ended:false,clues:cx.clues.slice(0,60),pick:{...NONE},duel:{...NONE},roles:rl,cast:null,pos:pz0.pos,tries:0,...varState(ps,cx.vars),...(rd.state.alt?{alt:rd.state.alt}:{}),...itemState(ps,cx.items),...(muteOf(w,rd.state.mute)?{mute:true}:{}),sp},logs:pz0.logs}}
  if(w.end)raw.push(w.endInfo?{t:'end',id:uid(),name:(w.endName||t('end_default')).slice(0,60),kind:w.endInfo.kind.slice(0,14),body:w.endInfo.body.slice(0,3000),...(w.endInfo.icon?{icon:w.endInfo.icon}:{})}
    :{t:'sys',id:uid(),text:(w.endName?t('end_named',{엔딩:w.endName}):t('end_sys')).slice(0,200)});
  else{sc=ps.scenes.find(x=>x.id===w.stop);raw.push(...sceneLogs(sc,w.items,rl).map(e=>varFill(ps,e,w.vars)));rk=rollerPick(sc,rd.state.alt);if(rk)raw.push(rk.log)}
  const pz=posify(raw,pos0!==undefined?pos0:(rd.state.pos||null)),logs=pz.logs;
  if(w.end)return{state:{...(({used,sp,mute,...o})=>o)(rd.state),ready:{...FRESH},ended:true,clues:w.clues.slice(0,60),roles:rl,pos:pz.pos,...varState(ps,w.vars),...itemState(ps,w.items)},logs};
  return{state:{scene:sc.id,ready:{...FRESH},check:null,ended:false,clues:w.clues.slice(0,60),pick:{...NONE},duel:{...NONE},roles:rl,cast:rk?rk.cast:null,pos:pz.pos,tries:0,...varState(ps,w.vars),...(rd.state.alt?{alt:rd.state.alt}:{}),...itemState(ps,w.items),...(muteOf(w,rd.state.mute)?{mute:true}:{})},logs};
}
/* 갈라진 길: 한 사람의 길을 다음 멈춤(장면·판정·선택·잠긴 문) 또는 합류까지 · 기록은 그 사람 것(sp)으로 표시 */
function subWalk(ps,ptr,cx,slot,sg,extra){
  const w=walkV(ps,ptr,[...(cx.clues||[]),...(extra||[])],cx.vars,cx.items,cx.roles),tag=e=>({...e,sp:slot,sg}),logs=eventLogs(w).filter(e=>e.t!=='flip').map(tag);let at='';
  if(w.stop){const sc=ps.scenes.find(x=>x.id===w.stop);if(sc){logs.push(...sceneLogs(sc,w.items,cx.roles).map(e=>tag(varFill(ps,e,w.vars))));at=sc.id}}
  else if(w.join){at=w.join;logs.push(tag({t:'sys',id:uid(),text:t('sp_arrived').slice(0,200)}))}
  return{at,logs,vars:w.vars,items:w.items,clues:w.clues.slice(0,60)};
}
/* 내 길에서 한 걸음: ptr부터 다시 지나감 · 다른 값(변수·아이템·단서)은 함께 바뀜 */
function soloMove(rd,ptr,extra,pre,stPatch){
  const ps=scen(rd.src),st={...rd.state,...(stPatch||{})},me=speaker,sp=st.sp;
  const res=subWalk(ps,ptr,{vars:st.vars,items:st.items,clues:st.clues,roles:st.roles},me,sp.g,extra);
  const pz=posify([...(pre||[]).map(e=>({...e,sp:me,sg:sp.g})),...res.logs],st.pos?{g:st.pos.g,r:false}:null);
  return{state:{...st,clues:res.clues,...varState(ps,res.vars),...itemState(ps,res.items),sp:{...sp,[me]:{s:res.at,c:null,k:0}}},logs:pz.logs};
}
/* 둘 다 같은 합류 지점에 오면 같이 이어감 · 갈라진 동안의 기록은 이때부터 서로에게 보임 */
const spTag=()=>{const st=ROOM&&ROOM.state;return st&&st.sp&&!st.ended&&speaker?{sp:speaker,sg:st.sp.g}:{}};
const mySub=s=>{const sub=s&&s.sp&&speaker?s.sp[speaker]:null;return sub?scen(s.src).scenes.find(x=>x.id===sub.s)||null:null};
const joinReady=st=>st&&st.sp&&st.sp.A&&st.sp.B&&st.sp.A.s&&st.sp.A.s===st.sp.B.s;
async function joinMove(){
  await act(rd=>{const st=rd.state,ps=scen(rd.src);if(st.ended||!joinReady(st))return null;const J=ps.nodes[st.sp.A.s];if(!J||J.t!=='join')return null;
    const m=moveTo(rd,J.next,[],undefined,undefined,[{t:'joined',id:uid(),sg:st.sp.g}]);
    /* 합류하자마자 엔딩이면 '다시 만남' 줄은 저장하지 않음: 서버 규칙(4-35)은 이 줄을 장면이 바뀔 때만 받음 → 화면에서는 spView가 채움 */
    if(m&&m.state&&m.state.ended)m.logs=(m.logs||[]).filter(e=>e.t!=='joined');
    return m});
}
/* 갈라진 동안의 서랍: 내 길의 장면 + 상대가 어느 장면에 있는지 */
async function soloNext(){
  const s=curS();if(!s||!s.sp||s.ended||!speaker||readyBusy)return;readyBusy=true;
  try{await act(rd=>{const st=rd.state,sub=st.sp&&st.sp[speaker],ps=scen(rd.src);if(!sub||st.scene!==s.scene)return null;
    const sc=ps.scenes.find(x=>x.id===sub.s),n=ps.nodes[sub.s];if(!sc||!n)return null;
    if(sc.kind==='scene')return soloMove(rd,n.next);
    if(sc.kind==='check'&&sub.c){const bs=sc.check.bands;if(bs&&Number.isInteger(sub.c.band)&&bs[sub.c.band])return soloMove(rd,bs[sub.c.band].next,[YullEditor.bandKey(sc.id,sub.c.band)]);
      return soloMove(rd,sub.c.ok?n.okNext:n.noNext,[YullEditor.chkKey(sc.id,sub.c.ok)])}
    return null})}finally{readyBusy=false;renderStage()}
}
async function soloRoll(){
  const s=curS();if(!s||!s.sp||s.ended||!speaker||readyBusy)return;readyBusy=true;const id=uid(),p=slotP(speaker)||{name:speaker};
  try{const ok=await act(rd=>{const st=rd.state,sub=st.sp&&st.sp[speaker],ps=scen(rd.src);if(!sub||sub.c)return null;const sc=ps.scenes.find(x=>x.id===sub.s);if(!sc||sc.kind!=='check')return null;
    const v=d20(),vf=x=>ps.vars&&ps.vars.length?YullEditor.fillVars(x||'',ps.vars,YullEditor.varVals(ps.vars,st.vars)):(x||''),bs=sc.check.bands;let c,lg;
    if(bs){const i=Math.max(0,bs.findIndex(b=>v>=b.a&&v<=b.z)),b=bs[i];c={id,total:v,ok:true,band:i};lg={ok:true,band:i,bl:(b.label||(b.a===b.z?String(b.a):`${b.a}~${b.z}`)).slice(0,24),text:vf(b.text).slice(0,4000)}}
    else{const okv=v>=sc.check.target,res=(okv?sc.ok:sc.no)||{text:''};c={id,total:v,ok:okv};lg={ok:okv,text:vf(res.text).slice(0,4000)}}
    return{state:{...st,sp:{...st.sp,[speaker]:{...sub,c}}},logs:[{t:'sdice',id,who:speaker,name:p.name,total:v,target:bs?0:sc.check.target,...lg,sp:speaker,sg:st.sp.g}]}});
    if(ok&&!reduce()){anim.set(id,{start:Date.now(),dur:ROLL_MS});setTimeout(()=>{renderStage()},ROLL_MS+60)}}finally{readyBusy=false;renderStage()}
}
async function soloPick(i){
  const s=curS();if(!s||!s.sp||s.ended||!speaker||readyBusy)return;{const sub=s.sp[speaker],sc=sub&&scen(s.src).scenes.find(x=>x.id===sub.s),o=sc&&sc.opts&&sc.opts[i];if(o&&!optOkS(o,s))return}readyBusy=true;
  try{await act(rd=>{const st=rd.state,sub=st.sp&&st.sp[speaker],ps=scen(rd.src);if(!sub)return null;const sc=ps.scenes.find(x=>x.id===sub.s),n=ps.nodes[sub.s];if(!sc||sc.kind!=='choice'||!n||!n.opts||!n.opts[i])return null;
    return soloMove(rd,n.opts[i].next,[],[{t:'pick',id:uid(),label:(n.opts[i].label||'').slice(0,60)}])})}finally{readyBusy=false;renderStage()}
}
let joinBusy=false;
function joinCheck(){const s=ROOM&&ROOM.state;if(!joinBusy&&joinReady(s)&&!s.ended){joinBusy=true;joinMove().finally(()=>{joinBusy=false})}}
/* 시작 관문: 역할(서로 다르게) · 포지션(둘이 같게) — 시나리오가 쓰는 것만, 다 정해지는 순간 첫 장면 시작 */
const gateInfo=ps=>({ro:ps.roles.length===2,po:!!ps.pos,pr:!!(ps.pos&&ps.pos.rev)});
const gateDone=(gi,rl,pk)=>(!gi.ro||(rl.A!=null&&rl.B!=null&&rl.A!==rl.B))&&(!gi.po||(pk.A!=null&&pk.A===pk.B));
async function gateStep(mut){
  const s=curS();if(!s||s.ended||!speaker||readyBusy)return;
  readyBusy=true;
  await act(rd=>{
    const st=rd.state;if(st.scene!=='^'||st.ended||!rd.players.B)return null;
    const r=mut(st.roles||{...NONE},st.pick||{...NONE});if(!r)return null;
    return{state:{...st,roles:r.rl,pick:r.pk,ready:{...FRESH}},logs:[]};
  });
  readyBusy=false;
}
function pickRole(i){
  const s=curS();if(s&&s.roles[other(speaker)]===i){toast(t('role_taken'));return}
  gateStep((rl,pk)=>{const me=speaker,you=other(me),val=rl[me]===i?null:i;if(val!==null&&rl[you]===val)return null;return{rl:{...rl,[me]:val},pk}});
}
function pickPos(v){gateStep((rl,pk)=>({rl,pk:{...pk,[speaker]:pk[speaker]===v?null:v}}))}
function resetGate(){gateStep(()=>({rl:{...NONE},pk:{...NONE}}))}
/* 확정: 둘 다 확정하는 순간 오프닝 → 잠깐 여운 → 첫 장면 */
async function confirmGate(){
  const s=curS();if(!s||s.ended||!speaker||readyBusy||s.scene!=='^')return;
  readyBusy=true;
  await act(rd=>{
    const st=rd.state;if(st.scene!=='^'||st.ended||!rd.players.B)return null;
    const ps=scen(rd.src),gi=gateInfo(ps),rl=st.roles||{...NONE},pk=st.pick||{...NONE},rd0=st.ready||{...FRESH},me=speaker,you=other(me);
    if(!gateDone(gi,rl,pk))return null;
    if(!rd0[you]||rd0[me])return{state:{...st,ready:{...rd0,[me]:!rd0[me]}},logs:[]};
    const p=pk.A,pos0=gi.po?{g:p==='R'?'A':p,r:p==='R'}:null,pl=rd.players||{},nm=w=>((pl[w]&&((pl[w].nick||'').trim()||pl[w].name))||w).slice(0,20);
    const cast=gi.ro?ORDP(pos0).map(w=>`${nm(w)} · ${ps.roles[rl[w]]}`.slice(0,40)):[];
    const pre=[...(gi.po?[{t:'posc',id:uid(),g:pos0.g,why:p==='R'?'revset':'set'}]:[]),{t:'open',id:uid(),title:(rd.title||ps.title||'').slice(0,60),...(cast.length?{cast}:{})},{t:'wait',id:uid(),sec:2,q:true}];
    return moveTo(rd,YullEditor.leadNotices(ps.nodes,ps.startPtr).ptr,[],gi.ro?rl:{...NONE},pos0,pre);
  });
  readyBusy=false;
}
/* 시작 관문 버튼은 기록 화면(#feed)에 있음 */
$('#play').addEventListener('click',e=>{
  const po=e.target.closest('[data-prop-open]');if(po){PROPOPEN.add(po.dataset.propOpen);if(!reduce())PROPANIM.add(po.dataset.propOpen);propSave();renderFeed();return}
  const rp=e.target.closest('[data-role-pick]');if(rp&&!rp.disabled){pickRole(+rp.dataset.rolePick);return}
  const pp=e.target.closest('[data-pos-pick]');if(pp&&!pp.disabled){pickPos(pp.dataset.posPick);return}
  const rc=e.target.closest('[data-role-coin]');if(rc&&!rc.disabled){roleCoin();return}
  const go=e.target.closest('[data-gate-ok]');if(go){if(!go.disabled)confirmGate();return}
  if(e.target.closest('[data-gate-reset]'))resetGate()});
/* 역할 동전: 한 사람이 누르면 바로 · 이미 고른 것도 무작위로 다시 정함 · 포지션이 남았으면 그것만 이어서 고름 */
async function roleCoin(){
  const s=curS();if(!s||s.ended||!speaker||readyBusy||s.scene!=='^')return;
  const ps=scen(s.src);if(ps.roles.length!==2)return;
  const id=uid();if(!reduce())COINANIM.set(id,Date.now());
  const p=slotP(speaker)||{name:speaker};
  readyBusy=true;
  const done=await act(rd=>{
    const st=rd.state;if(st.scene!=='^'||st.ended||!rd.players.B)return null;
    const ps2=scen(rd.src),win=Math.random()<.5?'A':'B',rl={A:win==='A'?0:1,B:win==='A'?1:0};
    const log={t:'rcoin',id,who:speaker,name:p.name,win,r0:ps2.roles[0].slice(0,12),r1:ps2.roles[1].slice(0,12)};
    return{state:{...st,roles:rl,ready:{...FRESH}},logs:[log]};
  });
  if(!done)COINANIM.delete(id);
  readyBusy=false;
  setTimeout(()=>{if($('#play').classList.contains('on')){renderFeed();renderStage()}},COIN_MS+50);
}
/* 이 사람이 굴릴 수 있는 판정인지 (2·3 = 역할 1·2만 · 역할을 안 정한 방이면 누구나) */
const rollerOk=(w,st,who)=>{if(w>=4)return st.cast===who;const roles=st.roles;return!w||w===1||!roles||roles.A==null||roles.B==null||roles[who]===w-2};
async function rollCheck(){
  const s=curS();if(!s||s.ended||s.check||!speaker)return;const sc=sceneOf(s);if(!sc||!sc.check)return;
  if(s.duel&&s.duel[speaker]!=null)return;
  const id=uid(),p=slotP(speaker)||{name:speaker},roll=d20();
  if(!reduce())anim.set(id,{start:Date.now(),dur:ROLL_MS});
  /* 굴림 주체(g.w): 0 둘 다 한 번씩 · 높은 쪽 / 1 먼저 굴린 한 명 / 2·3 그 역할만 (역할이 없으면 먼저 한 명) */
  const done=await act(rd=>{
    const st=rd.state,g=rd.graph&&rd.graph[st.scene];if(!g||g.k!=='c'||st.check||st.ended||st.scene!==s.scene)return null;
    const du=st.duel||{...NONE},o=speaker==='A'?'B':'A';if(du[speaker]!=null)return null;
    const total=roll,duel={...du,[speaker]:total},tgt=sc.check.bands?0:g.c,ps=scen(rd.src),vf=x=>ps.vars&&ps.vars.length?YullEditor.fillVars(x,ps.vars,YullEditor.varVals(ps.vars,st.vars)):x;
    /* 구간 판정: 나온 숫자가 든 구간의 글로 · 성공/실패 대신 구간 번호(band) */
    const fin=(v,extra)=>{const bs=sc.check.bands;if(!bs){const ok=v>=g.c,res=(ok?sc.ok:sc.no)||{text:''};return{check:{id,total:v,ok},log:{ok,text:vf(res.text||'').slice(0,4000)}}}
      const i=Math.max(0,bs.findIndex(b=>v>=b.a&&v<=b.z)),b=bs[i];
      return{check:{id,total:v,ok:true,band:i},log:{ok:true,band:i,bl:(b.label||(b.a===b.z?String(b.a):`${b.a}~${b.z}`)).slice(0,24),text:vf(b.text||'').slice(0,4000)}}};
    if(g.w){if(du[o]!=null||!rollerOk(g.w,st,speaker))return null;
      const f=fin(total);
      return{state:{...st,duel,check:f.check,...(g.w===5?{alt:speaker}:{})},logs:[{t:'dice',id,who:speaker,name:p.name,total,target:tgt,best:total,one:true,...f.log}]}}
    if(du[o]==null)return{state:{...st,duel},logs:[{t:'dice',id,who:speaker,name:p.name,total,target:tgt,ok:total>=g.c,text:'',wait:true}]};
    const best=Math.max(total,du[o]),f=fin(best);
    return{state:{...st,duel,check:f.check},logs:[{t:'dice',id,who:speaker,name:p.name,total,target:tgt,best,...f.log}]};
  },{retryNoLog:true});
  if(!done)anim.delete(id);
}
async function freeRoll(){
  const s=curS();if(!s||s.ended||!speaker||legacy())return;if(tooFast())return;
  const id=uid(),p=slotP(speaker)||{name:speaker};
  if(!reduce())anim.set(id,{start:Date.now(),dur:ROLL_MS});
  try{await RAPI().addLog(ROOM.id,{t:'dice',id,who:speaker,name:p.name,total:d20(),...spTag()})}catch(e){anim.delete(id);sendErr(e)}
}
let readyBusy=false;
async function toggleReady(w){
  const s=curS();if(!s||s.ended||w!==speaker||readyBusy)return;const sc=sceneOf(s);
  if(sc&&sc.check&&(!s.check||anim.has(s.check.id))){toast(t('judge_first'));return}
  readyBusy=true;
  await act(rd=>{
    const st=rd.state,g=rd.graph[st.scene],me=speaker,you=other(me);if(st.ended||st.scene!==s.scene||!g||g.k==='q')return null;
    const val=!st.ready[me];if(val&&g.c&&!st.check)return null;
    if(val&&st.ready[you]){
      const n=scen(rd.src).nodes[st.scene];
      if(g.k==='c'){const sc2=scen(rd.src).scenes.find(x=>x.id===st.scene),bs=sc2&&sc2.check&&sc2.check.bands;
        if(bs&&Number.isInteger(st.check.band)&&bs[st.check.band])return moveTo(rd,bs[st.check.band].next,[YullEditor.bandKey(st.scene,st.check.band)]);
        return moveTo(rd,st.check.ok?n.okNext:n.noNext,[YullEditor.chkKey(st.scene,st.check.ok)])}
      const mv=moveTo(rd,n.next);if(n.t==='mission')mv.logs.unshift({t:'done',id:uid(),label:(n.name||'').slice(0,40)});return mv;
    }
    return{state:{...st,ready:{...st.ready,[me]:val}},logs:[]};
  });
  readyBusy=false;
}
/* 미션 역할 나누기: 동전은 미션마다 한 번 · 던진 사람 브라우저가 결과를 정함 */
const COINANIM=new Map(),COIN_MS=1100,NARRT=new Map();
async function flipCoin(){
  const s=curS();if(!s||s.ended||!speaker||readyBusy||s.cast)return;
  const sc=sceneOf(s);if(!sc||!sc.parts)return;
  readyBusy=true;const id=uid();if(!reduce())COINANIM.set(id,Date.now());
  const done=await act(rd=>{
    const st=rd.state,g=rd.graph[st.scene];if(st.ended||st.scene!==s.scene||!g||!g.p||st.cast)return null;
    const win=Math.random()<.5?'A':'B';
    return{state:{...st,cast:win},logs:[{t:'coin',id,who:speaker,win,p0:sc.parts[0].slice(0,12),p1:sc.parts[1].slice(0,12)}]};
  });
  if(!done)COINANIM.delete(id);
  readyBusy=false;
  setTimeout(()=>{if($('#play').classList.contains('on')){renderFeed();renderStage()}},COIN_MS+50);
}
/* 선택지: 같은 걸 고르면 진행, 갈리면 둘 다 주사위 */
async function pickOpt(i){
  const s=curS();if(!s||s.ended||!speaker||readyBusy)return;{const sc=sceneOf(s),o=sc&&sc.opts&&sc.opts[i];if(o&&!optOkS(o,s))return}readyBusy=true;
  await act(rd=>{
    const st=rd.state,g=rd.graph[st.scene],me=speaker,you=other(me);
    if(st.ended||st.scene!==s.scene||!g||g.k!=='q')return null;
    if(st.duel.A!=null||st.duel.B!=null)return null;
    const val=st.pick[me]===i?null:i,n=scen(rd.src).nodes[st.scene];
    if(val!==null&&st.pick[you]===val){const mv=moveTo(rd,n.opts[val].next);mv.logs.unshift({t:'pick',id:uid(),label:(n.opts[val].label||'').slice(0,60)});return mv}
    return{state:{...st,pick:{...st.pick,[me]:val}},logs:[]};
  });
  readyBusy=false;
}
async function duelRoll(){
  const s=curS();if(!s||s.ended||!speaker||readyBusy)return;readyBusy=true;
  await act(rd=>{
    const st=rd.state,g=rd.graph[st.scene],me=speaker,you=other(me);
    if(st.ended||st.scene!==s.scene||!g||g.k!=='q')return null;
    if(st.pick.A==null||st.pick.B==null||st.pick.A===st.pick.B||st.duel[me]!=null)return null;
    const r=d20();
    if(st.duel[you]==null)return{state:{...st,duel:{...st.duel,[me]:r}},logs:[]};
    const n=scen(rd.src).nodes[st.scene],a=me==='A'?r:st.duel.A,b=me==='B'?r:st.duel.B;
    const dl={t:'duel',id:uid(),a,b,pa:st.pick.A,pb:st.pick.B,la:(n.opts[st.pick.A].label||'').slice(0,60),lb:(n.opts[st.pick.B].label||'').slice(0,60),win:''};
    if(a===b)return{state:{...st,duel:{...NONE}},logs:[dl]};
    const win=a>b?'A':'B',idx=st.pick[win];dl.win=win;
    const mv=moveTo(rd,n.opts[idx].next);mv.logs.unshift(dl,{t:'pick',id:uid(),label:(n.opts[idx].label||'').slice(0,60)});return mv;
  });
  readyBusy=false;
}
let logLast=0;
const tooFast=()=>{if(ROOM&&ROOM.local)return false;const now=Date.now();if(now-logLast<1000){toast(t('ooc_too_fast'));return true}logLast=now;return false};
const sendErr=(e,info)=>{if(e&&e.code==='permission-denied')noteFail('log',e,info||{});toast(e&&e.code==='permission-denied'?t('send_blocked'):errText(e))};
async function send(){
  const box=$('#msg'),v=box.value.trim(),s=curS();if(!v||!s||s.ended||!speaker)return;
  if(!segs(v).length){toast(t('empty_msg'));return}
  if(legacy()||tooFast())return;
  const p=slotP(speaker)||{name:speaker};
  box.value='';growMsg();$('#pv').innerHTML='';drawerOpen=false;renderStage();typStop();
  try{await RAPI().addLog(ROOM.id,{t:'msg',id:uid(),who:speaker,pk:p.id||'',name:p.name,color:p.color||'',text:v.slice(0,4000),...spTag()})}
  catch(e){box.value=v;growMsg();sendErr(e)}
}
const oocLast={at:0,text:'',rep:0};
/* 입력 중 표시 · 보내는 쪽: 입력이 이어지는 동안 3초마다 한 번 알림, 비우거나 보내거나 칸을 떠나면 멈춤
   받는 쪽: 마지막 알림을 받은 지 6초가 지나면 저절로 사라짐 · 갈라진 동안 상대의 대사 입력 중은 안 보임 · 잡담이 막히면 잡담 입력 중도 안 보임 */
let TYP={},TYPME={ch:'',t:0,sent:0},typT=null;
const TYP_SEND=3000,TYP_SHOW=6000;
function typAllowed(ch,s){if(!s||s.ended||!speaker)return false;if(ch==='ic')return!s.sp;if(ch==='ooc')return!oocMuted(s);return false}
function typSend(ch){if(!ROOM||!speaker)return;const api=RAPI();if(!api.setTyping)return;TYPME.sent=Date.now();api.setTyping(ROOM.id,speaker,ch).catch(()=>{})}
function typInput(ch,v){const s=curS(),on=!!String(v||'').trim();
  if(!on){if(TYPME.ch===ch)typStop();return}
  TYPME.t=Date.now();const was=TYPME.ch;TYPME.ch=ch;renderTyping();
  if(typAllowed(ch,s)&&(was!==ch||Date.now()-TYPME.sent>=TYP_SEND))typSend(ch);
  clearTimeout(typT);typT=setTimeout(()=>{if(Date.now()-TYPME.t>=TYP_SHOW-500&&TYPME.ch)typStop()},TYP_SHOW)}
function typStop(){clearTimeout(typT);const was=TYPME.ch;TYPME={ch:'',t:0,sent:0};if(was&&ROOM&&speaker&&RAPI().setTyping)RAPI().setTyping(ROOM.id,speaker,'').catch(()=>{});renderTyping()}
let typRT=null;
function renderTyping(){const s=curS(),a=$('#typing'),b=$('#oocTyping');if(!a||!b)return;clearTimeout(typRT);
  if(!s||s.ended){a.innerHTML=b.innerHTML='';return}
  const now=Date.now(),dots='<i aria-hidden="true"><b></b><b></b><b></b></i>',line=(w,me)=>`<span class="ty${me?' me':''}">${dots}${tH(me?'typing_me':'typing_other',{이름:esc(slotName(w))})}</span>`;
  const out={ic:[],ooc:[]};let next=0;
  ORD(s).forEach(w=>{if(w===speaker){if(TYPME.ch&&now-TYPME.t<TYP_SHOW)out[TYPME.ch].push(line(w,true));return}
    if(ROOM&&ROOM.local)return;const v=TYP[w];if(!v||!v.ch||v.by===ME.uid)return;const left=TYP_SHOW-(now-v.t);if(left<=0)return;
    if(v.ch==='ic'&&s.sp)return;if(v.ch==='ooc'&&oocMuted(s))return;out[v.ch].push(line(w,false));next=next?Math.min(next,left):left});
  a.innerHTML=out.ic.join('');b.innerHTML=out.ooc.join('');if(next)typRT=setTimeout(renderTyping,next+50)}
/* 잡담 막힘: [잡담 막기]를 지난 뒤, 또는 '갈라진 동안 잡담 막기'를 켠 갈라지기에서 갈라져 있는 동안 · 엔딩 뒤에는 늘 열림 */
const oocMuted=s=>{if(!s||s.ended)return false;if(s.mute)return true;if(!s.sp)return false;const n=scen(s.src).nodes[s.scene];return!!(n&&n.t==='split'&&n.mu)};
let muteWas=null;
function oocLock(s){const m=oocMuted(s),inp=$('#oocIn'),b=$('#oocSend');if(!inp)return;inp.disabled=m;b.disabled=m;inp.placeholder=m?t('ooc_muted_ph'):t('ooc_placeholder');
  $('#oocWho').textContent='';$('#ooc').classList.toggle('muted',m);$('#oocBtn').classList.toggle('muted',m);
  const key=s?s.id+':'+m:null;if(muteWas&&key&&muteWas.split(':')[0]===s.id&&muteWas!==key)toast(t(m?'ooc_muted_now':'ooc_open_now'));muteWas=key}
let oocNoteT=null;function oocNote(x){const w=$('#oocWho');w.textContent=x;clearTimeout(oocNoteT);oocNoteT=setTimeout(()=>{w.textContent=''},3000)}
async function sendOoc(){
  const inp=$('#oocIn'),v=inp.value.trim(),s=curS();if(!v||!s||!speaker)return;if(oocMuted(s)){toast(t('ooc_muted'));return}
  const L=oocLast,now=Date.now();
  if(now-L.at<1000){oocNote(t('ooc_too_fast'));return}
  if(v===L.text){if(L.rep>=1){oocNote(t('ooc_repeat'));return}L.rep++}else L.rep=0;
  L.at=now;L.text=v;inp.value='';typStop();
  const p=slotP(speaker)||{name:speaker};
  try{await RAPI().addOoc(ROOM.id,{id:uid(),who:speaker,pk:p.id||'',name:p.name,text:v.slice(0,300)})}catch(e){inp.value=v;sendErr(e)}
}

/* ===== 방 열기 · 닫기 · 로비 ===== */
/* ===== 시험 방: 서버에 쓰지 않고 이 브라우저 안에서만 도는 방 (혼자서 A·B를 번갈아 조작) ===== */
const LOCAL_ID='__test';
const LOCAL=(()=>{
  let room=null,log=[],ooc=[],typ={};const subs={room:new Set(),log:new Set(),ooc:new Set()},tsubs=new Set();
  const cp=v=>JSON.parse(JSON.stringify(v));
  const emit=k=>subs[k].forEach(cb=>cb(k==='room'?(room?{...cp(room),id:LOCAL_ID}:null):cp(k==='log'?log:ooc)));
  const w=(k,cb)=>{subs[k].add(cb);setTimeout(()=>emit(k));return()=>subs[k].delete(cb)};
  return{
    start(r,logs){room=cp(r);const now=Date.now();log=logs.map((e,i)=>({...e,by:ME.uid,at:now+i}));ooc=[]},
    end(){room=null;log=[];ooc=[];emit('room')},
    watchRoom:(id,cb)=>w('room',cb),watchLog:(id,cb)=>w('log',cb),watchOoc:(id,cb)=>w('ooc',cb),
    step:async(id,fn)=>{if(!room)return null;const res=fn(cp(room));if(!res)return null;room.state=cp(res.state);const now=Date.now();(res.logs||[]).forEach((e,i)=>log.push({...e,by:ME.uid,at:now+i}));emit('room');emit('log');return true},
    addLog:async(id,e)=>{log.push({...e,by:ME.uid,at:Date.now()});emit('log')},
    addOoc:async(id,e)=>{ooc.push({...e,by:ME.uid,at:Date.now()});emit('ooc')},
    watchTyping:(id,cb)=>{const f=()=>cb(cp(typ));tsubs.add(f);setTimeout(f);return()=>tsubs.delete(f)},
    setTyping:async(id,slot,ch)=>{typ[slot]={ch,by:ME.uid};tsubs.forEach(f=>f())}
  };
})();
const RAPI=()=>ROOM&&ROOM.local?LOCAL:FBAPI;
let LSPK='A';
/* 첫 장면까지 지나가며 방의 시작 상태와 첫 기록을 만듦 (진짜 방 · 시험 방 공용) */
function roomStart(ps){
  const i0=YullEditor.itemStart(ps.items,null),w0=walkV(ps,ps.startPtr,[],null,i0,null);if(w0.end)return null;
  const gate=ps.roles.length===2||!!ps.pos,first=ps.scenes.find(x=>x.id===w0.stop);
  const lead=gate?eventLogs({events:walkV(ps,ps.startPtr,[],null,{},null).events.slice(0,YullEditor.leadNotices(ps.nodes,ps.startPtr).ids.length)}):[];
  const rk0=gate?null:rollerPick(first,null);
  return{logs:seqIds(gate?posify(lead,null).logs:[...eventLogs(w0),...sceneLogs(first,w0.items,null).map(e=>varFill(ps,e,w0.vars)),...(rk0?[rk0.log]:[])]),
    state:{scene:gate?'^':first.id,ready:{...FRESH},check:null,ended:false,clues:gate?[]:w0.clues.slice(0,60),pick:{...NONE},duel:{...NONE},roles:{...NONE},cast:rk0?rk0.cast:null,pos:null,tries:0,...varState(ps,gate?null:w0.vars),...(gate?{}:itemState(ps,w0.items)),...(!gate&&muteOf(w0,false)?{mute:true}:{})}};
}
function startTest(src,pidA,pidB){
  const ps=scen(src);
  if(!ps.scenes.length||ps.errors.length||!ps.first){toast(t('test_err_broken'));return false}
  const st=roomStart(ps),a=playerFor(pidA),b=playerFor(pidB);if(!st||!a||!b){toast(t('test_err_broken'));return false}
  LOCAL.start({local:true,code:'TEST',title:ps.title.slice(0,60),src,graph:YullEditor.graph(ps),createdBy:ME.uid,members:[ME.uid],
    players:{A:a,B:b},state:st.state,sound:{music:null,amb:null},hidden:[],createdAt:Date.now()},st.logs);
  LSPK='A';openRoom(LOCAL_ID);return true;
}
/* 시험 방 도구 (작가용 · 시험 방에서만): 값 보기·바꾸기 · 장면으로 점프 · 처음부터 */
let testTools=false;
const testSet=fn=>LOCAL.step(LOCAL_ID,rd=>{const st=fn(JSON.parse(JSON.stringify(rd.state)),rd);return st?{state:st,logs:[]}:null});
function testRestart(){if(!ROOM||!ROOM.local)return;const ps=scen(ROOM.src),st=roomStart(ps);if(!st)return;
  LOCAL.start({...JSON.parse(JSON.stringify(ROOM)),state:st.state,hidden:[],createdAt:Date.now()},st.logs);LSPK='A';speaker='A';openRoom(LOCAL_ID)}
async function testJump(id){if(!ROOM||!ROOM.local||!id)return;const ps=scen(ROOM.src),sc=ps.scenes.find(x=>x.id===id)||(ps.nodes[id]&&ps.nodes[id].t==='split'?{id,name:t('ed_t_split')}:null);if(!sc)return;
  await LOCAL.step(LOCAL_ID,rd=>{const st=rd.state,rl=st.roles&&st.roles.A!=null?st.roles:(ps.roles.length===2?{A:0,B:1}:st.roles);
    const m=moveTo({...rd,state:{...(({sp,...o})=>o)(st),roles:rl,scene:st.scene==='^'?id:st.scene,ended:false}},id,[],rl,st.pos||(ps.pos?{g:'A',r:!!ps.pos.rev}:null),[{t:'sys',id:uid(),text:t('tt_jumped',{장면:sc.name||id}).slice(0,200)}]);m.state.ended=false;return m})}
function testPanel(s){if(!ROOM||!ROOM.local||!testTools)return'';
  const ps=scen(s.src),st=ROOM.state||{},rl=st.roles||{},nick=w=>esc(slotNick(w));
  const inPath=new Set(Object.keys(ps.nodes).filter(k=>ps.nodes[k].t==='split').flatMap(k=>{const P=YullEditor.splitPaths(ps.nodes,k);return P?P.flatMap(p=>p.nodes):[]}));
  const scs=ps.scenes.filter(x=>!inPath.has(x.id)).map(x=>`<option value="${esc(x.id)}"${x.id===s.scene?' selected':''}>${esc((x.name||x.id).slice(0,30))} · ${tH('tt_k_'+x.kind)}</option>`).join('')
    +Object.keys(ps.nodes).filter(k=>ps.nodes[k].t==='split').map(k=>`<option value="${esc(k)}"${k===s.scene?' selected':''}>${tH('ed_t_split')} · ${esc(k)}</option>`).join('');
  const vars=(ps.vars||[]).map(v=>{const cur=YullEditor.varVals(ps.vars,st.vars)[v.id];return`<label class="ttv"><span>${esc(v.name)}</span>${v.kind==='flag'?`<input type="checkbox" data-ttvar="${esc(v.id)}"${cur?' checked':''}>`:`<input type="number" min="-99" max="99" data-ttvar="${esc(v.id)}" value="${cur}">`}</label>`}).join('');
  const items=(ps.items||[]).map(d=>{const x=(st.items||{})[d.id],h=x?x.h:'';return`<div class="ttv"><span>${esc(d.name)}</span><select data-ttih="${esc(d.id)}"><option value=""${h?'':' selected'}>${tH('tt_none')}</option><option value="C"${h==='C'?' selected':''}>${tH('bag_c')}</option><option value="A"${h==='A'?' selected':''}>${nick('A')}</option><option value="B"${h==='B'?' selected':''}>${nick('B')}</option></select><input type="number" min="1" max="99" data-ttin="${esc(d.id)}" value="${x?x.n:1}"${x?'':' disabled'}></div>`}).join('');
  const clueNames=[...new Set(Object.values(ps.nodes).filter(n=>n.t==='clue'&&(n.name||'').trim()).map(n=>n.name.trim()))];
  const have=new Set(st.clues||[]);
  const clues=clueNames.map(c=>`<label class="ttc"><input type="checkbox" data-ttclue="${esc(c)}"${have.has(c)?' checked':''}>${esc(c)}</label>`).join('')+[...have].filter(c=>!clueNames.includes(c)).map(c=>`<label class="ttc"><input type="checkbox" data-ttclue="${esc(c)}" checked>${esc(YullEditor.clueLabel(ps.nodes,c,t))}</label>`).join('');
  const roles=ps.roles.length===2?`<div class="ttv"><span>${tH('tt_roles')}</span><span class="small">${nick('A')} · ${esc(rl.A!=null?ps.roles[rl.A]:'?')} / ${nick('B')} · ${esc(rl.B!=null?ps.roles[rl.B]:'?')}</span><button data-ttswap="roles">${tH('tt_swap')}</button></div>`:'';
  const pos=st.pos?`<div class="ttv"><span>${tH('tt_pos')}</span><span class="small">${tH('tt_pos_now',{공:nick(st.pos.g)})}</span><button data-ttswap="pos">${tH('tt_swap')}</button></div>`:'';
  return`<div class="ttool" id="testPanel">
    <div class="ttrow"><select id="ttScene" aria-label="${tH('tt_jump')}">${scs}</select><button id="ttJump" class="cut">${tH('tt_jump')}</button><button id="ttRestart">${tH('tt_restart')}</button></div>
    ${vars?`<h5>${tH('ed_vars')}</h5><div class="ttgrid">${vars}</div>`:''}
    ${items?`<h5>${tH('ed_items')}</h5><div class="ttgrid">${items}</div>`:''}
    ${clues?`<h5>${tH('tt_clues')}</h5><div class="ttclues">${clues}</div>`:''}
    ${roles||pos?`<h5>${tH('tt_who')}</h5>${roles}${pos}`:''}
    <label class="ttc" style="margin-top:6px"><input type="checkbox" data-ttmute${st.mute?' checked':''}>${tH('tt_mute')}${oocMuted(curS())&&!st.mute?` <span class="small">(${tH('ed_split_mu')})</span>`:''}</label>
    <p class="small" style="margin:6px 0 0">${tH('tt_tip')}</p></div>`}
/* 시험용 읽기 통로: ?mock 일 때만 */
/* 시험용 손잡이: ?mock, 또는 내 컴퓨터에서 가짜 서버로 돌리는 ?emu 에서만 */
if(/[?&]mock\b/.test(location.search)||(/[?&]emu\b/.test(location.search)&&location.hostname==='localhost'))window.__yull={fail:()=>LASTFAIL,card:p=>charFront(p),colors:()=>COLORS,room:()=>ROOM&&JSON.parse(JSON.stringify(ROOM)),txt:async()=>{const v=await viewedSession();return v?plain(v,false):''},html:async()=>{const v=await viewedSession();return v?htmlDoc(v,false):''}};
function setLocalSpeaker(w){if(!ROOM||!ROOM.local)return;LSPK=w;speaker=w;renderPlay()}
function endTest(){closeRoom();renderPlay();show('write')}
function testDialog(src){
  if(!S.profiles.length){toast(t('test_need_char'));return}
  const opt=sel=>S.profiles.map((p,i)=>`<option value="${esc(p.id)}"${i===sel?' selected':''}>${esc(p.name)}</option>`).join('');
  const box=$('#cropPop');
  box.innerHTML=`<div class="cbox" role="dialog" aria-label="${tH('test_title')}"><b>${tH('test_title')}</b>
    <p class="small" style="margin:0">${tH('test_tip')}</p>
    <label class="f"><span>${tH('test_a')}</span><select id="testA">${opt(0)}</select></label>
    <label class="f"><span>${tH('test_b')}</span><select id="testB">${opt(Math.min(1,S.profiles.length-1))}</select></label>
    <div class="row" style="justify-content:flex-end"><button id="testNo">${tH('crop_cancel')}</button><button class="primary" id="testGo">${tH('test_go')}</button></div></div>`;
  box.hidden=false;
  const close=()=>{box.hidden=true;box.innerHTML=''};
  $('#testNo').onclick=close;
  $('#testGo').onclick=()=>{const a=$('#testA').value,b=$('#testB').value;close();startTest(src,a,b)};
  $('#testGo').focus();
}
function closeRoom(next){
  if(ROOM&&ROOM.local)LOCAL.end();else if(ROOM)delete LOGCACHE[ROOM.id];
  [unRoom,unLog,unOoc,unTyp].forEach(f=>f&&f());unRoom=unLog=unOoc=unTyp=null;typStop();TYP={};
  ROOM=null;ROOMLOG=[];ROOMOOC=[];V.curRoom=null;saveV();speaker=null;if(!next)watchRooms();
}
/* 내 방 목록: 방에 들어가 있는 동안엔 받지 않음 (같은 방 문서를 목록과 방에서 두 번 읽게 되므로) · 나오면 다시 받음 */
let roomsUid=null;
function pauseRooms(){if(unMyRooms){unMyRooms();unMyRooms=null}}
function watchRooms(){if(unMyRooms||!roomsUid)return;
  unMyRooms=FBAPI.watchMyRooms(roomsUid,list=>{MYROOMS=list;const on=document.querySelector('.view.on');if(on&&on.id==='play'&&!ROOM)renderLobby();if(on&&on.id==='log')renderLog()})}
/* 상대 캐릭터(얼굴 사진): 사람마다 한 번만 불러옴 */
function loadPeers(r,then){['A','B'].forEach(w=>{const pl=r.players&&r.players[w];if(!pl||pl.uid===ME.uid)return;const key=pl.uid+'/'+pl.pid;
  if(!PROFS.has(key)){PROFS.set(key,{name:pl.name,nick:pl.nick,color:pl.color,img:''});FBAPI.getProfile(pl.uid,pl.pid).then(p=>{if(p){PROFS.set(key,p);then()}}).catch(()=>{})}})}
function openRoom(id){
  const api=id===LOCAL_ID?LOCAL:FBAPI;
  if(!(ROOM&&ROOM.local&&id===LOCAL_ID))closeRoom(true);
  else{[unRoom,unLog,unOoc,unTyp].forEach(f=>f&&f());unRoom=unLog=unOoc=unTyp=null;typStop();TYP={}}
  V.curRoom=id===LOCAL_ID?null:id;saveV();seenLog=new Set();logLoaded=false;drawerOpen=false;
  if(id!==LOCAL_ID){pauseRooms();setTimeout(()=>{if(!ROOM)watchRooms()},4000)}   /* 방이 안 열리면(지워짐·끊김) 로비 목록을 다시 받음 */
  unRoom=api.watchRoom(id,r=>{
    if(!r){if(!ROOM)watchRooms();if(ROOM&&!ROOM.local&&id!==LOCAL_ID){closeRoom();renderPlay()}return}
    watchResume(null);   /* 로비의 '입력 중' 수신도 방 안에서는 끔 */
    if(!r.local){const i=MYROOMS.findIndex(x=>x.id===r.id);if(i>=0)MYROOMS[i]=r;else MYROOMS.push(r)}
    peerAudit(ROOM,r);ROOM=r;speaker=r.local?LSPK:roleOf(ME.uid);if(r.state&&r.state.sp)setTimeout(joinCheck,60);
    loadPeers(r,renderPlay);
    if($('#play').classList.contains('on'))renderPlay();
  });
  unLog=api.watchLog(id,list=>{
    list.forEach(e=>{if(seenLog.has(e.id))return;seenLog.add(e.id);
      if(logLoaded&&!reduce())ENTT.set(e.id,Date.now());
      if(e.t==='narr'&&logLoaded&&!reduce())NARRT.set(e.id,Date.now());
      if(e.t==='wait'&&logLoaded)WAITLIVE.add(e.id);
      if(logLoaded&&e.t==='dice'&&e.by!==ME.uid&&!anim.has(e.id)&&!reduce()&&Date.now()-e.at<6000)anim.set(e.id,{start:Date.now(),dur:ROLL_MS});
      if(logLoaded&&e.t==='duel'&&Date.now()-e.at<20000)showDuel(e);
      if(logLoaded&&(e.t==='coin'||e.t==='rcoin')&&!COINANIM.has(e.id)&&!reduce()&&Date.now()-e.at<6000){COINANIM.set(e.id,Date.now());setTimeout(()=>{if($('#play').classList.contains('on')){renderFeed();renderStage()}},COIN_MS+50)}});
    logLoaded=true;ROOMLOG=list;
    if($('#play').classList.contains('on')){renderFeed();renderStage()}
  });
  unOoc=api.watchOoc(id,list=>{ROOMOOC=list;renderDot();if(!$('#ooc').hidden)renderOoc()});
  if(api.watchTyping)unTyp=api.watchTyping(id,o=>{const now=Date.now();Object.entries(o||{}).forEach(([k,v])=>{const p=TYP[k];if(!p||p.ch!==v.ch||p.by!==v.by||p.at!==v.at)TYP[k]={ch:v.ch,by:v.by,at:v.at,t:now}});renderTyping()});
  show('play');
}
/* 받은 진행 점검: 내가 쓴 게 아닌 변화가 오면 규칙대로인지 확인 → 안 맞으면 경고만 (진행은 막지 않음)
   빠르게 두 번 바뀐 게 한 번에 오면 맞는 진행도 걸릴 수 있어서, 같은 경고는 한 번만 */
function peerAudit(prev,r){
  if(!prev||!r||prev.id!==r.id||r.local||!window.YullAudit||!prev.state||!r.state)return;
  if(YullAudit.eq(prev.state,r.state))return;
  if(MYLAST&&YullAudit.eq(MYLAST,r.state))return;
  const me=roleOf(ME.uid);if(me!=='A'&&me!=='B')return;const you=me==='A'?'B':'A';
  const why=YullAudit.checkAny(prev,prev.state,r.state,you);if(!why)return;
  const key=r.id+'|'+JSON.stringify(r.state);if(PEERWARN===key)return;PEERWARN=key;
  noteFail('peer',{code:'peer-check',message:'peer-check: '+why},{why,before:prev.state,after:r.state,node:prev.graph&&prev.graph[prev.state.scene],
    players:prev.players&&{A:prev.players.A&&{name:prev.players.A.name},B:prev.players.B&&{name:prev.players.B.name}}});
  toast(t('err_peer'));
}
const newRoomCode=()=>{const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',r=new Uint32Array(6);crypto.getRandomValues(r);return[...r].map(x=>A[x%A.length]).join('')};
function playerFor(pid){const p=S.profiles.find(x=>x.id===pid);return p?{uid:ME.uid,pid:p.id,name:p.name,nick:p.nick||'',color:p.color||''}:null}
async function createRoom(){
  const sid=$('#lbScen').value,pid=$('#lbChar').value,sc=SCENARIOS.find(x=>x.id===sid),pl=playerFor(pid);
  if(!sc){toast(t('lb_err_scen'));return}if(!pl){toast(t('lb_err_char'));return}
  const ps=scen(sc.src);if(!ps.scenes.length||ps.errors.length||!ps.first){toast(t('lb_err_broken'));return}
  const st0=roomStart(ps);if(!st0){toast(t('lb_err_broken'));return}
  $('#lbCreate').disabled=true;
  try{
    let code=newRoomCode();for(let k=0;k<4&&await FBAPI.codeInfo(code);k++)code=newRoomCode();
    const id=await FBAPI.createRoom({code,title:ps.title.slice(0,60),src:sc.src,sid:sc.id,graph:YullEditor.graph(ps),player:pl,state:st0.state,info:{t:ps.title.slice(0,60),h:((pl.nick||'').trim()||pl.name).slice(0,20)}},st0.logs);
    closePop();openRoom(id);
  }catch(e){toast(errText(e))}
  $('#lbCreate').disabled=false;
}
async function joinRoom(){
  const code=$('#lbCode').value.trim().toUpperCase(),pl=playerFor($('#lbChar2').value);
  if(!/^[A-Z0-9]{6}$/.test(code)){toast(t('lb_err_code'));return}if(!pl){toast(t('lb_err_char'));return}
  $('#lbJoin').disabled=true;
  $('#lbJoinGo').disabled=true;
  try{const id=await FBAPI.joinRoom(code,pl);$('#lbCode').value='';drawCells();closePop();openRoom(id)}catch(e){closePop();toast(errText(e))}
  $('#lbJoin').disabled=false;$('#lbJoinGo').disabled=false;
}
const roomList=()=>MYROOMS.filter(r=>!(r.hidden||[]).includes(ME.uid)).sort((a,b)=>b.createdAt-a.createdAt);
function partnerName(r){const me=r.players&&r.players.A&&r.players.A.uid===ME.uid?'B':'A',p=r.players&&r.players[me];return p?p.name:''}
/* ===== 리디자인 4단계 · 메인(테이블)과 팝업 ===== */
const ROMAN=['I','II','III','IV','V','VI','VII','VIII','IX','X'];
const cardNo=pid=>{const m=/^p(\d)$/.exec(pid||'');return m?+m[1]:0};
/* 새 세션 카드 뒷면 · 달의 위상 (색은 모두 테마 변수) */
function cardBack(H){H=H||166;const k=H/160,Y=y=>(y*k).toFixed(1);   /* H: 카드 안쪽 비율에 맞춘 세로 길이 (가로 100) · 테두리 간격이 네 변 모두 같게 */
  const st=[[18,20],[82,140],[30,34],[70,126],[78,26],[22,134],[84,52],[16,108],[16,58],[84,102],[70,62],[30,98],[24,72],[76,88],[88,74],[12,86],[36,14],[64,146],[64,40],[36,120]].map(([x,y])=>`<circle cx="${x}" cy="${Y(y)}" r=".7" style="fill:var(--card-line)" opacity=".7"/>`).join('');
  return`<svg class="cback" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true"><rect width="100" height="${H}" style="fill:var(--card-back)"/><rect x="4.5" y="4.5" width="91" height="${H-9}" rx="1.5" fill="none" style="stroke:var(--card-line)" stroke-width=".6" opacity=".8"/><rect x="8" y="8" width="84" height="${H-16}" fill="none" style="stroke:var(--card-line)" stroke-width=".5" stroke-dasharray=".6 2" opacity=".6"/>${st}
  <line x1="50" y1="12" x2="50" y2="${H-12}" style="stroke:var(--card-line)" stroke-width=".3" opacity=".45"/>
  <circle cx="50" cy="${Y(22)}" r="6" style="fill:var(--card-line)"/><circle cx="47" cy="${Y(22)}" r="6" style="fill:var(--card-back)"/>
  <circle cx="50" cy="${Y(138)}" r="6" style="fill:var(--card-line)"/><circle cx="53" cy="${Y(138)}" r="6" style="fill:var(--card-back)"/>
  <circle cx="50" cy="${Y(45)}" r="7" style="fill:var(--card-back);stroke:var(--card-line)" stroke-width=".5"/><path d="M50 ${Y(45)-7} A7 7 0 0 1 50 ${Y(45)*1+7} Z" style="fill:var(--card-line)"/>
  <circle cx="50" cy="${Y(115)}" r="7" style="fill:var(--card-back);stroke:var(--card-line)" stroke-width=".5"/><path d="M50 ${Y(115)*1+7} A7 7 0 0 1 50 ${Y(115)-7} Z" style="fill:var(--card-line)"/>
  <circle cx="50" cy="${Y(80)}" r="16" fill="none" style="stroke:var(--card-gold)" stroke-width=".5"/><circle cx="50" cy="${Y(80)}" r="13" style="fill:var(--card-gold)"/>
  <circle cx="46" cy="${Y(80)-3.5}" r="2.4" style="fill:var(--card-back)" opacity=".18"/><circle cx="54" cy="${Y(80)*1+3.5}" r="2.4" style="fill:var(--card-back)" opacity=".18"/><circle cx="53" cy="${Y(80)-5.5}" r="1.2" style="fill:var(--card-back)" opacity=".18"/><circle cx="47" cy="${Y(80)*1+5.5}" r="1.2" style="fill:var(--card-back)" opacity=".18"/></svg>`}
/* 리디자인 5단계 · 캐릭터 카드 앞면 10종 (선과 면) · 번호 = 캐릭터 칸(p0~p9) · 색면 한 곳 = 이름 색 · 나머지는 테마 변수 */
const CARD_ART=[
  C=>`<defs><clipPath id="${C}"><rect x="9" y="22" width="82" height="78"/></clipPath></defs><g clip-path="url(#${C})"><circle style="stroke:var(--card-gold)" cx="50" cy="100" r="22" fill="none" stroke-width="0.4" opacity="0.9"/><circle style="stroke:var(--card-gold)" cx="50" cy="100" r="30" fill="none" stroke-width="0.4" opacity="0.78"/><circle style="stroke:var(--card-gold)" cx="50" cy="100" r="38" fill="none" stroke-width="0.4" opacity="0.66"/><circle style="stroke:var(--card-gold)" cx="50" cy="100" r="46" fill="none" stroke-width="0.4" opacity="0.54"/><circle style="fill:var(--cc)" cx="50" cy="100" r="15"/></g><line style="stroke:var(--card-line)" x1="9" y1="100" x2="91" y2="100" stroke-width="0.6" opacity="1"/><line style="stroke:var(--card-line)" x1="32" y1="106" x2="68" y2="106" stroke-width="0.4" opacity="0.6"/><line style="stroke:var(--card-line)" x1="38" y1="111" x2="62" y2="111" stroke-width="0.4" opacity="0.45"/><line style="stroke:var(--card-line)" x1="44" y1="116" x2="56" y2="116" stroke-width="0.4" opacity="0.3"/><circle style="fill:var(--card-line)" cx="20" cy="34" r="0.6" opacity="0.7"/><circle style="fill:var(--card-line)" cx="78" cy="30" r="0.6" opacity="0.7"/><circle style="fill:var(--card-line)" cx="66" cy="46" r="0.6" opacity="0.7"/><circle style="fill:var(--card-line)" cx="28" cy="52" r="0.6" opacity="0.7"/><circle style="fill:var(--card-line)" cx="84" cy="58" r="0.6" opacity="0.7"/>`,
  C=>`<defs><clipPath id="${C}"><rect x="9" y="22" width="82" height="100"/></clipPath></defs><line style="stroke:var(--card-line)" x1="50" y1="22" x2="50" y2="120" stroke-width="0.25" opacity="0.45"/><circle style="stroke:var(--card-line)" cx="50" cy="58" r="27" fill="none" stroke-width="0.3" opacity="0.6"/><circle style="fill:var(--cc)" cx="50" cy="58" r="22"/><circle style="fill:var(--card-front)" cx="59" cy="51" r="19.5"/><line style="stroke:var(--card-line)" x1="24" y1="96" x2="76" y2="96" stroke-width="0.35" opacity="0.55"/><line style="stroke:var(--card-line)" x1="30" y1="101" x2="70" y2="101" stroke-width="0.35" opacity="0.55"/><line style="stroke:var(--card-line)" x1="22" y1="106" x2="78" y2="106" stroke-width="0.35" opacity="0.55"/><line style="stroke:var(--card-line)" x1="36" y1="111" x2="64" y2="111" stroke-width="0.35" opacity="0.55"/><line style="stroke:var(--card-line)" x1="28" y1="116" x2="72" y2="116" stroke-width="0.35" opacity="0.55"/><circle style="fill:var(--card-line)" cx="22" cy="30" r="0.6" opacity="0.7"/><circle style="fill:var(--card-line)" cx="78" cy="34" r="0.6" opacity="0.7"/><circle style="fill:var(--card-line)" cx="30" cy="80" r="0.6" opacity="0.7"/><circle style="fill:var(--card-line)" cx="74" cy="76" r="0.6" opacity="0.7"/><circle style="fill:var(--card-line)" cx="84" cy="50" r="0.6" opacity="0.7"/>`,
  C=>`<defs><clipPath id="${C}"><rect x="9" y="22" width="82" height="100"/></clipPath></defs><circle style="stroke:var(--card-line)" cx="50" cy="68" r="12" fill="none" stroke-width="0.3" opacity="0.5"/><circle style="stroke:var(--card-line)" cx="50" cy="68" r="24" fill="none" stroke-width="0.3" opacity="0.5"/><circle style="stroke:var(--card-line)" cx="50" cy="68" r="36" fill="none" stroke-width="0.3" opacity="0.4"/><line style="stroke:var(--card-gold)" x1="50" y1="24" x2="50" y2="112" stroke-width="0.5" opacity="1"/><line style="stroke:var(--card-gold)" x1="12" y1="68" x2="88" y2="68" stroke-width="0.5" opacity="1"/><path style="fill:var(--cc)" d="M50 38 L57 68 L50 98 L43 68 Z"/><path style="fill:var(--card-line)" d="M32 68 L50 62.5 L68 68 L50 73.5 Z" opacity=".9"/><circle style="fill:var(--card-front)" cx="50" cy="68" r="1.8"/>`,
  C=>`<defs><clipPath id="${C}"><rect x="9" y="22" width="82" height="100"/></clipPath></defs><rect style="stroke:var(--card-line)" x="22" y="30" width="56" height="80" fill="none" stroke-width=".3" opacity=".6"/><rect style="stroke:var(--card-line)" x="28" y="36" width="44" height="68" fill="none" stroke-width=".3" opacity=".6"/><rect style="fill:var(--card-line)" x="28" y="36" width="44" height="34" opacity=".06"/><circle style="fill:var(--cc)" cx="50" cy="62" r="9"/><path style="fill:var(--cc)" d="M45.5 66 L42.5 90 H57.5 L54.5 66 Z"/><line style="stroke:var(--card-gold)" x1="12" y1="62" x2="22" y2="62" stroke-width="0.5" opacity="1"/><line style="stroke:var(--card-gold)" x1="78" y1="62" x2="88" y2="62" stroke-width="0.5" opacity="1"/><circle style="fill:var(--card-gold)" cx="12" cy="62" r="0.9" opacity="1"/><circle style="fill:var(--card-gold)" cx="88" cy="62" r="0.9" opacity="1"/>`,
  C=>`<defs><clipPath id="${C}"><rect x="9" y="22" width="82" height="100"/></clipPath></defs><line style="stroke:var(--card-line)" x1="30" y1="22" x2="30" y2="120" stroke-width="0.2" opacity="0.35"/><line style="stroke:var(--card-line)" x1="70" y1="22" x2="70" y2="120" stroke-width="0.2" opacity="0.35"/><circle style="stroke:var(--card-gold)" cx="50" cy="42" r="9" fill="none" stroke-width="0.6" opacity="1"/><circle style="fill:var(--card-gold)" cx="50" cy="42" r="2"/><path style="fill:var(--cc)" d="M30 62 A20 20 0 0 0 70 62 Z"/><line style="stroke:var(--card-line)" x1="24" y1="62" x2="76" y2="62" stroke-width="0.7" opacity="1"/><line style="stroke:var(--card-line)" x1="50" y1="82" x2="50" y2="104" stroke-width="0.7" opacity="1"/><line style="stroke:var(--card-line)" x1="38" y1="104" x2="62" y2="104" stroke-width="0.7" opacity="1"/><rect style="fill:var(--card-line)" x="36" y="104" width="28" height="3" opacity=".18"/>`,
  C=>`<defs><clipPath id="${C}"><rect x="9" y="22" width="82" height="100"/></clipPath></defs><circle style="stroke:var(--card-gold)" cx="50" cy="46" r="10" fill="none" stroke-width="0.4" opacity="0.9"/><circle style="stroke:var(--card-gold)" cx="50" cy="46" r="17" fill="none" stroke-width="0.35" opacity="0.6"/><circle style="stroke:var(--card-gold)" cx="50" cy="46" r="24" fill="none" stroke-width="0.3" opacity="0.35"/><path style="fill:var(--cc)" d="M50 34 C55 41 55 47 50 52 C45 47 45 41 50 34 Z"/><line style="stroke:var(--card-line)" x1="50" y1="52" x2="50" y2="56" stroke-width="0.5" opacity="1"/><rect style="fill:var(--card-line)" x="45" y="56" width="10" height="44" opacity=".92"/><line style="stroke:var(--card-line)" x1="26" y1="100" x2="74" y2="100" stroke-width="0.6" opacity="1"/><rect style="fill:var(--card-line)" x="34" y="100" width="32" height="2.4" opacity=".15"/>`,
  C=>`<defs><clipPath id="${C}"><rect x="9" y="22" width="82" height="100"/></clipPath></defs><circle style="fill:var(--cc)" cx="50" cy="66" r="12"/><circle style="stroke:var(--card-line)" cx="62.0" cy="66.0" r="12" fill="none" stroke-width="0.35" opacity="0.7"/><circle style="stroke:var(--card-line)" cx="56.0" cy="76.39230484541326" r="12" fill="none" stroke-width="0.35" opacity="0.7"/><circle style="stroke:var(--card-line)" cx="44.0" cy="76.39230484541326" r="12" fill="none" stroke-width="0.35" opacity="0.7"/><circle style="stroke:var(--card-line)" cx="38.0" cy="66.0" r="12" fill="none" stroke-width="0.35" opacity="0.7"/><circle style="stroke:var(--card-line)" cx="43.99999999999999" cy="55.607695154586736" r="12" fill="none" stroke-width="0.35" opacity="0.7"/><circle style="stroke:var(--card-line)" cx="56.0" cy="55.607695154586736" r="12" fill="none" stroke-width="0.35" opacity="0.7"/><circle style="stroke:var(--card-gold)" cx="50" cy="66" r="24" fill="none" stroke-width="0.5" opacity="1"/><circle style="stroke:var(--card-line)" cx="50" cy="66" r="34" fill="none" stroke-width="0.25" opacity="0.4"/><line style="stroke:var(--card-gold)" x1="50" y1="22" x2="50" y2="32" stroke-width="0.5" opacity="1"/><line style="stroke:var(--card-gold)" x1="50" y1="100" x2="50" y2="112" stroke-width="0.5" opacity="1"/>`,
  C=>`<defs><clipPath id="${C}"><rect x="9" y="22" width="82" height="100"/></clipPath></defs><line style="stroke:var(--card-line)" x1="22" y1="34" x2="78" y2="34" stroke-width="0.7" opacity="1"/><line style="stroke:var(--card-line)" x1="22" y1="102" x2="78" y2="102" stroke-width="0.7" opacity="1"/><line style="stroke:var(--card-line)" x1="22" y1="30" x2="22" y2="106" stroke-width="0.3" opacity="0.6"/><line style="stroke:var(--card-line)" x1="78" y1="30" x2="78" y2="106" stroke-width="0.3" opacity="0.6"/><path style="fill:var(--cc)" d="M32 34 H68 L50 68 Z"/><path style="stroke:var(--card-line)" d="M32 102 H68 L50 68 Z" fill="none" stroke-width=".6"/><path style="fill:var(--cc)" d="M41 102 H59 L50 91 Z"/><line style="stroke:var(--cc)" x1="50" y1="68" x2="50" y2="91" stroke-width="0.5" opacity="1"/>`,
  C=>`<defs><clipPath id="${C}"><rect x="9" y="22" width="82" height="100"/></clipPath></defs><path style="stroke:var(--card-line)" d="M26 112 V64 A24 24 0 0 1 74 64 V112" fill="none" stroke-width=".3" opacity=".55"/><path style="stroke:var(--card-line)" d="M33 112 V64 A17 17 0 0 1 67 64 V112" fill="none" stroke-width=".4" opacity=".8"/><path style="fill:var(--cc)" d="M40 112 V64 A10 10 0 0 1 60 64 V112 Z"/><line style="stroke:var(--card-line)" x1="12" y1="112" x2="88" y2="112" stroke-width="0.6" opacity="1"/><line style="stroke:var(--card-line)" x1="40" y1="112" x2="22" y2="120" stroke-width="0.3" opacity="0.6"/><line style="stroke:var(--card-line)" x1="60" y1="112" x2="78" y2="120" stroke-width="0.3" opacity="0.6"/><path style="fill:var(--card-gold)" d="M50 30 L51.3 34.7 L56 36 L51.3 37.3 L50 42 L48.7 37.3 L44 36 L48.7 34.7 Z"/>`,
  C=>`<defs><clipPath id="${C}"><rect x="9" y="22" width="82" height="100"/></clipPath></defs><g clip-path="url(#${C})"><line style="stroke:var(--card-line)" x1="9" y1="70" x2="91" y2="24" stroke-width="0.25" opacity="0.4"/><line style="stroke:var(--card-line)" x1="9" y1="86" x2="91" y2="40" stroke-width="0.25" opacity="0.4"/><line style="stroke:var(--card-line)" x1="9" y1="102" x2="91" y2="56" stroke-width="0.25" opacity="0.4"/><line style="stroke:var(--card-line)" x1="9" y1="118" x2="91" y2="72" stroke-width="0.25" opacity="0.4"/><line style="stroke:var(--card-line)" x1="9" y1="134" x2="91" y2="88" stroke-width="0.25" opacity="0.4"/></g><path style="fill:var(--cc)" d="M70 28 Q44 58 34 110 Q58 68 70 28 Z"/><line style="stroke:var(--card-line)" x1="70" y1="28" x2="34" y2="110" stroke-width="0.5" opacity="1"/><circle style="fill:var(--card-gold)" cx="33.5" cy="112" r="1.2"/><circle style="fill:var(--card-line)" cx="24" cy="36" r="0.6" opacity="0.7"/><circle style="fill:var(--card-line)" cx="80" cy="64" r="0.6" opacity="0.7"/><circle style="fill:var(--card-line)" cx="60" cy="100" r="0.6" opacity="0.7"/>`
];
let CARDSEQ=0;
const svgTxt=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function charCard(p){const n=Math.max(0,Math.min(9,cardNo(p.id))),C='cc'+(++CARDSEQ),nm=p.name||'',nk=(p.nick||'').trim();
  const wide=w=>[...w].reduce((a,ch)=>a+(/[\u3131-\uD79D]/.test(ch)?1:.55),0);
  const fitN=wide(nm)*10.5>76?` textLength="76" lengthAdjust="spacingAndGlyphs"`:'',fitK=nk&&wide(nk)*5.8>76?` textLength="76" lengthAdjust="spacingAndGlyphs"`:'';
  return`<svg class="charc" viewBox="0 0 100 160" role="img" aria-label="${esc(t('card_aria',{이름:nm}))}" style="--cc:${col(p.color)}"><rect width="100" height="160" style="fill:var(--card-front)"/><rect x="4.5" y="4.5" width="91" height="151" rx="1.5" fill="none" style="stroke:var(--card-line)" stroke-width=".6" opacity=".8"/><rect x="8" y="8" width="84" height="144" fill="none" style="stroke:var(--card-line)" stroke-width=".5" stroke-dasharray=".6 2" opacity=".55"/><text x="50" y="17" text-anchor="middle" font-family="Gowun Batang, serif" font-size="6" letter-spacing=".6" style="fill:var(--card-gold)">${ROMAN[n]}</text>${CARD_ART[n](C)}<line x1="12" y1="125" x2="88" y2="125" style="stroke:var(--card-line)" stroke-width=".3" opacity=".45"/><text x="12" y="138" font-family="Gowun Batang, serif" font-size="10.5" font-weight="700" style="fill:var(--card-line)"${fitN}>${svgTxt(nm)}</text>${nk?`<text x="12" y="148.5" font-family="IBM Plex Sans KR, sans-serif" font-size="5.8" style="fill:var(--card-mute)"${fitK}>${svgTxt(nk)}</text>`:''}</svg>`}
const charFront=p=>`<span class="cfront">${charCard(p)}</span>`;
const myRoomP=r=>{const w=r.players&&r.players.A&&r.players.A.uid===ME.uid?'A':'B';return(r.players&&r.players[w])||{}};
const roomSt=r=>r.state&&r.state.ended?'end':r.players&&r.players.B?'now':'wait';
const SCN=new Map();   /* 방마다 지금 장면 번호 (서버에서 센 값) */
function sceneNo(r){const k=r.id+'|'+(r.state&&r.state.scene)+'|'+(r.state&&r.state.ended);const v=SCN.get(r.id);
  if(!v||v.k!==k){SCN.set(r.id,{k,n:v?v.n:null});if(FBAPI.sceneCount)FBAPI.sceneCount(r.id).then(n=>{const c=SCN.get(r.id);if(c&&c.k===k){c.n=n;if(!ROOM&&$('#play').classList.contains('on'))renderLobby()}}).catch(()=>{})}
  const c=SCN.get(r.id);return c&&c.n!=null?Math.max(1,c.n):null}
const resumeRoom=()=>roomList().find(r=>roomSt(r)==='now');
let unResTyp=null,resTypId=null,RESTYP={};
function watchResume(r){const id=r&&r.id;if(id===resTypId)return;if(unResTyp)unResTyp();unResTyp=null;resTypId=id;RESTYP={};
  if(id&&FBAPI.watchTyping)unResTyp=FBAPI.watchTyping(id,o=>{RESTYP={};Object.entries(o||{}).forEach(([k,v])=>{RESTYP[k]={...v,t:Date.now()}});if(!ROOM&&$('#play').classList.contains('on'))renderResume()})}
function renderResume(){const r=resumeRoom(),box=$('#lbResume');box.hidden=!r;watchResume(r);if(!r)return;
  $('#lbResT').textContent=r.title||t('untitled');
  const w=r.players.A&&r.players.A.uid===ME.uid?'B':'A',pp=r.players[w]||{},nk=(pp.nick||'').trim()||pp.name||'';
  const ty=RESTYP[w],typing=ty&&ty.ch&&ty.by&&Date.now()-(ty.t||0)<6000,n=sceneNo(r);
  $('#lbResMeta').innerHTML=`<i></i>${[n?tH('lb_scene_n',{번호:n}):'',typing?tH('typing_other',{이름:esc(nk)}):tH('lb_with',{이름:esc(nk)})].filter(Boolean).join(' · ')}`}
function drawCells(){const v=$('#lbCode').value,f=document.activeElement===$('#lbCode');
  $('#lbCells').innerHTML=[0,1,2,3,4,5].map(i=>`<span class="cell${v[i]?' on':''}${f&&i===Math.min(v.length,5)?' cur':''}">${esc(v[i]||'')}</span>`).join('')}
function renderLobby(){
  needFont('hahmlet');
  const rs=roomList(),res=resumeRoom();
  const cards=rs.map(r=>{const st=roomSt(r),mp=myRoomP(r),n=sceneNo(r);
    return`<button class="tcard${res&&res.id===r.id?' sel':''}" data-room="${esc(r.id)}"><span class="tin"><span class="tst">${tH(st==='end'?'lb_st_end':st==='now'?'lb_st_now':'lb_st_wait')}</span><span class="tno" style="color:${col(mp.color)}">${n||'·'}</span><span class="ttt">${esc(r.title||t('untitled'))}</span></span></button>`}).join('');
  $('#lbRooms').innerHTML=cards+`<button class="deck" id="lbNew"><span class="dk" aria-hidden="true"><i></i><i></i><span class="dtop">${cardBack()}</span></span><span class="dlab"><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>${tH('lb_new_card')}</span></button>`;
  const ended=rs.filter(r=>roomSt(r)==='end').length;$('#lbPastN').textContent=t('lb_past',{수:ended});
  $('#lbJoin').disabled=false;drawCells();renderResume();if(!$('#lbPop').hidden)renderPop();
}
/* 팝업: 방 코드로 입장 · 새 세션 카드 만들기 · 캐릭터가 없을 때 */
let POP={kind:null,pid:null,info:null,code:''};
async function openPop(kind){
  if(kind==='join'){const code=$('#lbCode').value.trim().toUpperCase();if(!/^[A-Z0-9]{6}$/.test(code)){toast(t('lb_err_code'));$('#lbCode').focus();return}
    POP={kind,pid:POP.pid,info:null,code};$('#lbJoin').disabled=true;
    try{POP.info=await FBAPI.codeInfo(code)}catch(e){POP.info=null}$('#lbJoin').disabled=false;
    if(!POP.info){toast(t('lb_err_nocode'));return}}
  else POP={kind,pid:POP.pid,info:null,code:''};
  POP.back=document.activeElement;$('#lbPop').hidden=false;renderPop();
  requestAnimationFrame(()=>{const f=$('#popChars [aria-pressed=true]')||$('#popChars button')||$('#lbPop .lbx');if(f)f.focus()});
}
function closePop(){$('#lbPop').hidden=true;POP.kind=null;if(POP.back&&POP.back.focus)POP.back.focus()}
function renderPop(){if(!POP.kind)return;
  const join=POP.kind==='join',ps=S.profiles;if(!ps.some(p=>p.id===POP.pid))POP.pid=ps[0]?ps[0].id:null;
  const scs=[...SCENARIOS].sort((a,b)=>b.updatedAt-a.updatedAt),sel=$('#lbScen'),v=sel.value;
  sel.innerHTML=scs.map(s=>`<option value="${esc(s.id)}">${esc(s.title||t('untitled'))}</option>`).join('');if([...sel.options].some(o=>o.value===v))sel.value=v;
  $('#lbChar').innerHTML=$('#lbChar2').innerHTML=ps.map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('');$('#lbChar').value=$('#lbChar2').value=POP.pid||'';
  const I=POP.info||{};
  $('#popLab').textContent=join?t('lb_pop_join',{코드:POP.code}):t('lb_pop_new_lab');
  $('#popT').textContent=join?(I.t||t('lb_pop_noinfo')):t('lb_new_card');
  $('#popMeta').innerHTML=join?(I.h?tH('lb_pop_host',{이름:esc(I.h)}):tH('lb_pop_host_none')):tH('lb_pop_new_sub');
  $('#popScen').hidden=join;
  if(!join){const sc=SCENARIOS.find(x=>x.id===sel.value),p=sc?scen(sc.src):null;
    $('#popScenMeta').textContent=p?[p.roles&&p.roles.length===2?t('lb_meta_roles'):'',p.pos?t('lb_meta_pos'):''].filter(Boolean).join(' · '):''}
  $('#popChars').innerHTML=ps.length?ps.map(p=>`<button class="ccard${p.id===POP.pid?' on':''}" data-pick-char="${esc(p.id)}" aria-pressed="${p.id===POP.pid}" aria-label="${esc(p.name)}">${charFront(p)}</button>`).join('')
    :`<div class="cempty"><span class="cdash" aria-hidden="true"></span><div><b>${tH('lb_nochar')}</b><small>${tH(join?'lb_nochar_join':'lb_nochar_new')}</small><button class="k-ln" data-go="chars">${tH('lb_go_chars')} ›</button></div></div>`;
  const me=ps.find(p=>p.id===POP.pid),noScen=!scs.length;
  $('#lbNote').textContent=!join&&noScen?t(ME&&ME.admin?'lb_need_scen_admin':'lb_need_scen'):'';
  $('#popSum').textContent=me?t(join?'lb_sum_join':'lb_sum_new',{이름:me.name}):'';
  $('#lbCreate').hidden=join;$('#lbJoinGo').hidden=!join;
  $('#lbCreate').disabled=!me||noScen;$('#lbJoinGo').disabled=!me;
}

/* render */
let drawerOpen=false;
/* 소지품 창: 공용 / 내 것 · 누른 아이템의 설명과 버튼 */
let bagOpen=false,bagTab='C',bagSel=null,bagBusy=false;
const BAG_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path class="s" d="M5 9h14l-1 11H6z"/><path class="s" d="M9 9V7a3 3 0 0 1 6 0v2"/></svg>';
const itIc=k=>k&&k!=='none'?YullEditor.icon(k):'';
const bagIt=(s,w)=>Object.entries(s.items||{}).filter(([,x])=>x&&x.h===w).map(([id,x])=>({id,...x}));
function bagBtnHTML(s){const ps=scen(s.src);if(!ps.items||!ps.items.length)return'';
  const n=s.items?bagIt(s,'C').length+(speaker?bagIt(s,speaker).length:0):0;
  return`<button id="bagBtn" class="bagb${bagOpen?' on':''}" aria-expanded="${bagOpen}" aria-controls="bagPanel">${BAG_SVG}<span>${tH('bag')}</span>${n?`<em>${n}</em>`:''}</button>`}
function bagPanel(s){if(!bagOpen)return'';const ps=scen(s.src);if(!ps.items||!ps.items.length)return'';
  if(!s.items||s.scene==='^')return`<div class="bag" id="bagPanel"><p class="small" style="margin:0">${tH('bag_wait')}</p></div>`;
  const com=bagIt(s,'C'),mine=speaker?bagIt(s,speaker):[],showMe=ps.roles.length===2||mine.length;if(!showMe&&bagTab==='me')bagTab='C';
  const list=bagTab==='me'?mine:com,def=id=>ps.items.find(x=>x.id===id)||{name:'?',icon:'none',desc:'',give:true};
  if(bagSel&&!list.some(x=>x.id===bagSel))bagSel=null;
  const tiles=list.length?list.map(x=>{const d=def(x.id);return`<button class="btile${bagSel===x.id?' sel':''}" data-bagsel="${esc(x.id)}" aria-pressed="${bagSel===x.id}">${itIc(d.icon)||`<span class="bnil">${esc([...(d.name||'?')][0]||'?')}</span>`}<span class="bn">${esc(d.name)}</span>${x.n>1?`<i>${x.n}</i>`:''}</button>`}).join(''):`<p class="small" style="margin:0">${tH('bag_empty')}</p>`;
  let det='';if(bagSel){const d=def(bagSel),x=(s.items||{})[bagSel],off=s.ended||legacy()||!s.players||!s.players.B||bagBusy,o=speaker==='A'?'B':'A';
    const dests=x.h==='C'?['me','you']:['C','you'];
    const vf=v=>ps.vars&&ps.vars.length?YullEditor.fillVars(v,ps.vars,YullEditor.varVals(ps.vars,s.vars)):v;
    det=`<div class="bdet">${itIc(d.icon)}<div class="tx"><b>${esc(d.name)}${x.n>1?` <small>×${x.n}</small>`:''}</b>${d.desc?`<div class="rich">${YullEditor.rich(vf(d.desc),esc)}</div>`:''}
      <div class="row"><button class="hot cut" data-baguse="${esc(bagSel)}"${off?' disabled':''}>${tH('bag_use')}</button>${d.give===false?`<span class="small">${tH('bag_nogive')}</span>`:dests.filter(k=>k!=='me'||ps.roles.length===2).map(k=>`<button data-baggive="${k}"${off?' disabled':''}>${k==='me'?tH('bag_to_me'):k==='C'?tH('bag_to_c'):tH('bag_to_you',{이름:esc(slotNick(o))})}</button>`).join('')}</div></div></div>`}
  return`<div class="bag" id="bagPanel"><div class="btabs" role="tablist"><button role="tab" data-bagtab="C" aria-selected="${bagTab==='C'}">${tH('bag_c')}${com.length?`<em>${com.length}</em>`:''}</button>${showMe?`<button role="tab" data-bagtab="me" aria-selected="${bagTab==='me'}">${tH('bag_me')}${s.myRole!=null&&ps.roles[s.myRole]?' · '+esc(ps.roles[s.myRole]):''}${mine.length?`<em>${mine.length}</em>`:''}</button>`:''}</div><div class="bgrid">${tiles}</div>${det}</div>`}
/* 아이템 쓰기: 이 장면에 반응이 있으면 반응 글(이어지면 둘 다 이동), 없으면 기본 사용 문구 + 덧붙이는 문구 (기록만) */
async function useItem(it){
  const s=curS();if(!s||s.ended||!speaker||legacy()||bagBusy)return;if(tooFast())return;
  const ps=scen(s.src),d=ps.items.find(x=>x.id===it),x=(s.items||{})[it];if(!d||!x||!(x.h==='C'||x.h===speaker))return;
  const p=slotP(speaker)||{name:speaker},sc=s.sp?mySub(s):sceneOf(s),r=sc&&(sc.react||[]).find(y=>y.it===it);
  const vf=(v,vals)=>ps.vars&&ps.vars.length?YullEditor.fillVars(v||'',ps.vars,YullEditor.varVals(ps.vars,vals)):(v||'');
  const base={t:'use',id:uid(),it,name:d.name.slice(0,12),icon:d.icon||'none',who:speaker,pname:(p.name||'').slice(0,30),...spTag()};
  bagBusy=true;renderStage();
  try{
    if(!r||(!r.eat&&!r.next)){await RAPI().addLog(ROOM.id,r?{...base,text:vf(r.text||(r.lock?t('item_lock_ok'):''),s.vars).slice(0,2000),hit:true}:{...base,text:vf(d.use,s.vars).slice(0,1000),miss:vf(ps.itemMiss,s.vars).slice(0,120)});return}
    await act(rd=>{const st=rd.state,cur=(st.items||{})[it];if(st.ended||st.scene!==s.scene||!cur||!(cur.h==='C'||cur.h===speaker))return null;
      const items={...(st.items||{})};if(r.eat){if(cur.n>1)items[it]={...cur,n:cur.n-1};else delete items[it]}
      const log={...base,text:vf(r.text||(r.lock?t('item_lock_ok'):''),st.vars).slice(0,2000),hit:true,...(r.eat?{left:[cur.n,cur.n-1]}:{}),...(r.next?{go:true}:{})};
      if(!r.next)return{state:{...st,items},logs:[log]};
      if(st.sp)return soloMove(rd,r.next,[],[log],{items});
      const m=moveTo({...rd,state:{...st,items}},r.next,[],null,undefined,[log]);m.state={...m.state,used:it};return m});
  }catch(e){sendErr(e)}finally{bagBusy=false;renderStage()}
}
async function giveItem(it,dest){
  const s=curS();if(!s||s.ended||!speaker||legacy()||bagBusy)return;const ps=scen(s.src),d=ps.items.find(x=>x.id===it);if(!d||d.give===false)return;
  const o=speaker==='A'?'B':'A',to=dest==='me'?speaker:dest==='you'?o:'C';
  bagBusy=true;renderStage();
  try{await act(rd=>{const st=rd.state,cur=(st.items||{})[it];if(st.ended||!cur||!(cur.h==='C'||cur.h===speaker)||cur.h===to)return null;
    return{state:{...st,items:{...st.items,[it]:{...cur,h:to}}},logs:[{t:'give',id:uid(),it,name:d.name.slice(0,12),icon:d.icon||'none',from:cur.h,to,who:speaker}]}});
    if(to!==speaker&&to!=='C')bagSel=null}catch(e){sendErr(e)}finally{bagBusy=false;renderStage()}
}
function renderStage(){
  const ae=document.activeElement,lf=ae&&ae.id==='lockIn'?[ae.selectionStart,ae.selectionEnd]:null;
  renderStage0();
  if(lf){const i=$('#lockIn');if(i){i.focus();try{i.setSelectionRange(lf[0],lf[1])}catch(e){}}}
}
/* 리디자인 3단계 · 플레이: 서랍 대신 피드 끝의 본문 카드 + 아래 입력줄 + 왼쪽(휴대폰은 제목 아래) 정보 */
const KI={die:'<svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4zM12 7.5l4.5 7.5h-9zM12 2.8v4.7M4 7.4l3.5 7.6M20 7.4l-3.5 7.6M7.5 15L12 21.2 16.5 15" fill="none" stroke="var(--k-ink)" stroke-width="1.3" stroke-linejoin="round"/></svg>',
  ok:'<svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 .01 0M8 12.5l2.7 2.7L16 9.8" fill="none" stroke="var(--k-ink)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  wait:'<svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16v10H4zM8 11v2M12 11v2M16 11v2" fill="none" stroke="var(--k-ink)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
const kc=(icon,lab,body,row,cls)=>`<div class="card k-act${cls?' '+cls:''}"><div class="ic">${icon||''}</div><div class="tx"><span class="lab">${lab}</span>${body?`<p class="goal k-g">${body}</p>`:''}${row?`<div class="k-row">${row}</div>`:''}</div></div>`;
const bandTxt=sc=>esc(sc.check.bands.map(b=>(b.a===b.z?String(b.a):`${b.a}~${b.z}`)+(b.label?' '+b.label:'')).join(' / '));
/* 판정 차례: 6면체 주사위 그림 위에 [목표] [누가 굴리나] 문구를 겹쳐 놓고, 버튼은 아랫줄 */
const D6=`<svg class="d6" viewBox="0 0 220 200" aria-hidden="true"><path class="f t" d="M110 12 198 58 110 104 22 58z"/><path class="f l" d="M22 58 110 104v86L22 144z"/><path class="f r" d="M110 104 198 58v86l-88 46z"/>
<g class="p"><ellipse cx="110" cy="58" rx="11" ry="6"/><ellipse cx="50" cy="96" rx="6" ry="8"/><ellipse cx="82" cy="152" rx="6" ry="8"/><ellipse cx="136" cy="152" rx="6" ry="8"/><ellipse cx="154" cy="124" rx="6" ry="8"/><ellipse cx="172" cy="96" rx="6" ry="8"/></g></svg>`;
function chkParts(s,sc,solo){const tg=`<b class="k-n">${sc.check.target}</b>`,bs=!!sc.check.bands;
  if(solo)return{g:bs?tH('k_gb_one'):tH('k_g_one',{목표:tg}),w:tH('k_w_solo'),b:bs?bandTxt(sc):''};
  const w=chkW(s),rn=scen(s.src).roles,rl=w>=2&&w<=3?ORD(s).filter(x=>s.roles&&s.roles[x]===w-2):[];
  const g=w===0?(bs?tH('k_gb_hi'):tH('k_g_hi',{목표:tg})):w===1?(bs?tH('k_gb_first'):tH('k_g_first',{목표:tg})):(bs?tH('k_gb_one'):tH('k_g_one',{목표:tg}));
  const who=w===0?tH('k_w_both'):w===1?tH('k_w_first'):w>=4?tH('k_w_pick',{이름:esc(slotNick(s.cast||'A')),방식:tH(w===5?'pick_alt':'pick_coin')}):rl.length===1?tH('k_w_one',{이름:esc(slotNick(rl[0]))}):tH('k_w_one',{이름:esc(rn[w-2]||'')});
  return{g,w:who,b:bs?bandTxt(sc):''}}
const kChk=(p,row)=>`<div class="card k-act bare k-chk"><span class="lab">${tH('k_chk_lab')}</span><div class="k-d6">${D6}<div class="k-ov"><span class="k-g1">${p.g}</span><span class="k-g2">${p.w}</span></div></div><div class="k-row">${row}</div></div>`;
function stageCards(s){
  const gateOn=s.scene==='^',sc=gateOn?{name:t(gateName(s)),goal:t(gateGoal(s))}:(sceneOf(s)||{name:s.scene,goal:''}),rolling=s.check&&anim.has(s.check.id),gr=ROOM.graph&&ROOM.graph[s.scene],isQ=sc.kind==='choice',isM=sc.kind==='mission',mL=isM?missionLog(s):null,mHide=!!(mL&&!MREV.has(mL.id));
  if(s.ended)return'';
  if(legacy())return kc(KI.wait,tH('room_legacy'),'','');
  if(!s.players||!s.players.B)return kc(KI.wait,tH('k_wait_lab'),tH('k_wait_body'),`<code class="k-code">${esc(s.code)}</code><button class="k-ln" data-copycode="${esc(s.code)}">${tH('copy_code')}</button>`);
  if(gateOn)return`<div class="card k-act bare k-gate2"><span class="lab">${tH(gateName(s))}</span>${gateBlock(s)}</div>`;
  if(tapHold(visible(s.log,s.myRole,speaker)))return'';
  if(s.sp)return soloCard(s);
  if(isQ)return`<div class="card k-act bare k-choice">${choiceHTML(s,sc)}</div>`;
  if(sc.kind==='lock')return lockStage(s,sc);
  const coinWait=isM&&sc.parts&&(!s.cast||[...COINANIM].some(([id,t0])=>Date.now()-t0<COIN_MS));
  let out='';
  if(sc.check&&!s.check){const w=chkW(s),du=s.duel||NONE;
    const mine=du[speaker]!=null,can=rollerOk(w,s,speaker);
    const btn=!can?`<span class="k-st">${tH('roll_check_role_wait',{역할:esc(w>=4?slotNick(s.cast||other(speaker)):scen(s.src).roles[w-2]||'')})}</span>`:mine?`<span class="k-st">${tH('roll_check_wait')}</span>`:`<button id="rollchk" class="k-hot">${tH('k_roll')}</button>`;
    out+=kChk(chkParts(s,sc),btn)}
  const wait=(sc.check&&(!s.check||rolling))||mHide||coinWait;
  if(mHide)return out+kc(KI.wait,tH('mission_arrived'),tH('hint_mission_open'),'');
  if(coinWait)return out+kc(KI.wait,NT(sc.name),tH('hint_coin'),'');
  if(!wait){const last=gr&&gr.k==='s'&&gr.to.length===1&&gr.to[0]==='',me=!!s.ready[speaker];
    /* 다음으로: 카드 없이 버튼 + 두 사람 얼굴(사진, 없으면 이름 색 원) · 둘 다 누르면 넘어감 */
    const lbl=isM?'k_go_mis':last?'k_go_end':'k_go_next';
    const btn=speaker?`<button class="k-hot${me?' k-off':''}" data-ready="${speaker}" aria-pressed="${me}">${tH(me?'k_go_cancel':lbl)}</button>`:'';
    /* 누른 사람만 글자로: '서하 준비 완료' · 취소하면 사라짐 */
    const fs=ORD(s).filter(w=>s.ready[w]),rk=isM?'k_rd_mis':last?'k_rd_end':'k_rd_next';
    out+=`<div class="k-next">${fs.map(w=>`<span class="k-rd">${tH(rk,{이름:esc(slotNick(w))})}</span>`).join('')}${btn}</div>`}
  return out;
}
function soloCard(s){
  const ps=scen(s.src),me=speaker,sub=s.sp[me]||{},J=id=>ps.nodes[id]&&ps.nodes[id].t==='join';
  if(J(sub.s))return kc(KI.wait,tH('sp_at_join'),tH('sp_hint_join'),'');
  const sc=ps.scenes.find(x=>x.id===sub.s);if(!sc)return kc(KI.wait,tH('sp_lost'),'','');
  const busy=readyBusy?' disabled':'',an=sub.c&&anim.get(sub.c.id),rolling=!!(an&&Date.now()-an.start<an.dur),ic=YullEditor.icon(sc.icon||(sc.kind==='lock'?'lock':''));
  if(sc.kind==='scene')return kc(ic,NT(sc.name),tH('sp_mine'),`<button class="k-hot" data-solo-next${busy}>${tH('sp_next')}</button>`);
  if(sc.kind==='check'){
    if(!sub.c)return kChk(chkParts(s,sc,true),`<button class="k-hot" data-solo-roll${busy}>${tH('k_roll')}</button>`);
    return rolling?'':kc(KI.ok,tH('k_next_lab'),tH('sp_mine'),`<button class="k-hot" data-solo-next${busy}>${tH('sp_next')}</button>`)}
  if(sc.kind==='choice')return`<div class="card k-act bare k-choice"><p class="k-cn">${tH('sp_choice')}</p>`+`<div class="choice"><div class="opts">${(sc.opts||[]).map((o,i)=>{const ok=optOkS(o,s);return`<button class="opt${ok?'':' nope'}" data-solo-opt="${i}"${ok?busy:` disabled aria-disabled="true" title="${tH('opt_nope')}"`}><span class="ol">${NT(o.label)}</span></button>`}).join('')}</div></div></div>`;
  if(sc.kind==='lock')return lockStage({...s,scene:sc.id,tries:sub.k||0},sc);
  return'';
}
/* 장면 밖 정보: PC는 왼쪽 제목 아래, 휴대폰은 메뉴바 제목을 누르면 펼침 */
function sideLines(s){const L=[];if(!s||s.ended)return L;
  const ps=scen(s.src),gateOn=s.scene==='^';
  if(s.sp){const you=other(speaker),ys=s.sp[you]||{},J=id=>ps.nodes[id]&&ps.nodes[id].t==='join',nm=J(ys.s)?t('sp_at_join'):((ps.scenes.find(y=>y.id===ys.s)||{}).name||'');L.push(tH('k_side_peer',{이름:esc(slotNick(you)),장면:NT(nm)}))}
  if(s.pos&&!gateOn)L.push(tH(s.pos.r?'k_side_pos_rev':'k_side_pos',posNames(s.pos.g,s.players)));
  const rn=roleNames(s),[o1,o2]=ORD(s);if(rn&&s.roles&&s.roles.A!=null&&s.roles.B!=null)L.push(tH('k_side_roles',{A:esc(slotNick(o1)),역할A:esc(rn[s.roles[o1]]),B:esc(slotNick(o2)),역할B:esc(rn[s.roles[o2]])}));
  const cl=(s.clues||[]).filter(c=>!c.startsWith('chk:'));if(cl.length)L.push(tH('k_side_clues',{단서:esc(cl.join(', '))}));
  return L}
function renderSide(s){
  const ps=s?scen(s.src):null,tt=ps?ps.title||'':'',L=sideLines(s),lines=L.map(x=>`<p>${x}</p>`).join('');
  const side=$('#pside');side.hidden=!s;side.innerHTML=s?`<span class="psl">${tH('k_side_lab')}</span><b class="pst">${esc(tt)}</b>${lines?`<div class="pinfo">${lines}</div>`:''}`:'';
  $('#scenPop').innerHTML=lines||`<p>${tH('k_side_none')}</p>`;
}
function renderStage0(){
  const s=curS(),el=$('#stage');
  if(!s){el.innerHTML='';$('#testStrip').innerHTML='';$('#bagSlot').innerHTML='';$('#bagPop').hidden=true;renderSide(null);return}
  const se=document.scrollingElement,atEnd=se.scrollHeight-se.scrollTop-innerHeight<160,html=stageCards(s);
  if(el.innerHTML!==html){el.innerHTML=html;if(atEnd)requestAnimationFrame(()=>se.scrollTo({top:se.scrollHeight,behavior:reduce()?'auto':'smooth'}))}
  $('#testStrip').innerHTML=ROOM.local?`<div class="testbar"><span class="tl">${tH('test_label')}</span><span class="small">${tH('test_now')}</span>${['A','B'].map(w=>`<button data-lspk="${w}" aria-pressed="${speaker===w}">${esc(slotNick(w))}</button>`).join('')}<span class="sp"></span><button id="testTools" aria-pressed="${testTools}" aria-controls="testPanel">${tH('tt_btn')}</button><button id="testEnd">${tH('test_end')}</button></div>${testPanel(s)}`:'';
  $('#bagSlot').innerHTML=s.ended?'':bagBtnHTML(s);
  const bp=bagPanel(s);$('#bagPop').innerHTML=bp;$('#bagPop').hidden=!bp;
  renderSide(s);
}
function setDrawer(open){drawerOpen=open;renderStage()}
const gateName=s=>{const g=gateInfo(scen(s.src));return g.ro&&g.po?'gate_stage':g.po?'pos_stage':'role_stage'};
const gateGoal=s=>{const g=gateInfo(scen(s.src));return g.ro&&g.po?'gate_goal':g.po?'pos_goal':'role_goal'};
function roleNames(s){const r=scen(s.src).roles;return r.length===2?r:null}
/* 시작 관문 (기록 화면): 장 표제 모양 · 역할은 알약 버튼 · 동전 던지기 · 포지션도 같은 모양 */
function gateBlock(s){
  const gi=gateInfo(scen(s.src)),me=speaker,you=other(me),rl=s.roles||NONE,pk=s.pick||NONE,joined=s.players&&s.players.B,dis=!joined||!speaker?' disabled':'';
  const who=w=>{const p=slotP(w);return av(p&&p.id,w,'',' sm')},nm=w=>esc(slotP(w)?slotNick(w):t('rg_partner'));
  let roles='',pos='';
  if(gi.ro){const rn=roleNames(s)||[],done=rl.A!=null&&rl.B!=null;
    const pills=rn.map((r,i)=>{const mine=rl[me]===i,theirs=rl[you]===i;return`<button class="pill${mine||done&&theirs?' on':''}${theirs&&!done?' taken':''}" data-role-pick="${i}" aria-pressed="${mine}"${theirs?' disabled':dis}>${esc(r)}${rl.A===i?who('A'):''}${rl.B===i?who('B'):''}</button>`}).join('');
    const st=[me,you].filter(w=>rl[w]!=null).map(w=>tH('rg_pick',{이름:nm(w),선택:esc(rn[rl[w]]||'')})).join(' · ');
    roles=`${gi.po?`<p class="glab">${tH('gate_roles')}</p>`:''}<div class="pills">${pills}</div>${joined?`<p class="lnk"><button data-role-coin${dis}><span class="cdot"></span>${tH('rg_coin')}</button></p>`:''}${st?`<p class="gst">${st}</p>`:''}`}
  if(gi.po){const nA=nm('A'),nB=nm('B'),ops=[['A',tH('pos_opt',{공:nA,수:nB})],['B',tH('pos_opt',{공:nB,수:nA})],...(gi.pr?[['R',tH('pos_rev')]]:[])];
    const pills=ops.map(([v,l])=>`<button class="pill${pk[me]===v?' on':''}" data-pos-pick="${v}" aria-pressed="${pk[me]===v}"${dis}>${l}${pk.A===v?who('A'):''}${pk.B===v?who('B'):''}</button>`).join('');
    const lab=v=>v==='R'?t('pos_rev_short'):t('pos_opt',{공:v==='A'?slotNick('A'):slotNick('B'),수:v==='A'?slotNick('B'):slotNick('A')});
    const st=pk.A!=null&&pk.A===pk.B?tH('rg_pick_both',{선택:esc(lab(pk.A))}):[me,you].filter(w=>pk[w]!=null).map(w=>tH('rg_pick',{이름:nm(w),선택:esc(lab(pk[w]))})).join(' · ');
    pos=`${gi.ro?`<p class="glab">${tH('gate_pos')}</p>`:''}<div class="pills">${pills}</div>${st?`<p class="gst">${st}${pk.A!=null&&pk.B!=null&&pk.A!==pk.B?' · '+tH('pos_diff_short'):''}</p>`:''}`}
  let conf='';
  const any=rl.A!=null||rl.B!=null||pk.A!=null||pk.B!=null,ok=gateDone(gi,rl,pk);
  if(joined&&any){const r0=s.ready||FRESH,mine=!!r0[me];
    const st=ok?[me,you].map(w=>tH(r0[w]?'rg_confirmed':'rg_thinking',{이름:nm(w)})).join(' · '):'';
    conf=`<div class="gconf"><p class="gst">${tH(ok?'rg_both':'rg_notyet')}</p><div class="row"><button class="${mine||!ok?'cut':'hot cut'}" data-gate-ok aria-pressed="${mine}"${ok?'':' disabled'}>${tH(mine?'rg_unconfirm':'rg_confirm')}</button><button class="cut" data-gate-reset>${tH('rg_reset')}</button></div>${st?`<p class="gst">${st}</p>`:''}</div>`}
  return`<div class="gatec k-gc">${roles}${pos}${conf}${joined?'':`<p class="gst">${tH('role_wait_join')}</p>`}</div>`;
}
/* 포지션 줄: 지금 누가 공·수인지 */
function posNames(g,pl){const nm=w=>(pl&&pl[w]&&((pl[w].nick||'').trim()||pl[w].name))||w;return{공:esc(nm(g)),수:esc(nm(other(g)))}}
function secretHTML(s,sc){
  const me=speaker,you=other(me),pk=s.pick,r=s.roles&&s.roles[me],L=(sc.secret.o[r]||[]);
  const opts=L.map((x,i)=>`<button class="opt${pk[me]===i?' on':''}" data-sopt="${i}" aria-pressed="${pk[me]===i}"${readyBusy?' disabled':''}><span class="ol">${NT(x)}</span></button>`).join('');
  const peer=tH(pk[you]!=null?'sx_peer_done':'sx_peer_wait',{이름:esc(slotNick(you))});
  return`<div class="choice sx"><div class="opts">${opts}</div><div class="cnote"><small>${tH('sx_pick_hint')}</small><small>${peer}</small>${pk[me]!=null?`<small>${tH('sx_mine',{선택:NT(L[pk[me]]||'')})} · ${tH('sx_change')}</small>`:''}</div></div>`;
}
/* 비밀 선택 고르기: 상대가 아직이면 내 선택만 저장, 상대가 이미 골랐으면 조합의 길로 이동 */
async function pickSecret(i){
  const s=curS();if(!s||s.ended||!speaker||readyBusy)return;readyBusy=true;
  try{await act(rd=>{
    const st=rd.state,g=rd.graph[st.scene],me=speaker,you=other(me),ps=scen(rd.src),sc=ps.scenes.find(x=>x.id===st.scene);
    if(st.ended||st.scene!==s.scene||!g||g.k!=='q'||!g.sx||!sc||!sc.secret)return null;
    const rl=st.roles||{},myR=rl[me];if(myR!==0&&myR!==1)return null;
    if(st.pick[you]==null){const val=st.pick[me]===i?null:i;return{state:{...st,pick:{...st.pick,[me]:val}},logs:[]}}
    const p0=myR===0?i:st.pick[you],p1=myR===1?i:st.pick[you],L=sc.secret.o,nx=sc.secret.mx[''+p0+p1];
    const lg={t:'spick',id:uid(),l0:(L[0][p0]||'').slice(0,60),l1:(L[1][p1]||'').slice(0,60),rv:sc.secret.reveal};
    const mv=moveTo(rd,nx||'');mv.logs.unshift(lg);return mv});
  }finally{readyBusy=false;renderStage()}
}
function choiceHTML(s,sc){
  if(sc.secret)return secretHTML(s,sc);
  const me=speaker,you=other(me),pk=s.pick,du=s.duel,split=pk.A!=null&&pk.B!=null&&pk.A!==pk.B,lock=du.A!=null||du.B!=null;
  const who=w=>{const p=slotP(w);return av(p&&p.id,w,'',' sm')};
  const opts=(sc.opts||[]).map((o,i)=>{const ok=optOkS(o,s);return`<button class="opt${pk[me]===i?' on':''}${ok?'':' nope'}" data-opt="${i}" aria-pressed="${pk[me]===i}"${lock||!ok?' disabled':''}${ok?'':` aria-disabled="true" title="${tH('opt_nope')}"`}><span class="ol">${NT(o.label)}</span><span class="ow">${pk.A===i?who('A'):''}${pk.B===i?who('B'):''}</span></button>`}).join('');
  let duel='';
  if(split){
    if(du[me]==null)duel=`<button id="duelBtn" class="hot cut">${tH('duel_btn',{이름:esc(slotNick(me))})}</button>`;
    else duel=`<span class="small">${tH('duel_wait',{숫자:du[me]})}</span>`;
    if(du[you]!=null)duel+=`<span class="small">${tH('duel_peer',{이름:esc(slotNick(you)),숫자:du[you]})}</span>`;
  }
  const note=split?tH('choice_split'):pk[you]!=null&&pk[me]==null?tH('choice_peer',{이름:esc(slotNick(you))}):pk[me]!=null?tH('choice_wait'):tH('choice_pick');
  return`<div class="choice"><div class="opts">${opts}</div><div class="cnote"><small>${note}</small>${duel}</div></div>`;
}
let duelT=null;
function showDuel(e){
  const pa=ROOM&&ROOM.players||{},na=(pa.A&&pa.A.name)||'A',nb=(pa.B&&pa.B.name)||'B';
  const box=$('#duelPop');clearTimeout(duelT);
  box.innerHTML=`<div class="dbox" role="dialog" aria-label="${tH('duel_title')}"><b>${tH('duel_title')}</b>
    <div class="drow${e.win==='A'?' win':''}"><span>${esc(na)}</span><span class="dn">${Number(e.a)}</span><small>${esc(e.la)}</small></div>
    <div class="drow${e.win==='B'?' win':''}"><span>${esc(nb)}</span><span class="dn">${Number(e.b)}</span><small>${esc(e.lb)}</small></div>
    <p>${e.win?tH('duel_result',{이름:esc(e.win==='A'?na:nb),선택:esc(e.win==='A'?e.la:e.lb)}):tH('duel_tie')}</p>
    <button class="primary" id="duelOk">${tH('duel_ok')}</button></div>`;
  box.hidden=false;$('#duelOk').focus();duelT=setTimeout(()=>{box.hidden=true},9000);
}
/* 피드는 바뀐 기록만 새로 그림: 기록마다 만든 HTML을 기억해 두고, 같으면 화면에 있는 것을 그대로 둠
   돌려주는 값 = 이번에 새로 만든 칸들 (움직임은 새 칸에만 걸면 됨) */
let FROWS=[];
function patchFeed(f,rows){
  const old=new Map(FROWS.map(r=>[r.k,r])),fresh=new Set(),tpl=document.createElement('template');
  const next=rows.map(([k,h])=>{const o=old.get(k);if(o&&o.h===h&&o.n.every(x=>x.parentNode===f)){old.delete(k);return o}
    tpl.innerHTML=h;const n=[...tpl.content.childNodes];n.forEach(x=>fresh.add(x));return{k,h,n}});
  old.forEach(o=>o.n.forEach(x=>x.remove()));
  let cur=f.firstChild;
  next.forEach(r=>r.n.forEach(x=>{if(x===cur)cur=cur.nextSibling;else f.insertBefore(x,cur)}));
  while(cur){const x=cur.nextSibling;cur.remove();cur=x}
  FROWS=next;return fresh}
function clearFeed(f){FROWS=[];f.innerHTML=''}
function renderFeed(){
  const s=curS(),f=$('#feed');if(!s){clearFeed(f);return}
  const se=document.scrollingElement,atEnd=se.scrollHeight-se.scrollTop-innerHeight<120;
  /* 판정이 끝나면 먼저 굴린 주사위 카드는 결과 카드 한 장으로 합침 (두 사람 숫자는 결과 카드 아래 줄에) */
  const L0=tapCut(visible(s.log,s.myRole,speaker)),merged=new Set(),pair=new Map();let lastWait=null;
  L0.forEach(e=>{if(e.t!=='dice')return;if(e.wait){lastWait=e;return}
    if(e.target!=null&&e.best!=null&&!e.one&&lastWait&&lastWait.who!==e.who){merged.add(lastWait.id);pair.set(e.id,lastWait)}lastWait=null});
  const PT=posTrack(s.log||[],s.pos||null),CP=choicePair(L0);
  /* 지금 풀고 있는 자물쇠는 아래 진행 카드 한 장으로 합쳐 보여주므로 피드 쪽 카드는 숨김 */
  const lsc=s.ended?null:s.sp?(s.sp[speaker]?{id:s.sp[speaker].s}:null):{id:s.scene},lnode=lsc&&(scen(s.src).scenes.find(x=>x.id===lsc.id)||{}).kind==='lock'?lsc.id:null;
  let lockHide=null;if(lnode)for(let i=L0.length-1;i>=0;i--){const e=L0[i];if(e.t==='scene'){if(e.node===lnode&&e.lock)lockHide=e.id;break}}
  const lastScene=[...L0].reverse().find(e=>e.t==='scene');
  if(f.dataset.id!==s.id)clearFeed(f);
  const made=patchFeed(f,L0.filter(e=>!merged.has(e.id)&&!CP.hid.has(e.id)&&e.id!==lockHide).map((e,i)=>{JPOS=PT.has(e.id)?PT.get(e.id):(s.pos||null);
    const e2=e.t==='scene'&&e.opts?{...e,_pick:CP.pk.get(e.id),_hold:!CP.pk.has(e.id)&&e===lastScene&&!s.ended}:e;
    const x=entry(pair.has(e.id)?{...e2,_pair:pair.get(e.id)}:e2,true);return[e.id||'i'+i,x&&e.id?x.replace(/^\s*<(\w+)/,`<$1 data-e="${esc(e.id)}"`):x||'']}));
  /* 새로 도착한 기록(가려졌다 열린 것 포함)은 부드럽게 떠오름 · 다시 그려도 이어서 */
  const now=Date.now();let fresh=false;
  f.querySelectorAll('[data-e]').forEach(el=>{const id=el.dataset.e;if(ENTHID.has(id)){ENTHID.delete(id);if(!reduce())ENTT.set(id,now)}
    const t0=ENTT.get(id);if(!t0||el.matches('.narr'))return;const el0=now-t0;if(el0>=ENT_MS){el.classList.remove('ent');return}
    if(el0<160)fresh=true;if(!made.has(el))return;
    if(!el.matches('.judge.jx.jx-two'))el.classList.add('ent');el.style.setProperty('--ed',-el0+'ms')});
  startAnims(f);applyFolds(f);
  const same=f.dataset.id===s.id;
  if(!same)requestAnimationFrame(()=>se.scrollTop=se.scrollHeight);
  else if(atEnd)requestAnimationFrame(()=>{if(fresh&&!reduce())se.scrollTo({top:se.scrollHeight,behavior:'smooth'});else se.scrollTop=se.scrollHeight});
  f.dataset.id=s.id;
}
function renderComposer(){
  const s=curS();
  $('#spk').hidden=true;
  $('#composer').style.display=!s||s.ended||!speaker||legacy()?'none':'grid';
  renderDot();
}
const unread=s=>!!s&&s.ooc.length>(V.oocSeen[s.id]||0);
function renderDot(){const u=unread(curS());$('#oocBtn').hidden=!curS();$('#oocDot').hidden=!u;$('#oocBtn').setAttribute('aria-label',u?`${t('ooc_btn')} · ${t('ooc_new')}`:t('ooc_btn'))}
function renderOoc(){
  const s=curS(),f=$('#oocFeed');
  f.innerHTML=s&&s.ooc.length?s.ooc.map(o=>{return`<div class="oc">${av(o.pk,o.name,'','sm')}<div><b>${esc(o.name)} <span class="small">${hm(o.at)}</span></b>${esc(o.text)}</div></div>`}).join(''):`<p class="small">${tH('ooc_empty')}</p>`;
  f.scrollTop=f.scrollHeight;
  oocLock(s);
  if(s){V.oocSeen[s.id]=s.ooc.length;saveV()}
  renderDot();
}
function renderPlay(){
  const inRoom=!!ROOM;try{headState()}catch(e){}try{oocLock(curS());renderTyping()}catch(e){}
  $('#lobby').hidden=inRoom;$('#play .feedwrap').hidden=!inRoom;$('#drawer').hidden=!inRoom;
  document.documentElement.style.setProperty('--dh',(inRoom?$('#drawer').offsetHeight:0)+'px');
  if(!inRoom){$('#pside').hidden=true;$('#scenPop').hidden=true;const lw=$('#lobby').dataset.on!=='1';$('#lobby').dataset.on='1';if(lw)scrollTo(0,0);renderLobby();renderDot();return}
  $('#lobby').dataset.on='';
  renderStage();renderFeed();renderComposer();if(!$('#ooc').hidden)renderOoc();
}

/* characters */
let edit=null;
function editNew(){edit={id:null,name:'',nick:'',color:COLORS[S.profiles.length%COLORS.length],img:''}}
const CARD_NAMES=['지평선','초승달','십자성','열쇠구멍','잔','촛불','겹친 원','모래시계','아치','깃'];
function renderChars(){
  if(!edit){const p=S.profiles[0];edit=p?{...p}:null;if(!edit)editNew()}
  const full=S.profiles.length>=10,next=freePid(),slot=edit.id||next;
  $('#pcount').textContent=t('chars_count2',{개수:S.profiles.length});
  $('#plist').innerHTML=[0,1,2,3,4,5,6,7,8,9].map(i=>{const id='p'+i,p=S.profiles.find(x=>x.id===id);
    if(p)return`<div class="cslot"><button class="ccard${edit.id===id?' on':''}" data-pid="${esc(id)}" aria-pressed="${edit.id===id}" aria-label="${esc(p.name)}">${charFront(p)}</button></div>`;
    if(id===next&&!full)return`<div class="cslot"><button class="cnew${!edit.id?' on':''}" id="pnew" data-new aria-label="${tH('char_new')}"><span class="crn2">${ROMAN[i]}</span><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg><span>${tH('char_new_short')}</span></button></div>`;
    return`<div class="cslot"><span class="cempty2" aria-hidden="true"><span class="crn2">${ROMAN[i]}</span></span></div>`}).join('');
  $('#pmax').hidden=!full;
  const canImport=ME&&!S.profiles.length&&LOCAL_PROFILES.length;$('#pimport').hidden=!canImport;
  if(canImport)$('#pimport').textContent=t('char_import',{개수:Math.min(10,LOCAL_PROFILES.length)});
  const n=cardNo(slot);
  $('#cbig').innerHTML=slot?`<span class="ccard big">${charFront({...edit,id:slot,name:edit.name||t('char_new_title')})}</span>`:'';
  $('#ftitle').textContent=t('char_card_lab',{번호:ROMAN[n]||'',이름:CARD_NAMES[n]||''});
  $('#pimgadj').hidden=!(edit.img&&PHOTO&&PHOTO.for===edit.id);$('#pimgdel').hidden=!edit.img;
  $('#face').innerHTML=edit.img?`<img class="av lg" src="${esc(edit.img)}" alt="">`:`<span class="av lg" style="background:${col(edit.color)}" aria-hidden="true">${esc([...(edit.name||'?')][0])}</span>`;
  if(document.activeElement!==$('#pname'))$('#pname').value=edit.name;
  if(document.activeElement!==$('#pnick'))$('#pnick').value=edit.nick||'';
  $('#pcol').innerHTML=COLORS.map((c,i)=>`<button data-c="${c}" aria-label="${tH('color_aria',{번호:i+1})}" aria-pressed="${edit.color===c}" style="background:var(--p${i})"></button>`).join('');
  $('#pdel').disabled=!edit.id;$('#pdel').textContent=t(delP?'del_confirm':'del');
}
let delP=false;
/* 프로필 사진: 고른 사진을 끌어서 위치를 정하고 확대한 뒤 160px 정사각형으로 줄여 저장 */
let PHOTO=null; // 이번 편집에서 고른 원본 (저장하지 않음 · 다시 조정용)
function loadImg(file){return new Promise((res,rej)=>{const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>res({img,url:u});img.onerror=()=>{URL.revokeObjectURL(u);rej()};img.src=u})}
function cropPhoto(src,prev){return new Promise(res=>{
  const box=$('#cropPop'),V=240,img=src.img,w=img.naturalWidth,h=img.naturalHeight,base=V/Math.min(w,h);
  let st=prev?{...prev}:{z:1,cx:w/2,cy:h/2};
  box.innerHTML=`<div class="cbox" role="dialog" aria-label="${tH('crop_title')}"><b>${tH('crop_title')}</b>
    <div class="cview"><img src="${src.url}" alt="" draggable="false"></div>
    <label class="f"><span>${tH('crop_zoom')}</span><input type="range" min="1" max="4" step="0.01" value="${st.z}" id="cropZ"></label>
    <p class="small" style="margin:0">${tH('crop_tip')}</p>
    <div class="row" style="justify-content:flex-end"><button id="cropNo">${tH('crop_cancel')}</button><button class="primary" id="cropOk">${tH('crop_apply')}</button></div></div>`;
  box.hidden=false;
  const view=box.querySelector('.cview'),im=view.querySelector('img'),zr=$('#cropZ');
  const clamp=()=>{const sc=base*st.z,half=V/2/sc;st.cx=Math.min(w-half,Math.max(half,st.cx));st.cy=Math.min(h-half,Math.max(half,st.cy))};
  const draw=()=>{clamp();const sc=base*st.z;Object.assign(im.style,{width:w*sc+'px',height:h*sc+'px',left:(V/2-st.cx*sc)+'px',top:(V/2-st.cy*sc)+'px'})};
  draw();
  let drag=null;
  view.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,cx:st.cx,cy:st.cy};view.setPointerCapture(e.pointerId);e.preventDefault()});
  view.addEventListener('pointermove',e=>{if(!drag)return;const sc=base*st.z;st.cx=drag.cx-(e.clientX-drag.x)/sc;st.cy=drag.cy-(e.clientY-drag.y)/sc;draw()});
  view.addEventListener('pointerup',()=>{drag=null});
  view.addEventListener('wheel',e=>{e.preventDefault();st.z=Math.min(4,Math.max(1,st.z*Math.pow(1.0015,-e.deltaY)));zr.value=st.z;draw()},{passive:false});
  zr.addEventListener('input',()=>{st.z=+zr.value;draw()});
  const key=e=>{if(e.key==='Escape')done(null);const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(k){e.preventDefault();const sc=base*st.z;st.cx+=k[0]*8/sc;st.cy+=k[1]*8/sc;draw()}};
  document.addEventListener('keydown',key);
  const done=v=>{document.removeEventListener('keydown',key);box.hidden=true;box.innerHTML='';res(v)};
  $('#cropNo').onclick=()=>done(null);
  $('#cropOk').onclick=()=>{
    const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d'),sc=base*st.z,k=160/V;
    x.imageSmoothingQuality='high';x.drawImage(img,0,0,w,h,(V/2-st.cx*sc)*k,(V/2-st.cy*sc)*k,w*sc*k,h*sc*k);
    let d=c.toDataURL('image/webp',.82);if(!d.startsWith('data:image/webp'))d=c.toDataURL('image/jpeg',.85);
    done({img:d,pos:{...st}})};
  $('#cropOk').focus();
})}

/* scenario: 노드 편집기 */
let ED=null,edLoad=null;
/* 편집 화면 코드·문구는 열 때(관리자는 로그인 뒤 한가할 때 미리) 한 번만 불러옴 · 실패하면 다음에 다시 시도 */
function loadEditor(){
  if(YullEditor.create)return Promise.resolve();
  const d=document.getElementById('appjs').dataset,add=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{s.remove();no(new Error('load '+src))};document.head.appendChild(s)});
  return edLoad=edLoad||Promise.all([add(d.edt),add(d.ed)]).catch(e=>{edLoad=null;throw e})}
function renderWrite(){
  if(!YullEditor.create){loadEditor().then(()=>{if($('#write').classList.contains('on'))renderWrite()},()=>toast(t('ed_load_fail')));return}
  document.documentElement.style.setProperty('--hh',document.querySelector('header').offsetHeight+'px');
  if(!ED){
    ED=YullEditor.create($('#edHost'),{t,tH,esc,toast,saveFile,parseText:parse,sample:SAMPLE,onTest:src=>testDialog(src),
      list:()=>[...SCENARIOS].sort((a,b)=>b.updatedAt-a.updatedAt),
      onOpen:id=>{const sc=SCENARIOS.find(x=>x.id===id);ED.load(sc||null)},
      onSave:async(id,d)=>{try{return await FBAPI.saveScenario(id,d)}catch(e){toast(errText(e));throw e}},
      onDelete:async id=>{try{await FBAPI.deleteScenario(id)}catch(e){toast(errText(e));throw e}}});
    const last=[...SCENARIOS].sort((a,b)=>b.updatedAt-a.updatedAt)[0];
    ED.load(last||null);
    const bar=$('#edHost .ed-bar');if(bar)bar.insertAdjacentHTML('afterbegin',`<button type="button" class="ed-back" data-go="acct"><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>${tH('ed_back')}</button><span class="ed-hd">${tH('ed_head')}</span><span class="ed-hn">${tH('ed_head_note')}</span>`);
  }else ED.refresh();
  ED.focus();
}

/* records */
function plain(s,ooc){return withNames(s.players,()=>plain0(s,ooc))}
function plain0(s,ooc){
  const F=YullEditor.fill;
  const L=[`[${s.title}] ${day(s.started)}`];
  s.log.forEach(e=>{
    if(e.t==='scene')L.push('',`── ${e.mission!=null?t('mission_label')+' · ':''}${F(e.name)} ──`,...(e.story?[P(e.story)]:[]),...(e.goal&&!e.cont?[(e.story?t('goal_tag')+' · ':'')+P(e.goal)]:[]),...(e.mission?[P(e.mission)]:[]),...(e.opts?e.opts.map((o,i)=>`  ${i+1}. ${F(o)}`):[]),'');
    else if(e.t==='sys')L.push(`* ${e.text}`,'');
    else if(e.t==='pick')L.push(`* ${t('log_pick',{선택:F(e.label)})}`,'');
    else if(e.t==='split')L.push(`* ${t('sp_log_split')}`,'');
    else if(e.t==='joined')L.push(`* ${t('sp_log_joined')}`,'');
    else if(e.t==='sphead'){const pl=s.players||{};L.push('',`── ${t('sp_log_peer',{이름:(pl[e.who]&&((pl[e.who].nick||'').trim()||pl[e.who].name))||e.who})} ──`)}
    else if(e.t==='sdice')L.push(e.bl!=null?t('txt_judge_band',{이름:e.name,숫자:e.total,결과:e.bl}):t('txt_judge',{이름:e.name,숫자:e.total,목표:e.target,결과:t(e.ok?'success':'fail')}),...(e.text?[P(e.text)]:[]),'');
    else if(e.t==='spick'){const rs=expRoles(s)||['',''];if(e.rv!=='end')L.push(t('txt_sx_now',{역할1:rs[0],선택1:F(e.l0),역할2:rs[1],선택2:F(e.l1)}),'');
      else if(s.ended)L.push(t('txt_sx_end',{역할1:rs[0],선택1:F(e.l0),역할2:rs[1],선택2:F(e.l1)}),'');
      else if(s.myRole===0||s.myRole===1)L.push(t('txt_sx_end_mine',{선택:F(s.myRole===0?e.l0:e.l1)}),'');else L.push(t('sx_log_end'),'')}
    else if(e.t==='duel')L.push(`* ${t(e.win?'log_duel':'log_duel_tie',{A:(s.players&&s.players.A&&s.players.A.name)||'A',B:(s.players&&s.players.B&&s.players.B.name)||'B',a:e.a,b:e.b})}`,'');
    else if(e.t==='clue')L.push(`[${t('clue_label')}] ${F(e.name)}`,...(e.text?[P(e.text)]:[]),'');
    else if(e.t==='secret')L.push(`[${t('secret_label')}]`,P(e.text),'');
    else if(e.t==='item'){if(e.why==='get')L.push(t('txt_item_get',{아이템:e.name,개수:e.n}),...(e.text?[P(e.text)]:[]),'');else L.push(`* ${t(e.total>0?'item_lose':'item_lose_all',{아이템:e.name,개수:e.n,어디:e.to==='C'?t('item_where_c'):t('bag_me')})}`,'')}
    else if(e.t==='use'){const pl=s.players||{},nm=(pl[e.who]&&((pl[e.who].nick||'').trim()||pl[e.who].name))||e.pname||e.who;L.push(t('txt_item_use',{이름:nm,아이템:e.name}),...(e.text?[P(e.text)]:[]),...(e.miss?[P(e.miss)]:[]),'')}
    else if(e.t==='give'){const pl=s.players||{},nm=w=>w==='C'?t('item_give_c'):(pl[w]&&((pl[w].nick||'').trim()||pl[w].name))||w;L.push(t('txt_item_give',{보낸:nm(e.from),받은:nm(e.to),아이템:e.name}),'')}
    else if(e.t==='prop'){if(e.peek){L.push(`* ${t('prop_peek_txt')}`,'')}else{const f=e.f||{},pl=x=>P(x||'');L.push(`[${t('ed_prop_'+e.kind)}]`,...[f.to,f.title,f.org,f.date,f.name,f.clock].filter(Boolean).map(pl),...(f.body?[pl(f.body)]:[]),...(f.lines?[pl(f.lines)]:[]),...(f.notes?[pl(f.notes)]:[]),...[f.from,f.stamp].filter(Boolean).map(pl),'')}}
    else if(e.t==='narr')L.push(P(e.text),...(e.goal?[t('goal_tag')+' · '+P(e.goal)]:[]),'');
    else if(e.t==='tap'||e.t==='wait'){}
    else if(e.t==='open')L.push(`══ ${e.title||''} ══`,...(Array.isArray(e.cast)&&e.cast.length?[e.cast.join('  /  ')]:[]),'');
    else if(e.t==='system')sysPagesOf(e).forEach(p=>L.push(`[${t('sys_label')}${p.title?' · '+F(p.title):''}]`,P(p.body),''));
    else if(e.t==='done')L.push(`* ${t('log_done',{미션:F(e.label)})}`,'');
    else if(e.t==='notice'){const rn=scen(s.src).roles;L.push(`[${t('notice_label')}${e.title?' · '+F(e.title):''}]`,...(e.body?[P(e.body)]:[]),...(Array.isArray(e.rd)&&rn.length===2?e.rd.map((x,i)=>x?`  ${rn[i]} · ${P(x)}`:'').filter(Boolean):[]),...(e.tags&&e.tags.length?[`  ${t('notice_tags')} · ${e.tags.join(', ')}`]:[]),'')}
    else if(e.t==='end'){const k=e.kind||'',lab=k.startsWith('c:')?k.slice(2):k.toUpperCase();L.push(`══ ${t('end_label')}${lab?' · '+lab:''} · ${F(e.name)} ══`,...(e.body?[P(e.body)]:[]),`— ${t('end_fin_txt')} —`,'')}
    else if(e.t==='try')L.push(`* ${t(e.ok?'try_ok':e.fail?'try_fail':e.f?'try_no_n':'try_no',{이름:e.name,답:e.g,번호:e.n,최대:e.f||0})}`,...(e.hint?[`  ${t('lock_hint')} · ${P(e.hint)}`]:[]),'');
    else if(e.t==='rcoin'){const pl=s.players||{},nm=w=>(pl[w]&&((pl[w].nick||'').trim()||pl[w].name))||w,o=e.win==='A'?'B':'A';L.push(`* ${t('rcoin_line',{이름1:nm(e.win),역할1:e.r0,이름2:nm(o),역할2:e.r1})}`,'')}
    else if(e.t==='rpick')L.push(`* ${t(e.why==='alt'?'rpick_alt':'rpick_coin',{이름:(()=>{const pl=s.players||{};return(pl[e.g]&&((pl[e.g].nick||'').trim()||pl[e.g].name))||e.g})()})}`,'');
    else if(e.t==='posc')L.push(`* ${t(e.why==='revset'?'posc_revset':'posc_'+(e.why==='flip'?'flip':e.why==='rev'?'rev':'set'),(()=>{const pl=s.players||{},nm=w=>(pl[w]&&((pl[w].nick||'').trim()||pl[w].name))||w;return{공:nm(e.g),수:nm(other(e.g))}})())}`,'');
    else if(e.t==='coin'){const pl=s.players||{},nm=w=>(pl[w]&&(pl[w].nick||pl[w].name))||w,o=e.win==='A'?'B':'A';L.push(`* ${t('coin_result',{이름1:nm(e.win),역할1:e.p0,이름2:nm(o),역할2:e.p1})}`,'')}
    else if(e.t==='dice')L.push(e.wait?t(e.target===0?'txt_judge_wait_band':'txt_judge_wait',{이름:e.name,숫자:e.total,목표:e.target}):e.bl!=null?t(e.best!=null&&!e.one?'txt_judge_band_best':'txt_judge_band',{이름:e.name,숫자:e.total,높은:e.best,결과:e.bl}):e.target!=null?t(e.best!=null&&!e.one?'txt_judge_best':'txt_judge',{이름:e.name,숫자:e.total,목표:e.target,높은:e.best,결과:t(e.ok?'success':'fail')}):t('txt_dice',{이름:e.name,숫자:e.total}),...(e.text?[P(e.text)]:[]),'');
    else if(e.t==='msg'){L.push(`${e.name}`);segs(e.text).forEach(g=>L.push(g.k==='act'?`  (${g.text})`:`  ${g.text}`));L.push('')}
  });
  if(ooc&&s.ooc.length){L.push('',t('txt_ooc_head'));s.ooc.forEach(o=>L.push(`${hm(o.at)} ${o.name}: ${o.text}`))}
  return L.join('\n');
}
/* 내보내기 중: 끝까지 숨긴 비밀 선택은 엔딩 뒤에만 둘 다 · 그 전엔 내 것만 */
let EXPV=null;
const expRoles=s=>{try{return scen(s.src||(ROOM&&ROOM.src)||'').roles}catch(e){return null}};
function htmlDoc(s,ooc){
  const css=[...document.styleSheets].filter(s=>!s.href||s.href.startsWith(location.origin)).map(s=>{try{return[...s.cssRules].map(r=>r.cssText).join('\n')}catch(e){return''}}).join('\n');
  EXPV={ended:!!s.ended,role:s.myRole,roles:expRoles(s)};const PT=posTrack(s.log||[],s.pos||(s.state&&s.state.pos)||null),CP=choicePair(s.log||[]);let body;try{body=withNames(s.players,()=>s.log.filter(e=>!CP.hid.has(e.id)).map(e=>{JPOS=PT.get(e.id)||null;return entry(e.t==='scene'&&e.opts?{...e,_pick:CP.pk.get(e.id)}:e,false)}).join(''))}finally{EXPV=null}
  /* 같은 얼굴 사진은 파일에 한 번만 넣고 이름표(class)로 함께 씀 */
  const ims=[];body=body.replace(/<img class="av ([^"]*)" src="(data:[^"]+)" alt="">/g,(m,c,u)=>{let i=ims.indexOf(u);if(i<0)i=ims.push(u)-1;return`<i class="av ${c} im${i}"></i>`});
  const imCss=ims.map((u,i)=>`.im${i}{background:url(${u}) center/cover}`).join('');
  const o=ooc&&s.ooc.length?`<h2 style="font:700 22px 'Gowun Batang',serif;margin:40px 0 12px">${tH('ooc_title')}</h2>`+s.ooc.map(x=>`<p class="small">${hm(x.at)} ${esc(x.name)}: ${esc(x.text)}</p>`).join(''):'';
  return`<!DOCTYPE html><html lang="ko" data-site="${esc(siteNow())}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(s.title)}</title><link href="https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&family=Gowun+Dodum&family=Nanum+Myeongjo:wght@400;700&family=Noto+Serif+KR:wght@400;700&family=Hahmlet:wght@400;600&family=IBM+Plex+Sans+KR:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap" rel="stylesheet"><style>${css}${imCss}</style><style>:root{--fs:"${esc(V.fs)}";--fa:"${esc(V.fa)}"}main{max-width:760px;margin:0 auto;padding:32px 20px;display:flex;flex-direction:column;gap:18px}</style></head><body><main data-card="${esc(V.card)}" data-paper="${esc(V.paper)}" style="--notch:var(--bg)"><h1 style="font:700 36px/1.1 'Gowun Batang',serif;margin:0">${esc(s.title)}</h1><p class="small">${day(s.started)}</p>${body}${o}</main></body></html>`;
}
let dl=null;
(async()=>{try{dl=await window.claude?.use?.('downloads')}catch(e){}})();
async function saveFile(name,data,type){
  if(dl){try{await dl.save({filename:name,data});return}catch(e){toast(t('toast_dl_block'));return}}
  try{const u=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)}
  catch(e){toast(t('toast_dl_none'))}
}
const fname0=(s,ext)=>`${s.title.replace(/[^\p{L}\p{N} ._-]/gu,'').trim()||'역극'} ${new Date(s.started).toLocaleDateString('sv')}.${ext}`;
const fname=fname0;
let delArm=null,LOGCACHE={};
async function viewedSession(){
  const rs=roomList(),r=rs.find(x=>x.id===V.logView)||rs[0];if(!r)return null;
  if(ROOM&&r.id===ROOM.id){const s=curS();return{...s,log:visible(s.log,s.myRole,speaker)}}
  /* 받아 둔 기록은 진행 중인 방 1분 · 끝난 방 10분만 다시 씀 (방에서 나올 때도 지움) → 더 플레이한 뒤에도 최신 기록 */
  const end=!!(r.state&&r.state.ended),c=LOGCACHE[r.id];
  if(!c||c.end!==end||Date.now()-c.t>(end?600000:60000)){const[log,ooc]=await Promise.all([FBAPI.getLog(r.id),FBAPI.getOoc(r.id)]);LOGCACHE[r.id]={log,ooc,end,t:Date.now()}}
  const me=r.players&&r.players.A&&r.players.A.uid===ME.uid?'A':'B',role=r.state&&r.state.roles?r.state.roles[me]:null;
  return{id:r.id,title:r.title,src:r.src,started:r.createdAt,ended:r.state&&r.state.ended,myRole:role,players:r.players,log:visible(LOGCACHE[r.id].log,role,me),ooc:LOGCACHE[r.id].ooc};
}
const romanN=n=>{let s='';[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']].forEach(([v,r])=>{while(n>=v){s+=r;n-=v}});return s};
/* 기록 읽기 판: 장면 표제(금선 색) + 대사 + 판정 결과 줄 · 나머지 기록은 txt와 같은 문장을 작은 줄로 */
function readerHTML(v){const N=v.log.filter(e=>e.t==='scene').length;let n=0;
  const small=e=>plain0({...v,log:[e]},false).split('\n').slice(1).filter(x=>x.trim()).map(x=>`<p class="rd-ln${e.t==='dice'||e.t==='sdice'?' rd-dice':''}">${esc(x.replace(/^\* /,''))}</p>`).join('');
  return v.log.map(e=>{
    if(e.t==='tap'||e.t==='wait')return'';
    if(e.t==='scene'){n++;return`<div class="rd-sc"><span class="rd-n">${tH('rd_scene',{번호:romanN(n),전체:romanN(N)})}</span><h3>${NT(e.name)}</h3>${e.story?`<div class="rd-st rich">${YullEditor.rich(e.story,esc)}</div>`:''}${e.goal&&!e.cont?`<p class="rd-ln">${tH('goal_tag')} · ${esc(P(e.goal))}</p>`:''}</div>`}
    if(e.t==='msg'){const p=(v.players&&Object.values(v.players).find(x=>x&&(e.pk?x.uid+'/'+x.pid===e.pk:x.pid===e.pid)))||{};
      return`<div class="rd-msg">${av(e.pk||e.pid,e.name,e.color||p.color)}<div class="rd-b"><span class="rd-who" style="color:${col(e.color||p.color)}">${esc(e.name)}</span>${segs(e.text).map(g=>g.k==='act'?`<p class="rd-act">${esc(g.text)}</p>`:`<p class="rd-say">${esc(g.text)}</p>`).join('')}</div></div>`}
    return small(e)}).join('')}
async function renderLog(){
  const rs=roomList(),sel=(rs.find(x=>x.id===V.logView)||rs[0]||{}).id;
  needFont('hahmlet');
  $('#list').innerHTML=rs.length?rs.map(r=>{const st=roomSt(r),mp=myRoomP(r),n=sceneNo(r);
    const meta=[day(r.createdAt),partnerName(r)||t('lb_nobody'),n?t('log_scenes',{수:n}):'',st==='end'?'':t(st==='now'?'lb_st_now':'lb_st_wait')].filter(Boolean).join(' · ');
    return`<div class="ses${sel===r.id?' sel':''}"><button class="open" data-open="${esc(r.id)}"><span class="pstack2" aria-hidden="true"><i></i><i></i><i></i><b style="color:${col(mp.color)}">${n||'·'}</b></span><span class="sx"><b>${esc(r.title||t('untitled'))}</b><small>${esc(meta)}</small></span></button><button class="k-ln sdel" data-del="${esc(r.id)}">${tH(delArm===r.id?'del_confirm':'log_hide')}</button></div>`}).join(''):'';
  $('#fallback').style.display='none';
  let v=null;try{v=await viewedSession()}catch(e){toast(errText(e))}
  if(v)loadPeers(v,()=>{if($('#log').classList.contains('on'))renderLog()});
  $('#vtitle').textContent=v?v.title:t('log_pick_title');
  $('#vmeta').textContent=v?t('meta',{날짜:day(v.started),상태:t(v.ended?'meta_end':'meta_open')}):'';
  $('#vfeed').innerHTML=v?withNames(v.players,()=>readerHTML(v)):`<p class="mnote lg-empty">${tH('log_empty')}</p>`;
  ['#exTxt','#exHtml','#copy','#withOoc'].forEach(q=>{const b=$(q);if(b)b.disabled=!v});
}

/* look */
const sysLight=()=>{const th=document.documentElement.dataset.theme;return th==='light'||(th!=='dark'&&matchMedia('(prefers-color-scheme: light)').matches)};
const siteNow=()=>{if(V.site!=='auto'&&!SITES.some(s=>s[0]===V.site))V.site='auto';
  return V.site==='auto'?(sysLight()?'day':'plum'):V.site};
/* 가끔만 쓰는 글꼴: 필요해진 순간 한 번만 불러옴 (한글 글꼴은 목록 파일만 수십 KB라 처음부터 다 부르지 않음) */
const FONTX={myeongjo:'Nanum+Myeongjo:wght@400;700',noto:'Noto+Serif+KR:wght@400;700',hahmlet:'Hahmlet:wght@400&text='+encodeURIComponent('0123456789·')},FONTON=new Set();
function needFont(k){if(FONTON.has(k))return;FONTON.add(k);const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+FONTX[k]+'&display=swap';document.head.appendChild(l)}
function applyLook(){
  if(V.fs==='Noto Serif KR'||V.fa==='Noto Serif KR')needFont('noto');
  document.documentElement.dataset.site=siteNow();
  ['#stage','#feed','#vfeed','#fpv'].forEach(s=>{$(s).dataset.card=V.card;$(s).dataset.paper=V.paper});
  document.documentElement.style.setProperty('--fs',`"${V.fs}"`);
  document.documentElement.style.setProperty('--fa',`"${V.fa}"`);
}
function renderLook(){
  const nowS=siteNow(),demo={id:'p0',name:t('preview_name'),nick:'',color:COLORS[0]};
  const tile=(k,n,cur)=>`<button class="tpick" data-site-pick="${k}" aria-pressed="${V.site===k}"><span class="tpv" data-site="${k}"><span class="tmini">${cardBack()}</span><span class="tmini">${charCard({...demo,id:'p'+(SITES.findIndex(x=>x[0]===k)%10)})}</span></span><span class="tnm">${tH(n)}${cur?tH('look_in_use'):''}</span></button>`;
  $('#sites').innerHTML=SITE_GROUPS.map(([g,ks])=>`<div class="tgroup"><span class="tglab">${tH(g)}</span><div class="tgrid">${ks.map(k=>{const s=SITES.find(x=>x[0]===k);return tile(k,s[1],nowS===k&&V.site!=='auto')}).join('')}</div></div>`).join('')
    +`<button class="tauto" data-site-pick="auto" aria-pressed="${V.site==='auto'}"><span>${tH('site_auto')}${tH('default_tag')}</span><small>${tH('site_auto_note')}</small></button>`;
  $('#papers').innerHTML=PAPERS.map(k=>`<button role="radio" data-paper-pick="${k}" aria-checked="${V.paper===k}" aria-pressed="${V.paper===k}">${tH('paper_'+k)}</button>`).join('');
  $('#skins').innerHTML=CARDS.map(([k,n])=>`<button role="radio" data-skin-pick="${k}" aria-checked="${V.card===k}" aria-pressed="${V.card===k}">${esc(n.replace(/^[A-Z] · /,''))}</button>`).join('');
  const o=v=>FONTS.map(([f,n])=>`<option value="${esc(f)}"${v===f?' selected':''}>${esc(n)}</option>`).join('');
  $('#fsSel').innerHTML=o(V.fs);$('#faSel').innerHTML=o(V.fa);
  $('#fpv').innerHTML=`<p class="fa">${tH('look_pv_act')}</p><p class="fs">${tH('look_pv_say')}</p>`;
}

function show(v){
  document.querySelectorAll('.view').forEach(x=>x.classList.toggle('on',x.id===v));
  document.body.classList.toggle('vw-write',v==='write');
  if(VIEW!==v&&v!=='play')scrollTo(0,0);VIEW=v;document.querySelectorAll('#tabs [data-v],#tabbar [data-tv]').forEach(b=>{if((b.dataset.v||b.dataset.tv)===v)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  moveUl();setHelp(false);headState();
  if(v==='log'||v==='admin')watchRooms();else if(v==='play'&&ROOM&&!ROOM.local)pauseRooms();   /* 방 목록이 필요한 화면에서만 받음 */
  document.documentElement.style.setProperty('--dh',(v==='play'?$('#drawer').offsetHeight:0)+'px');
  ({play:renderPlay,chars:renderChars,write:renderWrite,log:renderLog,look:renderLook,acct:renderAcct,admin:renderAdmin})[v]();
}

/* ===== 계정 ===== */
let ME=null,LOCAL_PROFILES=[],INVITES=[],gateMode='in',signingUp=false,unwatchProf=null,unwatchInv=null;
const freePid=()=>{for(let i=0;i<10;i++){if(!S.profiles.some(p=>p.id==='p'+i))return'p'+i}return null};
function errText(e){
  const c=(e&&e.code)||'';
  if(c==='auth/email-already-in-use')return t('g_err_taken');
  if(['auth/invalid-credential','auth/wrong-password','auth/user-not-found','auth/invalid-email','auth/invalid-login-credentials'].includes(c))return t('g_err_login');
  if(c==='auth/weak-password')return t('g_err_weak');
  if(c==='auth/too-many-requests')return t('g_err_many');
  if(c==='auth/network-request-failed'||c==='unavailable')return t('g_err_net');
  if(c==='room-code')return t('lb_err_nocode');
  if(c==='rate-repeat')return t('ooc_repeat');
  if(c==='room-full')return t('lb_err_full');
  if(c==='permission-denied'||c==='not-found')return t('g_err_perm');
  return t('g_err_other',{코드:c||String(e&&e.message||e)});
}
function lock(on){document.body.classList.toggle('locked',on)}
function setGate(mode,msg){
  gateMode=mode;{const gc=$('#gCard');if(gc&&!gc.firstChild)gc.innerHTML=`<span class="gcin">${cardBack(160)}</span>`}
  const up=mode==='up'||mode==='admin';
  $('#gateTabs').hidden=mode==='admin'||mode==='loading'||mode==='error';
  $('#gateForm').hidden=mode==='loading'||mode==='error';
  document.querySelectorAll('#gateTabs [data-g]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===(up?'up':'in')));
  $('#gPw2Row').hidden=!up;$('#gInvRow').hidden=mode!=='up';
  $('#gPw').autocomplete=up?'new-password':'current-password';
  $('#gSubmit').textContent=t(mode==='admin'?'g_make_admin':up?'g_signup':'g_signin');
  $('#gateMsg').textContent=msg||(mode==='admin'?t('g_first'):mode==='loading'?t('g_loading'):'');
  $('#gNote').textContent=mode==='admin'||mode==='up'?t('g_note_up'):mode==='in'?t('g_note_in'):'';
  $('#gErr').textContent='';
}
async function onUser(u){
  if(signingUp)return;
  if(unwatchProf){unwatchProf();unwatchProf=null}if(unwatchInv){unwatchInv();unwatchInv=null}
  if(unScen){unScen();unScen=null}roomsUid=null;pauseRooms();
  if(!u||!ME||u.uid!==ME.uid){const keep=V.curRoom;closeRoom();MYROOMS=[];if(u)V.curRoom=keep}
  if(!u){
    if(document.body.classList.contains('locked')&&gateMode!=='loading'&&gateMode!=='error')return;
    ME=null;lock(true);setGate('loading');
    try{setGate(await FBAPI.adminExists()?'in':'admin')}catch(e){setGate('in')}
    return}
  try{
    const info=await FBAPI.getUser(u.uid);
    if(!info){await FBAPI.signOut();setGate('in',t('g_err_half'));return}
    ME={uid:u.uid,id:info.id,admin:await FBAPI.isAdmin(u.uid)};
  }catch(e){setGate('error',errText(e));return}
  document.body.classList.toggle('is-admin',!!ME.admin);document.querySelectorAll('.anid').forEach(e=>e.textContent=ME.id);headState();
  unwatchProf=FBAPI.watchProfiles(ME.uid,list=>{
    S.profiles=list.sort((a,b)=>a.id.localeCompare(b.id)).map(p=>({id:p.id,name:p.name,nick:p.nick||'',color:p.color,img:p.img||''}));
    S.profiles.forEach(p=>PROFS.set(ME.uid+'/'+p.id,p));
    if(edit&&edit.id&&!prof(edit.id))edit=null;
    const on=document.querySelector('.view.on');if(on)show(on.id);
  });
  if(ME.admin)unwatchInv=FBAPI.watchInvites(list=>{INVITES=list;if($('#admin').classList.contains('on'))renderAdmin()});
  unScen=FBAPI.watchScenarios(list=>{SCENARIOS=list;const on=document.querySelector('.view.on');if(on&&on.id==='write'&&ED)ED.refresh();else if(on&&on.id==='play'&&!ROOM)renderLobby()});
  roomsUid=ME.uid;if(!V.curRoom)watchRooms();
  lock(false);
  if(ME.admin&&innerWidth>=900)(window.requestIdleCallback||(f=>setTimeout(f,1500)))(()=>loadEditor().catch(()=>{}));
  if(V.curRoom)openRoom(V.curRoom);else show('play');
}
async function gateSubmit(){
  const id=$('#gId').value.trim().toLowerCase(),pw=$('#gPw').value,up=gateMode==='up'||gateMode==='admin',err=$('#gErr');
  err.textContent='';
  if(!/^[a-z0-9_]{3,16}$/.test(id)){err.textContent=t('g_err_id');return}
  if(pw.length<6){err.textContent=t('g_err_weak');return}
  if(up&&pw!==$('#gPw2').value){err.textContent=t('g_err_pw2');return}
  const inv=gateMode==='admin'?'admin':$('#gInv').value.trim().toUpperCase();
  if(gateMode==='up'&&!/^[A-Z0-9]{8}$/.test(inv)){err.textContent=t('g_err_invfmt');return}
  $('#gSubmit').disabled=true;
  try{
    if(!up)await FBAPI.signIn(id,pw);
    else{
      if(await FBAPI.idTaken(id)){err.textContent=t('g_err_taken');$('#gSubmit').disabled=false;return}
      signingUp=true;
      try{const uid=await FBAPI.signUp(id,pw,inv);signingUp=false;await onUser({uid})}
      finally{signingUp=false}
    }
  }catch(e){err.textContent=errText(e)}
  $('#gSubmit').disabled=false;
}
function renderAcct(){
  if(!ME)return;$('#acctId').textContent=ME.id;$('#acctAv').textContent=(ME.id[0]||'·').toUpperCase();$('#acctSub').textContent=ME.admin?t('acct_admin'):'';$('#pwUser').value=ME.id;$('#pwErr').textContent='';
}
const newCode=()=>{const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',r=new Uint32Array(8);crypto.getRandomValues(r);return[...r].map(x=>A[x%A.length]).join('')};
let invDelArm=null;
async function renderAdmin(){
  if(!ME||!ME.admin)return;
  const box=$('#invList');
  if(!INVITES.length){box.innerHTML=`<p class="small iempty">${tH('inv_empty')}</p>`;return}
  const md=x=>{const d=new Date(x);return t('inv_md',{월:d.getMonth()+1,일:d.getDate()})};
  box.innerHTML=INVITES.map(v=>`<div class="itr${v.usedBy?' used':''}" role="row"><code role="cell">${esc(v.code)}</code><span role="cell" class="${v.note?'':'mute'}">${v.note?esc(v.note):tH('inv_nomemo')}</span><span role="cell" class="ist">${v.usedBy?tH('inv_st_used',{아이디:`<span data-uid="${esc(v.usedBy)}"></span>`})+(v.usedAt?`<small>${esc(day(v.usedAt))}</small>`:''):`<em>${tH('inv_st_open')}</em>`}</span><span role="cell" class="mute">${v.createdAt?esc(md(v.createdAt)):''}</span><span role="cell" class="iact">${v.usedBy?'':`<button class="lbcancel" data-copy="${esc(v.code)}">${tH('copy_code')}</button><button class="ilink" data-delinv="${esc(v.code)}">${tH(invDelArm===v.code?'del_confirm':'del')}</button>`}</span></div>`).join('');
  box.querySelectorAll('[data-uid]').forEach(async el=>{try{el.textContent=await FBAPI.userId(el.dataset.uid)||'?'}catch(e){el.textContent='?'}});
}

/* events */
/* 메뉴바: 탭 · 밑줄 · 계정 아이콘 · 나가기 */
let VIEW='play';
function moveUl(){const ul=$('#tabs .ul'),b=$('#tabs [aria-current=page]');if(!ul)return;
  if(!b||!b.offsetWidth){ul.style.width='0px';return}
  ul.style.width=Math.max(0,b.offsetWidth-28)+'px';ul.style.transform=`translateX(${b.offsetLeft+14}px)`;
  if(!ul.classList.contains('go'))requestAnimationFrame(()=>requestAnimationFrame(()=>ul.classList.add('go')))}
function headState(){const inRoom=!!ROOM&&VIEW==='play';
  $('#hOut').hidden=!inRoom;$('#hBar').hidden=!inRoom;document.body.classList.toggle('inroom',inRoom);
  document.body.classList.toggle('tabbar-on',!inRoom&&!document.body.classList.contains('locked'));
  let tt='';if(inRoom){try{tt=scen(ROOM.src).title||''}catch(e){}}
  $('#hScen').textContent=tt;$('#hScenH').hidden=!inRoom||!tt;if(!inRoom){$('#scenPop').hidden=true;$('#hScen').setAttribute('aria-expanded','false')}$('#hApp').classList.toggle('pc-only',inRoom&&!!tt);
  const id=(ME&&ME.id)||'';$('#hMeId').textContent=id;$('#hMeI').textContent=(id[0]||'·').toUpperCase();$('#hMe').setAttribute('aria-label',t('nav_me')+(id?' · '+id:''));
  if(VIEW==='acct')$('#hMe').setAttribute('aria-current','page');else $('#hMe').removeAttribute('aria-current')}
document.querySelectorAll('#tabs [data-v],#tabbar [data-tv]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.v||b.dataset.tv)));
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g)show(g.dataset.go)});
$('#hOut').addEventListener('click',()=>{closeRoom();show('play')});
$('#hScen').addEventListener('click',()=>{const p=$('#scenPop'),o=p.hidden;p.hidden=!o;$('#hScen').setAttribute('aria-expanded',String(o))});
addEventListener('resize',()=>moveUl());if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>moveUl());
document.addEventListener('click',e=>{if(!$('#help').hidden&&!e.target.closest('.helpwrap'))setHelp(false)});
/* 전체 내보내기(백업): 이 계정이 읽을 수 있는 것을 파일 하나로 · 다른 사람끼리만 한 방은 규칙상 읽을 수 없어 빠짐 */
$('#bkGo').addEventListener('click',async()=>{const b=$('#bkGo'),st=$('#bkSt');if(!ME)return;b.disabled=true;
  try{const rooms=(MYROOMS||[]).slice(),out=[],miss=[];
    for(let i=0;i<rooms.length;i++){const r=rooms[i];st.textContent=t('bk_busy',{수:i+1,전체:rooms.length});
      let log=null,ooc=null;try{log=await FBAPI.getLog(r.id)}catch(e){miss.push(r.id)}try{ooc=await FBAPI.getOoc(r.id)}catch(e){}
      out.push({...r,log:log||[],ooc:ooc||[]})}
    const data={kind:'yull-backup',v:1,at:new Date().toISOString(),account:ME.id||'',scenarios:SCENARIOS||[],profiles:S.profiles||[],rooms:out,invites:ME.admin?(INVITES||[]):[],missing:miss};
    saveFile(`율 테이블 백업 ${new Date().toLocaleDateString('sv')}.json`,JSON.stringify(data,null,1),'application/json');
    st.textContent=t(miss.length?'bk_done_miss':'bk_done',{방:out.length,시:(SCENARIOS||[]).length,캐:(S.profiles||[]).length,빠짐:miss.length})}
  catch(e){st.textContent='';toast(errText(e))}finally{b.disabled=false}});
$('#failCopy').addEventListener('click',async()=>{if(!LASTFAIL)return;const txt=JSON.stringify(LASTFAIL,null,1);try{await navigator.clipboard.writeText(txt);toast(t('fail_copied'))}catch(x){prompt(t('fail_copy_manual'),txt)}});
$('#failX').addEventListener('click',()=>{LASTFAIL=null;renderFailBar()});
/* 규칙 점검: 거절된 방 상태 전/후로 규칙 조각을 하나씩 서버에 물어봄 → 결과를 오류 정보에 붙임 */
$('#play').addEventListener('click',e=>{const r=e.target.closest('[data-ready]');if(r)toggleReady(r.dataset.ready);if(e.target.closest('#rollchk'))rollCheck();
  const o=e.target.closest('[data-opt]');if(o&&!o.disabled)pickOpt(+o.dataset.opt);
  const so=e.target.closest('[data-sopt]');if(so&&!so.disabled)pickSecret(+so.dataset.sopt);
  if(e.target.closest('[data-solo-next]'))soloNext();if(e.target.closest('[data-solo-roll]'))soloRoll();
  const sop=e.target.closest('[data-solo-opt]');if(sop&&!sop.disabled)soloPick(+sop.dataset.soloOpt);if(e.target.closest('#duelBtn'))duelRoll();

  const ls=e.target.closest('[data-lspk]');if(ls)setLocalSpeaker(ls.dataset.lspk);if(e.target.closest('#testEnd'))endTest();
  if(e.target.closest('#testTools')){testTools=!testTools;renderStage();return}
  if(e.target.closest('#ttJump')){testJump($('#ttScene').value);return}
  if(e.target.closest('#ttRestart')){testRestart();return}
  const sw=e.target.closest('[data-ttswap]');if(sw){const k=sw.dataset.ttswap;testSet(st=>{if(k==='roles'&&st.roles&&st.roles.A!=null)st.roles={A:st.roles.B,B:st.roles.A};if(k==='pos'&&st.pos)st.pos={...st.pos,g:st.pos.g==='A'?'B':'A'};return st});return}});
$('#play').addEventListener('change',e=>{if(!ROOM||!ROOM.local)return;const el=e.target;
  if(el.dataset.ttvar){const ps=scen(ROOM.src),d=(ps.vars||[]).find(x=>x.id===el.dataset.ttvar);if(!d)return;testSet(st=>{st.vars=YullEditor.varVals(ps.vars,st.vars);st.vars[d.id]=d.kind==='flag'?el.checked:Math.max(-99,Math.min(99,Math.round(Number(el.value))||0));return st})}
  if(el.dataset.ttih){const id=el.dataset.ttih;testSet(st=>{st.items=st.items||{};if(!el.value)delete st.items[id];else st.items[id]={h:el.value,n:(st.items[id]&&st.items[id].n)||1};return st})}
  if(el.dataset.ttin){const id=el.dataset.ttin;testSet(st=>{if(st.items&&st.items[id])st.items[id].n=Math.max(1,Math.min(99,Math.round(Number(el.value))||1));return st})}
  if(el.matches('[data-ttmute]')){const on=el.checked;testSet(st=>{if(on)st.mute=true;else delete st.mute;return st});return}
  if(el.dataset.ttclue){const c=el.dataset.ttclue;testSet(st=>{const s0=new Set(st.clues||[]);if(el.checked)s0.add(c);else s0.delete(c);st.clues=[...s0].slice(0,60);return st})}});
$('#duelPop').addEventListener('click',e=>{if(e.target.closest('#duelOk')||e.target===$('#duelPop')){clearTimeout(duelT);$('#duelPop').hidden=true}});
$('#lbCreate').addEventListener('click',createRoom);
$('#lbJoin').addEventListener('click',()=>openPop('join'));
$('#lbCode').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();openPop('join')}});
$('#lbRooms').addEventListener('click',e=>{const b=e.target.closest('[data-room]');if(b){openRoom(b.dataset.room);return}if(e.target.closest('#lbNew'))openPop('new')});
$('#lbPast').addEventListener('click',()=>show('log'));
$('#lbResGo').addEventListener('click',()=>{const r=resumeRoom();if(r)openRoom(r.id)});
$('#lbCode').addEventListener('input',()=>{const i=$('#lbCode');i.value=i.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);drawCells()});
$('#lbCode').addEventListener('focus',drawCells);$('#lbCode').addEventListener('blur',drawCells);
$('#lbCells').addEventListener('click',()=>$('#lbCode').focus());
$('#lbPop').addEventListener('click',e=>{if(e.target.closest('[data-pop-x]')){closePop();return}if(e.target.closest('[data-go]')){$('#lbPop').hidden=true;POP.kind=null;return}
  const c=e.target.closest('[data-pick-char]');if(c){POP.pid=c.dataset.pickChar;renderPop();return}
  if(e.target.closest('#lbJoinGo'))joinRoom()});
$('#lbPop').addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closePop()}});
$('#lbScen').addEventListener('change',renderPop);
$('#play').addEventListener('click',async e=>{
  if(e.target.closest('#leaveRoom')){closeRoom();renderPlay();return}
  const c=e.target.closest('[data-copycode]');if(c){try{await navigator.clipboard.writeText(c.dataset.copycode);toast(t('toast_copied'))}catch(x){toast(c.dataset.copycode)}}
});
$('#d20').addEventListener('click',freeRoll);
const syncDh=()=>{if(!$('#drawer').hidden)document.documentElement.style.setProperty('--dh',$('#drawer').offsetHeight+'px')};
if(window.ResizeObserver)new ResizeObserver(syncDh).observe($('#drawer'));
if(window.ResizeObserver)new ResizeObserver(()=>document.documentElement.style.setProperty('--hh',document.querySelector('header').offsetHeight+'px')).observe(document.querySelector('header'),{box:'border-box'});
$('#play').addEventListener('click',e=>{if(e.target.closest('#sumBtn'))setDrawer(!drawerOpen);
  if(e.target.closest('#bagBtn')||e.target.closest('[data-bag-open]')){bagOpen=e.target.closest('[data-bag-open]')?true:!bagOpen;renderStage();return}
  const bt=e.target.closest('[data-bagtab]');if(bt){bagTab=bt.dataset.bagtab;bagSel=null;renderStage();return}
  const bs=e.target.closest('[data-bagsel]');if(bs){bagSel=bagSel===bs.dataset.bagsel?null:bs.dataset.bagsel;renderStage();return}
  const bu=e.target.closest('[data-baguse]');if(bu){useItem(bu.dataset.baguse);return}
  const bg=e.target.closest('[data-baggive]');if(bg&&bagSel){giveItem(bagSel,bg.dataset.baggive);return}});
const drawerWatch=new ResizeObserver(()=>{const on=$('#play').classList.contains('on');document.documentElement.style.setProperty('--dh',(on?$('#drawer').offsetHeight:0)+'px')});drawerWatch.observe($('#drawer'));
const growMsg=()=>{const m=$('#msg');m.style.height='auto';m.style.height=Math.min(m.scrollHeight+2,160)+'px'};
$('#send').addEventListener('click',send);
$('#msg').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();send()}});
$('#msg').addEventListener('input',e=>{growMsg();typInput('ic',e.target.value);$('#pv').innerHTML=segs(e.target.value).map(g=>`<p class="${g.k}">${esc(g.text)}</p>`).join('')});
function oocPush(){const d=Math.max(0,Math.min(380,(innerWidth-780)/2));document.documentElement.style.setProperty('--push',d+'px')}
function setOoc(open){const o=$('#ooc');oocPush();
  if(open){o.hidden=false;$('#oocBtn').setAttribute('aria-expanded','true');renderOoc();requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.add('ooc-open')));$('#oocIn').focus()}
  else{document.body.classList.remove('ooc-open');const done=()=>{if(!document.body.classList.contains('ooc-open')){o.hidden=true;renderDot()}};if(reduce()||matchMedia('(max-width:720px)').matches)done();else setTimeout(done,360);$('#oocBtn').setAttribute('aria-expanded','false');$('#oocBtn').focus()}}
addEventListener('resize',oocPush);
$('#oocBtn').addEventListener('click',()=>setOoc($('#ooc').hidden||!document.body.classList.contains('ooc-open')));
function setHelp(open){$('#help').hidden=!open;$('#helpBtn').setAttribute('aria-expanded',open)}
$('#helpBtn').addEventListener('click',()=>setHelp($('#help').hidden));
$('#helpClose').addEventListener('click',()=>{setHelp(false);$('#helpBtn').focus()});
$('#help').addEventListener('keydown',e=>{if(e.key==='Escape'){setHelp(false);$('#helpBtn').focus()}});
$('#oocClose').addEventListener('click',()=>setOoc(false));
$('#oocSend').addEventListener('click',sendOoc);
$('#oocIn').addEventListener('input',e=>typInput('ooc',e.target.value));
$('#msg').addEventListener('blur',()=>{if(TYPME.ch==='ic')typStop()});$('#oocIn').addEventListener('blur',()=>{if(TYPME.ch==='ooc')typStop()});
$('#oocIn').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();sendOoc()}});

$('#plist').addEventListener('click',e=>{if(e.target.closest('[data-new]')){if(S.profiles.length>=10)return;editNew();delP=false;renderChars();$('#pname').focus();return}const b=e.target.closest('[data-pid]');if(!b)return;const p=prof(b.dataset.pid);if(p){edit={...p};delP=false;renderChars()}});
$('#pname').addEventListener('input',e=>{edit.name=e.target.value;renderChars()});
$('#pnick').addEventListener('input',e=>{edit.nick=e.target.value});
$('#pcol').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){edit.color=b.dataset.c;renderChars()}});
$('#pimg').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  let src;try{src=await loadImg(f)}catch(err){toast(t('toast_photo'));return}
  const r=await cropPhoto(src,null);if(!r){URL.revokeObjectURL(src.url);return}
  if(PHOTO)URL.revokeObjectURL(PHOTO.src.url);PHOTO={src,pos:r.pos,for:edit.id};edit.img=r.img;renderChars()});
$('#pimgadj').addEventListener('click',async()=>{if(!PHOTO||PHOTO.for!==edit.id)return;const r=await cropPhoto(PHOTO.src,PHOTO.pos);if(r){PHOTO.pos=r.pos;edit.img=r.img;renderChars()}});
$('#pimgdel').addEventListener('click',()=>{edit.img='';if(PHOTO){URL.revokeObjectURL(PHOTO.src.url);PHOTO=null}renderChars()});
$('#psave').addEventListener('click',async()=>{
  const name=edit.name.trim();if(!name){toast(t('toast_name'));return}
  const data={name,nick:(edit.nick||'').trim(),color:edit.color,img:okImg(edit.img)};
  if(!ME){toast(t('g_err_net'));return}
  const pid=edit.id||freePid();if(!pid){toast(t('toast_max'));return}
  $('#psave').disabled=true;
  try{await FBAPI.saveProfile(ME.uid,pid,data);if(PHOTO&&PHOTO.for===edit.id)PHOTO.for=pid;edit={...data,id:pid};toast(t('toast_saved'))}
  catch(e){toast(errText(e))}
  $('#psave').disabled=false;renderChars();
});
$('#pdel').addEventListener('click',async()=>{
  if(!edit.id||!ME)return;if(S.profiles.length<=1){toast(t('toast_min'));return}
  if(!delP){delP=true;renderChars();return}
  delP=false;
  try{await FBAPI.deleteProfile(ME.uid,edit.id);edit=null}catch(e){toast(errText(e))}
  renderChars();
});
$('#pimport').addEventListener('click',async()=>{
  if(!ME)return;const list=LOCAL_PROFILES.slice(0,10);$('#pimport').disabled=true;
  try{for(let i=0;i<list.length;i++){const p=list[i];await FBAPI.saveProfile(ME.uid,'p'+i,{name:String(p.name||'').slice(0,20)||'?',nick:String(p.nick||'').slice(0,8),color:p.color||COLORS[i%6],img:okImg(p.img)})}LOCAL_PROFILES=[];toast(t('toast_saved'))}
  catch(e){toast(errText(e))}
  $('#pimport').disabled=false;renderChars();
});

$('#gateTabs').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b)setGate(b.dataset.g)});
$('#gateForm').addEventListener('submit',e=>{e.preventDefault();gateSubmit()});
$('#logout').addEventListener('click',()=>FBAPI.signOut());
$('#pwForm').addEventListener('submit',async e=>{
  e.preventDefault();const o=$('#pwOld').value,n=$('#pwNew').value,err=$('#pwErr');err.textContent='';
  if(n.length<6){err.textContent=t('g_err_weak');return}if(n!==$('#pwNew2').value){err.textContent=t('g_err_pw2');return}
  try{await FBAPI.changePassword(ME.id,o,n);['#pwOld','#pwNew','#pwNew2'].forEach(s=>$(s).value='');toast(t('pw_done'))}catch(x){err.textContent=errText(x)}
});
$('#invForm').addEventListener('submit',async e=>{
  e.preventDefault();if(!ME||!ME.admin)return;
  try{await FBAPI.createInvite(newCode(),$('#invNote').value.trim().slice(0,40));$('#invNote').value=''}catch(x){toast(errText(x))}
});
$('#invList').addEventListener('click',async e=>{
  const c=e.target.closest('[data-copy]'),d=e.target.closest('[data-delinv]');
  if(c){try{await navigator.clipboard.writeText(c.dataset.copy);toast(t('toast_copied'))}catch(x){toast(c.dataset.copy)}}
  if(d){const code=d.dataset.delinv;if(invDelArm!==code){invDelArm=code;renderAdmin();return}invDelArm=null;try{await FBAPI.deleteInvite(code)}catch(x){toast(errText(x))}}
});

$('#list').addEventListener('click',async e=>{
  const o=e.target.closest('[data-open]'),d=e.target.closest('[data-del]');
  if(o){V.logView=o.dataset.open;saveV();delArm=null;renderLog()}
  if(d){const id=d.dataset.del;if(delArm!==id){delArm=id;renderLog();return}
    delArm=null;try{await FBAPI.hideRoom(id,ME.uid);if(ROOM&&ROOM.id===id)closeRoom()}catch(x){toast(errText(x))}}
});
$('#exTxt').addEventListener('click',async()=>{const v=await viewedSession();if(v)saveFile(fname(v,'txt'),plain(v,$('#withOoc').checked),'text/plain')});
$('#exHtml').addEventListener('click',async()=>{const v=await viewedSession();if(v)saveFile(fname(v,'html'),htmlDoc(v,$('#withOoc').checked),'text/html')});
$('#copy').addEventListener('click',async()=>{
  const v=await viewedSession();if(!v)return;const txt=plain(v,$('#withOoc').checked);
  const fb=()=>{const a=$('#fallback');a.value=txt;a.style.display='block';a.select()};
  try{navigator.clipboard.writeText(txt).then(()=>toast(t('toast_copied')),fb)}catch(e){fb()}
});

$('#skins').addEventListener('click',e=>{const b=e.target.closest('[data-skin-pick]');if(b){V.card=b.dataset.skinPick;saveV();applyLook();renderLook()}});
$('#papers').addEventListener('click',e=>{const b=e.target.closest('[data-paper-pick]');if(b){V.paper=b.dataset.paperPick;saveV();applyLook();renderLook();if(ROOM&&$('#play').classList.contains('on'))renderFeed()}});
$('#sites').addEventListener('click',e=>{const b=e.target.closest('[data-site-pick]');if(b){V.site=b.dataset.sitePick;saveV();applyLook();renderLook()}});
$('#fsSel').addEventListener('change',e=>{V.fs=e.target.value;saveV();applyLook();renderLook()});
$('#faSel').addEventListener('change',e=>{V.fa=e.target.value;saveV();applyLook();renderLook()});

matchMedia('(prefers-color-scheme: light)').addEventListener?.('change',()=>{if(V.site==='auto')applyLook()});
const themeWatch=new MutationObserver(()=>{if(V.site==='auto')applyLook()});themeWatch.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
applyText();

S=S&&typeof S==='object'?S:{};
LOCAL_PROFILES=(Array.isArray(S.profiles)?S.profiles:[]).filter(p=>p&&p.name&&!/^p[0-9]$/.test(p.id));
S={profiles:[],slots:{}};
applyLook();
lock(true);setGate('loading');
const fbStart=()=>{if(!window.FBAPI)return;if(FBAPI.error){setGate('error',t('g_err_load',{내용:FBAPI.error}));return}FBAPI.onAuth(onUser)};
if(window.FBAPI)fbStart();else window.addEventListener('fb-ready',fbStart,{once:true});
}
