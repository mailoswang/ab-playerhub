const PAGE=document.documentElement.dataset.part||'', A=n=>`/c2s1/assets/${/\./.test(n)?n:n+'.jpg'}`, ic=n=>`<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
const big=(en,zh,c='dark')=>`<div class="sp-big ${c}"><b>${en}</b><span><em>${zh}</em><small>GUNGNIR · C2S1</small></span></div>`;
const cgv=c=>`<div class="v-cg ${c}"><img src="${A('pad')}" alt="" loading="lazy"><video data-vid src="/images/c2s1-gungnir-art.mp4" muted loop playsinline preload="none"></video></div>`;
const bgs=l=>`<div class="v-bg" aria-hidden="true">${l.map((n,i)=>n==='cg'?cgv(i?'':'on'):`<img src="${A(n)}" alt="" loading="lazy" class="${i?'':'on'}">`).join('')}</div>`;
const S=[
  {en:'STAR CITY',t:'岡格尼爾－星城',p:D.map.p,i:'cg'},
  {en:'MAP TOUR',t:'導覽影片',vt:'全新地圖岡格尼爾搶先看',i:'pad',film:'/images/20261217-gungnir-map-preview.mp4',poster:'/c2s1/assets/map-tour.webp'},
  {en:'MAP LAYOUT',t:'地點與平面圖',i:'pad',spots:1,plan:1},
  {en:'ENTRY',t:'進入條件',i:'corridor',entry:1},
  {en:'ACCESS CARD',t:D.map.k[0][0],p:D.map.k[0][1],i:'control',pic:'access-notice',zoom:1,alt:'遊戲內「岡格尼爾行動說明」：特遣會獲得「黑色行動」平板；擊敗本地守軍並拾取權限卡，以提升權限等級；利用權限功能可以進入頂層LCC區域；更多權限能力透過「黑色行動」平板檢視並使用'},
  {en:'FIRST RUN',t:D.map.k[1][0],p:D.map.k[1][1],i:'lobby'},
  {en:'BOSS',t:'首領 維克多',p:D.boss.p,i:'redroom',info:[['首領出現地點','星城頂層']],fig:'viktor-cut.webp'}];
const REWARDS=[
  ['20261215-230543-ZH-TW-01','鐵塔聯合銀行：每週可用 600,000 柯恩幣兌換 180 張裝扮券','鐵塔聯合銀行','全新造型。柯恩幣就能換。'],
  ['20261215-230547-02-ZH-TW','賽季手冊回歸：進階手冊與豪華手冊獎勵','賽季手冊回歸','更輕鬆，更多獎勵。'],
  ['20261215-230552-03-ZH-TW','全新柯恩幣優惠：不限購、每週與每月禮包','全新柯恩幣優惠','花得更少，獲得更多柯恩幣，最高優惠 87%'],
  ['c2s1-reward-victor','維克多·烏斯季諾夫免費領取：前往「回收商」邁爾斯領取','維克多·烏斯季諾夫','免費領取。前往「回收商」邁爾斯領取。'],
  ['c2s1-reward-points','首次儲值雙倍點券：1 月 11 日起，60、300、680、1280、3280、6480 各檔位首次儲值可獲得雙倍點券，每檔位限一次','首次儲值雙倍點券','1 月 11 日起全面開放。每檔位限一次，所有新舊特遣皆可參加。'],
];
const rwImg=f=>`/images/${f}.webp`;
const MORE=[{0:'Arena Breakout｜求生',go:'survival'},{0:'新賽季福利',go:'rewards'},...[NOTES.move,...NOTES.more].map(m=>[m.t,m.md,m.sub,m.film])];
const DOC=NOTES.modeDoc;
const MODE_LOGO={'Arena Breakout｜求生':'/c2s1/assets/mode-survival-logo.webp'};
const MEDALS=Array.from({length:8},(_,i)=>`<img src="/c2s1/assets/medal-${i+1}.webp" alt="" width="264" height="352" loading="lazy">`).join('');
const M=D.modes.map(m=>({medals:m[0]==='排位賽',logo:MODE_LOGO[m[0]],en:m[1],t:m[0],p:DOC[m[0]]?DOC[m[0]].p||DOC[m[0]].sub:m[2],doc:!!DOC[m[0]],cond:DOC[m[0]]?.cond}));
const ENTRY=[['行動區',0,150000,0],['封鎖區',50000,0,8000],['強化封鎖區',120000,0,20000],['發射區禁區',400000,0,50000]], ENTRY_MAX=480000;
const num=n=>n.toLocaleString('en-US');
const entry=()=>`<div class="v-ent"><div class="eh" aria-hidden="true"><span>帶入裝備價值</span><span>入場消耗</span><small>單位：柯恩幣</small></div><ul>${ENTRY.map(([n,a,b,c])=>`<li><b class="en-n">${n}</b><span class="en-bar${b?' to':''}" aria-hidden="true" style="--a:${(a/ENTRY_MAX*100).toFixed(1)}%;--b:${((b||ENTRY_MAX)/ENTRY_MAX*100).toFixed(1)}%"><i></i></span><span class="en-v"><span class="sr">帶入裝備價值 </span><b>${num(a||b)}</b> ${a?'以上':'以下'}</span><span class="en-c">${c?`<span class="lb">入場消耗 </span><b>${num(c)}</b>`:'<span aria-hidden="true">—</span>'}</span></li>`).join('')}</ul></div>`;
const SPOTS=[['wire','重要資源點','重要資源點位：任務中心（一級資源區，保險 X5）；鑰匙房：會議室、圓桌會議室、車控室、三軸訓練室'],['mission','任務中心','任務中心（一級資源區）',[0,'任務中心']],['lift','電梯間A','電梯間A（星城頂層）',[1,'電梯間A']],['carctl','車控室','車控室（鑰匙房）',[3,'車站控制室']],['meeting','會議室','會議室（鑰匙房）',[2,'組裝控制中心']],['round','圓桌會議室','圓桌會議室（鑰匙房）',[2,'行政區']],['triaxis','三軸訓練室','三軸訓練室（鑰匙房）',[2,'訓練中心']],['hall','正門大廳','正門大廳（紀念長廊）',[3,'正門大廳']],['launch','移動發射台','移動發射台（總裝設施）',[2,'總裝廠房']],['prep','整備區','整備區（訓練中心）',[2,'訓練中心']],['stairs','中轉樓梯','中轉樓梯（中轉塔）',[3,'中轉大廳']],['corridor','過渡走廊','過渡走廊（測試區）',[3,'過渡走廊',707,814]],['lowbay','低跨區','低跨區（測試區）',[3,'測試區']],['silent','消音室','消音室（測試區）',[3,'消音室']],['waiting','候車廳','候車廳（星城車站）',[4,'候車廳']],['platform','月台','月台（星城車站）',[4,'月台']],['pool','訓練池','訓練池（訓練中心）',[2,'訓練中心']],['gforce','抗負荷室','抗負荷室（訓練中心）',[3,'離心機室']]];
const spotImg=s=>`<img src="/c2s1/assets/places/${s[0]}.webp" alt="${s[2]}">`;
const WIRE={mission:[925,466,590,122],meeting:[117,638,344,102],triaxis:[1386,622,442,95],round:[361,773,440,101],carctl:[1297,778,340,99]};
const wireHot=()=>Object.entries(WIRE).map(([n,[x,y,w,h]])=>`<button type="button" data-to="${SPOTS.findIndex(s=>s[0]===n)}" aria-label="看${SPOTS.find(s=>s[0]===n)[1]}的圖片" style="left:${(x/19.2).toFixed(2)}%;top:${(y/10.8).toFixed(2)}%;width:${(w/19.2).toFixed(2)}%;height:${(h/10.8).toFixed(2)}%"></button>`).join('');
const spots=()=>`<div class="spt-w"><div class="spt-bar"><button type="button" class="spt-tg" data-rs aria-pressed="true">查看重要資源點</button><button type="button" class="spt-tg" data-pl>查看物資點位</button></div><div class="spt" role="group" aria-label="地點介紹"><div class="spt-im"><div class="spt-pic" aria-live="polite"></div><div class="spt-hot">${wireHot()}</div></div><div class="spt-ft"><div class="spt-th"></div><div class="nrw-ctl"><button type="button" data-step="-1" aria-label="上一個地點">${ic('arrow')}</button><button type="button" data-step="1" aria-label="下一個地點">${ic('arrow')}</button></div></div><div class="spt-map"></div></div><div class="spt-pl" hidden>${Plan.html()}</div></div>`;
const filmBox=s=>`<div class="v-plan-img"><video src="${s.film}" poster="${s.poster}" preload="none" playsinline aria-label="${s.vt}"></video><button type="button" aria-label="播放影片：${s.vt}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button></div>`;
const cond=a=>{ const it=([k,v])=>`<span><i>${k}</i><b>${v}</b></span>`, c=a.filter(x=>x[1].includes('柯恩幣')), o=a.filter(x=>!c.includes(x)); return `<span class="v-cond v-fee">${c.length?`<span class="fee"><img src="${A('koen.webp')}" width="192" height="192" alt="">${c.map(it).join('')}</span>`:''}${o.map(it).join('')}</span>`; };
const info=s=>s.info?`<div class="v-cond">${s.info.map(([k,v])=>`<span><i>${k}</i><b>${v}</b></span>`).join('')}</div>`:'';
const tx=(s,c='')=>s.fig?`<div class="v-tx v-man ${c}"><span class="en">${s.en}</span><h3>${s.t}</h3><p>${s.p}</p>${info(s)}</div>`:s.film?`<div class="v-tx v-plan v-tour ${c}"><span class="en">${s.en}</span><h3>${s.vt}</h3>${filmBox(s)}</div>`:s.spots?`<div class="v-tx v-plan ${c}"><span class="en">${s.en}</span><h3>${s.t}</h3>${spots()}</div>`:s.entry?`<div class="v-tx v-entry ${c}"><span class="en">${s.en}</span><h3>${s.t}</h3>${entry()}</div>`:s.plan?`<div class="v-tx v-plan ${c}"><span class="en">${s.en}</span><h3>${s.t}</h3>${Plan.html()}</div>`:s.pic?`<div class="v-tx v-plan v-boss ${s.zoom?'v-note':''} ${c}"><span class="en">${s.en}</span><h3>${s.t}</h3>${s.zoom?`<a class="v-plan-img" href="${A(s.pic)}" target="_blank" rel="noopener">`:'<div class="v-plan-img">'}<img src="${A(s.pic)}" alt="${s.alt||s.t}">${s.zoom?'</a>':'</div>'}${s.p?`<p>${s.p}</p>`:''}${info(s)}</div>`:`<div class="v-tx ${c}"><span class="en">${s.en}</span>${s.logo?`<img class="v-logo" src="${s.logo}" alt="">`:''}<h3>${s.t}</h3><p>${s.p}</p>${s.cond?.length?cond(s.cond):''}${s.medals?`<span class="v-medals" role="img" aria-label="八枚排位勳章，由低到高">${MEDALS}</span>`:''}${s.doc?`<span class="v-go">查看完整介紹 ${ic('arrow')}</span>`:''}</div>`;
const steps=l=>`<div class="v-steps">${l.map((s,i)=>tx(s,i?'':'on')).join('')}</div>`;

