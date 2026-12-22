const V=document.documentElement.dataset.v, PAGE=document.documentElement.dataset.part||'', A=n=>`/c2s1/assets/${n}.jpg`, ic=n=>`<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
const big=(en,zh,c='dark')=>`<div class="sp-big ${c}"><b>${en}</b><span><em>${zh}</em><small>GUNGNIR · C2S1</small></span></div>`;
const cgv=c=>`<div class="v-cg ${c}"><img src="${A('pad')}" alt=""><video data-vid src="/images/c2s1-gungnir-map-cg.mp4" muted loop playsinline preload="metadata"></video></div>`;
const bgs=l=>`<div class="v-bg" aria-hidden="true">${l.map((n,i)=>n==='cg'?cgv(i?'':'on'):`<img src="${A(n)}" alt="" class="${i?'':'on'}">`).join('')}</div>`;
const S=[
  {en:'STAR CITY',t:'岡格尼爾－星城',p:D.map.p,i:'cg'},
  {en:'ACCESS CARD',t:D.map.k[0][0],p:D.map.k[0][1],i:'control'},
  {en:'FIRST RUN',t:D.map.k[1][0],p:D.map.k[1][1],i:'lobby'},
  {en:'HISTORY',t:D.lore.t,p:D.lore.p,i:'relief',w:1},
  {en:'BOSS',t:D.boss.t,p:D.boss.p,i:'redroom',w:1}].filter(s=>V!=='f'||s.en!=='HISTORY');
const PLAN_IMG='';
if(V==='f'){ S.splice(1,0,{en:'MAP LAYOUT',t:'地圖平面圖',i:'pad',plan:1}); Object.assign(S.at(-1),{t:'首領 維克多',p:'待補：出沒區域、小隊組成與信物',pic:'viktor'}); Object.assign(S.find(s=>s.en==='ACCESS CARD'),{pic:'access-notice',zoom:1,alt:'遊戲內「岡格尼爾・星城中心・行動須知」：入局自動獲得「黑色行動」平板、擊敗本地守軍並拾取權限卡提升權限等級、利用權限功能進入頂層 LCC 區域、更多權限能力可透過平板查看並使用'}); }
if(V==='f') S.splice(1,0,{en:'MAP TOUR',t:'導覽影片',vt:'全新地圖岡格尼爾搶先看',i:'pad',film:'/images/20261217-gungnir-map-preview.mp4',poster:'/c2s1/assets/map-tour.webp'});
if(PAGE){ S.splice(0,S.length,...S.filter(s=>!s.plan||PLAN_IMG)); S.forEach(s=>{ if(s.w) s.p=''; }); }
const DOC=V==='f'?NOTES.modeDoc:{};
if(V==='f') D.modes.push(['排位賽','排位模式','','']);
const MODE_LOGO={'Arena Breakout｜求生':'/c2s1/assets/mode-survival-logo.webp'};
const M=D.modes.map(m=>({logo:V==='f'&&MODE_LOGO[m[0]],en:m[1],t:m[0],p:DOC[m[0]]?DOC[m[0]].p||DOC[m[0]].sub:m[2],i:m[3],doc:!!DOC[m[0]],cond:(DOC[m[0]]?.md.match(/進場費用 (.+?)，且裝備總價值須達 (.+?)。/)||[]).slice(1)}));
const tx=(s,c='')=>s.film?`<div class="v-tx v-plan v-tour ${c}"><span class="en">${s.en}</span><h3>${s.vt}</h3><div class="v-plan-img"><video src="${s.film}" poster="${s.poster}" preload="none" playsinline aria-label="${s.vt}"></video><button type="button" aria-label="播放影片：${s.vt}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button></div></div>`:s.plan?`<div class="v-tx v-plan ${c}"><span class="en">${s.en}</span><h3>${s.t}</h3>${PLAN_IMG?`<a class="v-plan-img" href="${PLAN_IMG}" target="_blank" rel="noopener"><img src="${PLAN_IMG}" alt="岡格尼爾地圖平面圖"></a>`:'<div class="v-plan-img wait">岡格尼爾平面圖待補</div>'}</div>`:s.pic?`<div class="v-tx v-plan v-boss ${s.zoom?'v-note':''} ${c}"><span class="en">${s.en}</span><h3>${s.t}</h3>${s.zoom?`<a class="v-plan-img" href="${A(s.pic)}" target="_blank" rel="noopener">`:'<div class="v-plan-img">'}<img src="${A(s.pic)}" alt="${s.alt||s.t}">${s.zoom?'</a>':'</div>'}${s.p?`<p class="${s.w?'v-wait':''}">${s.p}</p>`:''}</div>`:`<div class="v-tx ${c}"><span class="en">${s.en}</span>${s.logo?`<img class="v-logo" src="${s.logo}" alt="">`:''}<h3>${s.t}</h3><p class="${s.w?'v-wait':''}">${s.p}</p>${s.cond?.length?`<span class="v-cond"><span><i>進場費用</i><b>${s.cond[0]}</b></span><span><i>裝備總價值</i><b>${s.cond[1]}</b></span></span>`:''}${s.doc?`<span class="v-go">查看完整介紹 ${ic('arrow')}</span>`:''}</div>`;
const steps=l=>`<div class="v-steps">${l.map((s,i)=>tx(s,i?'':'on')).join('')}</div>`;

