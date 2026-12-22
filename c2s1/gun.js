// 槍枝資料頁：原始檔用 /c2s1/guns/aa12/ 開啟，發佈後每把槍一個網址（guns/aa12/），資料在 gun-data.js
const ID=(document.documentElement.dataset.gun||new URLSearchParams(location.search).get('id')||'').toLowerCase(), KEY=GUNS[ID]?ID:'aa12', G=GUNS[KEY];
const ic=n=>`<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
const big=(en,zh,c='dark')=>`<div class="sp-big ${c}"><b>${en}</b><span><em>${zh}</em><small>GUNGNIR · C2S1</small></span></div>`;
const LINE=['qjy201','lsg-12'];   // 暫用描邊線稿的槍，有清楚的去背圖後從這裡拿掉
const COL=['子彈穿透','基礎傷害','護甲傷害','彈藥初速','精準度','垂直後座控制','水平後座控制','導致創口機率'];
document.title=`${G.name} ${G.kind}｜C2S1 岡格尼爾`;
document.body.insertAdjacentHTML('beforeend',`<main data-page="c2s1" class="on">
<div class="band sp-nt w-band g-top"><span class="sp-scene" aria-hidden="true"><i></i></span><div class="wrap">
  <nav class="g-nav" aria-label="槍枝"><a class="g-back" href="/c2s1/guns/">${ic('arrow')}返回新槍枝</a><div>${Object.entries(GUNS).map(([k,g])=>`<a href="/c2s1/guns/${k}/" ${k===KEY?'aria-current="page"':''}>${g.name}</a>`).join('')}</div></nav>
  <h1 class="sr">${G.name} ${G.kind}</h1>${big(G.name,G.kind,'lite')}
  <div class="g-stage"><span class="w-bg" aria-hidden="true">${G.name}</span>
    <img class="g-gun" src="/c2s1/assets/guns/${KEY}${LINE.includes(KEY)?'-line.svg':'.webp'}" alt="${G.name} ${G.kind}">
    <dl class="g-stat">${G.stats.map(([n,v,m])=>`<div><dt>${n}</dt><dd>${v}</dd><i style="--v:${Math.min(1,v/m)}"></i></div>`).join('')}</dl>
    <div class="g-info"><div class="g-out"><img src="/c2s1/assets/guns/${KEY}-outline.webp" alt="${G.name} 剪影"></div><p>${G.desc}</p></div></div>
  <dl class="g-spec">${G.spec.map(([n,v])=>`<div><dt>${n}</dt><dd>${v}</dd></div>`).join('')}</dl>
</div></div>
<div class="band sp-mode"><div class="wrap">${big('AMMO','子彈數據')}
  <table class="g-ammo"><thead><tr><th scope="col">子彈名稱</th>${COL.map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${G.ammo.map(a=>`<tr><th scope="row"><img src="/db/img/bullet/${a.id}.webp" alt="" loading="lazy">${a.n}</th>${a.v.map((v,i)=>`<td data-l="${COL[i]}">${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div></main>`);
const io=new IntersectionObserver(l=>l.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('c1in'); io.unobserve(e.target); } }),{threshold:.1}); $$('.sp-big,.g-stat').forEach(e=>io.observe(e));
Embers.start();