const kv='<div class="sp-media has"><img src="/c2s1/assets/hero.webp" fetchpriority="high" alt="" style="object-position:50% 36%"><video id="kv" src="/images/20261213-gungnir-trailer.mp4" muted loop playsinline preload="none" style="object-position:50% 36%"></video></div>';
const flip=n=>`<span class="vl-flip" role="img" aria-label="${n}">${[...String(n).padStart(2,'0')].map((x,i)=>`<svg viewBox="0 0 60 92" aria-hidden="true"><mask id="fm${i}"><path fill="#fff" d="M0 0H60V92H0z"/><circle cx="30" cy="7.6" r="3.4"/><path d="M0 45.2H60V46.8H0z"/><circle cx="0" cy="46" r="3"/><circle cx="60" cy="46" r="3"/></mask><g mask="url(#fm${i})"><rect class="c" width="60" height="92" rx="4"/><text class="g" x="30" y="84">${x}</text></g></svg>`).join('')}</span>`;
const hero=`<div class="page-hero sp v-full">${kv}
  <div class="wrap"><h1 id="c2s1Title" aria-label="C2S1 岡格尼爾 正式服新賽季"><span class="tl-lock"><span class="tl-main"><img class="tl-img" fetchpriority="high" src="/c2s1/assets/logo.webp" width="1382" height="527" alt=""></span></span></h1><div class="v-left"><span class="vl-l">新賽季還有</span><span class="vl-n" data-left></span><span class="vl-d"><b data-start></b>登場</span></div></div></div>`;

const feat=(id,en,zh)=>`<li><button type="button" data-go="${id}"><span class="fg" aria-hidden="true"><i class="up-ic"></i></span><span class="fi"><i class="up-ic"></i></span><span class="fe">${en}</span><span class="fl">${zh}</span><span class="fa">${ic('arrow')}</span></button></li>`;
const upd=`<div class="sp-upd" id="update"><div class="sp-upd-bg" aria-hidden="true" data-drift="-.6">GUNGNIR</div><div class="wrap">${big('UPDATE','新賽季更新重點','')}
  <ul class="sp-feat-list">${feat('map','NEW MAP','新地圖 岡格尼爾')}${feat('modes','NEW MODES','新賽季 新模式')}${feat('guns','NEW WEAPONS','新槍械')}</ul>
  <p class="v-lab">其他更新</p><ol class="sp-upd-list">${MORE.map((m,i)=>`<li class="c1rv" style="--d:${i%3}"><button type="button" ${m.go?`data-go="${m.go}"`:`data-more="${i}" aria-haspopup="dialog"`}><span>${m[0]}</span></button></li>`).join('')}</ol></div></div>`;

const figIn=(s,alt='')=>`<i class="f-d"></i><i class="f-l"></i><i class="f-f"></i><img src="${A(s.fig)}" width="832" height="1238" alt="${alt}" loading="lazy"><i class="f-f f-2"></i>`;
const mpin=()=>`<div class="v-pin" style="height:${S.length*90+60}vh"><div class="in">${bgs(S.map(s=>s.i))}${S.filter(s=>s.fig).map(s=>`<div class="v-fig">${figIn(s)}</div>`).join('')}<div class="wrap">${big('NEW MAP','新地圖 岡格尼爾')}</div><div class="wrap v-row">${steps(S)}<div class="v-list">${S.map((s,i)=>`<button type="button" class="${i?'':'on'}">${s.t}</button>`).join('')}</div></div></div></div>`;
const tri='<svg class="gi" aria-hidden="true"><use href="#i-side"/></svg>';
const NOTICE=[['戰術行動中，特遣會獲得<b>「黑色行動」平板</b>',460,382,230],['擊敗本地守軍並<b>拾取權限卡</b>，<i>以提升權限等級</i>',998,210,280],['利用權限功能，可以進入<b>頂層LCC區域</b>',378,736,260],['更多權限能力透過<i>「黑色行動」平板</i>檢視並使用',1007,748,320]];
const crop=(x,y,w)=>{ const W=1600,H=1143,h=w*6/13; return `background-size:${(W/w*100).toFixed(1)}% auto;background-position:${(x/(W-w)*100).toFixed(2)}% ${(y/(H-h)*100).toFixed(2)}%`; };
const mbody=s=>s.fig?`<div class="m-fig">${figIn(s,s.t)}</div><div><p>${s.p}</p>${info(s)}</div>`:s.film?`<div class="v-tour on">${filmBox(s)}</div>`:s.spots?spots():s.entry?entry():s.plan?Plan.html():s.zoom?`<ol class="m-st">${NOTICE.map(([t,...c])=>`<li><a href="${A(s.pic)}" target="_blank" rel="noopener" aria-label="開啟行動須知原圖" style="background-image:url(${A(s.pic)});${crop(...c)}"></a><span>${t}</span></li>`).join('')}</ol>`:s.pic?`<img class="m-pic" src="${A(s.pic)}" alt="${s.t}">${s.p?`<p>${s.p}</p>`:''}${info(s)}`:`<p>${s.p}</p>`;
const mmap=()=>`<div class="m-map"><div class="m-stage">${bgs(S.map(s=>s.i))}</div><div class="m-flow"><div class="wrap">${big('NEW MAP','新地圖 岡格尼爾')}</div><div class="wrap m-acc">${S.map((s,i)=>`<section class="${s.fig?'m-man ':''}${i?'':'on'}"><h3><button type="button" aria-expanded="${!i}"><span>${s.t}</span>${tri}</button></h3><div class="bd"><div><div>${mbody(s)}</div></div></div></section>`).join('')}</div></div></div>`;
const maps=()=>`<div id="map">${mpin()}${mmap()}</div>`;

