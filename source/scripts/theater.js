'use strict';
let starPage=0;
let starKey='bread';
function theaterView(){
  const achieved=course.map((l,i)=>past(i).filter(h=>h.built).at(-1)).filter(Boolean);
  const completed=achieved.map(h=>h.target);
  const spoken=new Set(state.history.filter(h=>h.built?.[1]).map(h=>h.target)).size;
  const collection=achieved.length===course.length&&starPage===2;
  const count=course.reduce((total,l,i)=>total+Object.values(latestScores(i)).filter(Boolean).length,0);
  const pool=achieved.flatMap(h=>course[h.u].keys);
  starsOrdered=collection?completed:pool.slice(starPage*12,(starPage+1)*12);
  starKey=starsOrdered.find(k=>completed.includes(k))||starsOrdered[0];
  root.innerHTML=`<main class="cosmos ${collection?'collection':''}">
    <div class="stars"></div>
    <div class="win-top"><button data-act="chart">${icon('chart',19)}成长记录</button><span><button data-act="home">${icon('home',19)}学习首页</button>${moreSettings}</span></div>
    <div class="show-title"><small>${icon('spark',19)} 已点亮 ${achieved.length} 座小岛 ${icon('spark',19)}</small>
    <h1>${escapeText(state.name)}的${collection?'六句英语秀':'星空剧场'}</h1><p>你独立听出了 <b>${count}</b> 个词，独立拼出了 <b>${spoken}</b> 个新句子。</p></div>
    ${pool.length>12?`<div class="galaxies">${['第 1 组','第 2 组',...(achieved.length===course.length?['我的 6 句']:[])].map((label,i)=>`<button data-act="galaxy" data-idx="${i}" aria-pressed="${starPage===i}">${label}</button>`).join('')}</div>`:''}
    <div id="orbit" aria-label="点一点小喵周围的物品，听例句"></div>
    <div class="show-bottom"><div class="show-line" id="lyrics" aria-live="polite"></div><div class="text-note">${collection?`<button class="reel" data-act="reel" aria-pressed="false">${icon('play',18)}连起来听我拼过的 6 句</button>`:'点一点星空里的物品，听小喵说一句英语。'}</div></div>
    <canvas id="fire" aria-hidden="true"></canvas>
  </main>`;
  scene=World.make(q('#orbit'),{win:true,theater:true,ensemble:starsOrdered,active:starKey,quiet:state.quiet||reduced.matches,select:spotlight});
  spotlight(starKey,false);
  if(!state.quiet&&!reduced.matches)fireworks();
  chime('finish')
}
function spotlight(key,read=true){
  starKey=key;const w=words[key];scene.spot(key);
  q('#lyrics').innerHTML=`<div class="show-pic tone${w.tone}">${pic(key)}</div>
    <div class="sentence">${example(w)}</div>${hear(key+'_s',25)}
    <button class="primary" data-act="spotnext">换一句</button>`;
  if(read)speak(key+'_s')
}
function endReel(){
  const reel=q('.reel');
  if(reel?.getAttribute('aria-pressed')==='true'){
    reel.setAttribute('aria-pressed','false');
    reel.innerHTML=icon('play',18)+'连起来听我拼过的 6 句'
  }
}
function playReel(){
  const reel=q('.reel'),playing=reel.getAttribute('aria-pressed')==='true';
  stopAll();if(playing)return;
  reel.setAttribute('aria-pressed','true');
  const start=starsOrdered.indexOf(starKey);
  function show(i){
    if(!reel.isConnected||reel.getAttribute('aria-pressed')!=='true')return;
    if(i===starsOrdered.length){
      endReel();scene.cheer();chime('finish');
      if(!state.quiet&&!reduced.matches)fireworks();
      note('六座岛，六个你亲手拼出来的句子！');return
    }
    const k=starsOrdered[(start+i)%starsOrdered.length];
    reel.innerHTML=icon('pause',18)+'停止连播　'+(i+1)+' / '+starsOrdered.length;
    spotlight(k,false);
    speak(k+'_s',{list:true,end:()=>{waiting=setTimeout(()=>show(i+1),820)}})
  }
  show(0)
}

