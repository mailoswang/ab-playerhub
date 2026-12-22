// 內容來自 base.js 的 D；版型元件沿用現有 C2S1 頁面
const V=document.documentElement.dataset.v, A=n=>`assets/${n}.jpg`, ic=n=>`<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
const big=(en,zh,c='dark')=>`<div class="sp-big ${c}"><b>${en}</b><span><em>${zh}</em><small>GUNGNIR · C2S1</small></span></div>`;
// 'cg'＝地圖 CG 影片；底下墊一張原畫，影片真的開始播才淡入，載入中或播不出來也不會變黑
const cgv=c=>`<div class="v-cg ${c}"><img src="${A('pad')}" alt=""><video data-vid src="../images/c2s1-gungnir-map-cg.mp4" muted loop playsinline preload="metadata"></video></div>`;
const bgs=l=>`<div class="v-bg" aria-hidden="true">${l.map((n,i)=>n==='cg'?cgv(i?'':'on'):`<img src="${A(n)}" alt="" class="${i?'':'on'}">`).join('')}</div>`;
// 新地圖的段落：首領是預留；定案版（f）不放歷史由來
const S=[
  {en:'STAR CITY',t:'岡格尼爾－星城',p:D.map.p,i:'cg'},
  {en:'ACCESS CARD',t:D.map.k[0][0],p:D.map.k[0][1],i:'control'},
  {en:'FIRST RUN',t:D.map.k[1][0],p:D.map.k[1][1],i:'lobby'},
  {en:'HISTORY',t:D.lore.t,p:D.lore.p,i:'relief',w:1},
  {en:'BOSS',t:D.boss.t,p:D.boss.p,i:'redroom',w:1}].filter(s=>V!=='f'||s.en!=='HISTORY');
const PLAN_IMG='';   // 平面圖路徑，填進來後版位會自動換成圖片，點圖開原尺寸
if(V==='f'){ S.splice(1,0,{en:'MAP LAYOUT',t:'地圖平面圖',i:'pad',plan:1}); Object.assign(S.at(-1),{t:'首領 維克多',p:'待補：出沒區域、小隊組成與信物',pic:'viktor'}); Object.assign(S.find(s=>s.en==='ACCESS CARD'),{pic:'access-notice',zoom:1,alt:'遊戲內「岡格尼爾・星城中心・行動須知」：入局自動獲得「黑色行動」平板、擊敗本地守軍並拾取權限卡提升權限等級、利用權限功能進入頂層 LCC 區域、更多權限能力可透過平板查看並使用'}); }
// 導覽影片：t 是段落名稱，vt 是影片標題；點播放才載入
if(V==='f') S.splice(1,0,{en:'MAP TOUR',t:'導覽影片',vt:'全新地圖岡格尼爾搶先看',i:'pad',film:'../images/20261217-gungnir-map-preview.mp4',poster:'assets/map-tour.webp'});
// 定案版：公告內容依類別放進各段落（notes.js）；其他更新的同名卡片換成完整內容
if(V==='f') D.more=[...[NOTES.move,...NOTES.more].map(m=>[m.t,m.md,m.sub]),
  // 圖片與體驗服頁面情報「第二章第一季 全新福利陣容登場！」共用
  ['新賽季福利',[['20261215-230543-ZH-TW-01','鐵塔聯合銀行：每週可用 600,000 柯恩幣兌換 180 張裝扮券'],['20261215-230547-02-ZH-TW','賽季手冊回歸：進階手冊與豪華手冊獎勵'],['20261215-230552-03-ZH-TW','全新柯恩幣優惠：不限購、每週與每月禮包']].map(([f,a])=>`[![${a}](../images/${f}.webp)](../images/${f}.webp)`).join('\n\n'),'']];
const DOC=V==='f'?NOTES.modeDoc:{};   // 有完整介紹的模式：面板放一句話，再點一下開全文
if(V==='f') D.modes.push(['排位賽','排位模式','','']);
const MODE_LOGO={'Arena Breakout｜求生':'assets/mode-survival-logo.webp'};   // 有標準字的模式：放在名稱上方
const M=D.modes.map(m=>({logo:V==='f'&&MODE_LOGO[m[0]],en:m[1],t:m[0],p:DOC[m[0]]?DOC[m[0]].p||DOC[m[0]].sub:m[2],i:m[3],doc:!!DOC[m[0]],cond:(DOC[m[0]]?.md.match(/進場費用 (.+?)，且裝備總價值須達 (.+?)。/)||[]).slice(1)}));
const tx=(s,c='')=>s.film?`<div class="v-tx v-plan v-tour ${c}"><span class="en">${s.en}</span><h3>${s.vt}</h3><div class="v-plan-img"><video src="${s.film}" poster="${s.poster}" preload="none" playsinline aria-label="${s.vt}"></video><button type="button" aria-label="播放影片：${s.vt}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button></div></div>`:s.plan?`<div class="v-tx v-plan ${c}"><span class="en">${s.en}</span><h3>${s.t}</h3>${PLAN_IMG?`<a class="v-plan-img" href="${PLAN_IMG}" target="_blank" rel="noopener"><img src="${PLAN_IMG}" alt="岡格尼爾地圖平面圖"></a>`:'<div class="v-plan-img wait">岡格尼爾平面圖待補</div>'}</div>`:s.pic?`<div class="v-tx v-plan v-boss ${s.zoom?'v-note':''} ${c}"><span class="en">${s.en}</span><h3>${s.t}</h3>${s.zoom?`<a class="v-plan-img" href="${A(s.pic)}" target="_blank" rel="noopener">`:'<div class="v-plan-img">'}<img src="${A(s.pic)}" alt="${s.alt||s.t}">${s.zoom?'</a>':'</div>'}<p class="${s.w?'v-wait':''}">${s.p}</p></div>`:`<div class="v-tx ${c}"><span class="en">${s.en}</span>${s.logo?`<img class="v-logo" src="${s.logo}" alt="">`:''}<h3>${s.t}</h3><p class="${s.w?'v-wait':''}">${s.p}</p>${s.cond?.length?`<span class="v-cond"><span><i>進場費用</i><b>${s.cond[0]}</b></span><span><i>裝備總價值</i><b>${s.cond[1]}</b></span></span>`:''}${s.doc?`<span class="v-go">查看完整介紹 ${ic('arrow')}</span>`:''}</div>`;
const steps=l=>`<div class="v-steps">${l.map((s,i)=>tx(s,i?'':'on')).join('')}</div>`;