const GUN_IMG={'QJY201':'/c2s1/assets/guns/qjy201.webp','LSG-12':'/c2s1/assets/guns/lsg-12.webp','AA12':'/c2s1/assets/guns/aa12.webp','P50A':'/c2s1/assets/guns/p50a.webp'};
const GUN_PAGE={'QJY201':'/c2s1/guns/qjy201/','LSG-12':'/c2s1/guns/lsg-12/','AA12':'/c2s1/guns/aa12/','P50A':'/c2s1/guns/p50a/'};
const MODE_IMG={'發射區禁區':'/c2s1/assets/liftoff.jpg','Arena Breakout｜求生':'/c2s1/assets/mode-survival.webp','暗區：封鎖線':'/c2s1/assets/mode-blockade.webp','灣區：夜幕突擊':'/c2s1/assets/mode-night.webp','電視台：弱光行動':'/c2s1/assets/mode-tv.webp','死鬥：近身戰':'/c2s1/assets/mode-deathmatch.webp','排位賽':'/c2s1/assets/mode-ranked.webp'};

const panels=`<div class="v-pan">${M.map((m,i)=>`<button type="button" class="${i?'':'on'}" aria-expanded="${!i}">${MODE_IMG[m.t]?`<div class="v-bg"><img src="${MODE_IMG[m.t]}" alt="" loading="lazy"></div>`:'<div class="v-bg v-ph"><span>Coming Soon…</span></div>'}<span class="nm">${m.t}</span>${tx(m)}</button>`).join('')}</div>`;
const drift='<div class="c1-drift" aria-hidden="true"><span data-drift="-1">GUNGNIR PROJECT ／ CHAPTER 2 SEASON 1 ／ GUNGNIR PROJECT ／ CHAPTER 2 SEASON 1 ／</span><span data-drift="1">STAR CITY ／ LAUNCH ZONE ／ STAR CITY ／ LAUNCH ZONE ／ STAR CITY ／</span></div>';
const modes=`<div class="band sp-mode" id="modes">${drift}<div class="wrap">${big('NEW MODES','新賽季 新模式')}${panels}<div class="n-modes c1rv"><h3>${NOTES.modes.t}</h3><div class="md">${MD.render(NOTES.modes.md)}</div></div></div></div>`;

const SV_KEY='Arena Breakout｜求生', SV_DIR='/c2s1/assets/survival/';
const SV={play:[
  ['避難所','前往【避難所】接取任務',901,360],['打造避難所','升級打造專屬【避難所】',1363,241],['前線修繕','前線修繕，探索更多區域',622,360],['招募隊友','使用麻醉手槍招募隊友',922,360],['擴充戰力','擴充我們的戰力',1072,256],
  ['變異體與進化者','對付變異體和進化者',1246,241],['ZIS3 野戰砲','全新PVE實驗品道具：ZIS3野戰砲加入',1137,360],['砲兵觀察員手台','全新PVE實驗品道具：「清掃者」砲兵觀察員手台加入',1522,290],['自動哨戒機槍','全新PVE實驗品道具：自動哨戒機槍加入',982,307],['不可能的任務','完成不可能的任務',1222,256]],
 boss:[['攻城錘','前線要塞BOSS \\ 軍械庫','20:34:45','21℃ 少雲',1.15],['最後的車組','農場BOSS \\ 斷橋','18:15:01','20℃ 中雨',1.15],['提豐','灣區BOSS \\ 展覽館','22:16:11','22℃ 多雲',1.55],['鼴鼠・維克多','星城・岡格尼爾BOSS','16:35:29','24℃ 晴',1]]};
const svBg=(k,i)=>{ const a=SV[k][i]; return `<img src="${SV_DIR}bg-${k}-${i+1}.webp" alt=""${k==='boss'?` style="filter:brightness(${a[4]})"`:''}>`; };
const svTx=(k,i)=>{ const a=SV[k][i]; return k==='play'?`<img class="sv-w" src="${SV_DIR}tx-play-${i+1}.webp" width="${a[2]}" height="${a[3]}" style="--n:${a[2]}" alt="${a[1]}">`:`<div class="sv-b"><b>${a[0]}</b><span>${a[1]}</span><i><span>${a[2]}</span><span>${a[3]}</span></i></div>`; };
const survival=`<section class="sv" id="survival" aria-labelledby="svT"><div class="wrap sv-in">
  <div class="sv-hd"><h2 id="svT"><img src="${MODE_LOGO[SV_KEY]}" width="714" height="160" alt="Arena Breakout｜求生"></h2><p class="sv-sub">${DOC[SV_KEY].sub}</p><div class="sv-md">${MD.render(DOC[SV_KEY].md)}</div></div>
  <div class="sv-tab">${[['play','玩法介紹'],['boss','區域首領']].map(([k,t],i)=>`<button type="button" data-sv="${k}" aria-pressed="${!i}">${t}</button>`).join('')}</div>
  <div class="sv-bg" aria-hidden="true"></div><div class="sv-tx" aria-live="polite"></div>
  <div class="sv-ft"><div class="sv-th"></div><div class="nrw-ctl"><button type="button" data-step="-1" aria-label="上一張">${ic('arrow')}</button><button type="button" data-step="1" aria-label="下一張">${ic('arrow')}</button></div></div></div></section>`;

