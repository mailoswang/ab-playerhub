window.LOAD=(()=>{
  const MIN=1300, MAX=6000, SLOW=400, root=document.documentElement, boot=document.getElementById('boot');
  const seen=e=>{ const r=e.getBoundingClientRect(); return e.getClientRects().length>0&&r.top<innerHeight&&r.bottom>=0&&r.left<innerWidth&&r.right>=0; };
  const posters=new Map(), poster=u=>{ if(!posters.has(u)){ const i=new Image(); i.src=u; posters.set(u,i); } return posters.get(u); };
  const first=()=>[...[...document.images].filter(i=>(i.currentSrc||i.src)&&seen(i)),...[...document.querySelectorAll('video[poster]')].filter(v=>v.poster&&seen(v)).map(v=>poster(v.poster))];
  let built=false, done=false, part=0, held=0, freed=0, lift;
  const hold=p=>{ held++; const f=()=>{ freed++; }; p.then(f,f); }, open=new Promise(ok=>{ lift=ok; });
  const ready=new Promise(ok=>{ const look=()=>{ const l=first(), n=l.filter(i=>i.complete).length+freed, all=l.length+held; part=all?n/all:1; if(n===all){ done=true; ok(); } else setTimeout(look,120); };
    const go=()=>{ built=true; look(); }; document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go,{once:true}):go(); });

  if(boot&&root.classList.contains('booting')){
    const bar=document.getElementById('btBar'), pct=document.getElementById('btPct'), t0=performance.now(); let v=0;
    const step=()=>{ const t=performance.now()-t0, cap=1-Math.pow(1-Math.min(1,t/MIN),3), goal=Math.min(cap,done?1:built?.3+.65*part:.3);
      v=goal===1&&v>.98?1:Math.max(v,v+(goal-v)*.25);
      bar.style.transform=`scaleX(${v})`; pct.textContent=String(Math.round(v*100)).padStart(3,'0');
      if(v<1&&t<MAX){ if(t>MIN) boot.classList.add('wait'); return requestAnimationFrame(step); }
      setTimeout(()=>{ lift(); boot.classList.add('out'); setTimeout(()=>root.classList.remove('booting'),+boot.dataset.hold||800); setTimeout(()=>{ boot.hidden=true; },800); },150); };
    requestAnimationFrame(step); } else lift();

  const SKIP='.v-pin .in>.v-bg,.m-stage,.spt-pic,.sv-bg,.hero', big=i=>{ const r=i.getBoundingClientRect(); return r.width>=240&&r.height>=130; };
  const io=new IntersectionObserver(l=>l.forEach(e=>{ const i=e.target; if(i.complete) return io.unobserve(i); if(e.isIntersecting) setTimeout(()=>{ if(!i.complete&&big(i)) i.classList.add('ldg'); },SLOW); }));
  const add=i=>{ if(!i.complete&&!i.closest(SKIP)) io.observe(i); };
  const end=e=>{ const i=e.target; if(i.tagName!=='IMG') return; io.unobserve(i); if(i.classList.contains('ldg')){ i.classList.remove('ldg'); if(e.type==='load') i.classList.add('ldd'); } };
  document.addEventListener('load',end,true); document.addEventListener('error',end,true);
  new MutationObserver(l=>l.forEach(m=>m.addedNodes.forEach(n=>{ if(n.nodeType!==1) return; if(n.tagName==='IMG') add(n); else n.querySelectorAll('img').forEach(add); }))).observe(root,{childList:true,subtree:true});

  const now=new WeakMap();
  const wait=(el,p)=>{ const k={}; now.set(el,k); const t=setTimeout(()=>{ if(now.get(el)===k) el.classList.add('ldw'); },SLOW), off=()=>{ clearTimeout(t); if(now.get(el)===k) el.classList.remove('ldw'); }; p.then(off,off); };

  const video=(v,btn)=>{ const box=v.parentElement, full=()=>document.fullscreenElement||v.webkitDisplayingFullscreen; let t;
    const off=()=>{ clearTimeout(t); box.classList.remove('ldw'); }, on=()=>{ clearTimeout(t); t=setTimeout(()=>{ if(v.seeking||full()) return; v.controls=false; box.classList.add('ldw'); },SLOW); };
    const stop=()=>{ off(); if(btn.hidden) v.controls=true; };
    v.addEventListener('waiting',()=>{ if(!v.paused) on(); });
    v.addEventListener('playing',()=>{ off(); if(!v.controls){ v.controls=true; if(document.activeElement===document.body) v.focus({preventScroll:true}); } });
    ['pause','error','ended'].forEach(n=>v.addEventListener(n,stop)); v.addEventListener('emptied',off);
    v.addEventListener('click',()=>{ if(box.classList.contains('ldw')) stop(); });
    return ()=>{ btn.hidden=true; v.controls=false; on(); v.play().catch(e=>{ if(e.name!=='AbortError') stop(); }); }; };
  return {ready,open,hold,wait,video};
})();