/* 新地圖：五種沉浸方式 */
const keys=`<div class="v-two">${[1,2].map(i=>`<div class="act-b"><span class="ai">${ic(i>1?'route':'keycard')}</span><span class="at"><b>${S[i].t}</b><small>${S[i].p}</small></span></div>`).join('')}</div>`;
const duo=`<div class="v-duo">${S.slice(3).map(s=>`<article class="v-cut c1rv">${bgs([s.i])}${tx(s)}</article>`).join('')}</div>`;
const maps={
  a:()=>`<div class="v-scene v-tall band" id="map">${bgs(['cg'])}<div class="wrap">${big('NEW MAP','新地圖 岡格尼爾')}${tx(S[0],'c1rv')}${keys}</div></div><div class="band"><div class="wrap">${duo}</div></div>`,
  b:()=>`<div class="v-pin" id="map" style="height:${S.length*90+60}vh"><div class="in">${bgs(S.map(s=>s.i))}<div class="wrap">${big('NEW MAP','新地圖 岡格尼爾')}${V==='f'?`<div class="v-dots" role="group" aria-label="新地圖段落"><button type="button" class="pv" data-step="-1" aria-label="上一段" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l12-8z"/></svg></button><div aria-live="polite"><b>${S[0].t}</b><span aria-hidden="true">${S.map((s,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</span></div><button type="button" data-step="1" aria-label="下一段"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l12-8z"/></svg></button></div>`:''}</div><div class="wrap v-row">${steps(S)}<div class="v-list">${S.map((s,i)=>`<button type="button" class="${i?'':'on'}">${s.t}</button>`).join('')}</div></div></div></div>`,
  c:()=>`<div class="v-strip" id="map"><div class="in"><div class="wrap">${big('NEW MAP','新地圖 岡格尼爾')}</div><div class="v-track">${S.map(s=>`<article class="v-cut">${bgs([s.i])}${tx(s)}</article>`).join('')}</div></div></div>`,
  d:()=>`<div class="band sp-mode" id="map"><div class="wrap">${big('NEW MAP','新地圖 岡格尼爾')}${tabs(S)}</div></div>`,
  e:()=>`<div id="map">${[['ignition',`${big('NEW MAP','新地圖 岡格尼爾')}${tx(S[0],'c1rv')}`],['cg',keys],['liftoff',tx(S[3],'c1rv')],['rocket',tx(S[4],'c1rv')]].map(([n,h])=>n==='cg'?`<div class="v-scene v-tall band">${bgs(['cg'])}<div class="wrap">${h}</div></div>`:`<div class="v-chap" data-st="${n}"><div class="wrap">${h}</div></div>`).join('')}</div>`};
maps.f=maps.b;
const tabs=l=>`<div data-tabs><div class="v-tabs" role="tablist" style="--n:${l.length}">${l.map((s,i)=>`<button type="button" role="tab" class="${i?'':'on'}" aria-selected="${!i}">${s.t}</button>`).join('')}</div><div class="v-screen v-cut">${bgs(l.map(s=>s.i))}${steps(l)}</div></div>`;