const dl=l=>`<dl>${l.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const arms=()=>`<div class="n-arms">${[['子彈',dl(NOTES.ammo)],['配件',`<ul class="n-two">${NOTES.parts.map(x=>`<li>${x}</li>`).join('')}</ul>`],...(NOTES.rename?[['槍械更名',`<ul class="n-two n-ren">${NOTES.rename.map(([a,b])=>`<li><span>${a}</span>${ic('arrow')}<b>${b}</b></li>`).join('')}</ul>`]]:[]),['註',dl(NOTES.mat)]].map(([t,h])=>`<details class="c1rv"><summary><h3>${t}</h3>${tri}</summary><div class="bd">${h}</div></details>`).join('')}</div>`;
const GUN_W={'P50A':'78%'};
const gunImg=n=>GUN_IMG[n]?`<div class="w-img"><img src="${GUN_IMG[n]}" alt="${n}" loading="lazy"></div>`:`<div class="w-img wait">Coming Soon…</div>`;
let SITE=window.SITE_DATA||{};
if(/[?&]preview\b/.test(location.search)) try{ SITE=JSON.parse(localStorage.getItem('compass-preview'))||SITE; }catch{}
const MAIN=SITE.c2s1main||{}, esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const url=u=>{ u=String(u??'').trim(); return !u||u==='#'?'':/^(https?:\/\/|mailto:|\/(?!\/))/i.test(u)?u:/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(u)?'':'/'+u; };
const FILMS=(MAIN.videos||[]).filter(v=>(v.from?Date.now()>=Date.parse(v.from):!v.hide)&&v.title&&url(v.src)).map(v=>({t:esc(v.title),p:esc(v.text),li:String(v.points||'').split('\n').map(x=>x.trim()).filter(Boolean).map(esc),src:url(v.src),pic:url(v.pic),wide:v.ratio==='16:9'}));
const FILM_KEY={loot:'focus-loot',guns:'focus-weapons',vehicles:'focus-vehicles'}, filmAt=k=>FILMS.findIndex(f=>f.src.includes(FILM_KEY[k])), filmUrl=k=>'/c2s1/#video-'+k;
const gunTx=g=>`<div class="w-tx"><b>${g[0]}</b><span class="w-tag">${g[1]}</span><p>${g[2]}</p></div>`;
const gunBg=g=>`<span class="w-bg" aria-hidden="true">${g[0]}</span>`;
const guns=`<div class="band sp-nt w-band" id="guns"><span class="sp-scene" aria-hidden="true"><i></i></span><div class="wrap">${big('NEW WEAPONS','新槍械')}
  ${D.guns.slice(0,2).map((g,i)=>{ const u=GUN_PAGE[g[0]], v=PAGE||filmAt('guns')>=0, b=(u?`<a class="w-go" href="${u}" aria-label="查看 ${g[0]} 槍枝資料">查看槍枝資料 ${ic('arrow')}</a>`:'')+(v?`<a class="w-go w-vid" href="${filmUrl('guns')}" data-film="guns" aria-label="查看 ${g[0]} 槍枝影片">查看槍枝影片</a>`:''); return `<article class="w-row ${i?'flip':''} c1rv">${gunBg(g)}${gunTx(g).replace(/<\/div>$/,b?`<div class="w-btns">${b}</div></div>`:'</div>')}${gunImg(g[0])}${u?`<a class="w-hit" href="${u}" tabindex="-1" aria-hidden="true"></a>`:''}</article>`; }).join('')}
  <div class="w-pair">${D.guns.slice(2).map((g,i)=>{ const u=GUN_PAGE[g[0]], t=u?'a':'article'; return `<${t} ${u?`href="${u}"`:''} class="c1rv" style="--d:${i};--w:${GUN_W[g[0]]||'100%'}"><div class="w-fig">${gunBg(g)}${gunImg(g[0])}</div>${u?gunTx(g).replace(/<\/div>$/,`<span class="w-go">查看槍枝資料 ${ic('arrow')}</span></div>`):gunTx(g)}</${t}>`; }).join('')}</div>${arms()}</div></div>`;

const filmTx=f=>`<h3${f.t[0]==='【'?' class="hang"':''}>${f.t.replace(/([a-z]) (?=\d)/gi,'$1&nbsp;')}</h3>${f.p?f.p.split('\n').filter(x=>x.trim()).map(x=>`<p>${x}</p>`).join(''):''}${f.li?.length?`<ul>${f.li.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}`;
const film=()=>`<div class="n-film"><div class="n-play c1rv"><video id="fv" preload="none" playsinline></video><button type="button" id="fvb"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button></div>
  <div class="n-ftx c1rv" style="--d:1"><div id="ftx" aria-live="polite"></div>
  ${FILMS.length>1?`<div class="n-flist" role="group" aria-label="影片清單">${FILMS.map(f=>`<button type="button">${f.t}</button>`).join('')}</div>`:''}</div></div>`;
const endAt=o=>{ const m=String(o.end||'').match(/^(\d{4})-(\d\d)-(\d\d)(?:T(\d\d:\d\d))?/); return m?Date.parse(`${m[1]}-${m[2]}-${m[3]}T${m[4]||'23:59'}:00+08:00`):Infinity; };
const ended=o=>o.endMark===true&&Date.now()>endAt(o);
const POSTS=(MAIN.posts||[]).filter(p=>p.title||p.img).sort((a,b)=>ended(a)-ended(b)), GUIDES=(MAIN.guides||[]).filter(g=>url(g.img)), POST_N=6;
const pImgs=p=>[p.img,...[2,3,4,5,6,7,8].map(n=>p['img'+n])].map(url).filter(Boolean);
const car=l=>`<div class="car-track">${l.map(x=>`<img src="${esc(x)}" alt="" loading="lazy" draggable="false">`).join('')}</div><span class="car-btn prev" data-car="-1" aria-hidden="true" hidden><svg class="gi l" aria-hidden="true"><use href="#i-arrow"/></svg></span><span class="car-btn next" data-car="1" aria-hidden="true"><svg class="gi" aria-hidden="true"><use href="#i-arrow"/></svg></span><span class="car-dots" aria-hidden="true">${l.map((_,k)=>`<i${k?'':' class="on"'}></i>`).join('')}</span><span class="car-n" aria-hidden="true"><b>1</b> / ${l.length}</span>`;
const post=(p,i)=>{ const l=pImgs(p), to=url(p.url), act=p.action==='image'&&(url(p.zoom)||l.length)?'image':p.action==='none'||p.action==='image'||!to?'none':'link', end=ended(p), cta=act==='none'?'':p.cta??'READ';
  const at=`class="card c1rv${act==='none'?' static':''}${end?' ended':''}" style="--d:${i%3}"${i<POST_N?'':' hidden'}`;
  const inner=`<div class="thumb${p.ratio==='4:5'?' r45':''}${l.length>1?' car':l.length?'':' v-slot'}">${l.length>1?car(l):l.length?`<img src="${esc(l[0])}" alt="" loading="lazy">`:''}${end?'<span class="end">已結束</span>':''}</div><div class="body"><h3><span>${esc(p.title)}</span></h3>${p.sub?`<p>${esc(p.sub)}</p>`:''}<div class="meta"><span>${esc(p.date)}</span>${cta?`<i>${esc(cta)} <svg class="gi" aria-hidden="true"><use href="#i-arrow"/></svg></i>`:''}</div></div>`;
  return act==='image'?`<button type="button" ${at} data-post="${i}" aria-label="放大圖片：${esc(p.title)}">${inner}</button>`:act==='none'?`<article ${at}>${inner}</article>`:`<a ${at} href="${esc(to)}"${/^https?:/i.test(to)?' target="_blank" rel="noopener noreferrer"':''}>${inner}</a>`; };
const posts=()=>`<div class="cards">${POSTS.map(post).join('')}</div>${POSTS.length>POST_N?'<div class="loadmore"><button type="button" class="btn" id="morePosts">查看更多</button></div>':''}`;
const guides=()=>`<div class="cards${GUIDES.every(g=>g.ratio!=='16:9')?' v-kit':''}">${GUIDES.map((g,i)=>`<button type="button" class="card c1rv" style="--d:${i%3}" data-guide="${i}" aria-label="放大圖片${g.caption?'：'+esc(g.caption):` ${i+1}`}"><div class="thumb" style="aspect-ratio:${{'16:9':'16/9','1:1':'1'}[g.ratio]||'4/5'}"><img src="${esc(url(g.img))}" alt="" loading="lazy"></div>${g.caption?`<div class="body"><h3><span>${esc(g.caption)}</span></h3></div>`:''}</button>`).join('')}</div>`;
const LB=`<dialog id="lb" aria-label="圖片檢視"><div class="lb-bar"><span id="lbCount"></span><button type="button" id="lbPrev" aria-label="上一張"><svg class="gi l" aria-hidden="true"><use href="#i-arrow"/></svg></button><button type="button" id="lbNext" aria-label="下一張"><svg class="gi" aria-hidden="true"><use href="#i-arrow"/></svg></button><button type="button" id="lbClose" aria-label="關閉"><svg class="gi" aria-hidden="true"><use href="#i-x"/></svg></button></div><div class="lb-body" id="lbBody"><img id="lbImg" alt=""><p class="lb-cap" id="lbCap"></p></div></dialog>`;
const SHOW={guide:GUIDES.length>0,video:FILMS.length>0,posts:POSTS.length>0};
const rewards=`<div class="band nrw-band" id="rewards"><div class="wrap">${big('NEW REWARDS','新福利')}<div class="nrw" role="group" aria-roledescription="輪播" aria-label="新福利"><div class="nrw-track">${REWARDS.map(([f,a],i)=>`<button type="button" data-rw="${i}" aria-label="放大圖片：${a}"><img src="${rwImg(f)}" alt="${a}" width="1600" height="900" draggable="false"${i?' loading="lazy"':''}></button>`).join('')}</div>
  <div class="nrw-ft"><div class="nrw-tx" aria-live="polite"></div><div class="nrw-ctl"${REWARDS.length<2?' hidden':''}><button type="button" data-step="-1" aria-label="上一張">${ic('arrow')}</button><span class="nrw-dots">${REWARDS.map((x,i)=>`<button type="button" data-to="${i}" aria-label="第 ${i+1} 張：${x[2]}"></button>`).join('')}</span><button type="button" data-step="1" aria-label="下一張">${ic('arrow')}</button></div></div></div></div></div>`;
const rest=`${SHOW.guide?`<div class="band sp-help" id="guide"><span class="sp-scene" aria-hidden="true"><i></i></span><div class="wrap">${big('SEASON GUIDE','新賽季懶人包')}${guides()}</div></div>`:''}
${SHOW.video?`<div class="band sp-fb" id="video"><span class="sp-scene" aria-hidden="true"><i></i></span><div class="wrap">${big('SPOTLIGHTS','聚焦新賽季')}${film()}</div></div>`:''}
${SHOW.posts?`<div class="band alt sp-brief" id="posts"><span class="sp-scene" aria-hidden="true"><i></i></span><span class="sp-brief-mark" aria-hidden="true"></span><div class="wrap">${big('BRIEFING','新賽季相關貼文')}${posts()}</div></div>`:''}${LB}`;

const HOME='/c2s1/';
const PARTS=[['map','新地圖','NEW MAP'],['modes','新模式','NEW MODES'],['guns','新槍械','NEW WEAPONS']];
const NAV=PAGE?PARTS:[['update','更新重點','UPDATE'],['map','新地圖','NEW MAP'],['modes','新模式','NEW MODES'],['survival','暗區求生','SURVIVAL'],['guns','新槍械','NEW WEAPONS'],['rewards','新福利','NEW REWARDS'],['guide','懶人包','SEASON GUIDE'],['video','聚焦新賽季','SPOTLIGHTS'],['posts','貼文','BRIEFING']].filter(n=>SHOW[n[0]]!==false);
const dock=`<div class="c1-prog" aria-hidden="true"><i></i></div><div class="c1-dock"><button type="button" class="c1-trailer c1-navbtn" id="nb" aria-expanded="false" aria-controls="nv"><i class="c1t-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path class="m1" d="M5 8h2.4M9.2 8H19"/><path class="m2" d="M5 12h2.4M9.2 12H19"/><path class="m3" d="M5 16h2.4M9.2 16H19"/></svg></i><span>選單</span></button></div>
<nav class="c1-nav" id="nv" aria-label="頁面導航" hidden style="left:clamp(14px,2vw,28px);bottom:80px"><div class="c1n-in"><div class="c1n-kick"><span>NAVIGATION</span><i></i><span>GUNGNIR · C2S1</span></div><ol class="c1n-list">${NAV.map((n,i)=>`<li style="--n:${i}"><a href="${PAGE?`/c2s1/${n[0]}/`:'#'+n[0]}"${PAGE===n[0]?' aria-current="page"':''}><em></em><b>${n[1]}</b><small>${n[2]}</small></a></li>`).join('')}</ol><div class="c1n-foot" style="--n:${NAV.length}"><a class="c1n-home" href="${PAGE?HOME:'/'}">${ic('arrow')}<span><b>${PAGE?'回新賽季首頁':'回首頁'}</b><small>${PAGE?'C2S1 岡格尼爾':'暗區指南針首頁'}</small></span></a></div></div></nav>
<dialog id="pop" aria-labelledby="popTitle"><div class="pop-card"><button type="button" class="pop-x" aria-label="關閉"><svg class="gi" aria-hidden="true"><use href="#i-x"/></svg></button><div class="pop-in"><h3 id="popTitle"></h3><p></p><div class="md" hidden></div></div></div></dialog>`;
const partEnd=()=>`<nav class="v-end" aria-label="相關頁面"><div class="wrap"><a href="${HOME}" class="back">${ic('arrow')}回新賽季首頁</a>${PARTS.filter(n=>n[0]!==PAGE).map(n=>`<a href="/c2s1/${n[0]}/"${PARTS[PARTS.findIndex(p=>p[0]===PAGE)+1]===n?' class="next"':''}><small>${n[2]}</small>${n[1]}${ic('arrow')}</a>`).join('')}</div></nav>`;
const THANKS=[['特別感謝導師夥伴','White of Sky','協助校對內容與提供地圖素材']];
const thanks=`<div class="ft-t"><div class="wrap"><h2>致謝名單</h2><p>${THANKS.map(([a,n,b])=>`<span>${a} <b>${n}</b></span> <span>${b}</span>`).join('<br>')}</p></div></div>`;
const body=PAGE?`<h1 class="sr">${{map:'C2S1 新地圖 岡格尼爾－星城',modes:'C2S1 新賽季 新模式',guns:'C2S1 新槍械'}[PAGE]}</h1>${{map:maps,modes:()=>modes+survival,guns:()=>guns}[PAGE]()}${partEnd()}`:hero+upd+maps()+modes+survival+guns+rewards+rest;
document.querySelector('body>footer').insertAdjacentHTML('beforebegin',`${dock}<main data-page="c2s1" class="on">${body}</main>`);
document.querySelector('body>footer').insertAdjacentHTML('afterbegin',thanks);
{ const f=document.querySelector('body>footer'), d=document.querySelector('.c1-dock'); if(d) new IntersectionObserver(([e])=>{ d.style.translate=e.isIntersecting&&getComputedStyle(d).position==='fixed'?`0 ${-f.offsetHeight}px`:''; },{threshold:.15}).observe(f); }

$$('[data-start]').forEach(e=>e.textContent=START_LABEL);
let shown; const left=()=>{ const n=SEASON_START?Math.max(0,Math.ceil((new Date(SEASON_START)-Date.now())/864e5)):'00'; if(n===shown) return; shown=n;
  $('.v-left').classList.toggle('end',n===0); $('[data-left]').innerHTML=n===0?'新賽季已登場':flip(n)+'天'; }; if(!PAGE){ left(); setInterval(left,60000); }
const go=id=>{ history.replaceState(null,'','#'+id); $('#'+id).scrollIntoView({behavior:REDUCED?'auto':'smooth'}); };
$$('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
const pop=$('#pop'), show=m=>{ const doc=m.length>2; $('#popTitle').textContent=m[0]; pop.classList.toggle('doc',doc);
  $('.pop-in>p',pop).textContent=doc?m[2]:m[1]; $('.pop-in>p',pop).hidden=doc&&!m[2]; $('.pop-in>.md',pop).innerHTML=doc?MD.render(m[1]):''; $('.pop-in>.md',pop).hidden=!doc; $('.pop-film',pop)?.remove(); if(m[3]&&filmAt(m[3][0])>=0) $('.pop-in>.md',pop).insertAdjacentHTML('afterend',`<a class="btn pop-film" href="${filmUrl(m[3][0])}" data-film="${m[3][0]}">${m[3][1]}</a>`); $$('.md a:has(img)',pop).forEach(a=>{ a.target='_blank'; a.rel='noopener'; }); if(!pop.open){ history.pushState({pop:1},''); pop.showModal(); } $('.pop-in>.md',pop).scrollTop=0; };
const goFilm=(k,now)=>{ const i=filmAt(k); if(!$('#fv')) return; if(i>=0) pickFilm(i); const f=()=>{ history.replaceState(null,'','#video'); $('.n-play').scrollIntoView({block:'center',behavior:now||REDUCED?'instant':'smooth'}); $('#fvb').focus({preventScroll:true}); };
  if(pop.open){ addEventListener('popstate',()=>setTimeout(f),{once:true}); pop.close(); } else f(); };
document.addEventListener('click',e=>{ const b=e.target.closest('[data-film]'); if(b&&$('#fv')&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){ e.preventDefault(); goFilm(b.dataset.film); } });
$$('[data-more]').forEach(b=>b.onclick=()=>show(MORE[b.dataset.more]));
pop.onclick=e=>{ if(e.target===pop||e.target.closest('.pop-x')) pop.close(); };
if(history.state?.pop) history.replaceState(null,'');
addEventListener('popstate',()=>{ if(pop.open&&!history.state?.pop) pop.close(); });
pop.addEventListener('close',()=>{ if(history.state?.pop) history.back(); });
if($('.v-plan')) Plan.init();
const nb=$('#nb'),nv=$('#nv'), nav=o=>{ nb.setAttribute('aria-expanded',o); if(o){ nv.hidden=false; nv.offsetWidth; nv.classList.add('open'); } else { nv.classList.remove('open'); setTimeout(()=>{ if(!nv.classList.contains('open')) nv.hidden=true; },300); } };
nb.onclick=()=>nav(nv.hidden); if(!PAGE) $$('.c1n-list a',nv).forEach(a=>a.onclick=e=>{ e.preventDefault(); nav(false); go(a.hash.slice(1)); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!nv.hidden){ nav(false); nb.focus(); } }); document.addEventListener('pointerdown',e=>{ if(!nv.hidden&&!e.target.closest('#nv,#nb')) nav(false); });
const narrow=matchMedia('(max-width:860px)');
let moving=[];
const inset=e=>parseFloat((getComputedStyle(e).clipPath.match(/inset\(([^)]*)\)/)?.[1].split(' ')||[])[2])||0;
const swap=(x,l,on)=>{ if(!narrow.matches) return on();
  const root=document.documentElement, all=[...l]; for(let e=l[0].parentElement;e&&e.parentElement&&e.tagName!=='MAIN';e=e.parentElement) all.push(...[...e.parentElement.children].filter(s=>s!==e));
  const bg=e=>$('.v-bg',e), top=e=>e.getBoundingClientRect().top, seen=e=>bg(e).getBoundingClientRect().height-inset(e)-inset(bg(e));
  const y0=top(x), t0=all.map(top), h0=l.map(seen);
  moving.forEach(a=>a.cancel()); moving=[]; l.forEach(e=>e.style.overflow=''); root.style.overflowAnchor='none';
  on(); const h1=l.map(e=>e.offsetHeight), to=Math.max(12,Math.min(y0,innerHeight-x.offsetHeight-12)); scrollBy({top:top(x)-to,behavior:'instant'});
  requestAnimationFrame(()=>requestAnimationFrame(()=>root.style.overflowAnchor=''));
  if(REDUCED||!x.animate) return;
  const opt={duration:480,easing:'cubic-bezier(.2,.7,.2,1)'}, go=(e,...a)=>moving.push(e.animate(a,opt));
  all.map((e,i)=>[e,t0[i],e.getBoundingClientRect()]).forEach(([e,a,r])=>{ const d=a-r.top; if(Math.abs(d)<.5||!r.height||Math.min(a,r.top)>innerHeight||Math.max(a,r.top)+r.height+600<0) return; go(e,{transform:`translateY(${d}px)`},{transform:'none'}); });
  l.forEach((e,i)=>{ const d=h1[i]-h0[i]; if(d>.5) go(e,{clipPath:`inset(0 0 ${d}px 0)`},{clipPath:'inset(0 0 0 0)'});
    else if(d<-.5){ e.style.overflow='visible'; go(bg(e),{bottom:`${d}px`,clipPath:'inset(0 0 0 0)'},{bottom:`${d}px`,clipPath:`inset(0 0 ${-d}px 0)`}); moving.at(-1).onfinish=()=>e.style.overflow=''; } }); };
