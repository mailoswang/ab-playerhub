// 開季時間（暫定：中國官網公告 1 月 8 日；正式服時間確認後改這一行）
const SEASON_START='2027-01-08T00:00:00+08:00', START_LABEL='2027.01.08（暫定）';
// 文字取自體驗服更新公告；標「待補」的是預留位置
const D={
  map:{t:'岡格尼爾',s:'岡格尼爾－星城 新地圖登場',
    p:'卡莫納岡格尼爾發射基地的指揮控制區域，代號「星城」或「星城中心」。作為岡格尼爾計劃的重要基地之一，本應和暗區內的一切毫無瓜葛，但隨著神秘勢力「卡莫納人」的委託於特遣隊員中分發流轉，這裡也溜進了一些本不應出現於此的傢伙。',
    k:[['權限卡與「黑色行動」平板','進入對戰自動獲得「黑色行動」平板。擊敗本地守軍並拾取權限卡，提升權限等級，即可進入頂層 LCC 區域。'],
       ['首局探索','首次進入封鎖區和強化封鎖區時，不會遇到其他敵對僱傭兵。']]},
  lore:{t:'歷史由來',p:'待補：岡格尼爾計劃與星城的背景故事'},
  boss:{t:'首領',p:'待補：首領名稱、出沒區域、小隊組成與信物'},
  modes:[
    ['發射區禁區','限時模式','星城核心區的發射區遭委員會封鎖，環境極度危險。區域首領必定出現並攜帶金色物資，突襲補給掉落率加倍。','silo'],
    ['Arena Breakout｜求生','全新模式','以倖存者據點為核心：建造、製作、戰鬥。在岡格尼爾、要塞、農場、灣區之間完成任務，達成終極目標。','suits'],
    ['暗區：封鎖線','全新卡牌對戰','使用士兵、命令、武器三類卡牌與指揮官技能，清空敵方指揮官的健康值。','redroom'],
    ['灣區：夜幕突擊','限時模式','灣區進入黑夜，需要夜視設備協助作戰，並可用隊友身分牌召回隊友。','rail'],
    ['要塞風暴','限時模式','沙塵暴降低能見度並干擾聲紋。蒐集機密情報，解鎖要塞寶藏。','dam']],
  guns:[
    ['QJY201','通用機槍','常規物資。使用 7.62×51mm 彈藥的新一代通用機槍，可在高速與穩定兩種射擊模式之間切換。'],
    ['LSG-12','鴨嘴霰彈槍','賽季物資。使用 12×70mm 彈藥、配備鴨嘴式喉縮器的特殊霰彈槍，發射的霰彈呈扇形散布。'],
    ['AA12','霰彈槍，回歸','賽季物資。'],
    ['P50A','手槍，回歸','賽季物資。']],
  more:[
    ['運輸工具','「高山之民」裝甲巡邏車與「拉力-190」拉力摩托車登場，摩托車新增後座乘客位。'],
    ['平衡性調整','多款子彈、槍械、配件與偵測道具的數值調整。'],
    ['能力更新','新能力「最後機會」與「強效癒合」。'],
    ['動作與操作手感','新增左手投擲，改善高倍鏡開火與聲紋指示表現。'],
    ['物品更新','新增文明之聲唱片、「岡格尼爾」發射軌道模型等高價值物品。'],
    ['系統功能','新增互選配對，改善無人殘局等待與「再來一套」整備邏輯。']]
};
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const art=n=>`assets/${n}.jpg`;
function tickCd(){
  const s=Math.max(0,Math.floor((new Date(SEASON_START)-Date.now())/1000));
  const v={d:Math.floor(s/86400),h:Math.floor(s/3600)%24,m:Math.floor(s/60)%60,s:s%60};
  $$('[data-cd]').forEach(e=>{ const t=String(v[e.dataset.cd]).padStart(2,'0'); if(e.textContent!==t) e.textContent=t; });
}
// 捲動進度：元素貼頂到離開的 0–1
const prog=el=>{ const r=el.getBoundingClientRect(); return clamp(-r.top/Math.max(1,r.height-innerHeight)); };
function onScroll(fn){
  let q=0; const g=()=>{ if(!q) q=requestAnimationFrame(()=>{ q=0; fn(); }); };
  addEventListener('scroll',g,{passive:true}); addEventListener('resize',g); fn();
}
function boot(n){
  $$('[data-start]').forEach(e=>e.textContent=START_LABEL);
  tickCd(); setInterval(tickCd,1000);
  const io=new IntersectionObserver(l=>l.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }),{threshold:.12});
  $$('.rv').forEach(e=>io.observe(e));
  $$('video[data-bg]').forEach(v=>{ v.muted=true; if(!REDUCED) new IntersectionObserver(l=>l[0].isIntersecting?v.play().catch(()=>{}):v.pause()).observe(v); });
  if(/clean/.test(location.search)) return;
  const f=['1-liftoff','2-corridor','3-poster','4-control','5-film'], s=document.createElement('nav');
  s.id='sw'; s.setAttribute('aria-label','切換提案');
  s.innerHTML='<a href="index.html">總覽</a>'+f.map((x,i)=>`<a href="${x}.html" ${i+1===n?'aria-current="page"':''}>${i+1}</a>`).join('');
  document.body.append(s);
}
const CD='<span class="u"><b data-cd="d">00</b><i>天</i></span><span class="u"><b data-cd="h">00</b><i>時</i></span><span class="u"><b data-cd="m">00</b><i>分</i></span><span class="u"><b data-cd="s">00</b><i>秒</i></span>';
const slots=(n,label)=>Array.from({length:n},()=>`<li class="slot"><span>${label}</span></li>`).join('');