/* 主視覺 */
const cell=(k,u)=>`<div class="act-b"><b data-cd="${k}">00</b><small>${u}</small></div>`;
const cd=c=>`<div class="acts-band"><div class="acts v-cd ${c}" role="timer" aria-label="新賽季倒數">${cell('d','天')}${cell('h','時')}${cell('m','分')}${cell('s','秒')}</div></div>`;
// 主視覺影片與現有 C2S1 頁面相同；載入前顯示 C2S1 BG
const kv='<div class="sp-media has"><img src="assets/hero.webp" alt="" style="object-position:50% 36%"><video id="kv" src="../images/20261213-gungnir-trailer.mp4" muted loop playsinline preload="auto" style="object-position:50% 36%"></video></div><button type="button" class="sp-play" id="kvp" aria-label="暫停背景影片"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="ps" d="M7 5h3v14H7zM14 5h3v14h-3z"/><path class="pl" d="M8 5v14l11-7z"/></svg></button>';
const hero=`<div class="page-hero sp v-full" data-st="pad">${kv}
  <i class="sp-corner tl" aria-hidden="true"></i><i class="sp-corner tr" aria-hidden="true"></i><span class="sp-vert" aria-hidden="true">GUNGNIR PROJECT ACTIVATED</span>
  <div class="wrap"><h1 id="c2s1Title" aria-label="C2S1 岡格尼爾 正式服新賽季"><span class="tl-lock"><span class="tl-main"><img class="tl-img" src="assets/logo.webp" alt=""></span>${V==='f'?'':'<span class="tl-bar"><span class="tl-sub">正式服新賽季</span><span class="tl-tag">SPECIAL SITE</span></span>'}</span></h1>${V==='f'?'':cd('ce'.includes(V)?'v-big':'')}</div></div>
  <div class="sp-notice"><div class="wrap"><div class="sn-slide"><span class="sn-tag">${ic('flag')}開季時間</span><p class="sn-text">C2S1 岡格尼爾　<span data-start></span></p></div><button type="button" class="sn-btn" data-go="map">查看新地圖 ${ic('arrow')}</button></div></div>`;