/* 定案版的圖片：收到檔案後把路徑填進來，版位會自動換成圖片 */
const GUN_IMG={'QJY201':'/c2s1/assets/guns/qjy201-line.svg','LSG-12':'/c2s1/assets/guns/lsg-12-line.svg','AA12':'/c2s1/assets/guns/aa12.webp','P50A':'/c2s1/assets/guns/p50a.webp'};
const GUN_PAGE={"AA12":"/c2s1/guns/aa12/","P50A":"/c2s1/guns/p50a/"};
const MODE_IMG={'發射區禁區':'/c2s1/assets/liftoff.jpg','Arena Breakout｜求生':'/c2s1/assets/mode-survival.webp','暗區：封鎖線':'/c2s1/assets/mode-blockade.webp','灣區：夜幕突擊':'/c2s1/assets/mode-night.webp','排位賽':'/c2s1/assets/mode-ranked.webp'};

/* 新模式 */
const panels=`<div class="v-pan">${M.map((m,i)=>`<button type="button" class="${i?'':'on'}" aria-expanded="${!i}">${V==='f'?(MODE_IMG[m.t]?`<div class="v-bg"><img src="${MODE_IMG[m.t]}" alt=""></div>`:'<div class="v-bg v-ph"><span>模式圖片待補</span></div>'):bgs([m.i])}<span class="nm">${m.t}</span>${tx(m)}</button>`).join('')}</div>`;
const mcards=`<div class="v-cards">${M.map((m,i)=>`<article class="card static c1rv" style="--d:${i%3}"><div class="thumb"><img src="${A(m.i)}" alt="" loading="lazy"><span class="cat">${m.en}</span></div><div class="body"><h3><span>${m.t}</span></h3><p>${m.p}</p></div></article>`).join('')}</div>`;
const drift='<div class="c1-drift" aria-hidden="true"><span data-drift="-1">GUNGNIR PROJECT ／ CHAPTER 2 SEASON 1 ／ GUNGNIR PROJECT ／ CHAPTER 2 SEASON 1 ／</span><span data-drift="1">STAR CITY ／ LAUNCH ZONE ／ STAR CITY ／ LAUNCH ZONE ／ STAR CITY ／</span></div>';
const modes=`<div class="band sp-mode" id="modes" data-st="rocket">${drift}<div class="wrap">${big('NEW MODES','新賽季 新模式')}${{a:mcards,b:panels,c:mcards,d:tabs(M),e:panels,f:panels}[V]}${V==='f'?`<div class="n-modes c1rv"><h3>${NOTES.modes.t}</h3><div class="md">${MD.render(NOTES.modes.md)}</div></div>`:''}</div></div>`;

/* 子彈、配件、槍械更名：接在新槍枝後面 */
const arms=()=>`<div class="n-arms"><div><section class="c1rv"><h3>子彈</h3><dl>${NOTES.ammo.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>
  <section class="c1rv"><h3>配件</h3><ul>${NOTES.parts.map(x=>`<li>${x}</li>`).join('')}</ul></section></div>
  <section class="c1rv"><h3>槍械更名</h3><ul class="n-ren">${NOTES.rename.map(([a,b])=>`<li><span>${a}</span>${ic('arrow')}<b>${b}</b></li>`).join('')}</ul></section></div>
  <section class="n-mat c1rv"><h3>註</h3><dl>${NOTES.mat.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>`;
/* 新槍枝：沿用淺灰通知列 */
const GUN_W={'P50A':'78%'};
const gunImg=n=>GUN_IMG[n]?`<div class="w-img"><img src="${GUN_IMG[n]}" alt="${n}" loading="lazy"></div>`:`<div class="w-img wait">${n} 去背圖待補</div>`;
const gunTx=g=>`<div class="w-tx"><b>${g[0]}</b><span class="w-tag">${g[1]}</span><p>${g[2]}</p></div>`;
const gunBg=g=>`<span class="w-bg" aria-hidden="true">${g[0]}</span>`;
const guns=V==='f'?`<div class="band sp-nt w-band" id="guns"><span class="sp-scene" aria-hidden="true"><i></i></span><div class="wrap">${big('NEW WEAPONS','新槍枝','lite')}
  ${D.guns.slice(0,2).map((g,i)=>{ const u=GUN_PAGE[g[0]], t=u?'a':'article'; return `<${t} ${u?`href="${u}"`:''} class="w-row ${i?'flip':''} c1rv">${gunBg(g)}${u?gunTx(g).replace(/<\/div>$/,`<span class="w-go">查看槍枝資料 ${ic('arrow')}</span></div>`):gunTx(g)}${gunImg(g[0])}</${t}>`; }).join('')}
  <div class="w-pair">${D.guns.slice(2).map((g,i)=>{ const u=GUN_PAGE[g[0]], t=u?'a':'article'; return `<${t} ${u?`href="${u}"`:''} class="c1rv" style="--d:${i};--w:${GUN_W[g[0]]||'100%'}"><div class="w-fig">${gunBg(g)}${gunImg(g[0])}</div>${u?gunTx(g).replace(/<\/div>$/,`<span class="w-go">查看槍枝資料 ${ic('arrow')}</span></div>`):gunTx(g)}</${t}>`; }).join('')}</div>${arms()}</div></div>`:`<div class="band sp-nt" id="guns"><span class="sp-scene" aria-hidden="true"><i></i></span><div class="wrap">${big('NEW WEAPONS','新槍枝','lite')}<ul class="sp-nt-list">${D.guns.map(g=>`<li class="c1rv"><div class="sp-nt-row"><time>${g[0]}</time><span class="nt-ic">${ic('gun')}</span><span class="nt-bar"><span class="nt-tag">${g[1]}</span><p>${g[2]}</p></span></div></li>`).join('')}</ul></div></div>`;

