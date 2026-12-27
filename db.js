(function(){
  'use strict';
  const IMG='db/img/', root=document.getElementById('dbRoot');
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const has=v=>v!=null&&v!==''&&v!=='無'&&v!=='无';
  const EQ=['helmet','facemask','armor','armorhanging','armorlessammo','legarmor','antigasmask','earphone','imager','bag'];
  const FILES=['gun','bullet','bomb',...EQ,'drug','food','drink','sundries','key','task','perk','npc','maps','magazine','functionalcomponents','corecomponents','box','ingame','businessman/1','businessman/2','businessman/3','businessman/4','businessman/5','businessman/6'];
  const FOLDER={gun:'guns/list',magazine:'businessman/danxia',bullet:'bullet',functionalcomponents:'businessman/gnpj',corecomponents:'businessman/hxpj',drug:'drug/icon',medical:'drug/icon',ops:'drug/icon',food:'food/icon',drink:'food/icon',box:'businessman/box',sundries:'businessman/zawu',bomb:'bomb'};
  const folder=t=>FOLDER[t]||'equip/'+t;
  const D={}, NAME={}, TYPE={}, ICON={};
  let CATS=[], ready=null, open=null, q='';

  const pic=(src,alt='')=>`<span class="db-pic"><img src="${IMG}${esc(src)}.webp" alt="${esc(alt)}" loading="lazy" decoding="async"></span>`;
  const itemPic=id=>{ const t=TYPE[id]; return t==='key'?'keys/'+ICON[id]:t?folder(t)+'/'+id:''; };
  root.addEventListener('error',e=>{ if(e.target.tagName==='IMG'){ const p=e.target.parentNode; e.target.remove(); if(p.classList.contains('db-pic')) p.innerHTML='<i>無圖</i>'; } },true);

  const NOFACE=['2050201','2050301','2080101','2090101'];
  function wayHTML(x){
    const ways=String(x.itemGetWay||'').split('|').filter(Boolean), ids=String(x.npcID||'').split('|').filter(i=>i&&i!=='0');
    const pick=list=>ids.map(i=>list.find(n=>String(n.id)===i)).filter(Boolean);
    const h=ways.map(w=>{
      const n=(D.npc.getWay.find(g=>String(g.id)===w)||{}).name||'';
      const who=w==='1'?pick(D.npc.businessman).map(b=>['businessman/'+b.id,b.name]):w==='3'?pick(D.npc.boss).map(b=>[NOFACE.includes(String(b.id))?'':'boss/'+b.id,b.chnName]):[];
      const c=w==='1'&&has(x.itemGetCondition)?(/^\d+$/.test(x.itemGetCondition)?(ids.includes('7')?`需求 ${x.itemGetCondition} 級`:`角色達到 ${x.itemGetCondition} 級`):x.itemGetCondition):'';
      return n?`<li><small>${esc(n)}</small>${who.map(([f,m])=>`<span class="who">${f?`<img src="${IMG}${f}.webp" alt="" loading="lazy">`:''}${esc(m)}</span>`).join('')}${c?`<em>${esc(c)}</em>`:''}</li>`:'';
    }).join('');
    return h?`<h4>取得方式</h4><ul class="db-way">${h}</ul>`:'';
  }
  const size=x=>has(x.itemSize)?x.itemSize:has(x.itemVolume)?x.itemVolume:has(x.itemSizeX)?x.itemSizeX+'×'+x.itemSizeY:'';
  const sz=x=>String(size(x)).replace('*','×');
  const cells=v=>{ const m=String(v).trim().match(/^(\d+)\s*[×x*]\s*(\d+)$/); return m?`<span class="sz" style="--w:${m[1]}" aria-hidden="true">${'<i></i>'.repeat(m[1]*m[2])}</span>`:''; };
  const mat=x=>((D.armor.material.find(m=>String(m.id)===String(x.itemMaterialId))||{}).name)||'';
  const pct=v=>has(v)?(Number(v)===0?'0%':Math.round(Number(v)*100)+'%'):'';

  const W=['重量（公斤）',x=>x.itemWeight], S=['所佔格子',sz], DUR=['耐久度',x=>x.itemTypesOfFire];
  const armorCols=[['防彈級別',x=>x.itemLevel],['材質',mat],['防護部位',x=>x.itemProtect],DUR,W,S];
  const eqDetail=[['結構強度',x=>x.itemStructureStrength],['人機工效',x=>x.itemEngonomics],['移動速度',x=>pct(x.itemMoveSpeed)],['聽力影響',x=>x.itemSoundBlock],['降噪度',x=>x.itemNoiseReduce],['拾音度',x=>x.itemSoundPick],['總容量',x=>x.itemCapacity],['不可同時裝備',x=>has(x.itemMutex)?String(x.itemMutex).replace(/\|/g,'、'):'']];
  const drugDetail=[['效果',x=>x.itemResult],['每次生效時間（秒）',x=>x.itemEffectTime],['總生效時間（秒）',x=>x.itemEffectTimeTotal],['能量',x=>x.itemEnergy],['水分',x=>x.itemWater],['解除／恢復',x=>x.itemRefection],['治療速度（每秒）',x=>x.itemHealSpeed],['健康值恢復',x=>x.itemHealthRestore],['扣除健康值上限',x=>x.itemMaxHealthCost],['治療狀態（消耗容量）',x=>x.itemCure]];
  const drugCols=[['耐久度',x=>x.itemDurability],['使用時間（秒）',x=>x.itemActTime],W,['水分',x=>x.itemWater],S];

  function gunExtra(g){
    const bar=(l,v)=>has(v)?`<div class="db-bar"><span>${l}</span><i><b style="width:${Math.max(0,Math.min(100,+v||0))}%"></b></i><em>${esc(v)}</em></div>`:'';
    const bs=!has(g.itemBullets)?[]:D.bullet.bullet.filter(b=>String(b.itemID).startsWith(String(g.itemBullets)));
    return `<div class="db-gunpic"><img class="out" src="${IMG}guns/outer/${esc(g.itemID)}.webp" alt="" aria-hidden="true" loading="lazy"><img class="main" src="${IMG}guns/picture/${esc(g.itemID)}.webp" alt="${esc(g.itemName)}" loading="lazy"></div><div class="db-bars">${bar('垂直後座控制',g.itemVerticalRecoil)}${bar('水平後座控制',g.itemHorizontalRecoil)}${bar('腰射穩定性',g.itemAccuracy)}${bar('人機工效',g.itemEngonomics)}${bar('精準度',g.itemAdsMoa)}</div>`
      +(bs.length?`<h4>可用子彈</h4>${bulletTable(bs)}`:'');
  }
  const rewardPic=id=>D.ingame[id]?'ingame/equip/'+D.ingame[id]+'/'+id:itemPic(id);
  function eqExtra(x){
    const id=x.itemID, t=TYPE[id], a=[];
    if(D.ingame[id]) a.push(['遊戲內圖示','ingame/equip/'+D.ingame[id]+'/'+id]);
    if(t==='bag'||t==='armorlessammo') a.push(['內部格子','equip/'+t+'/size/'+id]);
    return a.length?`<div class="db-figs">${a.map(([n,p])=>`<figure>${pic(p,n)}<figcaption>${n}</figcaption></figure>`).join('')}</div>`:'';
  }
  function bulletTable(bs){
    return `<div class="db-scroll" tabindex="0" role="region" aria-label="子彈數值表"><table><thead><tr><th>子彈</th><th>基礎傷害</th><th>穿透等級</th><th>穿透值</th><th>護甲傷害</th><th>初速</th><th>導致創口機率</th></tr></thead><tbody>${bs.map(b=>`<tr><th scope="row">${pic('bullet/'+b.itemID)}${esc(b.itemName)}</th><td>${esc(b.itemBaseDamage)}</td><td><span class="db-lv l${esc(b.PenetrationLevel)}">${esc(b.PenetrationLevel)}</span></td><td>${esc(b.itemPenetrationFactor)}</td><td>${esc(b.itemArmorDamage)}</td><td>${esc(b.itemBaseSpeed)}</td><td>${esc(b.itemBleedProbabilityDisplay)}</td></tr>`).join('')}</tbody></table></div>`;
  }

  function build(){
    const reg=(list,t)=>list.forEach(x=>{ NAME[x.itemID]=x.itemName; TYPE[x.itemID]=t; });
    const keys=Object.keys(D.key).filter(k=>k.startsWith('map'));
    for(let i=1;i<7;i++){ const b=D['businessman/'+i]; for(const c in b) if(c!=='info'&&c!=='classify') b[c].forEach(x=>{ NAME[x.itemID]=x.itemName; TYPE[x.itemID]=x.itemJson; }); }
    reg(D.gun.gun,'gun'); reg(D.bullet.bullet,'bullet'); reg(D.bomb.bomb,'bomb'); EQ.forEach(e=>reg(D[e][e],e));
    reg(D.drug.drug,'drug'); reg(D.food.food,'food'); reg(D.drink.drink,'drink'); reg(D.sundries.sundries,'sundries');
    keys.forEach(m=>{ reg(D.key[m],'key'); D.key[m].forEach(x=>ICON[x.itemID]=x.itemIconID); });
    NAME['403010001']='柯恩幣'; TYPE['403010001']=TYPE['901020001']='sundries';
    const PARTS=['magazine','functionalcomponents','corecomponents','box']; PARTS.forEach(p=>reg(D[p][p],p));
    const T=(id,name,items,cols,detail,o={})=>Object.assign({id:String(id),name,items,cols,detail,img:x=>itemPic(x.itemID),extra:eqExtra},o);

    const gunSort=[[80101],[80102],[80103],[80104],[80105],[80106],[80111],[80108],[80201],[80107]].map(([id])=>[id,(D.gun.sort.find(s=>String(s.id)===String(id))||{}).name]);
    const guns=gunSort.map(([id,n])=>T(id,n,D.gun.gun.filter(g=>String(g.itemSortId)===String(id)),
      [['射速（RPM）',x=>x.itemFireRate],['供彈方式',x=>String(x.itemMagazinesCapacity).replace(/\//g,'/\u200b')],['尺寸',sz],['重量（公斤）',x=>x.itemWeight],['槍口速度',x=>x.itemMuzzleVelocity]],
      [['開火模式',x=>String(x.itemTypesOfFire||'').replace(/[;；|]/g,'、')],['有效射程',x=>x.itemEffectiveDistance],['擊發威力',x=>x.itemFirePower],['射擊體力損耗',x=>x.itemStaminaCost],['受擊懲罰控制',x=>x.itemHitControl],['開鏡移動速度',x=>x.itemAdsMoveSpeed],['靜步速度',x=>x.itemQuietSpeed],['移動腰射控制',x=>x.itemMovingHipControl],['更換彈匣速度',x=>x.itemReloadSpeed],['檢查彈匣速度',x=>x.itemCheckMagSpeed],['槍聲抑制',x=>x.itemSoundSuppression],['水平後座力穩定度',x=>x.itemHorizontalStability],['垂直後座力穩定度',x=>x.itemVerticalStability],['無視護甲倒地保護',x=>x.itemIgnoreArmorKnockdown]],
      {sub:x=>(x.itemCaliber||'')+(x.itemCaliberDesc||''),extra:gunExtra,cls:'gun'}));
    const cal={}; D.bullet.bullet.forEach(b=>{ const k=String(b.itemID).slice(0,7); (cal[k]=cal[k]||[]).push(b); });
    const calName=k=>{ const g=D.gun.gun.find(g=>String(g.itemBullets)===k); return g?(g.itemCaliber||'')+(g.itemCaliberDesc||''):cal[k][0].itemName; };

    const armorTab=(id,n)=>T(id,n,D[id][id],armorCols,eqDetail);
    const eq=[armorTab('helmet','頭盔'),armorTab('facemask','面罩'),armorTab('armor','防彈衣'),
      T('imager','熱成像',D.imager.imager,[W,S],eqDetail),armorTab('armorhanging','有甲彈掛'),
      T('armorlessammo','無甲彈掛',D.armorlessammo.armorlessammo,[W,S,['總容量',x=>x.itemCapacity]],[]),
      T('antigasmask','防毒面具',D.antigasmask.antigasmask,[['防毒效果',x=>x.itemDefensePoison],['防閃光效果',x=>x.itemDefenseFlash],DUR,W,S],[]),
      T('bag','背包',D.bag.bag,[W,S,['總容量',x=>x.itemCapacity]],[]),
      T('earphone','耳機',D.earphone.earphone,[['拾音度',x=>x.itemSoundPick],['降噪度',x=>x.itemNoiseReduce],W,S],[]),armorTab('legarmor','腿部護甲')];
    const bomb=[T('all','投擲武器',D.bomb.bomb,[['有效範圍',x=>x.itemEffectRange],['生效延時（秒）',x=>x.itemDelayEffect],['效果時間',x=>x.itemEffectTime]],[W,['護甲傷害',x=>x.itemArmorDamage],['穿透效率',x=>x.itemPenetration],['破片數量',x=>x.itemPieceCount],['破片類型',x=>x.itemPieceType]])];
    const partSize=x=>(x.SizeX||x.itemSizeX)+'×'+(x.SizeY||x.itemSizeY), PW=['重量（公斤）',x=>x.Weight!=null?x.Weight:x.itemWeight], PS=['所佔格子',partSize];
    const plus=v=>has(v)?(Number(v)>0?'+':'')+v:'', ext=x=>{ if(!has(x.itemExtSize)) return ''; const a=String(x.itemExtSize).split(';').map(Number), n=['上方','下方','前方','後方']; return a.some(Boolean)?a.map((v,i)=>v?n[i]+' +'+v:'').filter(Boolean).join('、'):'無'; };
    const pctp=v=>has(v)?(Number(v)>0?'+':'')+Math.round(Number(v)*100)+'%':'';
    const partDetail=[['簡稱',x=>x.itemShortName],['腰射穩定度',x=>plus(x['itemAccuracy|C'])],['有效射程',x=>plus(x.itemZeroDropDistance)],['檢查彈匣速度',x=>pctp(x.itemCheckMagRatio)],['槍聲抑制',x=>x.itemSilencerType],['移動速度',x=>pctp(x.itemRunSpeedRatio)],['衝刺速度',x=>pctp(x.itemSprintSpeedRatio)],['腰射行動懲罰控制',x=>pctp(x.itemAccuracyPunishRatio)],['槍身尺寸變化',ext]];
    const partCols=[['人機工效',x=>plus(x.itemEngonomics)],['垂直後座控制',x=>plus(x.itemVerticalRecoil)],['水平後座控制',x=>plus(x.itemHorizontalRecoil)],PW,PS];
    const part=[T('magazine','彈匣',D.magazine.magazine,[PW,PS],[['簡稱',x=>x.itemShortName]]),T('func','功能配件',D.functionalcomponents.functionalcomponents,partCols,partDetail),T('core','核心配件',D.corecomponents.corecomponents,partCols,partDetail),T('box','箱子',D.box.box,[PW,PS],[['簡稱',x=>x.itemShortName]])];
    const misc=D.sundries.classify.map(c=>T(c.classifyID,c.classifyName,D.sundries.sundries.filter(x=>x.itemClassify===c.classifyName&&!/下架/.test(x.itemName)),[['類別',x=>x.itemClassify]],[['簡稱',x=>x.itemShortName]])).filter(t=>t.items.length);
    const perks=D.perk.perk.slice().sort((a,b)=>a.perkCost-b.perkCost), ptype=p=>(D.perk.type.find(t=>t.ID===p.perkType)||{}).Name||'';
    const pT=(id,n,l)=>T(id,n,l,[['類型',ptype],['費用',x=>x.perkCost]],[],{img:x=>'perk/'+x.perkId,title:x=>x.perkName,desc:x=>x.perkDesc,aside:x=>x.perkAside_desc,key:x=>x.perkId});
    const perk=[pT('all','全部',perks),...D.perk.type.map(t=>pT(t.ID,t.Name,perks.filter(p=>p.perkType===t.ID)))];
    const HIDE_MAPS=['礦區','軍港'];
    const HIDE_CATS=['part','misc','equip','map','zone','npc'];
    const HIDE_NPC=[7,101];
    const HIDE_BOSS=['前線要塞','電視台','電視台-封鎖區'];
    const key=['map2010101','map2020101','map2030101','map2040101','map2050101','map2090101','map2060101','map2080101'].map(m=>T(m,D.key.classify.find(c=>c.classifyNameEN===m).classifyName.replace('北山','北部山區'),D.key[m],[['重量（公斤）',x=>x.itemWeight],['耐久度',x=>x.itemDurability],S],[],{img:x=>'keys/'+x.itemIconID})).filter(t=>!HIDE_MAPS.includes(t.name));
    const dr=(id,n)=>T(id,n,D.drug.drug.filter(x=>String(x.itemID).startsWith(id)),drugCols,drugDetail);
    const drugs=[dr('40101','藥物'),dr('40103','傷害救治'),dr('40104','醫療包'),dr('40105','增強劑'),T('40402','食品',D.food.food,drugCols,drugDetail),T('40401','飲料',D.drink.drink,drugCols,drugDetail)];
    const used=new Set(drugs.flatMap(t=>t.items)), rest=D.drug.drug.filter(x=>!used.has(x));
    if(rest.length) drugs.push(T('other','其他',rest,drugCols,drugDetail));

    CATS=[
      {id:'gun',name:'槍枝系統',icon:'gun',tabs:guns},
      {id:'bullet',name:'子彈',icon:'bullet',tabs:Object.keys(cal).map(k=>({id:k,name:calName(k),items:cal[k],img:x=>'bullet/'+x.itemID,render:()=>bulletTable(cal[k])}))},
      {id:'part',name:'槍械配件',icon:'magazine',tabs:part},
      {id:'health',name:'健康系統',icon:'heartbeat',tabs:[['part','健康',healthPart],['add','增益',healthAdd],['bad','異常',healthBad]].map(([id,name,render])=>({id,name,render}))},
      {id:'equip',name:'裝備',icon:'vest',tabs:eq},{id:'bomb',name:'戰術道具',icon:'grenade',tabs:bomb},
      {id:'perk',name:'能力',icon:'bolt',tabs:perk},{id:'key',name:'鑰匙',icon:'key',tabs:key},{id:'drug',name:'藥品食物',icon:'medkit',tabs:drugs},{id:'misc',name:'雜物',icon:'box',tabs:misc},
      {id:'map',name:'地圖介紹',icon:'map',tabs:D.maps.map.map((m,i)=>({id:'m'+i,name:m.name,render:()=>mapHTML(HIDE_BOSS.includes(m.name)?{...m,boss:[]}:m)})).filter(t=>!HIDE_MAPS.includes(t.name))},
      {id:'zone',name:'封鎖區',icon:'lock',tabs:D.maps.zone.map((m,i)=>({id:'z'+i,name:m.name.replace('-封鎖區',''),render:()=>mapHTML(HIDE_BOSS.includes(m.name)?{...m,boss:[]}:m)})).filter(t=>!HIDE_MAPS.includes(t.name))},
      {id:'npc',name:'聯絡人介紹',icon:'user',tabs:D.npc.businessman.filter(b=>!HIDE_NPC.includes(+b.id)).map(b=>({id:String(b.id),name:b.name,render:()=>npcHTML(b)}))}
    ].filter(c=>!HIDE_CATS.includes(c.id));
  }

  const title=(zh,note)=>`<div class="db-h"><h3>${zh}</h3>${note?`<small>${note}</small>`:''}</div>`;
  const dl=(list,cls)=>list.length?`<dl class="db-dl${cls?' '+cls:''}">${list.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`:'';

  const st=(x)=>`<span class="db-st"><img src="${IMG}healthy/${esc(String(x.img).replace('.jpg',''))}.webp" alt="" loading="lazy"></span><div><b>${esc(x.name)}</b><p>${esc(x.txt)}</p></div>`;
  function healthPart(){ return `<div class="db-body"><img class="db-human" src="${IMG}part/body.webp" alt="人體部位圖"><div class="db-parts">${D.maps.health.parts.map(p=>`<div><img src="${IMG}part/${p[0]}.webp" alt=""><div><b>${esc(p[1])}</b><p>${esc(p[2])}</p></div></div>`).join('')}</div></div>`; }
  function healthAdd(){ return `<div class="db-states">${D.maps.health.add.map(x=>`<div class="db-state">${st(x)}</div>`).join('')}</div>`; }
  function healthBad(){ return `<div class="db-states one">${D.maps.health.anomaly.map(x=>`<div class="db-state">${st(x)}${x.listId?`<div class="db-cure"><small>可用物品</small><ul>${x.listId.filter(i=>NAME[i]).map(i=>`<li>${pic(itemPic(i))}<span>${esc(NAME[i])}</span></li>`).join('')}</ul></div>`:''}</div>`).join('')}</div>`; }

  const zoom=(src,cap,cls)=>`<button type="button" class="db-zoom ${cls||''}" data-src="${IMG}map/${esc(src.replace(/\.\w+$/,''))}.webp" data-cap="${esc(cap)}" aria-label="放大：${esc(cap)}"><img src="${IMG}map/${esc(src.replace(/\.\w+$/,''))}.webp" alt="" loading="lazy" decoding="async"></button>`;
  const face=n=>{ const b=D.npc.boss.find(x=>x.chnName===n); return b&&!NOFACE.includes(String(b.id))?`<img class="face" src="${IMG}boss/${b.id}.webp" alt="" loading="lazy">`:''; };
  function mapHTML(m){
    return `<div class="db-mapintro">${m.off?'<p class="db-off">原資料站已停用這張地圖，內容可能過時。</p>':''}<h3>${esc(m.name)}</h3><p>${esc(m.desc)}</p></div>
      ${zoom(m.img,m.name+'地圖')}${dl(m.notes,'wide')}
      ${m.entry?title('進入條件')+`<div class="db-scroll" tabindex="0" role="region" aria-label="進入條件"><table><thead><tr>${m.entry.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${m.entry.rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${esc(c)}</td>`:`<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}
      ${m.boss.length?title('首領介紹')+m.boss.map(b=>`<div class="db-boss">${face(b.name)}<div><h4>${esc(b.name)} <small>${esc(b.num)}</small></h4><p>${esc(b.desc)}</p>${dl(b.other,'wide')}</div></div>`).join(''):''}
      ${title('價值分布')}${zoom(m.valueImg,m.name+'價值分布','wide')}${dl(m.value,'wide')}
      ${title('撤離點')}<div class="db-exits">${m.exits.map((e,i)=>`<article>${zoom(e.img,e.name,'wide')}<div><b><i>${i+1}</i>${esc(e.name)}</b><em>${esc(e.type)}</em><p>${esc(e.desc)}</p></div></article>`).join('')}</div>${(m.extra||[]).map(x=>title(esc(x.name))+`<div class="db-states one">${x.rows.map(r=>`<div class="db-veh">${pic('map/'+r[0].replace(/\.\w+$/,''))}<div><b>${esc(r[1])}</b><p>${esc(r[2])}</p></div></div>`).join('')}</div>`).join('')}`;
  }

  let npcView='shop';
  function npcHTML(b){
    const s=D['businessman/'+b.id], tasks=D.task['businessman'+b.id]||[];
    if(!s){
      const its=[]; [...['gun','bomb',...EQ,'drug','food','drink'].map(k=>D[k][k]),...Object.keys(D.key).filter(k=>k.startsWith('map')).map(k=>D.key[k])].forEach(l=>l.forEach(x=>{ if(String(x.npcID||'').split('|').includes(String(b.id))) its.push(x); }));
      return `<div class="db-npc"><img src="${IMG}businessman/${b.id===101?'boss/101':b.id}.webp" alt=""><div><h3>${esc(b.name)} <small>${esc(b.type)}</small></h3><p>${esc(b.desc)}</p></div></div>`+(its.length?title('可取得的物品',its.length+' 件')+`<div class="db-goods">${its.map(x=>`<div>${pic(itemPic(x.itemID))}<b>${esc(x.itemName)}</b>${has(x.itemGetCondition)&&/^\d+$/.test(x.itemGetCondition)?`<small>需求 ${esc(x.itemGetCondition)} 級</small>`:''}</div>`).join('')}</div>`:'')+'<p class="db-off">原資料站沒有提供這位聯絡人的完整商品與任務。</p>';
    }
    const price=x=>{ const ms=String(x.itemExchangeMaterials).split('|'), ns=String(x.itemExchangeNumber).split('|'); return ms.map((m,i)=>m==='403010001'?`<span>${Number(ns[i]).toLocaleString('en-US')} 柯恩幣</span>`:`<span>${esc(NAME[m]||m)} ×${esc(ns[i]||1)}</span>`).join(''); };
    const reward=t=>{ const ids=String(t.itemAwardID||'').split('|'), ns=String(t.itemAwardName||'').split('|'), num=String(t.itemAwardNumber||'').split('|'), ty=String(t.itemAwardType||'').split('|');
      return (+t.itemAwardEXP?`<li>${pic('businessman/zawu/901020001')}<span>${(+t.itemAwardEXP).toLocaleString('en-US')} 經驗</span></li>`:'')+(+t.itemAwardCoin?`<li>${pic('businessman/zawu/403010001')}<span>${(+t.itemAwardCoin).toLocaleString('en-US')} 柯恩幣</span></li>`:'')+(t.itemAwardID?ids.map((id,i)=>`<li>${pic(rewardPic(id)||folder(ty[i])+'/'+id)}<span>${esc(ns[i])} ×${esc(num[i]||1)}</span></li>`).join(''):''); };
    const shop=s.classify.map(c=>s[c.classifyNameEN]&&s[c.classifyNameEN].length?title(esc(c.classifyName),s[c.classifyNameEN].length+' 件')+`<div class="db-goods">${s[c.classifyNameEN].map(x=>`<div>${pic(folder(x.itemJson)+'/'+x.itemID)}<b>${esc(x.itemName)}</b><div class="pr">${price(x)}</div>${x.itemPlayerLevel?`<small>角色達到 ${esc(x.itemPlayerLevel)} 級</small>`:''}</div>`).join('')}</div>`:'').join('');
    const task=tasks.map(t=>`<article class="db-task"><h4>${esc(t.itemTitle)}</h4><p>${esc(t.itemDesc)}</p><div><div><small>任務目標</small><ol>${String(t.itemTaskList).split('|').map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div><div><small>任務獎勵</small><ul class="rw">${reward(t)}</ul></div></div></article>`).join('');
    return `<div class="db-npc"><img src="${IMG}businessman/boss/${b.id}.webp" alt=""><div><h3>${esc(b.name)}</h3><p>${esc(b.desc)}</p></div></div>
      <div class="db-seg"><button type="button" data-view="shop" aria-pressed="${npcView==='shop'}">出售商品</button><button type="button" data-view="task" aria-pressed="${npcView==='task'}">聯絡人任務</button></div>${npcView==='shop'?shop:task}`;
  }

  const keyOf=(t,x)=>String(t.key?t.key(x):x.itemID), nameOf=(t,x)=>t.title?t.title(x):x.itemName;
  function row(t,x){
    const id=keyOf(t,x), on=open===id, f=v=>has(v)||v===0?esc(v):'—';
    return `<div class="db-row${on?' on':''} ${t.cls||''}"><button type="button" class="db-line" data-item="${esc(id)}" aria-expanded="${on}" style="--n:${t.cols.length}"><span class="db-name">${pic(t.img(x))}<span><b>${esc(nameOf(t,x))}</b>${t.sub?`<small>${esc(t.sub(x))}</small>`:''}</span></span>${t.cols.map(c=>`<span class="db-c"><small>${c[0]}</small><em>${f(c[1](x))}</em>${/尺寸|格子/.test(c[0])?cells(c[1](x)):''}</span>`).join('')}</button><div class="db-detail"${on?'':' hidden'}>${on?detail(t,x):''}</div></div>`;
  }
  function detail(t,x){
    const d=t.desc?t.desc(x):x.itemDesc;
    return `${d?`<p>${esc(d)}</p>`:''}${t.aside&&has(t.aside(x))?`<p class="as">${esc(t.aside(x))}</p>`:''}${dl(t.detail.map(([k,f])=>[k,f(x)]).filter(([,v])=>has(v)||v===0))}${t.extra?t.extra(x):''}${t.cls==='gun'?'':wayHTML(x)}`;
  }
  function listHTML(t,items){
    if(!items.length) return '<div class="empty">沒有資料</div>';
    return `<div class="db-head" aria-hidden="true" style="--n:${t.cols.length}"><span>名稱</span>${t.cols.map(c=>`<span>${c[0]}</span>`).join('')}</div><div class="db-list">${items.map(x=>row(t,x)).join('')}</div>`;
  }
  function searchHTML(){
    const k=q.toLowerCase(), seen=new Set(); let n=0, h='';
    CATS.forEach(c=>c.tabs.forEach(t=>{ if(!t.items||(c.id==='perk'&&t.id!=='all')) return;
      const r=t.items.filter(x=>{ const id=c.id+keyOf(t,x); if(seen.has(id)||!String(nameOf(t,x)).toLowerCase().includes(k)) return false; seen.add(id); return true; });
      if(!r.length) return; n+=r.length; h+=title(esc(c.tabs.length>1?c.name+'／'+t.name:t.name),r.length+' 筆')+(t.cols?listHTML(t,r):bulletTable(r)); }));
    return h?`<p class="db-count" role="status">找到 ${n} 筆「${esc(q)}」</p>${h}`:`<div class="empty" role="status">找不到「${esc(q)}」</div>`;
  }

  function cur(){
    const [,c,s]=location.hash.slice(1).split('/');
    const cat=CATS.find(x=>x.id===c)||CATS[0], tab=cat.tabs.find(x=>x.id===s)||cat.tabs[0];
    return {cat,tab};
  }
  function frame(){
    const GAME_IC={gun:0,health:1,equip:2,drug:3,map:4,bullet:8,bomb:9,npc:10,zone:11,key:12,perk:13};
    root.innerHTML=`<aside class="db-side"><label class="db-search"><svg aria-hidden="true"><use href="#i-search"/></svg><span class="sr">搜尋資料庫</span><input type="search" id="dbQ" placeholder="搜尋物品名稱" autocomplete="off"></label><div class="db-cats" role="navigation" aria-label="資料庫分類">${CATS.map(c=>`<a href="#db/${c.id}" data-cat="${c.id}">${c.id in GAME_IC?`<em class="db-ic" style="--n:${GAME_IC[c.id]}" aria-hidden="true"></em>`:`<svg aria-hidden="true"><use href="#i-${c.icon}"/></svg>`}<span>${c.name}</span><i aria-hidden="true"><svg class="gi" aria-hidden="true"><use href="#i-arrow"/></svg></i></a>`).join('')}</div></aside><div class="db-main"><div class="db-tabs" role="navigation" aria-label="子分類"></div><div class="db-view"></div></div>`;
    let tm; root.querySelector('#dbQ').addEventListener('input',e=>{ clearTimeout(tm); tm=setTimeout(()=>{ q=e.target.value.trim(); open=null; draw(); },120); });
  }
  const $=s=>root.querySelector(s);
  function draw(){
    const {cat,tab}=cur(), s=!!q;
    root.querySelectorAll('.db-cats a').forEach(a=>!s&&a.dataset.cat===cat.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
    const tabs=$('.db-tabs'); tabs.hidden=s||cat.tabs.length<2;
    tabs.innerHTML=cat.tabs.map(t=>`<a href="#db/${cat.id}/${t.id}"${t===tab?' aria-current="true"':''}>${esc(t.name)}</a>`).join('');
    $('.db-view').innerHTML=s?searchHTML():tab.render?tab.render():listHTML(tab,tab.items);
    const a=tabs.querySelector('[aria-current]'); if(a) tabs.scrollLeft=a.offsetLeft-tabs.clientWidth/2+a.offsetWidth/2;
    const c=$('.db-cats'), ca=c.querySelector('[aria-current]'); if(ca&&c.scrollWidth>c.clientWidth) c.scrollLeft=ca.offsetLeft-c.clientWidth/2+ca.offsetWidth/2;
  }
  root.addEventListener('click',e=>{
    const z=e.target.closest('.db-zoom'); if(z){ const all=[...root.querySelectorAll('.db-zoom')]; window.openLightbox(all.map(b=>({img:b.dataset.src,caption:b.dataset.cap})),all.indexOf(z)); return; }
    const v=e.target.closest('[data-view]'); if(v){ npcView=v.dataset.view; draw(); $(`[data-view=${npcView}]`).focus({preventScroll:true}); return; }
    const l=e.target.closest('.db-line'); if(l){
      const y0=l.getBoundingClientRect().top, id=l.dataset.item, was=l.getAttribute('aria-expanded')==='true';
      root.querySelectorAll('.db-line[aria-expanded=true]').forEach(b=>{ b.setAttribute('aria-expanded','false'); b.parentNode.classList.remove('on'); const d=b.nextElementSibling; d.hidden=true; d.innerHTML=''; });
      open=was?null:id;
      if(!was){ let hit; CATS.some(c=>c.tabs.some(t=>t.cols&&t.items.some(x=>keyOf(t,x)===id&&(hit=[t,x])))); const d=l.nextElementSibling; d.innerHTML=detail(...hit); d.hidden=false; l.setAttribute('aria-expanded','true'); l.parentNode.classList.add('on'); }
      const dy=l.getBoundingClientRect().top-y0; if(Math.abs(dy)>1) window.scrollBy({top:dy,behavior:'instant'});
      return; }
    const a=e.target.closest('.db-cats a,.db-tabs a'); if(a&&q){ q=''; $('#dbQ').value=''; if(a.getAttribute('href')===location.hash) draw(); }
  });

  function load(){
    root.innerHTML='<div class="db-load" role="status">資料載入中…</div>';
    return Promise.all(FILES.map(f=>fetch('db/data/'+f+'.json').then(r=>{ if(!r.ok) throw Error(f); return r.json(); }).then(j=>D[f]=j)))
      .then(()=>{ build(); frame(); })
      .catch(e=>{ ready=null; root.innerHTML='<div class="empty" role="alert">資料載入失敗，請檢查網路後再試一次。<br><button type="button" class="btn sm" id="dbRetry">重新載入</button></div>'; document.getElementById('dbRetry').onclick=()=>window.DBPage.show(); throw e; });
  }
  let last='';
  window.DBPage={ show(){
    (ready=ready||load()).then(()=>{ const h=location.hash, inner=last&&h!==last; if(h!==last) open=null; last=h; draw();
      if(inner){ const y=root.getBoundingClientRect().top, off=(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--top'))||76)+12; if(y<off-1) window.scrollTo({top:scrollY+y-off,behavior:'instant'}); }
    }).catch(()=>{});
  } };
})();
