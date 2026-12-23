// 槍枝資料頁：原始檔用 /c2s1/guns/aa12/ 開啟，發佈後每把槍一個網址（guns/aa12/），資料在 gun-data.js
const ID=(document.documentElement.dataset.gun||new URLSearchParams(location.search).get('id')||'').toLowerCase(), KEY=GUNS[ID]?ID:'aa12', G=GUNS[KEY];
const ic=n=>`<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
const big=(en,zh,c='dark')=>`<div class="sp-big ${c}"><b>${en}</b><span><em>${zh}</em><small>GUNGNIR · C2S1</small></span></div>`;
const SHOW_AMMO=true;   // 子彈數據（讀網站資料庫）；改成 false 就會隱藏
const COL=['子彈穿透','基礎傷害','護甲傷害','彈藥初速','精準度','垂直後座控制','水平後座控制','導致創口機率'];
const statHTML=l=>l.map(([n,v,m])=>`<div><dt>${n}</dt><dd>${v}</dd><i style="--v:${Math.min(1,v/m)}"></i></div>`).join(''), specHTML=l=>l.map(([n,v])=>`<div><dt>${n}</dt><dd>${v}</dd></div>`).join('');
document.title=`${G.name} ${G.kind}｜C2S1 岡格尼爾`;
document.body.insertAdjacentHTML('beforeend',`<main data-page="c2s1" class="on">
<div class="band sp-nt w-band g-top"><span class="sp-scene" aria-hidden="true"><i></i></span><div class="wrap">
  <nav class="g-nav" aria-label="槍枝"><a class="g-back" href="/c2s1/#guns">${ic('arrow')}返回新槍械</a><div>${Object.entries(GUNS).map(([k,g])=>`<a href="/c2s1/guns/${k}/" ${k===KEY?'aria-current="page"':''}>${g.name}</a>`).join('')}</div></nav>
  <h1 class="sr">${G.name} ${G.kind}</h1>${big(G.name,G.kind)}
  <div class="g-stage"><span class="w-bg" aria-hidden="true">${G.name}</span>
    <img class="g-gun" src="/c2s1/assets/guns/${KEY}.webp" alt="${G.name} ${G.kind}">
    <dl class="g-stat">${statHTML(G.stats)}</dl>
    <div class="g-info"><div class="g-out"><img src="/c2s1/assets/guns/${KEY}-outline.webp" alt="${G.name} 剪影"></div><p>${G.desc}</p></div></div>
  <dl class="g-spec">${specHTML(G.spec)}</dl>
</div></div>
${SHOW_AMMO?`<div class="band sp-mode"><div class="wrap">${big('AMMO','子彈數據')}
  <table class="g-ammo"><thead><tr><th scope="col">子彈名稱</th>${COL.map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead><tbody id="ammo"></tbody></table></div></div>`:''}</main>`);
// 槍枝數值直接讀網站資料庫（db/data/gun.json）；gun-data.js 的數值只在載入前或讀取失敗時顯示
const STAT={垂直後座控制:'itemVerticalRecoil',水平後座控制:'itemHorizontalRecoil',人機工效:'itemEngonomics',精準度:'itemAdsMoa',腰射穩定度:'itemAccuracy',有效射程:'itemEffectiveDistance'};
const SPEC={'重量（公斤）':x=>x.itemWeight,所佔格子:x=>x.itemSizeX?x.itemSizeX+'×'+x.itemSizeY:'',口徑:x=>String(x.itemCaliber).replace('x','×'),槍口初速:x=>x.itemMuzzleVelocity,理論射速:x=>x.itemFireRate,彈匣容量:x=>String(x.itemMagazinesCapacity).replace(/\//g,' / '),射擊模式:x=>x.itemTypesOfFire.split(/[;；]\s*/).join('／'),擊發威力:x=>x.itemFirePower,射擊體力損耗:x=>x.itemStaminaCost,受擊懲罰控制:x=>x.itemHitControl,移動腰射控制:x=>x.itemMovingHipControl,更換彈匣速度:x=>x.itemReloadSpeed,檢查彈匣速度:x=>x.itemCheckMagSpeed};
fetch('/db/data/gun.json').then(r=>r.json()).then(({gun})=>{ const x=gun.find(g=>String(g.itemID)===String(G.id)); if(!x) return;
  const spec=Object.entries(SPEC).map(([n,f])=>[n,f(x)]).filter(([,v])=>v!==''&&v!=null);
  $('.g-stat').innerHTML=statHTML(G.stats.map(([n,,m])=>[n,x[STAT[n]],m])); $('.g-spec').innerHTML=specHTML([...spec,...G.spec.filter(([n])=>!SPEC[n])]); }).catch(()=>{});
// 子彈數據直接讀網站資料庫（db/data/bullet.json），列出同口徑的全部子彈；沒有值的欄位顯示「-」
if(SHOW_AMMO) fetch('/db/data/bullet.json').then(r=>r.json()).then(({bullet})=>{
  const sg=v=>v===''||v==null?'-':(+v>0?'+':'')+v, dash=v=>v===''||v==null?'-':v;
  $('#ammo').innerHTML=bullet.filter(b=>String(b.itemID).startsWith(G.ammo)).map(b=>{ const v=[dash(b.itemPenetrationFactor),dash(b.itemBaseDamage),dash(b.itemArmorDamage),b.itemBaseSpeed?b.itemBaseSpeed+' m/s':'-',sg(b.itemMoa),sg(b.itemVerticalRecoil),sg(b.itemHorizontalRecoil),dash(b.itemBleedProbabilityDisplay)];
    return `<tr><th scope="row"><img src="/db/img/bullet/${b.itemID}.webp" alt="" loading="lazy">${b.itemName}</th>${v.map((x,i)=>`<td data-l="${COL[i]}">${x}</td>`).join('')}</tr>`; }).join(''); }).catch(()=>{ $('#ammo').innerHTML=`<tr><td colspan="${COL.length+1}">子彈數據暫時無法載入</td></tr>`; });
const io=new IntersectionObserver(l=>l.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('c1in'); io.unobserve(e.target); } }),{threshold:.1}); $$('.sp-big,.g-stat').forEach(e=>io.observe(e));
Embers.start();