/* 左下選單（沿用）；獨立頁面只列出已公開的頁面 */
const PARTS=[['map','新地圖','NEW MAP'],['modes','新模式','NEW MODES'],['guns','新槍枝','NEW WEAPONS']];
let NAV=PARTS;
const dock=`<div class="c1-prog" aria-hidden="true"><i></i></div><div class="c1-dock"><button type="button" class="c1-trailer c1-navbtn" id="nb" aria-expanded="false" aria-controls="nv"><i class="c1t-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path class="m1" d="M6 8h12"/><path class="m2" d="M6 12h12"/><path class="m3" d="M6 16h12"/></svg></i><span>選單</span></button></div>
<nav class="c1-nav" id="nv" aria-label="頁面導航" hidden style="left:clamp(14px,2vw,28px);bottom:80px"><div class="c1n-in"><div class="c1n-kick"><span>NAVIGATION</span><i></i><span>GUNGNIR · C2S1</span></div><ol class="c1n-list">${NAV.map((n,i)=>`<li style="--n:${i}"><a href="${PAGE?`/c2s1/${n[0]}/`:'#'+n[0]}"${PAGE===n[0]?' aria-current="page"':''}><em></em><b>${n[1]}</b><small>${n[2]}</small></a></li>`).join('')}</ol>${V==='f'?`<div class="c1n-foot" style="--n:${NAV.length}"><a class="c1n-home" href="${PAGE?'/c2s1/beta/':'/'}">${ic('arrow')}<span><b>${PAGE?'回體驗服專區':'回首頁'}</b><small>${PAGE?'C2S1 體驗服':'暗區指南針首頁'}</small></span></a></div>`:''}</div></nav>
<dialog id="pop" aria-labelledby="popTitle"><div class="pop-card"><button type="button" class="pop-x" aria-label="關閉">✕</button><div class="pop-in"><h3 id="popTitle"></h3><p></p><div class="md" hidden></div></div></div></dialog>`;
const st=V==='e'?`<div class="v-stage" aria-hidden="true">${['pad','ignition','liftoff','rocket'].map((n,i)=>`<img data-n="${n}" src="${A(n)}" alt="" class="${i?'':'on'}">`).join('')}</div>`:'';
const partEnd=()=>`<nav class="v-end" aria-label="相關頁面"><div class="wrap"><a href="/c2s1/beta/" class="back">${ic('arrow')}回體驗服專區</a>${PARTS.filter(n=>n[0]!==PAGE).map(n=>`<a href="/c2s1/${n[0]}/"><small>${n[2]}</small>${n[1]}${ic('arrow')}</a>`).join('')}</div></nav>`;
let body=PAGE&&`<h1 class="sr">${{map:'C2S1 新地圖 岡格尼爾－星城',modes:'C2S1 新賽季 新模式',guns:'C2S1 新槍枝'}[PAGE]}</h1>${{map:maps[V],modes:()=>modes,guns:()=>guns}[PAGE]()}${partEnd()}`;
document.body.insertAdjacentHTML('beforeend',`${st}${dock}<main data-page="c2s1" class="on">${body}</main>`);

