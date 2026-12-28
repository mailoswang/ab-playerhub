const Plan=(()=>{
  const T=[
    ['保險箱','M3 2h18v18H3zM5 4v14h14V4zM12 6.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zM12 8.3a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4zM12 10a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM5 20.8h3V22H5zM16 20.8h3V22h-3zM6 5h12v12H6z'],
    ['武器箱','M5 3.5h14l1.5 3h-17zM2.5 7.8h19V21h-19zM6 11v2.6h6.6l.9 1h1.3l1.2 4h2.6l-1-4.6V11z'],
    ['軍用補給箱','M4 5h16l1.8 1.6V10h-6.2l-1 1.6H9.4L8.4 10H2.2V6.6zM3 11.2h4.7l1 1.6h6.6l1-1.6H21l-.8 8.3H3.8z'],
    ['空投罐','M12 2c5 0 9 3 9.5 7.2-1.6-1.3-3.6-1.3-5 0-1.4-1-7.6-1-9 0-1.4-1.3-3.4-1.3-5 0C3 5 7 2 12 2zM3.4 10l1-.4 4.2 5H7.3zM20.6 10l-1-.4-4.2 5h1.3zM6 15.6h12V22H6z'],
    ['物資箱','M2 6.5 9 4l3 1.6L15 4l7 2.5-2.6 3L12 7 4.6 9.5zM1.6 11.5 4 10l7.4 2.7-2.2 3.3zM22.4 11.5 20 10l-7.4 2.7 2.2 3.3zM4.5 14.3l5.2 3 1.7-2.5V21l-6.9-2.5zM19.5 14.3l-5.2 3-1.7-2.5V21l6.9-2.5z'],
    ['工具箱','M4.5 3.5h15l2 2.6h-19zM2.5 7h19v14h-19zM7 9.3l-.9.9.9 2 1.2.4 2.3 2.3-3.6 3.5 1.5 1.5 3.5-3.6 2.9 2.9c.9.9 2.6-.7 1.7-1.7l-3-2.9 3.9-3.9-.9-.9-3.9 3.9-2.3-2.3-.4-1.2z'],
    ['醫療箱','M7.5 5.5V3.8L9.2 2.5h4.6l1.7 1.3v1.7h2.7L20 7.3v12L18 21H4.3L2.5 19.3v-12l1.8-1.8zM9.2 5.5h4.6V4.2H9.2zM9.7 9v2.8H6.9v3h2.8v2.8h3v-2.8h2.8v-3h-2.8V9zM21 8.2l1.2.8v9.2l-1.2.8z'],
    ['行李箱','M8 1.5h8V6h2.5L20 7.5V19l-1 1h-.6a1.9 1.9 0 1 1-3.6 0H9.2a1.9 1.9 0 1 1-3.6 0H5l-1-1V7.5L5.5 6H8zM9.6 3v3h4.8V3zM9 8v1.2h6V8z'],
    ['電腦','M1.5 4h14v11.5h-14zM3 13.2v1h11v-1zM7 16.3h3l.4 1.7h2.1v1.5h-8V18h2.1zM17 4h5.5v15.5H17zM18.2 5.5V7h3.1V5.5zM18.2 8.2v1h3.1v-1zM19.7 14a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8z'],
    ['外套','M8.3 3 12 8l3.7-5 2.3 1.6V21H6V4.6zM5 6v12.5L1 17.2zM19 6v12.5l4-1.3z'],
    ['手提箱','M8 3h8l1 1v2.5h4.5V20h-1.8v1h-2v-1H6.3v1h-2v-1H2.5V6.5H7V4zM8.7 4.7v1.8h6.6V4.7z'],
    ['運動包','M6 5h12.5l3.3 7.5L22 18l-5 2.5L3.5 19 2 17.5 3 9zM5.5 7l-.6 1.4L15 9.8l2.5-2.3-1.2-.5-1.9 1.2zM6 17.5h1.5v-3.8l1.2-1h4l1 1V18h1.5v-5l-1.8-1.9H8L6 12.9z'],
    ['抽屜','M7 3.5h10V10h-2.5l-1 1.7h-3L9.5 10H7zM5.5 5v5.5H3zM18.5 5v5.5H21zM2.5 11.8h6L9.6 13.5h4.8l1.1-1.7h6V20.5h-19zM8.5 15.5v1.7h7v-1.7z'],
    ['收銀機','M6 2.5h5v2h9l1.3 8.5H2.7L4 4.5h2zM6 6.3l-.4 2.7h12.8L18 6.3zM5 10.6v1h7v-1zM13.5 10.6v1h1.6v-1zM16.5 10.6v1h1.6v-1zM2 14.2h20v7H2zM10.5 16.7v1.5h3v-1.5z'],
    ['實驗品箱','M12 1.5l9 3.7L12.2 9 3 5.2zM2.5 6.7l8.9 3.6V22.5l-8.9-4.3zM21.5 6.7l-8.9 3.6V22.5l8.9-4.3zM14.3 12.5l5-2v1.5l-5 2zM14.3 15.3l3-1.2v1.5l-3 1.2z'],
    ['遺留箱','M4.5 6.5 19 5l3.5 3.3L9 10.2 7.8 7.8 1.5 10zM2 11.3 7 9.5l1.2 2.2-.4 1L3 13.5zM9.2 11.7l12.9-1.9-1.4 6.7L6.5 20 4 14.7l4.8-1z']].map(([n,d])=>[n,d.replace(/(\.\d)00/g,'$1')]);
  const COL=['#ffc53d','#e5641c','#e0483e','#b06bff','#d9a066','#7fa7ff','#ff7fb0','#5fd0e6','#4d8dff','#c9b8ff','#ffb0a0','#36c9a8','#c8d0d8','#ffe08a','#8ce0ff','#ff9f43'], ALL=-1;
  const MARK={up:'M0-10 5.5-4H2V3.5H-2V-4H-5.5zM-7-1.5h2V10h-2zM5-1.5h2V10H5zM-4 5.5H4v2H-4z',
    down:'M0 10-5.5 4H-2V-3.5H2V4H5.5zM-7-10h2V1.5h-2zM5-10h2V1.5H5zM-4-7.5H4v2H-4z',
    lift:'M0-12 3-9H-3zM0 12 3 9H-3zM-7-7.5H7v15H-7zM-4.5-5v10.5h3.7V-5zM.8-5v10.5h3.7V-5z',
    cable:'M-1-11h2v4h6.5V6.5H1V11h-2V6.5h-6.5V-7H-1zM1.5-4.5v8.5H5v-8.5z'};
  const RUN='M13.5 5.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM9.9 19.4l1-4.4 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7-1.6 8.1-4.9-1-.4 2z';
  const exit=([a,b,c])=>`<g data-p="${a},${b}"${c?' class="if"':''}><rect class="bg" x="-11.5" y="-11.5" width="23" height="23"/><path d="${RUN}" transform="translate(-10.6 -10.2) scale(.85)"/>${c?'<text class="c" y="-19">條件</text>':''}</g>`;
  const lever=([a,b])=>`<g data-p="${a},${b}" class="lv"><rect class="bg" x="-11.5" y="-11.5" width="23" height="23"/><circle cx="-6.6" cy="-7" r="2.4"/><path d="M4.4-10H7.4v20H4.4zM8.7-10h1v20h-1zM-5.6 4.4-2.6 9.6-8.2 9.8z"/><path class="ln" d="M-6.6-7-.2-1.6M4.6-3.6a4 4 0 0 0 0 8M-9 0q0 4.6 2.8 6.6"/></g>`;
  const ZONE=['dark','light','brown','blue','green'], F0=3, T0=1, MAX=7, NOTE='不包括局內隨機刷新的容器';
  const icon=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/></svg>`;
  const x=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const stage='<svg class="pl-map" role="img"></svg>';
  const html=(full)=>`<div class="pl${full?' pl-full':''}" data-plan><div class="pl-in">
    <p class="pl-note">${NOTE}</p><p class="pl-key"></p>
    <div class="pl-types" role="group" aria-label="物資類型"><button type="button" data-all="1">${icon('M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z')}<span>全部顯示</span><b></b></button>${T.map(([n,d],i)=>`<button type="button" data-t="${i}" style="--c:${COL[i]}">${icon(d)}<span>${n}</span><b></b></button>`).join('')}</div>
    <div class="pl-stage">${stage}<p class="pl-msg" role="status"></p></div>
    <div class="pl-floors" role="group" aria-label="樓層">${PLAN.f.map((f,i)=>`<button type="button" data-f="${i}" aria-label="${f.n}">${f.n.replace(/^星城/,'<i>星城</i>')}</button>`).join('')}</div>
    <div class="pl-zoom"><span class="pl-n" aria-hidden="true"><i>N</i><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5"/><path d="M12 4l2.6 8L12 20l-2.6-8z"/></svg></span><button type="button" data-z="1.6" aria-label="放大"><svg class="gi" viewBox="0 0 24 24" aria-hidden="true"><path d="M10.2 4h3.6v6.2H20v3.6h-6.2V20h-3.6v-6.2H4v-3.6h6.2z"/></svg></button><button type="button" data-z=".625" aria-label="縮小"><svg class="gi" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10.2h16v3.6H4z"/></svg></button>${full?'':`<button type="button" data-open aria-label="全螢幕開啟">${x('M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5')}</button>`}</div>
  </div></div>`;

  const draw=(svg,f)=>{ svg.innerHTML=`${ZONE.map(z=>f.z[z]?`<path class="z-${z}" fill-rule="evenodd" d="${f.z[z]}"/>`:'').join('')}<path class="z-wall" fill-rule="evenodd" d="${f.w}"/><path class="z-line" d="${f.l}"/><g class="pl-i">${f.i.map(([a,b,k])=>`<g data-p="${a},${b}"><path fill-rule="evenodd" d="${MARK[k]}"/></g>`).join('')}</g><g class="pl-l"></g><g class="pl-t">${f.t.map(([a,b,n,g])=>`<g data-p="${a},${b}"${g?' class="big"':''}><text>${n}</text></g>`).join('')}</g><g class="pl-e">${f.g.map(lever).join('')}${f.e.map(exit).join('')}</g><g class="pl-d"></g>`; };
  const dots=(svg,l=[])=>{ const g=svg.querySelector('.pl-d'); g.innerHTML=l.map(([a,b],i)=>`<g data-p="${a},${b}"><g class="dot" style="--i:${Math.min(i,12)}"><circle class="gl" r="10"/><circle r="5.5"/></g></g>`).join(''); };
  const all=(svg,f)=>{ const l=T.flatMap(([n,d],t)=>(f.d[t]||[]).map(([a,b])=>({t,a,b,x:0,y:0})));
    svg.querySelector('.pl-d').innerHTML=`<g class="ba">${l.map(p=>`<g style="--c:${COL[p.t]}"><title>${T[p.t][0]}</title><circle r="10"/><path fill-rule="evenodd" d="${T[p.t][1]}" transform="scale(.56) translate(-12 -12)"/></g>`).join('')}</g>`;
    svg.querySelector('.pl-l').innerHTML='<path/><path class="o"/>'; const g=svg.querySelectorAll('.ba>g'); l.forEach((p,i)=>p.e=g[i]); return l; };
  const spread=(svg,l,u,k,R)=>{ const B=[]; svg.querySelectorAll('.pl-t>g,.pl-e>g,.pl-i>g').forEach(e=>{ if(e.style.display==='none') return; const [a,b]=e.dataset.p.split(',').map(n=>n/u), c=e.parentNode.classList; let w=6*k,h=8.5*k,t=h; if(c.contains('pl-t')){ const z=(e.classList.contains('big')?19:14)*k; w=e.textContent.length*z/2; h=t=z*.52; } else if(c.contains('pl-e')){ w=h=t=12*k; if(e.classList.contains('if')) t=25*k; } B.push([a-w,b-t,a+w,b+h,c.contains('pl-t')?'t':c.contains('pl-e')?'e':'i']); });
    for(const p of B) for(const o of B) if(p[4]==='e'&&o[4]==='t'&&o[1]<p[3]+R*2.2&&p[1]<o[3]+R*2.2&&Math.min(o[2],p[2])-Math.max(o[0],p[0])>R){ const m=[Math.min(o[0],p[0]),Math.min(o[1],p[1]),Math.max(o[2],p[2]),Math.max(o[3],p[3])]; m.forEach((n,i)=>{ o[i]=p[i]=n; }); }
    const p=l.map((o,i)=>{ const X=o.a/u,Y=o.b/u; return {X,Y,x:X+Math.cos(i*2.4)*.3,y:Y+Math.sin(i*2.4)*.3}; }), far=R*9, near=[], box=p.map(o=>B.filter(b=>o.X>b[0]-far&&o.X<b[2]+far&&o.Y>b[1]-far&&o.Y<b[3]+far));
    for(let i=0;i<p.length;i++) for(let j=i+1;j<p.length;j++) if(Math.abs(p[i].X-p[j].X)<far&&Math.abs(p[i].Y-p[j].Y)<far) near.push([p[i],p[j]]);
    for(let n=0;n<420;n++){ if(n<300) for(const o of p){ o.x+=(o.X-o.x)*.03; o.y+=(o.Y-o.y)*.03; }
      for(const [a,b] of near){ const x=b.x-a.x,y=b.y-a.y,d=x*x+y*y,m=R*2.1; if(d<m*m){ const e=Math.sqrt(d)||.01,g=(m-e)/e/2; a.x-=x*g; a.y-=y*g; b.x+=x*g; b.y+=y*g; } }
      p.forEach((o,i)=>{ for(const [l,t,r,b] of box[i]){ const x=o.x-Math.max(l,Math.min(r,o.x)),y=o.y-Math.max(t,Math.min(b,o.y)),d=Math.hypot(x,y); if(!d){ const m=Math.min(o.x-l,r-o.x,o.y-t,b-o.y); if(m===o.x-l) o.x=l-R; else if(m===r-o.x) o.x=r+R; else if(m===o.y-t) o.y=t-R; else o.y=b+R; } else if(d<R){ o.x+=x/d*(R-d); o.y+=y/d*(R-d); } } }); }
    return p.map(o=>[o.x-o.X,o.y-o.Y]); };
  const stick=(svg,l,u,R)=>{ let a='',b=''; const w=R*.2*u; l.forEach(p=>{ const x=p.a+p.x*u,y=p.b+p.y*u; p.e.setAttribute('transform',`translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${(u*R/10.7).toFixed(4)})`); if(Math.hypot(p.x,p.y)>R*.9){ a+=`M${p.a} ${p.b}L${x.toFixed(1)} ${y.toFixed(1)}`; b+=`M${p.a} ${p.b}h.01`; } });
    const [m,n]=svg.querySelector('.pl-l').children; m.setAttribute('d',a); n.setAttribute('d',b); m.style.strokeWidth=u*1.1; n.style.strokeWidth=w*2; };
  const apply=(svg,v,w,h,k=1)=>{ svg.setAttribute('viewBox',`${(v.x-w*v.u/2).toFixed(2)} ${(v.y-h*v.u/2).toFixed(2)} ${(w*v.u).toFixed(2)} ${(h*v.u).toFixed(2)}`);
    const put=(e,s)=>{ const [a,b]=e.dataset.p.split(','); e.setAttribute('transform',`translate(${a} ${b}) scale(${(v.u*s).toFixed(4)})`); return [+a,+b]; };
    svg.querySelectorAll('.pl-i>g').forEach(e=>put(e,.8*k)); svg.querySelectorAll('.pl-d>[data-p],.pl-e>g').forEach(e=>put(e,k));
    const used=[]; [...svg.querySelectorAll('.pl-t>g')].sort((a,b)=>b.classList.contains('big')-a.classList.contains('big')).forEach(e=>{ const [a,b]=put(e,k), s=(e.classList.contains('big')?19:14)*k*v.u, hw=e.textContent.length*s/2+3*v.u, hh=s*.62; const hit=used.some(q=>Math.abs(q[0]-a)<q[2]+hw&&Math.abs(q[1]-b)<q[3]+hh); e.style.display=hit?'none':''; if(!hit) used.push([a,b,hw,hh]); }); };
  const fitOf=(f,w,h,p)=>{ const [a,b,c,d]=f.b; return {x:(a+c)/2,y:(b+d)/2,u:Math.max((c-a)/Math.max(40,w-p*2),(d-b)/Math.max(40,h-p*2))}; };

  const vis=new Set(), io=new IntersectionObserver(l=>{ l.forEach(e=>vis[e.isIntersecting?'add':'delete'](e.target)); document.documentElement.classList.toggle('plan-on',vis.size>0); },{threshold:.15}), seen=e=>io.observe(e);
  function mount(el){
    const q=s=>el.querySelector(s), qa=s=>[...el.querySelectorAll(s)], svg=q('.pl-map'), st=q('.pl-stage'), msg=q('.pl-msg');
    let F=-1,K=null,v=null,fit=null,W=0,H=0,raf=0,L=null,tm=0,mv=0,key='';
    const small=()=>W<420, pad=()=>small()?10:22;
    const lim=n=>{ const [a,b,c,d]=PLAN.f[F].b; n.u=Math.min(fit.u,Math.max(fit.u/MAX,n.u)); const mx=Math.max(0,(c-a)/2-W*n.u/2+pad()*n.u), my=Math.max(0,(d-b)/2-H*n.u/2+pad()*n.u); n.x=Math.min(fit.x+mx,Math.max(fit.x-mx,n.x)); n.y=Math.min(fit.y+my,Math.max(fit.y-my,n.y)); return n; };
    const show=n=>{ v=lim(n); const m=1214/fitOf(PLAN.f[F0],W,H,pad()).u, k=Math.min(1,Math.max(.75,m/480)*(fit.u/v.u)**.35); apply(svg,v,W,H,k);
      if(L){ const R=Math.min(12,Math.min(10,2.8+m/150+(L.length<60?1.5:0))*(fit.u/v.u)**.4), now=[F,v.u.toFixed(4),W,H].join(); stick(svg,L,v.u,R); if(now!==key){ clearTimeout(tm); if(key) tm=setTimeout(()=>settle(k,R,1),90); else settle(k,R); key=now; } } const z=v.u<fit.u*.985; st.classList.toggle('zoomed',z); q('[data-z=".625"]').disabled=!z; q('[data-z="1.6"]').disabled=v.u<=fit.u/MAX*1.01; };
    const settle=(k,R,soft)=>{ cancelAnimationFrame(mv); const l=L,to=spread(svg,l,v.u,k,R),from=l.map(p=>[p.x,p.y]),t0=performance.now(); const f=t=>{ if(L!==l) return; const e=soft&&!REDUCED?1-(1-Math.min(1,Math.max(0,(t-t0)/200)))**3:1; l.forEach((p,i)=>{ p.x=from[i][0]+(to[i][0]-from[i][0])*e; p.y=from[i][1]+(to[i][1]-from[i][1])*e; }); stick(svg,l,v.u,R); if(e<1) mv=requestAnimationFrame(f); }; f(t0); };
    const glide=n=>{ cancelAnimationFrame(raf); n=lim({...n}); const a={...v},t0=performance.now(); if(REDUCED) return show(n); const f=t=>{ const k=Math.min(1,Math.max(0,(t-t0)/260)),e=1-(1-k)**3; show({x:a.x+(n.x-a.x)*e,y:a.y+(n.y-a.y)*e,u:a.u*(n.u/a.u)**e}); if(k<1) raf=requestAnimationFrame(f); }; raf=requestAnimationFrame(f); };
    const at=(u,cx,cy)=>{ const r=st.getBoundingClientRect(),dx=(cx??r.left+W/2)-r.left-W/2,dy=(cy??r.top+H/2)-r.top-H/2; u=Math.min(fit.u,Math.max(fit.u/MAX,u)); return {x:v.x+dx*(v.u-u),y:v.y+dy*(v.u-u),u}; };
    const size=()=>{ const w=st.clientWidth,h=st.clientHeight; if(!w||!h||F<0) return; const z=v&&fit?v.u/fit.u:1,o=v; W=w; H=h; fit=fitOf(PLAN.f[F],W,H,pad()); cancelAnimationFrame(raf); show(o?{x:o.x,y:o.y,u:fit.u*z}:{...fit}); };
    const set=(f,t)=>{ const nf=f!==F, f1=PLAN.f[f]; if(nf){ F=f; draw(svg,f1); v=null; }
      if(nf||t!==K){ K=t; clearTimeout(tm); cancelAnimationFrame(mv); key=''; L=null; if(t===ALL) L=all(svg,f1); else { svg.querySelector('.pl-l').innerHTML=''; dots(svg,f1.d[t]); } }
      qa('[data-f]').forEach((b,i)=>b.setAttribute('aria-pressed',i===F)); qa('[data-t]').forEach((b,i)=>{ b.setAttribute('aria-pressed',i===K); b.classList.toggle('none',!f1.d[i]?.length); b.lastChild.textContent=t===ALL?f1.d[i]?.length??'':''; });
      const A=q('[data-all]'), E=[['一般撤離點',f1.e.filter(e=>!e[2]),e=>exit(e)],['條件撤離點',f1.e.filter(e=>e[2]),e=>exit([0,0,1]).replace(/<text.*?<\/text>/,'')],['拉閘點',f1.g,e=>lever(e)]]; A.setAttribute('aria-pressed',t===ALL); A.lastChild.textContent=t===ALL?L.length:''; q('.pl-in').classList.toggle('all',t===ALL);
      q('.pl-key').innerHTML=t===ALL?E.filter(e=>e[1].length).map(([n,l,d])=>`<span><svg viewBox="-12.5 -12.5 25 25" aria-hidden="true"><g class="pl-e">${d(l[0])}</g></svg>${n}<b>${l.length}</b></span>`).join(''):'';
      const n=t===ALL?L:f1.d[t], tn=t===ALL?'全部物資':T[t][0]; msg.textContent=!n?'Coming Soon…':n.length?'':`${f1.n}沒有標示${tn}`; svg.setAttribute('aria-label',`${f1.n}平面圖，標示${tn}位置${n?.length?`，共 ${n.length} 處`:''}${f1.e.length?`；撤離點 ${f1.e.length} 處${f1.e.some(q=>q[2])?`，其中條件撤離點 ${f1.e.filter(q=>q[2]).length} 處`:''}`:''}${f1.g.length?`；拉閘點 ${f1.g.length} 處`:''}`);
      if(nf||!v) size(); else show(v); };
    el.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; const d=b.dataset; if(d.f) set(+d.f,K); else if(d.all) set(F,ALL); else if(d.t) set(F,+d.t); else if(d.z) glide(at(v.u/+d.z)); });
    const P=new Map(); let g=null; const mid=()=>{ const l=[...P.values()]; return l.length>1?{x:(l[0].x+l[1].x)/2,y:(l[0].y+l[1].y)/2,d:Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y)||1}:{...l[0],d:0}; };
    st.addEventListener('pointerdown',e=>{ if(e.button) return; cancelAnimationFrame(raf); P.set(e.pointerId,{x:e.clientX,y:e.clientY}); g=mid(); st.setPointerCapture(e.pointerId); st.classList.add('drag'); });
    st.addEventListener('pointermove',e=>{ if(!P.has(e.pointerId)) return; P.set(e.pointerId,{x:e.clientX,y:e.clientY}); const m=mid(); let n={x:v.x-(m.x-g.x)*v.u,y:v.y-(m.y-g.y)*v.u,u:v.u}; if(m.d&&g.d){ v=n; n=at(v.u*g.d/m.d,m.x,m.y); } g=m; show(n); });
    const end=e=>{ if(!P.delete(e.pointerId)) return; if(P.size) g=mid(); else st.classList.remove('drag'); }; ['pointerup','pointercancel','lostpointercapture'].forEach(n=>st.addEventListener(n,end));
    st.addEventListener('dblclick',e=>glide(v.u<fit.u/3?{...fit}:at(v.u/2,e.clientX,e.clientY)));
    ['touchstart','touchmove'].forEach(n=>st.addEventListener(n,e=>{ if(e.touches.length>1&&e.cancelable) e.preventDefault(); },{passive:false}));
    st.addEventListener('wheel',e=>{ if(!e.ctrlKey&&!el.classList.contains('pl-full')) return; e.preventDefault(); cancelAnimationFrame(raf); show(at(v.u*Math.exp(Math.max(-40,Math.min(40,e.deltaY))*(e.ctrlKey?.012:.004)),e.clientX,e.clientY)); },{passive:false});
    new ResizeObserver(size).observe(st); seen(st); set(F0,T0); return {set,get:()=>[F,K]};
  }

  let dlg=null,ui=null,back=null;
  function open(f,t,from){
    if(!dlg){ document.body.insertAdjacentHTML('beforeend',`<dialog id="plx" aria-label="地圖平面圖"><div class="plx-h"><b>地圖平面圖</b><button type="button" class="plx-x" aria-label="關閉平面圖"><svg class="gi l" aria-hidden="true"><use href="#i-arrow"/></svg></button></div>${html(1)}</dialog>`); dlg=document.getElementById('plx'); dlg.querySelector('.plx-x').onclick=()=>dlg.close();
      addEventListener('popstate',()=>{ if(dlg.open&&!history.state?.plan) dlg.close(); });
      dlg.addEventListener('close',()=>{ document.documentElement.classList.remove('plx-on'); if(history.state?.plan) history.back(); back?.(...ui.get()); }); }
    history.pushState({plan:1},''); document.documentElement.classList.add('plx-on'); dlg.showModal(); if(!ui) ui=mount(dlg.querySelector('[data-plan]')); ui.set(f,t);
    back=from;
  }
  function init(root=document){
    if(history.state?.plan) history.replaceState(null,'');
    root.querySelectorAll('[data-plan]').forEach(el=>{ const u=el.plan=mount(el), o=el.querySelector('[data-open]'); if(o) o.onclick=e=>{ e.stopPropagation(); open(...u.get(),(f,t)=>u.set(f,t)); }; });
  }
  const CAM=icon('M8.5 4h7l1.5 2.5H22V20H2V6.5h5zM12 8.7a4.3 4.3 0 1 0 0 8.6 4.3 4.3 0 0 0 0-8.6zM12 10.7a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6z');
  function mini(el,list,pick){
    el.innerHTML=`<div class="mp-f" role="group" aria-label="樓層">${PLAN.f.map((f,i)=>`<button type="button" data-f="${i}" aria-label="${f.n}">${f.n.replace(/^星城/,'')}</button>`).join('')}</div><div class="mp-st"><svg class="pl-map" role="img"></svg><div class="mp-n"></div></div>`;
    const st=el.querySelector('.mp-st'), svg=st.firstChild, box=st.lastChild; let F=-1, on=-1;
    const place=()=>{ const w=st.clientWidth,h=st.clientHeight; if(!w||!h||F<0) return; const f=PLAN.f[F], v=fitOf(f,w,h,8); svg.setAttribute('viewBox',`${v.x-w*v.u/2} ${v.y-h*v.u/2} ${w*v.u} ${h*v.u}`);
      const used=[]; [...box.children].forEach(e=>{ const [a,b]=e.dataset.p.split(',').map(Number), ew=e.offsetWidth/2, eh=e.offsetHeight/2, x=Math.min(w-ew,Math.max(ew,(a-v.x)/v.u+w/2)), y0=Math.min(h-eh,Math.max(eh,(b-v.y)/v.u+h/2)), near=e.tagName==='DIV'&&used.find(q=>Math.abs(q[0]-x)<q[2]+ew+1&&Math.abs(q[1]-y0)<q[3]+eh+2), y=near?near[1]+(y0<near[1]?-1:1)*(near[3]+eh+2):y0, hit=e.tagName==='SPAN'&&used.some(q=>Math.abs(q[0]-x)<q[2]+ew+3&&Math.abs(q[1]-y)<q[3]+eh+1); e.style.transform=`translate(${(x-ew).toFixed(1)}px,${(y-eh).toFixed(1)}px)`; e.style.visibility=hit?'hidden':''; if(!hit) used.push([x,y,ew,eh]); }); };
    const mark=()=>{ box.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===on)); };
    const floor=i=>{ if(i===F) return; F=i; const f=PLAN.f[i], G=new Map(); svg.innerHTML=ZONE.map(z=>f.z[z]?`<path class="z-${z}" fill-rule="evenodd" d="${f.z[z]}"/>`:'').join('')+`<path class="z-wall" fill-rule="evenodd" d="${f.w}"/><path class="z-line" d="${f.l}"/>`; svg.setAttribute('aria-label',f.n+'平面圖');
      list.forEach((s,k)=>{ const l=s[3]; if(l?.[0]===i) G.set(l[1],[...(G.get(l[1])||[]),k]); });
      const pos=n=>{ const t=f.t.find(t=>t[2]===n), l=list[G.get(n)?.[0]]?.[3]; return l?.length>2?[l[2],l[3]]:t; }, btn=(k,n)=>`<button type="button" data-i="${k}" aria-label="看${list[k][1]}的圖片">${CAM}${n}</button>`;
      box.innerHTML=[...G].map(([n,k])=>{ const [a,b]=pos(n); return `<div data-p="${a},${b}">${k.length>1?`<b>${n}</b>${k.map(j=>btn(j,list[j][1])).join('')}`:btn(k[0],n)}</div>`; }).join('')+f.t.filter(t=>!G.has(t[2])).sort((a,b)=>b[3]-a[3]).map(t=>`<span data-p="${t[0]},${t[1]}">${t[2]}</span>`).join('');
      el.querySelectorAll('[data-f]').forEach((b,j)=>b.setAttribute('aria-pressed',j===i)); mark(); place(); };
    el.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.f) floor(+b.dataset.f); else pick(+b.dataset.i); });
    new ResizeObserver(place).observe(st); document.fonts?.ready.then(place); seen(el); floor(F0);
    return {floor,get:()=>F,on:i=>{ on=i; const l=list[i][3]; if(l) floor(l[0]); mark(); }};
  }
  return {html,init,mini};
})();