/* 整面橘底：三個主要更新＋其他更新 */
const feat=(id,i,en,zh)=>`<li><button type="button" data-go="${id}"><span class="fg" aria-hidden="true">${ic(i)}</span><span class="fi">${ic(i)}</span><span class="fe">${en}</span><span class="fl">${zh}</span><span class="fa">${ic('arrow')}</span></button></li>`;
const upd=`<div class="sp-upd" id="update"><div class="sp-upd-bg" aria-hidden="true" data-drift="-.6">GUNGNIR</div><div class="wrap">${big('UPDATE','新賽季更新重點','')}
  <ul class="sp-feat-list">${feat('map','map','NEW MAP','新地圖 岡格尼爾')}${feat('modes','target','NEW MODES','新賽季 新模式')}${feat('guns','gun','NEW WEAPONS','新槍枝')}</ul>
  <p class="v-lab">其他更新</p><ol class="sp-upd-list">${D.more.map((m,i)=>`<li class="c1rv" style="--d:${i%3}"><button type="button" data-more="${i}" aria-haspopup="dialog"><span>${m[0]}</span></button></li>`).join('')}</ol></div></div>`;

/* 新地圖：五種沉浸方式 */
const keys=`<div class="v-two">${[1,2].map(i=>`<div class="act-b"><span class="ai">${ic(i>1?'route':'keycard')}</span><span class="at"><b>${S[i].t}</b><small>${S[i].p}</small></span></div>`).join('')}</div>`;
const duo=`<div class="v-duo">${S.slice(3).map(s=>`<article class="v-cut c1rv">${bgs([s.i])}${tx(s)}</article>`).join('')}</div>`;
const maps={
  a:()=>`<div class="v-scene v-tall band" id="map">${bgs(['cg'])}<div class="wrap">${big('NEW MAP','新地圖 岡格尼爾')}${tx(S[0],'c1rv')}${keys}</div></div><div class="band"><div class="wrap">${duo}</div></div>`,
  b:()=>`<div class="v-pin" id="map" style="height:${S.length*90+60}vh"><div class="in">${bgs(S.map(s=>s.i))}<div class="wrap">${big('NEW MAP','新地圖 岡格尼爾')}${V==='f'?`<div class="v-dots" role="group" aria-label="新地圖段落"><span aria-hidden="true"><b>1</b> / ${S.length}</span>${S.map((s,i)=>`<button type="button" aria-label="第 ${i+1} 段，共 ${S.length} 段：${s.t}"></button>`).join('')}</div>`:''}</div><div class="wrap v-row">${steps(S)}<div class="v-list">${S.map((s,i)=>`<button type="button" class="${i?'':'on'}">${s.t}</button>`).join('')}</div></div></div></div>`,
  c:()=>`<div class="v-strip" id="map"><div class="in"><div class="wrap">${big('NEW MAP','新地圖 岡格尼爾')}</div><div class="v-track">${S.map(s=>`<article class="v-cut">${bgs([s.i])}${tx(s)}</article>`).join('')}</div></div></div>`,
  d:()=>`<div class="band sp-mode" id="map"><div class="wrap">${big('NEW MAP','新地圖 岡格尼爾')}${tabs(S)}</div></div>`,
  e:()=>`<div id="map">${[['ignition',`${big('NEW MAP','新地圖 岡格尼爾')}${tx(S[0],'c1rv')}`],['cg',keys],['liftoff',tx(S[3],'c1rv')],['rocket',tx(S[4],'c1rv')]].map(([n,h])=>n==='cg'?`<div class="v-scene v-tall band">${bgs(['cg'])}<div class="wrap">${h}</div></div>`:`<div class="v-chap" data-st="${n}"><div class="wrap">${h}</div></div>`).join('')}</div>`};
maps.f=maps.b; // 定案版（f）：新地圖與新模式都用 B
const tabs=l=>`<div data-tabs><div class="v-tabs" role="tablist" style="--n:${l.length}">${l.map((s,i)=>`<button type="button" role="tab" class="${i?'':'on'}" aria-selected="${!i}">${s.t}</button>`).join('')}</div><div class="v-screen v-cut">${bgs(l.map(s=>s.i))}${steps(l)}</div></div>`;