/* 行為 */
const go=id=>{ history.replaceState(null,'','#'+id); $('#'+id).scrollIntoView({behavior:REDUCED?'auto':'smooth'}); };
$$('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
const pop=$('#pop'), show=m=>{ const doc=m.length>2; $('#popTitle').textContent=m[0]; pop.classList.toggle('doc',doc);
  $('.pop-in>p',pop).textContent=doc?m[2]:m[1]; $('.pop-in>p',pop).hidden=doc&&!m[2]; $('.pop-in>.md',pop).innerHTML=doc?MD.render(m[1]):''; $('.pop-in>.md',pop).hidden=!doc; $$('.md a:has(img)',pop).forEach(a=>{ a.target='_blank'; a.rel='noopener'; }); if(!pop.open){ history.pushState({pop:1},''); pop.showModal(); } $('.pop-in>.md',pop).scrollTop=0; };
$$('[data-more]').forEach(b=>b.onclick=()=>show(D.more[b.dataset.more]));
pop.onclick=e=>{ if(e.target===pop||e.target.closest('.pop-x')) pop.close(); };
if(history.state?.pop) history.replaceState(null,'');
addEventListener('popstate',()=>{ if(pop.open&&!history.state?.pop) pop.close(); });
pop.addEventListener('close',()=>{ if(history.state?.pop) history.back(); });
const nb=$('#nb'),nv=$('#nv'), nav=o=>{ nb.setAttribute('aria-expanded',o); if(o){ nv.hidden=false; nv.offsetWidth; nv.classList.add('open'); } else { nv.classList.remove('open'); setTimeout(()=>{ if(!nv.classList.contains('open')) nv.hidden=true; },300); } };
nb.onclick=()=>nav(nv.hidden); if(!PAGE) $$('.c1n-list a',nv).forEach(a=>a.onclick=e=>{ e.preventDefault(); nav(false); go(a.hash.slice(1)); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!nv.hidden){ nav(false); nb.focus(); } }); document.addEventListener('pointerdown',e=>{ if(!nv.hidden&&!e.target.closest('#nv,#nb')) nav(false); });
$$('[data-tabs]').forEach(w=>{ const b=$$('.v-tabs button',w); b.forEach((x,i)=>x.onclick=()=>{ b.forEach((y,k)=>{ y.classList.toggle('on',k===i); y.setAttribute('aria-selected',k===i); }); $$('.v-bg>*',w).forEach((y,k)=>y.classList.toggle('on',k===i)); $$('.v-tx',w).forEach((y,k)=>y.classList.toggle('on',k===i)); }); });
$$('.v-pan button').forEach((x,i,l)=>x.onclick=()=>{ const d=DOC[M[i].t]; if(d&&x.classList.contains('on')) return show([M[i].t,d.md,d.sub]); l.forEach(y=>{ y.classList.toggle('on',y===x); y.setAttribute('aria-expanded',y===x); }); });
const io=new IntersectionObserver(l=>l.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('c1in'); io.unobserve(e.target); } }),{threshold:.1}); $$('.c1rv,.sp-big').forEach(e=>io.observe(e));
$$('[data-vid],#kv').forEach(v=>v.addEventListener('playing',()=>v.classList.add('live')));
$$('[data-vid]').forEach(v=>{ v.muted=true; if(!REDUCED) new IntersectionObserver(l=>l[0].isIntersecting?v.play().catch(()=>{}):v.pause(),{rootMargin:'100% 0px'}).observe(v); });
const fv=$('#fv'), fvb=$('#fvb');
if(fv){ const fl=$$('.n-flist button'), play=()=>{ fv.controls=true; fvb.hidden=true; fv.play().catch(()=>{}); fv.focus({preventScroll:true}); };
  const pick=i=>{ const f=FILMS[i]; fv.pause(); fv.poster=f.pic; fv.src=f.src; fv.setAttribute('aria-label',f.t); fvb.setAttribute('aria-label','播放影片：'+f.t); $('#ftx').innerHTML=filmTx(f); $('.n-film').classList.toggle('wide',!!f.wide); fl.forEach((b,k)=>{ b.classList.toggle('on',k===i); b.setAttribute('aria-pressed',k===i); }); };
  fv.onplay=fv.onpause=()=>document.documentElement.classList.toggle('film-on',!fv.paused); fvb.onclick=play; pick(0);
  fl.forEach((b,i)=>b.onclick=()=>{ if(!b.classList.contains('on')) pick(i); play(); const r=fv.getBoundingClientRect(); if(r.top<0||r.bottom>innerHeight) fv.scrollIntoView({block:'center',behavior:REDUCED?'auto':'smooth'}); });
  new IntersectionObserver(l=>{ if(!l[0].isIntersecting) fv.pause(); }).observe(fv); }
