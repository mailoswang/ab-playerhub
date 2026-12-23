const D={
 "map": {
  "t": "岡格尼爾",
  "s": "岡格尼爾－星城 新地圖登場",
  "p": "卡莫納岡格尼爾發射基地的指揮控制區域，代號「星城」或「星城中心」。作為岡格尼爾計劃的重要基地之一，本應和暗區內的一切毫無瓜葛，但隨著神秘勢力「卡莫納人」的委託於特遣隊員中分發流轉，這裡也溜進了一些本不應出現於此的傢伙。",
  "k": [
   [
    "權限卡與「黑色行動」平板",
    "進入對戰自動獲得「黑色行動」平板。擊敗本地守軍並拾取權限卡，提升權限等級，即可進入頂層 LCC 區域。"
   ],
   [
    "首局探索",
    "首次進入封鎖區和強化封鎖區時，不會遇到其他敵對僱傭兵。"
   ]
  ]
 },
 "lore": {},
 "boss": {
  "t": "首領"
 },
 "modes": [
  [
   "發射區禁區",
   "限時模式",
   "星城核心區的發射區遭委員會封鎖，環境極度危險。區域首領必定出現並攜帶金色物資，突襲補給掉落率加倍。",
   "silo"
  ],
  [
   "Arena Breakout｜求生",
   "全新模式",
   "以倖存者據點為核心：建造、製作、戰鬥。在岡格尼爾、要塞、農場、灣區之間完成任務，達成終極目標。",
   "suits"
  ],
  [
   "暗區：封鎖線",
   "全新卡牌對戰",
   "使用士兵、命令、武器三類卡牌與指揮官技能，清空敵方指揮官的健康值。",
   "redroom"
  ],
  [
   "灣區：夜幕突擊",
   "限時模式",
   "灣區進入黑夜，需要夜視設備協助作戰，並可用隊友身分牌召回隊友。",
   "rail"
  ],
  [
   "電視台：弱光行動",
   "全新模式",
   "電視台的電力系統遭到人為破壞，大面積燈光熄滅。",
   ""
  ]
 ],
 "guns": [
  [
   "QJY201",
   "通用機槍",
   "常規物資。使用 7.62×51mm 彈藥的新一代通用機槍，可在高速與穩定兩種射擊模式之間切換。"
  ],
  [
   "LSG-12",
   "鴨嘴霰彈槍",
   "賽季物資。使用 12×70mm 彈藥、配備鴨嘴式喉縮器的特殊霰彈槍，發射的霰彈呈扇形散布。"
  ],
  [
   "AA12",
   "霰彈槍，回歸",
   "賽季物資。"
  ],
  [
   "P50A",
   "手槍，回歸",
   "賽季物資。"
  ]
 ]
};
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const art=n=>`assets/${n}.jpg`;
const prog=el=>{ const r=el.getBoundingClientRect(); return clamp(-r.top/Math.max(1,r.height-innerHeight)); };
function onScroll(fn){
  let q=0; const g=()=>{ if(!q) q=requestAnimationFrame(()=>{ q=0; fn(); }); };
  addEventListener('scroll',g,{passive:true}); addEventListener('resize',g); fn();
}