/* 定案版的圖片：收到檔案後把路徑填進來，版位會自動換成圖片 */
const GUN_IMG={'QJY201':'assets/guns/qjy201-line.svg','LSG-12':'assets/guns/lsg-12-line.svg','AA12':'assets/guns/aa12.webp','P50A':'assets/guns/p50a.webp'};   // 去背 PNG／WebP；兩把新槍暫用描邊線稿（-line.svg），有清楚的圖再換回 .webp
const GUN_PAGE={'QJY201':'gun.html?id=qjy201','LSG-12':'gun.html?id=lsg-12','AA12':'gun.html?id=aa12','P50A':'gun.html?id=p50a'};   // 有資料頁的槍才會變成可點的卡片
const MODE_IMG={'發射區禁區':'assets/liftoff.jpg','Arena Breakout｜求生':'assets/mode-survival.webp','暗區：封鎖線':'assets/mode-blockade.webp','灣區：夜幕突擊':'assets/mode-night.webp','排位賽':'assets/mode-ranked.webp'};

/* 新模式 */
const panels=`<div class="v-pan">${M.map((m,i)=>`<button type="button" class="${i?'':'on'}" aria-expanded="${!i}">${V==='f'?(MODE_IMG[m.t]?`<div class="v-bg"><img src="${MODE_IMG[m.t]}" alt=""></div>`:'<div class="v-bg v-ph"><span>模式圖片待補</span></div>'):bgs([m.i])}<span class="nm">${m.t}</span>${tx(m)}</button>`).join('')}</div>`;
const mcards=`<div class="v-cards">${M.map((m,i)=>`<article class="card static c1rv" style="--d:${i%3}"><div class="thumb"><img src="${A(m.i)}" alt="" loading="lazy"><span class="cat">${m.en}</span></div><div class="body"><h3><span>${m.t}</span></h3><p>${m.p}</p></div></article>`).join('')}</div>`;
const drift='<div class="c1-drift" aria-hidden="true"><span data-drift="-1">GUNGNIR PROJECT ／ CHAPTER 2 SEASON 1 ／ GUNGNIR PROJECT ／ CHAPTER 2 SEASON 1 ／</span><span data-drift="1">STAR CITY ／ LAUNCH ZONE ／ STAR CITY ／ LAUNCH ZONE ／ STAR CITY ／</span></div>';
const modes=`<div class="band sp-mode" id="modes" data-st="rocket">${drift}<div class="wrap">${big('NEW MODES','新賽季 新模式')}${{a:mcards,b:panels,c:mcards,d:tabs(M),e:panels,f:panels}[V]}${V==='f'?`<div class="n-modes c1rv"><h3>${NOTES.modes.t}</h3><div class="md">${MD.render(NOTES.modes.md)}</div></div>`:''}</div></div>`;

/* 子彈、配件、槍械更名：接在新槍枝後面 */
const arms=()=>`<div class="n-arms"><div><section class="c1rv"><h3>子彈</h3><dl>${NOTES.ammo.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>
  <section class="c1rv"><h3>配件</h3><ul>${NOTES.parts.map(x=>`<li>${x}</li>`).join('')}</ul></section></div>
  <section class="c1rv"><h3>槍械更名</h3><ul class="n-ren">${NOTES.rename.map(([a,b])=>`<li><span>${a}</span>${ic('arrow')}<b>${b}</b></li>`).join('')}</ul></section></div>`;
/* 新槍枝：沿用淺灰通知列 */
const GUN_W={'P50A':'78%'}; // 手槍縮小一點，兩把槍的份量才一致
const gunImg=n=>GUN_IMG[n]?`<div class="w-img"><img src="${GUN_IMG[n]}" alt="${n}" loading="lazy"></div>`:`<div class="w-img wait">${n} 去背圖待補</div>`;
const gunTx=g=>`<div class="w-tx"><b>${g[0]}</b><span class="w-tag">${g[1]}</span><p>${g[2]}</p></div>`;
const gunBg=g=>`<span class="w-bg" aria-hidden="true">${g[0]}</span>`;
const guns=V==='f'?`<div class="band sp-nt w-band" id="guns"><span class="sp-scene" aria-hidden="true"><i></i></span><div class="wrap">${big('NEW WEAPONS','新槍枝','lite')}
  ${D.guns.slice(0,2).map((g,i)=>`<a href="${GUN_PAGE[g[0]]}" class="w-row ${i?'flip':''} c1rv">${gunBg(g)}${gunTx(g).replace(/<\/div>$/,`<span class="w-go">查看槍枝資料 ${ic('arrow')}</span></div>`)}${gunImg(g[0])}</a>`).join('')}
  <div class="w-pair">${D.guns.slice(2).map((g,i)=>{ const u=GUN_PAGE[g[0]], t=u?'a':'article'; return `<${t} ${u?`href="${u}"`:''} class="c1rv" style="--d:${i};--w:${GUN_W[g[0]]||'100%'}"><div class="w-fig">${gunBg(g)}${gunImg(g[0])}</div>${u?gunTx(g).replace(/<\/div>$/,`<span class="w-go">查看槍枝資料 ${ic('arrow')}</span></div>`):gunTx(g)}</${t}>`; }).join('')}</div>${arms()}</div></div>`:`<div class="band sp-nt" id="guns"><span class="sp-scene" aria-hidden="true"><i></i></span><div class="wrap">${big('NEW WEAPONS','新槍枝','lite')}<ul class="sp-nt-list">${D.guns.map(g=>`<li class="c1rv"><div class="sp-nt-row"><time>${g[0]}</time><span class="nt-ic">${ic('gun')}</span><span class="nt-bar"><span class="nt-tag">${g[1]}</span><p>${g[2]}</p></span></div></li>`).join('')}</ul></div></div>`;