const tv=$('.v-tour video'), tbox=tv&&tv.closest('.v-tour'), filmOn=()=>document.documentElement.classList.toggle('film-on',[fv,tv].some(v=>v&&!v.paused));
if(tv){ const b=$('.v-tour button'); b.onclick=()=>{ tv.controls=true; b.hidden=true; tv.play().catch(()=>{}); tv.focus({preventScroll:true}); };
  tv.onplay=()=>{ if(fv) fv.pause(); filmOn(); }; tv.onpause=filmOn; if(fv){ fv.onplay=()=>{ tv.pause(); filmOn(); }; fv.onpause=filmOn; } }
const tourOff=()=>{ if(!tv||tv.paused||document.fullscreenElement||tv.webkitDisplayingFullscreen) return; const r=tv.getBoundingClientRect(); if(!tbox.classList.contains('on')||r.bottom<0||r.top>innerHeight) tv.pause(); };
const pin=$('.v-pin'), strip=$('.v-strip'), track=$('.v-track'), wide=matchMedia('(min-width:861px)');
let seg=-1, aim=-1, aimT=0;
const toSeg=i=>{ i=clamp(i,0,S.length-1); aim=i; clearTimeout(aimT); aimT=setTimeout(()=>aim=-1,900); scrollTo({top:pin.offsetTop+(pin.offsetHeight-innerHeight)*(i+.4)/S.length,behavior:REDUCED?'auto':'smooth'}); };
if(pin){ $$('.v-list button',pin).forEach((b,i)=>b.onclick=()=>toSeg(i)); $$('[data-step]',pin).forEach(b=>b.onclick=()=>toSeg((aim<0?seg:aim)+ +b.dataset.step)); }
const dist=()=>track.scrollWidth-innerWidth, fit=()=>{ if(strip) strip.style.height=wide.matches?innerHeight+dist()*1.1+'px':''; }; fit(); addEventListener('resize',fit); addEventListener('load',fit);
let cur=0,raf=0; const glide=()=>{ const t=wide.matches?prog(strip)*dist():0; cur+=(t-cur)*(REDUCED?1:.14); if(Math.abs(t-cur)<.4) cur=t; track.style.transform=`translate3d(${-cur}px,0,0)`; raf=cur===t?0:requestAnimationFrame(glide); };
const drifts=$$('[data-drift]'), sts=$$('[data-st]');
onScroll(()=>{ const vh=innerHeight;
  if(!PAGE) $('.c1-dock').classList.toggle('tuck',$('.sp-notice').getBoundingClientRect().bottom>vh*.5);
  $('.c1-prog i').style.transform=`scaleX(${scrollY/Math.max(1,document.documentElement.scrollHeight-vh)})`;
  if(!REDUCED) drifts.forEach(e=>{ const r=e.parentElement.getBoundingClientRect(); if(r.bottom>0&&r.top<vh) e.style.setProperty('--dx',((r.top+r.height/2-vh/2)/vh*e.dataset.drift*Math.min(innerWidth,1600)*.18).toFixed(1)+'px'); });
  if(pin){ const k=Math.min(S.length-1,Math.floor(prog(pin)*S.length)); if(k!==seg){ seg=k; ['.v-bg>*','.v-tx','.v-list button','.v-dots i'].forEach(q=>$$(q,pin).forEach((e,i)=>e.classList.toggle('on',i===k))); $$('.v-dots b',pin).forEach(e=>e.textContent=S[k].t); $$('[data-step]',pin).forEach(b=>b.disabled=!S[k+ +b.dataset.step]); } tourOff(); }
  if(strip&&!raf) raf=requestAnimationFrame(glide);
  if(V==='e'){ const s=sts.filter(e=>e.getBoundingClientRect().top<vh*.55).pop()||sts[0]; $$('.v-stage img').forEach(i=>i.classList.toggle('on',i.dataset.n===s.dataset.st)); }
});
if(!PAGE&&location.hash&&NAV.some(n=>'#'+n[0]===location.hash)) $(location.hash).scrollIntoView({behavior:'instant'});
Embers.start();
if(V!=='f'&&!/clean/.test(location.search)) document.body.insertAdjacentHTML('beforeend',`<nav id="sw" aria-label="切換提案"><a href="index.html">總覽</a>${'abcde'.split('').map(x=>`<a href="${x}.html" ${x===V?'aria-current="page"':''}>${x.toUpperCase()}</a>`).join('')}</nav>`);