$$('.v-pan button').forEach((x,i,l)=>x.onclick=()=>{ const d=DOC[M[i].t]; if(d&&x.classList.contains('on')) return M[i].t===SV_KEY?go('survival'):show([M[i].t,d.md,d.sub]); swap(x,l,()=>l.forEach(y=>{ y.classList.toggle('on',y===x); y.setAttribute('aria-expanded',y===x); })); });
const sv=$('.sv');
if(sv){ const B=$('.sv-bg',sv), X=$('.sv-tx',sv), H=$('.sv-th',sv), [pr,ne]=$$('[data-step]',sv), T=$$('[data-sv]',sv); let k='play', c=-1, tm;
  const next=f=>requestAnimationFrame(()=>requestAnimationFrame(f));
  const at=i=>{ const n=SV[k].length; i=clamp(i,0,n-1); if(i===c) return; c=i; const L=[...H.children], b=L[c]; L.forEach((e,j)=>e.setAttribute('aria-pressed',j===c));
    H.scrollTo({left:b.offsetLeft-(H.clientWidth-b.offsetWidth)/2,behavior:REDUCED?'instant':'smooth'}); pr.disabled=!c; ne.disabled=c===n-1;
    X.classList.remove('in'); clearTimeout(tm); B.insertAdjacentHTML('beforeend',svBg(k,c)); const im=B.lastElementChild, old=[...B.children].slice(0,-1), kk=k, cc=c;
    LOAD.wait(B,im.decode());
    im.decode().catch(()=>{}).then(()=>{ if(!im.isConnected) return; next(()=>im.classList.add('on')); setTimeout(()=>old.forEach(e=>e.remove()),900);
      if(kk===k&&cc===c) tm=setTimeout(()=>{ X.innerHTML=svTx(k,c); next(()=>X.classList.add('in')); },old.length&&!REDUCED?260:0); });
    [c-1,c+1].forEach(j=>{ if(SV[k][j]) new Image().src=`${SV_DIR}bg-${k}-${j+1}.webp`; }); };
  const set=v=>{ k=v; c=-1; T.forEach(e=>e.setAttribute('aria-pressed',e.dataset.sv===k)); H.className='sv-th '+k; H.innerHTML=SV[k].map((a,i)=>`<button type="button"><img src="${SV_DIR}th-${k}-${i+1}.webp" width="360" height="203" alt=""><span>${a[0]}</span></button>`).join(''); at(0); };
  sv.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.sv){ if(b.dataset.sv!==k) set(b.dataset.sv); } else if(b.dataset.step) at(c+ +b.dataset.step); else at([...H.children].indexOf(b)); });
  sv.addEventListener('keydown',e=>{ if(e.key==='ArrowRight') at(c+1); if(e.key==='ArrowLeft') at(c-1); });
  let x=0,y=0; const st=$('.sv-in',sv); st.addEventListener('touchstart',e=>{ x=e.touches[0].clientX; y=e.touches[0].clientY; },{passive:true});
  st.addEventListener('touchend',e=>{ if(e.target.closest('.sv-th')) return; const m=e.changedTouches[0].clientX-x; if(Math.abs(m)>44&&Math.abs(m)>1.5*Math.abs(e.changedTouches[0].clientY-y)) at(c+(m<0?1:-1)); });
  new IntersectionObserver((l,o)=>{ if(l.some(e=>e.isIntersecting)){ o.disconnect(); set(k); } },{rootMargin:'100% 0px'}).observe(sv); }