/* 待補：懶人包、影片、貼文 */
const ph=(n,t,c='')=>`<div class="cards ${c}">${Array.from({length:n},(_,i)=>`<article class="card static c1rv" style="--d:${i}"><div class="thumb v-slot">${t}</div></article>`).join('')}</div>`;
// 定案版的影片：新影片加在最前面，第一支就是預設顯示的那支。t 標題、p 開頭、li 條列、src 影片、pic 封面；橫式影片加 wide:1
const FILMS=[
  {t:'【聚焦C2S1】新槍械',p:'來看看 C2S1 的新槍：',li:['QJY 通用機槍（常規物資）：射速快、表現穩定，使用 7.62×51mm 彈藥','LSG-12 霰彈槍（賽季物資）：近距離交戰的新選擇，使用 12×70mm 彈藥'],src:'assets/focus-weapons.mp4',pic:'assets/focus-weapons.jpg'},
];
// 左邊標題、說明與影片清單，右邊播放器（左下角有選單按鈕，不能擋到控制列）；不滿三支時清單補預留格
const filmTx=f=>`<h3${f.t[0]==='【'?' class="hang"':''}>${f.t}</h3>${f.p?`<p>${f.p}</p>`:''}${f.li?`<ul>${f.li.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}`;
const film=()=>`<div class="n-film"><div class="n-play c1rv"><video id="fv" preload="none" playsinline></video><button type="button" id="fvb"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button></div>
  <div class="n-ftx c1rv" style="--d:1"><div id="ftx" aria-live="polite"></div>
  <div class="n-flist" role="group" aria-label="影片清單">${FILMS.map(f=>`<button type="button"><img src="${f.pic}" alt="" loading="lazy"><b>${f.t}</b></button>`).join('')}${'<div class="n-fwait"><i></i><b>影片待補</b></div>'.repeat(Math.max(0,3-FILMS.length))}</div></div></div>`;
const rest=`<div class="band sp-help" id="guide"><span class="sp-scene" aria-hidden="true"><i></i></span><div class="wrap">${big('SEASON GUIDE','新賽季懶人包')}${ph(3,'懶人包圖片待補','v-kit')}</div></div>
<div class="band sp-fb" id="video"><span class="sp-scene" aria-hidden="true"><i></i></span><div class="wrap">${big('VIDEO','新賽季相關影片')}${V==='f'?film():ph(3,'影片待補')}</div></div>
<div class="band alt sp-brief" id="posts"><span class="sp-scene" aria-hidden="true"><i></i></span><span class="sp-brief-mark" aria-hidden="true"></span><div class="wrap">${big('BRIEFING','新賽季相關貼文')}${ph(3,'貼文待補')}</div></div>`;

/* 左下選單（沿用） */
const NAV=[['update','更新重點','UPDATE'],['map','新地圖','NEW MAP'],['modes','新模式','NEW MODES'],['guns','新槍枝','NEW WEAPONS'],['guide','懶人包','SEASON GUIDE'],['video','影片','VIDEO'],['posts','貼文','BRIEFING']];
const dock=`<div class="c1-prog" aria-hidden="true"><i></i></div><div class="c1-dock"><button type="button" class="c1-trailer c1-navbtn" id="nb" aria-expanded="false" aria-controls="nv"><i class="c1t-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path class="m1" d="M6 8h12"/><path class="m2" d="M6 12h12"/><path class="m3" d="M6 16h12"/></svg></i><span>選單</span></button></div>
<nav class="c1-nav" id="nv" aria-label="頁面導航" hidden style="left:clamp(14px,2vw,28px);bottom:80px"><div class="c1n-in"><div class="c1n-kick"><span>NAVIGATION</span><i></i><span>GUNGNIR · C2S1</span></div><ol class="c1n-list">${NAV.map((n,i)=>`<li style="--n:${i}"><a href="#${n[0]}"><em></em><b>${n[1]}</b><small>${n[2]}</small></a></li>`).join('')}</ol>${V==='f'?`<div class="c1n-foot" style="--n:${NAV.length}"><a class="c1n-home" href="../">${ic('arrow')}<span><b>回首頁</b><small>暗區指南針首頁</small></span></a></div>`:''}</div></nav>
<dialog id="pop" aria-labelledby="popTitle"><div class="pop-card"><button type="button" class="pop-x" aria-label="關閉">✕</button><div class="pop-in"><h3 id="popTitle"></h3><p></p><div class="md" hidden></div></div></div></dialog>`;
const st=V==='e'?`<div class="v-stage" aria-hidden="true">${['pad','ignition','liftoff','rocket'].map((n,i)=>`<img data-n="${n}" src="${A(n)}" alt="" class="${i?'':'on'}">`).join('')}</div>`:'';
document.body.insertAdjacentHTML('beforeend',`${st}${dock}<main data-page="c2s1" class="on">${hero}${upd}${maps[V]()}${modes}${guns}${rest}</main>`);

/* 平衡性調整的標籤：1 加強、-1 削弱、0 調整。只加標籤，公告原文不動 */
const BAL={'5.56×45mm AP45 子彈':1,'7.62×51mm M61 子彈':-1,'5.45×39mm HP 子彈':1,'9×39mm 7N12 子彈':1,'MK14 射手步槍':-1,'MPX 衝鋒槍':-1,'LR-DMR1 射手步槍':1,'P90 衝鋒槍':1,'AR57 突擊步槍':1,'AR15 突擊步槍':1,'SG550 突擊步槍':1,'AKS 74U 突擊步槍':1,'UZI 微型衝鋒槍':1,'UMP45 微型衝鋒槍':1,'AA12 霰彈槍':-1,'驗證原型 MPX 加長槍管':-1,'生命探測儀':-1,'特遣遺留箱偵測儀':0};
const balTags=box=>$$('li,p',box).forEach(e=>{ const [n]=e.textContent.split('：'), v=BAL[n]; if(v===undefined) return; e.classList.add('bal'); e.innerHTML=`<span class="baltag ${v>0?'up':v<0?'dn':''}">${v>0?'加強':v<0?'削弱':'調整'}</span><b>${n}</b>${e.innerHTML.slice(e.innerHTML.indexOf('：'))}`; });

/* 行為 */
$$('[data-start]').forEach(e=>e.textContent=START_LABEL); tickCd(); setInterval(tickCd,1000);
const go=id=>{ history.replaceState(null,'','#'+id); $('#'+id).scrollIntoView({behavior:REDUCED?'auto':'smooth'}); };
$$('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
const pop=$('#pop'), show=m=>{ const doc=m.length>2; $('#popTitle').textContent=m[0]; pop.classList.toggle('doc',doc);
  $('.pop-in>p',pop).textContent=doc?m[2]:m[1]; $('.pop-in>p',pop).hidden=doc&&!m[2]; $('.pop-in>.md',pop).innerHTML=doc?MD.render(m[1]):''; $('.pop-in>.md',pop).hidden=!doc; $$('.md a:has(img)',pop).forEach(a=>{ a.target='_blank'; a.rel='noopener'; }); if(m[0]==='平衡性調整') balTags($('.pop-in>.md',pop)); if(!pop.open){ history.pushState({pop:1},''); pop.showModal(); } $('.pop-in>.md',pop).scrollTop=0; };
$$('[data-more]').forEach(b=>b.onclick=()=>show(D.more[b.dataset.more]));
pop.onclick=e=>{ if(e.target===pop||e.target.closest('.pop-x')) pop.close(); };
// 打開彈窗時多記一筆瀏覽紀錄：按返回鍵只關彈窗；用 ✕ 或 Esc 關掉時把那筆收回
if(history.state?.pop) history.replaceState(null,'');
addEventListener('popstate',()=>{ if(pop.open&&!history.state?.pop) pop.close(); });
pop.addEventListener('close',()=>{ if(history.state?.pop) history.back(); });
const nb=$('#nb'),nv=$('#nv'), nav=o=>{ nb.setAttribute('aria-expanded',o); if(o){ nv.hidden=false; nv.offsetWidth; nv.classList.add('open'); } else { nv.classList.remove('open'); setTimeout(()=>{ if(!nv.classList.contains('open')) nv.hidden=true; },300); } };
nb.onclick=()=>nav(nv.hidden); $$('.c1n-list a',nv).forEach(a=>a.onclick=e=>{ e.preventDefault(); nav(false); go(a.hash.slice(1)); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!nv.hidden){ nav(false); nb.focus(); } }); document.addEventListener('pointerdown',e=>{ if(!nv.hidden&&!e.target.closest('#nv,#nb')) nav(false); });
$$('[data-tabs]').forEach(w=>{ const b=$$('.v-tabs button',w); b.forEach((x,i)=>x.onclick=()=>{ b.forEach((y,k)=>{ y.classList.toggle('on',k===i); y.setAttribute('aria-selected',k===i); }); $$('.v-bg>*',w).forEach((y,k)=>y.classList.toggle('on',k===i)); $$('.v-tx',w).forEach((y,k)=>y.classList.toggle('on',k===i)); }); });
$$('.v-pan button').forEach((x,i,l)=>x.onclick=()=>{ const d=DOC[M[i].t]; if(d&&x.classList.contains('on')) return show([M[i].t,d.md,d.sub]); l.forEach(y=>{ y.classList.toggle('on',y===x); y.setAttribute('aria-expanded',y===x); }); });
const io=new IntersectionObserver(l=>l.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('c1in'); io.unobserve(e.target); } }),{threshold:.1}); $$('.c1rv,.sp-big').forEach(e=>io.observe(e));
$$('[data-vid],#kv').forEach(v=>v.addEventListener('playing',()=>v.classList.add('live')));
// 地圖 CG 較大，提早一個畫面開始載入
$$('[data-vid]').forEach(v=>{ v.muted=true; if(!REDUCED) new IntersectionObserver(l=>l[0].isIntersecting?v.play().catch(()=>{}):v.pause(),{rootMargin:'100% 0px'}).observe(v); });
// 主視覺影片：離開畫面就暫停；使用者自己按暫停的話不再自動播
const kvv=$('#kv'), kvb=$('#kvp'); let held=REDUCED; kvv.muted=true;
const ksync=()=>{ const on=!kvv.paused; kvb.classList.toggle('paused',!on); kvb.setAttribute('aria-label',on?'暫停背景影片':'播放背景影片'); };
kvv.onplay=kvv.onpause=ksync; ksync();
kvb.onclick=()=>{ held=!kvv.paused; if(held) kvv.pause(); else kvv.play().catch(()=>{}); };
new IntersectionObserver(l=>{ if(!l[0].isIntersecting) kvv.pause(); else if(!held) kvv.play().catch(()=>{}); }).observe(kvv);

// 新賽季影片：按了才下載播放；捲離畫面就暫停
const fv=$('#fv'), fvb=$('#fvb');
if(fv){ const fl=$$('.n-flist button'), play=()=>{ fv.controls=true; fvb.hidden=true; fv.play().catch(()=>{}); fv.focus({preventScroll:true}); };
  const pick=i=>{ const f=FILMS[i]; fv.pause(); fv.poster=f.pic; fv.src=f.src; fv.setAttribute('aria-label',f.t); fvb.setAttribute('aria-label','播放影片：'+f.t); $('#ftx').innerHTML=filmTx(f); $('.n-film').classList.toggle('wide',!!f.wide); fl.forEach((b,k)=>{ b.classList.toggle('on',k===i); b.setAttribute('aria-pressed',k===i); }); };
  fv.onplay=fv.onpause=()=>document.documentElement.classList.toggle('film-on',!fv.paused); fvb.onclick=play; pick(0);
  // 點清單就換片播放；手機上播放器在清單上方，換片後捲回播放器
  fl.forEach((b,i)=>b.onclick=()=>{ if(!b.classList.contains('on')) pick(i); play(); const r=fv.getBoundingClientRect(); if(r.top<0||r.bottom>innerHeight) fv.scrollIntoView({block:'center',behavior:REDUCED?'auto':'smooth'}); });
  new IntersectionObserver(l=>{ if(!l[0].isIntersecting) fv.pause(); }).observe(fv); }

// 導覽影片：捲到別段就暫停（全螢幕時不管捲動）；兩支影片不會同時出聲
const tv=$('.v-tour video'), tbox=tv&&tv.closest('.v-tour'), filmOn=()=>document.documentElement.classList.toggle('film-on',[fv,tv].some(v=>v&&!v.paused));
if(tv){ const b=$('.v-tour button'); b.onclick=()=>{ tv.controls=true; b.hidden=true; tv.play().catch(()=>{}); tv.focus({preventScroll:true}); };
  tv.onplay=()=>{ if(fv) fv.pause(); filmOn(); }; tv.onpause=filmOn; if(fv){ fv.onplay=()=>{ tv.pause(); filmOn(); }; fv.onpause=filmOn; } }
const tourOff=()=>{ if(!tv||tv.paused||document.fullscreenElement||tv.webkitDisplayingFullscreen) return; const r=tv.getBoundingClientRect(); if(!tbox.classList.contains('on')||r.bottom<0||r.top>innerHeight) tv.pause(); };
const pin=$('.v-pin'), strip=$('.v-strip'), track=$('.v-track'), wide=matchMedia('(min-width:861px)');
if(pin) ['.v-list button','.v-dots button'].forEach(q=>$$(q,pin).forEach((b,i)=>b.onclick=()=>scrollTo({top:pin.offsetTop+(pin.offsetHeight-innerHeight)*(i+.4)/S.length,behavior:REDUCED?'auto':'smooth'})));
const dist=()=>track.scrollWidth-innerWidth, fit=()=>{ if(strip) strip.style.height=wide.matches?innerHeight+dist()*1.1+'px':''; }; fit(); addEventListener('resize',fit); addEventListener('load',fit);
let cur=0,raf=0; const glide=()=>{ const t=wide.matches?prog(strip)*dist():0; cur+=(t-cur)*(REDUCED?1:.14); if(Math.abs(t-cur)<.4) cur=t; track.style.transform=`translate3d(${-cur}px,0,0)`; raf=cur===t?0:requestAnimationFrame(glide); };
const drifts=$$('[data-drift]'), sts=$$('[data-st]');
onScroll(()=>{ const vh=innerHeight;
  $('.c1-dock').classList.toggle('tuck',$('.sp-notice').getBoundingClientRect().bottom>vh*.5); // 首屏收起選單，不蓋住橫幅
  $('.c1-prog i').style.transform=`scaleX(${scrollY/Math.max(1,document.documentElement.scrollHeight-vh)})`;
  if(!REDUCED) drifts.forEach(e=>{ const r=e.parentElement.getBoundingClientRect(); if(r.bottom>0&&r.top<vh) e.style.setProperty('--dx',((r.top+r.height/2-vh/2)/vh*e.dataset.drift*Math.min(innerWidth,1600)*.18).toFixed(1)+'px'); });
  if(pin){ const k=Math.min(S.length-1,Math.floor(prog(pin)*S.length)); ['.v-bg>*','.v-tx','.v-list button','.v-dots button'].forEach(q=>$$(q,pin).forEach((e,i)=>e.classList.toggle('on',i===k))); $$('.v-dots b',pin).forEach(e=>e.textContent=k+1); tourOff(); }
  if(strip&&!raf) raf=requestAnimationFrame(glide);
  if(V==='e'){ const s=sts.filter(e=>e.getBoundingClientRect().top<vh*.55).pop()||sts[0]; $$('.v-stage img').forEach(i=>i.classList.toggle('on',i.dataset.n===s.dataset.st)); }
});
// 從槍枝資料頁返回時，直接停在對應區段（內容是程式產生的，瀏覽器不會自己捲過去）
if(location.hash&&NAV.some(n=>'#'+n[0]===location.hash)) $(location.hash).scrollIntoView({behavior:'instant'});
Embers.start();
if(V!=='f'&&!/clean/.test(location.search)) document.body.insertAdjacentHTML('beforeend',`<nav id="sw" aria-label="切換提案"><a href="index.html">總覽</a>${'abcde'.split('').map(x=>`<a href="${x}.html" ${x===V?'aria-current="page"':''}>${x.toUpperCase()}</a>`).join('')}</nav>`);