const plView=(w,v)=>{ const g=$('.spt',w), P=$('[data-plan]',w).plan, on=!$('.spt-pl',w).hidden; if(on===v) return; if(v){ g.hidden=true; $('.spt-pl',w).hidden=false; if(g.map) P.set(g.map.get(),P.get()[1]); } else { $('.spt-pl',w).hidden=true; g.hidden=false; g.map?.floor(P.get()[0]); } $('[data-pl]',w).textContent=v?'返回地點圖片':'查看物資點位'; $('[data-rs]',w).setAttribute('aria-pressed',!v&&!$('.spt-hot',w).hidden); };
$$('.spt-w').forEach(w=>{ $('[data-pl]',w).onclick=()=>plView(w,$('.spt-pl',w).hidden); $('[data-rs]',w).onclick=()=>{ plView(w,false); $('.spt',w).at?.(0); }; });
$$('.spt').forEach(g=>{ const B=$('.spt-im',g), I=$('.spt-pic',g), hot=$('.spt-hot',g), rs=$('[data-rs]',g.parentNode), H=$('.spt-th',g), [pr,ne]=$$('[data-step]',g), n=SPOTS.length; let c=-1, x=0, y=0, map;
  const at=i=>{ i=clamp(i,0,n-1); if(i===c) return; c=i; const L=[...H.children], b=L[c]; L.forEach((e,j)=>e.setAttribute('aria-pressed',j===c)); pr.disabled=!c; ne.disabled=c===n-1; map.on(c); hot.hidden=SPOTS[c][0]!=='wire'; rs.setAttribute('aria-pressed',!hot.hidden);
    H.scrollTo({left:b.offsetLeft-(H.clientWidth-b.offsetWidth)/2,behavior:REDUCED?'instant':'smooth'});
    I.insertAdjacentHTML('beforeend',spotImg(SPOTS[c])); const im=I.lastElementChild, old=[...I.children].slice(0,-1);
    LOAD.wait(B,im.decode());
    im.decode().catch(()=>{}).then(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{ im.classList.add('on'); setTimeout(()=>old.forEach(e=>e.remove()),600); })));
    [c-1,c+1].forEach(j=>{ if(SPOTS[j]) new Image().src=`/c2s1/assets/places/${SPOTS[j][0]}.webp`; }); };
  g.at=i=>{ if(map) at(i); }; hot.addEventListener('click',e=>{ const b=e.target.closest('button'); if(b) g.at(+b.dataset.to); });
  g.addEventListener('click',e=>{ const b=e.target.closest('.spt-ft button'); if(b) at(b.dataset.step?c+ +b.dataset.step:[...H.children].indexOf(b)); });
  g.addEventListener('keydown',e=>{ if(e.key==='ArrowRight') at(c+1); if(e.key==='ArrowLeft') at(c-1); });
  B.addEventListener('touchstart',e=>{ x=e.touches[0].clientX; y=e.touches[0].clientY; },{passive:true});
  B.addEventListener('touchend',e=>{ const m=e.changedTouches[0].clientX-x; if(Math.abs(m)>44&&Math.abs(m)>1.5*Math.abs(e.changedTouches[0].clientY-y)) at(c+(m<0?1:-1)); });
  new IntersectionObserver((l,o)=>{ if(l.some(e=>e.isIntersecting)){ o.disconnect(); H.innerHTML=SPOTS.map(s=>`<button type="button" aria-pressed="false"><img src="/c2s1/assets/places/th-${s[0]}.webp" width="240" height="135" alt=""><span>${s[1]}</span></button>`).join(''); map=g.map=Plan.mini($('.spt-map',g),SPOTS,i=>{ at(i); const t=B.getBoundingClientRect().top; if(t<0) scrollBy({top:t-12,behavior:REDUCED?'auto':'smooth'}); }); at(0); } },{rootMargin:'60% 0px'}).observe(g); });
const io=new IntersectionObserver(l=>l.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('c1in'); io.unobserve(e.target); } }),{threshold:.1}); $$('.c1rv,.sp-big').forEach(e=>io.observe(e));
$$('[data-vid],#kv').forEach(v=>v.addEventListener('playing',()=>v.classList.add('live')));
$$('[data-vid]').forEach(v=>{ v.muted=true; if(!REDUCED) LOAD.ready.then(()=>new IntersectionObserver(l=>l[0].isIntersecting?v.play().catch(()=>{}):v.pause(),{rootMargin:'100% 0px'}).observe(v)); });
if(!PAGE&&!REDUCED){ const kvv=$('#kv'); kvv.muted=true;
LOAD.ready.then(()=>new IntersectionObserver(l=>{ if(l[0].isIntersecting) kvv.play().catch(()=>{}); else kvv.pause(); }).observe(kvv)); }

const lb=$('#lb');
if(lb){ const body=$('#lbBody'), im=$('#lbImg'), pv=$('#lbPrev'), nx=$('#lbNext'); let L=[],n=0;
  const at=i=>{ if(!L[i]) return; n=i; body.classList.remove('full'); body.scrollTop=0; im.src=L[i].img; im.alt=L[i].alt||L[i].cap||`圖片 ${i+1}`; LOAD.wait(body,im.decode()); $('#lbCap').textContent=L[i].cap||''; $('#lbCount').textContent=`${i+1} / ${L.length}`; pv.disabled=!i; nx.disabled=i===L.length-1; pv.hidden=nx.hidden=L.length<2; };
  const open=(l,i)=>{ L=l; at(i); history.pushState({pop:1},''); lb.showModal(); };
  pv.onclick=()=>at(n-1); nx.onclick=()=>at(n+1); $('#lbClose').onclick=()=>lb.close(); im.onclick=()=>body.classList.toggle('full'); body.onclick=e=>{ if(e.target===body) lb.close(); };
  lb.addEventListener('keydown',e=>{ if(e.key==='ArrowLeft') at(n-1); if(e.key==='ArrowRight') at(n+1); });
  addEventListener('popstate',()=>{ if(lb.open&&!history.state?.pop) lb.close(); }); lb.addEventListener('close',()=>{ if(history.state?.pop) history.back(); });
  const rw=$('.nrw'); if(rw){ const tr=$('.nrw-track',rw), B=$$('[data-rw]',tr), D=$$('[data-to]',rw), [pr,ne]=$$('[data-step]',rw), tx=$('.nrw-tx',rw); let c=-1, drag=null, moved=false;
    const pos=i=>Math.min(B[i].offsetLeft-B[0].offsetLeft,tr.scrollWidth-tr.clientWidth);
    const set=i=>{ if(i===c) return; c=i; const x=REWARDS[i]; tx.innerHTML=`<div><h3>${x[2]}</h3><p>${x[3]}</p></div>`; B.forEach((b,k)=>{ b.classList.toggle('on',k===i); b.setAttribute('aria-label',(k===i?'放大圖片：':'切換到：')+REWARDS[k][1]); }); D.forEach((d,k)=>k===i?d.setAttribute('aria-current','true'):d.removeAttribute('aria-current')); pr.disabled=!i; ne.disabled=i===B.length-1; };
    const to=i=>{ if(B[i]) tr.scrollTo({left:pos(i),behavior:REDUCED?'instant':'smooth'}); };
    const near=()=>B.map((_,i)=>Math.abs(pos(i)-tr.scrollLeft)).reduce((m,v,i,a)=>v<a[m]?i:m,0);
    tr.addEventListener('scroll',()=>set(near()),{passive:true}); new ResizeObserver(()=>{ if(c>0) tr.scrollTo({left:pos(c),behavior:'instant'}); }).observe(tr); set(0);
    rw.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b||moved) return; const d=b.dataset; if(d.step) to(c+ +d.step); else if(d.to) to(+d.to); else if(+d.rw!==c) to(+d.rw); else open(REWARDS.map(([f,a])=>({img:rwImg(f),alt:a})),c); });
    tr.addEventListener('pointerdown',e=>{ moved=false; if(e.pointerType==='mouse'&&!e.button) drag={x:e.clientX,l:tr.scrollLeft,c}; });
    addEventListener('pointermove',e=>{ if(!drag) return; const d=e.clientX-drag.x; if(!moved&&Math.abs(d)<6) return; moved=true; tr.classList.add('drag'); tr.scrollLeft=drag.l-d; });
    const up=e=>{ if(!drag) return; const d=e.clientX-drag.x, o=drag.c; drag=null; if(!moved) return; to(Math.max(0,Math.min(B.length-1,Math.abs(d)>60?o+(d<0?1:-1):o))); setTimeout(()=>{ moved=false; },0); setTimeout(()=>tr.classList.remove('drag'),500); };
    addEventListener('pointerup',up); addEventListener('pointercancel',up); }
  $('#guide')?.addEventListener('click',e=>{ const b=e.target.closest('[data-guide]'); if(b) open(GUIDES.map(g=>({img:url(g.img),cap:g.caption})),+b.dataset.guide); });
  const box=$('#posts');
  if(box){ box.addEventListener('click',e=>{ const c=e.target.closest('[data-car]'); if(c){ e.preventDefault(); const t=$('.car-track',c.parentElement); t.scrollBy({left:t.clientWidth*c.dataset.car,behavior:REDUCED?'auto':'smooth'}); return; }
    const b=e.target.closest('[data-post]'); if(!b) return; const p=POSTS[b.dataset.post], z=url(p.zoom), t=$('.car-track',b), l=z?[z]:pImgs(p); open(l.map(img=>({img,cap:p.title})),!z&&t?Math.round(t.scrollLeft/Math.max(1,t.clientWidth)):0); });
  box.addEventListener('scroll',e=>{ const t=e.target; if(!t.classList?.contains('car-track')) return; const th=t.parentElement, k=Math.round(t.scrollLeft/Math.max(1,t.clientWidth)); $$('.car-dots i',th).forEach((d,j)=>d.classList.toggle('on',j===k)); $('.car-n b',th).textContent=k+1; $('.prev',th).hidden=k<=0; $('.next',th).hidden=k>=t.children.length-1; },true);
  const more=$('#morePosts'); if(more) more.onclick=()=>{ const h=$$('.card[hidden]',box); h.slice(0,POST_N).forEach(c=>c.hidden=false); more.parentElement.hidden=h.length<=POST_N; h[0].focus(); }; }
}

const fv=$('#fv'), fvb=$('#fvb'); let pickFilm=()=>{};
if(fv){ const fl=$$('.n-flist button'), play=LOAD.video(fv,fvb);
  const pick=i=>{ const f=FILMS[i]; fv.pause(); fv.poster=f.pic; fv.preload=f.pic?'none':'metadata'; fv.src=f.src; fv.setAttribute('aria-label',f.t); fvb.setAttribute('aria-label','播放影片：'+f.t); $('#ftx').innerHTML=filmTx(f); $('.n-film').classList.toggle('wide',!!f.wide); fl.forEach((b,k)=>{ b.classList.toggle('on',k===i); b.setAttribute('aria-pressed',k===i); }); };
  fv.onplay=fv.onpause=()=>document.documentElement.classList.toggle('film-on',!fv.paused); fvb.onclick=play; pickFilm=i=>{ pick(i); fv.controls=false; fvb.hidden=false; }; pick(0);
  fl.forEach((b,i)=>b.onclick=()=>{ if(!b.classList.contains('on')) pick(i); play(); const r=fv.getBoundingClientRect(); if(r.top<0||r.bottom>innerHeight) fv.scrollIntoView({block:'center',behavior:REDUCED?'auto':'smooth'}); });
  new IntersectionObserver(l=>{ if(!l[0].isIntersecting) fv.pause(); }).observe(fv); }

const tvs=$$('.v-tour video'), filmOn=()=>document.documentElement.classList.toggle('film-on',[fv,...tvs].some(v=>v&&!v.paused));
tvs.forEach(tv=>{ tv.nextElementSibling.onclick=LOAD.video(tv,tv.nextElementSibling);
  tv.onplay=()=>{ if(fv) fv.pause(); filmOn(); }; tv.onpause=filmOn; });
if(fv&&tvs.length){ fv.onplay=()=>{ tvs.forEach(v=>v.pause()); filmOn(); }; fv.onpause=filmOn; }
const tourOff=()=>tvs.forEach(tv=>{ if(tv.paused||document.fullscreenElement||tv.webkitDisplayingFullscreen) return; const r=tv.getBoundingClientRect(); if(!tv.closest('.v-tour').classList.contains('on')||r.bottom<=0||r.top>innerHeight) tv.pause(); });
const pin=$('.v-pin'), wide=matchMedia('(min-width:861px)');
let seg=-1, aim=-1, aimT=0;
const toSeg=(i,now)=>{ i=clamp(i,0,S.length-1); aim=i; clearTimeout(aimT); aimT=setTimeout(()=>aim=-1,900); scrollTo({top:pin.offsetTop+(pin.offsetHeight-innerHeight)*(i+.4)/S.length,behavior:REDUCED?'auto':now?'instant':'smooth'}); };
if(pin) $$('.v-list button',pin).forEach((b,i)=>b.onclick=()=>toSeg(i));
const mm=$('.m-map'); let openSeg=()=>{};
if(mm){ const acc=$('.m-acc',mm), secs=$$('section',acc), inner=$$('.bd>div>div',acc), last=S.length-1; let mseg=0;
  const flow=$('.m-flow',mm), rowH=k=>$('h3',secs[k]).offsetHeight+(k<last?1:0), rows=k=>secs.slice(k).reduce((n,e,i)=>n+rowH(k+i),0), pb=e=>parseFloat(getComputedStyle(e).paddingBottom), pt=e=>parseFloat(getComputedStyle(e).paddingTop);
  const need=h=>Math.ceil(pt(flow)+$('.sp-big',mm).offsetHeight+pt(acc)+rows(0)+h+pb(flow));
  const even=()=>{ if(narrow.matches) flow.style.setProperty('--mh',need(Math.max(...inner.filter((e,i)=>!S[i].plan&&!S[i].fig&&!S[i].spots).map(e=>e.offsetHeight)))+'px'); };
  even(); addEventListener('resize',even); document.fonts?.ready.then(even);
  const reveal=(k,now)=>{ const tall=Math.max(parseFloat(getComputedStyle(flow).minHeight),need(inner[k].offsetHeight)), end=flow.getBoundingClientRect().top+tall-pb(flow)-rows(k+1), top=end-inner[k].offsetHeight-rowH(k), low=end+(k===last?pb(flow):0);
    const by=top<12?top-12:Math.max(0,Math.min(low-innerHeight,top-12)); if(by) scrollBy({top:by,behavior:REDUCED?'auto':now?'instant':'smooth'}); };
  openSeg=(k,now)=>{ if(k!==mseg){ mseg=k; tvs.forEach(v=>{ if(mm.contains(v)) v.pause(); });
      [$$('.m-stage .v-bg>*',mm),secs].forEach(l=>l.forEach((x,i)=>x.classList.toggle('on',i===k))); secs.forEach((x,i)=>$('h3>button',x).setAttribute('aria-expanded',i===k)); }
    reveal(k,now); }; secs.forEach((e,k)=>$('h3>button',e).onclick=()=>openSeg(k)); }
const drifts=$$('[data-drift]');
onScroll(()=>{ const vh=innerHeight;
  if(!PAGE) $('.c1-dock').classList.toggle('tuck',$('.page-hero').getBoundingClientRect().bottom>vh*.5);
  $('.c1-prog i').style.transform=`scaleX(${scrollY/Math.max(1,document.documentElement.scrollHeight-vh)})`;
  if(!REDUCED) drifts.forEach(e=>{ const r=e.parentElement.getBoundingClientRect(); if(r.bottom>0&&r.top<vh) e.style.setProperty('--dx',((r.top+r.height/2-vh/2)/vh*e.dataset.drift*Math.min(innerWidth,1600)*.18).toFixed(1)+'px'); });
  tourOff();
  if(pin&&wide.matches){ const k=Math.min(S.length-1,Math.floor(prog(pin)*S.length)); if(k!==seg){ seg=k; ['.v-bg>*','.v-tx','.v-list button'].forEach(q=>$$(q,pin).forEach((e,i)=>e.classList.toggle('on',i===k))); } }
});
if(!PAGE&&/^#video-/.test(location.hash)){ const k=location.hash.slice(7); let moved=false; ['touchstart','wheel','keydown','pointerdown'].forEach(e=>addEventListener(e,()=>moved=true,{once:true,passive:true})); goFilm(k,1); addEventListener('load',()=>setTimeout(()=>{ if(!moved) goFilm(k,1); },300)); }
if(sv&&location.hash==='#survival'||!PAGE&&location.hash&&NAV.some(n=>'#'+n[0]===location.hash)) $(location.hash).scrollIntoView({behavior:'instant'});
const planAt=S.findIndex(s=>s.plan);
if(planAt>=0&&(pin||mm)){ const own=document.documentElement.dataset.seg==='plan', want=()=>own&&!location.hash||location.hash==='#plan';
  const toPlan=()=>{ if(!want()) return;
    if(/\/map\/$/.test(location.pathname)&&PAGE==='map') history.replaceState(null,'','/c2s1/plan/'); let moved=false; ['touchstart','wheel','keydown','pointerdown'].forEach(e=>addEventListener(e,()=>moved=true,{once:true,passive:true}));
    const jump=()=>{ if(moved) return; $$('.spt-w').forEach(w=>plView(w,true)); if(wide.matches&&pin) toSeg(planAt,true); else openSeg(planAt,true); };
    jump(); document.fonts?.ready.then(()=>requestAnimationFrame(jump)); if(document.readyState!=='complete') addEventListener('load',()=>setTimeout(jump,60),{once:true}); };
  if(want()) history.scrollRestoration='manual';
  toPlan(); addEventListener('hashchange',toPlan); }
Embers.start();
