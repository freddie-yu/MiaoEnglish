'use strict';
let recap=null,celebrate=false;
const shuffled=arr=>{
  const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a
};
function startRun(review){
  ClassicBack.clear();
  const l=unit();
  if(!run()){
    const picks=l.keys.map((k,i)=>shuffled(l.keys.filter((_,j)=>j!==((i+3)%4))));
    const readOrder=[...l.keys];
    if(l.pair){
      const pair=l.pair.map(i=>l.keys[i]),order=shuffled(pair);
      l.pair.forEach((pos,j)=>{picks[pos]=shuffled(pair);readOrder[pos]=order[j]})
    }
    const earOrder=shuffled(l.keys);
    if(earOrder[0]===readOrder[3])earOrder.reverse();
    const mix=l.build.map((pos,i)=>{
      const target=words[l.keys[pos]],spare=words[l.keys[i?l.build[0]:l.build[1]]],chunk=l.id==='breakfast'?1:2;
      const tiles=[...target.chunks,spare.chunks[chunk]];
      let order=shuffled(tiles);if(order[0]===tiles[0]&&order[1]===tiles[1])order.reverse();
      return order
    });
    state.runs[state.unit]={review,extras:review?0:route==='little'?2:4,extra:0,story:[],typing:[],step:review?4:0,picks,readOrder,earOrder,mix,chosen:0,read:{},ear:{},built:[],done:false,assisted:false,hint:false,wrong:null};
  }
  persist();go('study')
}
function solved(r){return r.step+(r.step>=8?(r.extra||0):0)+(r.done?1:0)-(r.review?4:0)}
function phase(){if(extraActive())return run().extra<2?3:4;return run().step<4?0:run().step<8?1:2}
function target(){
  const r=run(),l=unit();
  return words[phase()===0?(r.readOrder||l.keys)[r.step]:phase()===1?r.earOrder[r.step-4]:l.keys[l.build[r.step-8]]]
}
function progress(){
  const r=run(),n=solved(r),max=totalSteps(r);
  return `${Steps.prev((r.previous||[]).length?'上一题':'返回')}
  <div class="stepper" role="progressbar" aria-label="本课进度" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="${max}">
    <div class="segments">${Array.from({length:max},(_,i)=>`<i class="${i<n?'clear':i===n&&!r.done?'current':''}"></i>`).join('')}</div><span>${n} / ${max}</span>
  </div><aside>${moreSettings}<button data-act="pause" class="round" title="暂停学习" aria-label="暂停学习">${icon('pause',22)}</button></aside>`
}
function practice(){
  const active=phase();
  root.innerHTML=`<header class="study-top">${progress()}</header><main class="lesson part${active}">
    <div class="phase-tag">${icon(['open','headphones','chat','chat','spell'][active],19)}${run().review?'再听一次':[unit().pair?.includes(run().step)?'听音辨词':'看图认词','听音找物','动手拼句',run().extra?'情景对话':route==='little'?'听小故事':'读短文',run().extra===2?'拼单词':'拼词组'][active]}</div>
    ${active===1?`<section class="island-lesson"><div id="onboard"><div id="land" aria-label="可以左右拖动的小岛"></div><button data-act="recenter" class="reset-angle">${icon('repeat',17)}回正</button><div class="gesture">${icon('drag',18)}左右拖动小岛</div></div><div id="task"></div></section>`:'<div id="task"></div>'}
  </main>`;
  if(active===4){
    q('#task').innerHTML='<div id="spell-stage"></div>';
    displayPuzzle(run().spelling,run().extra-2,2);return
  }
  if(active===1){
    scene=World.make(q('#land'),{unit:state.unit,quiet:state.quiet||reduced.matches,select:answerWord,solved:Object.keys(run().ear)});
    if(!scene.webgl){q('.gesture').textContent='点一下物品';q('[data-act="recenter"]').hidden=true}
  }
  drawTask(true)
}
function drawTask(autoplay=false){
  const r=run(),w=target(),p=phase();
  if(p===3)return drawReading(autoplay);
  if(state.readInstead&&!r.done&&p<2)r.assisted=true;
  q('.study-top').innerHTML=progress();
  q('#task').innerHTML=[pictureTask,soundTask,puzzleTask][p](r,w);
  if(autoplay&&state.auto&&!state.readInstead&&!r.done&&(p!==2||r.step===8))speak(w.key+(p===2?'_s':''))
}
function helpText(w){
  const p=phase();
  return p===2?unit().explain[run().chosen]:`${w.en} 是“${w.zh}”。${w.hint}`
}
function panel(r,w){
  const p=phase();
  if(r.done){
    const title=p===0?`${w.en} · ${w.zh}`:p===1?`听到了！${w.en} 是${w.zh}`:r.step===8?'拼对了，换样东西试一试！':'拼对了，跟着读一遍吧！';
    const msg=p===0?`<span class="short-example" lang="en">${w.sentence}</span>${hear(w.key+'_s',20)}`:p===1?['第一颗星亮了！','小岛上开花了！','又一颗星！还差一个词。','四个词都找到了！'][r.step-4]:'';
    const next=r.step===3?'听音找物':r.step===7?(r.review?'看成果':r.extras?route==='little'?'听故事':'读短文':'试试拼句'):r.step===8?'自己来拼':r.step===9?'点亮小岛':'下一题';
    return `<section class="feedback correct" aria-live="polite"><div class="fb-copy"><strong>${icon('check',21)}${title}</strong>${msg?`<div>${msg}</div>`:''}</div><button class="primary" data-act="next">${r.step===9?icon('spark',20):''}${next}</button></section>`
  }
  let text='';
  if(r.hint)text=helpText(w);
  else if(r.wrong!==null){
    if(p===2)text=helpText(w);
    else {const a=words[r.wrong];text=`你选的是 ${a.en}（${a.zh}）。${p===0?w.hint:'再听一次，试试别的。'}`}
  }
  if(!text)return `<div class="feedback neutral"><button class="hint" data-act="hint">${icon('bulb',21)}给我提示</button></div>`
  return `<section class="feedback assist" aria-live="polite"><p>${text}</p>${r.hint?'':`<button data-act="hint" class="hint">${icon('bulb',20)}${p===2?'看示范':'给我提示'}</button>`}</section>`
}
function pictureTask(r,w){
  if(unit().pair?.includes(r.step))return hearTwo(r,w);
  return `<h1>${state.readInstead?w.en:'听一听，选出对应的图片'}</h1>
    <div class="listen-word">${hear(w.key,29)}<strong lang="en">${w.en}</strong><button class="slower" data-act="slow" data-key="${w.key}">慢速听</button></div>
    ${learningCue(w)}<div class="choices">${r.picks[r.step].map((k,i)=>{
      const v=words[k],yes=k===w.key&&r.done;
      return `<button class="choice tone${v.tone} ${yes?'yes':!r.done&&k===r.wrong?'oops':''}" data-act="answer" data-key="${k}" ${r.done?'disabled':''}><span class="keycap">${yes?icon('check',19):i+1}</span><span class="object">${pic(k)}</span><strong>${v.zh}</strong></button>`
    }).join('')}</div>${panel(r,w)}`
}
function soundTask(r,w){
  const found=Object.keys(r.ear);
  return `<div class="listen-intro"><h1>${state.readInstead?w.en:'小喵说的是哪个？'}</h1><p>${state.readInstead?'看单词':'听单词'}，点一下岛上的东西。</p></div>
   <div class="hear-group"><button class="hear-now" data-key="${w.key}" data-act="play">${icon('speaker',25)}再听一遍</button><button class="slower" data-key="${w.key}" data-act="slow">慢速听</button></div>
   <div class="small-choices" aria-label="也可以按下方图片来选择">${unit().keys.map((k,i)=>`<button class="pick-icon ${r.wrong===k?'oops':''} ${found.includes(k)?'got':''}" data-act="answer" data-key="${k}" ${r.done?'disabled':''} aria-label="${i+1} ${words[k].zh}">${pic(k)}${found.includes(k)?`<i>${icon('check',13)}</i>`:''}</button>`).join('')}</div>
   ${panel(r,w)}`
}
function puzzleTask(r,w){
  const first=r.step===8,guide=first||r.hint||r.done;
  return `<h1>${first?'听例句，按顺序点词块':'换个词，这次你来拼'}</h1>
  <div class="puzzle-cue"><div class="cue-pic tone${w.tone}">${pic(w.key)}</div>
   <div><strong>${w.cn}</strong>${guide&&!r.done?`<span lang="en">${w.sentence}</span>`:''}</div>
   ${guide?hear(w.key+'_s',25):''}</div>
  <div class="slots ${r.done?'complete':''}" lang="en">${r.done?`<strong>${w.sentence}</strong>`:w.chunks.map((part,i)=>`<span class="${i<r.chosen?'filled':i===r.chosen?'editing':''}">${i<r.chosen?part:''}</span>`).join('')}</div>
  <div class="tiles" ${r.done?'hidden':''}>${r.mix[r.step-8].map((part,i)=>`<button data-act="place" lang="en" data-idx="${i}" class="tile ${r.wrong===i?'oops':''}" ${w.chunks.slice(0,r.chosen).includes(part)||r.done?'disabled':''}>${part.replace(/^, /,'')}</button>`).join('')}</div>
  ${panel(r,w)}`
}
function markResult(what){
  const r=run(),w=target();
  r.done=true;r.wrong=null;
  if(what==='puzzle')r.built[r.step-8]=!r.assisted;
  else r[what][w.key]=!r.assisted;
  stopAll();chime('good');
  if(phase()===1)scene?.found(w.key);
  persist();drawTask();
  if(state.auto&&!state.readInstead&&what!=='ear')speak(w.key+(what==='puzzle'?'_s':''));
  const next=q('[data-act="next"]');
  if(next&&next.getBoundingClientRect().bottom>innerHeight)next.scrollIntoView({behavior:state.quiet?'auto':'smooth',block:'nearest'});
}
function answerWord(k){
  if(page!=='study'||!run()||modal.open||phase()>1)return;
  const r=run(),w=target();
  if(r.done){speak(k);return}
  if(!ClassicBack.ready(w.key))return;
  if(w.key===k){markResult(phase()===0?'read':'ear');return}
  r.assisted=true;r.wrong=k;persist();drawTask();
  if(state.auto&&!state.readInstead)speak(w.key,{slow:true})
}
function place(idx){
  const r=run(),w=target();if(r.done)return;
  const tile=r.mix[r.step-8][idx];
  if(tile!==w.chunks[r.chosen]){
    r.wrong=idx;r.assisted=true
  }else{
    r.chosen++;r.wrong=null;
    if(r.chosen===3){markResult('puzzle');return}
    chime('tap')
  }
  persist();drawTask()
}
function goNext(){
  const r=run();if(!r?.done)return;
  if(ClassicBack.forward(r))return;
  ClassicBack.remember(r);
  if(extraActive()){moveOutsideExtra(r);return}
  if(r.step===9||(r.review&&r.step===7)){
    recap={at:Date.now(),u:state.unit,ear:r.ear,read:r.read,story:r.story,typing:r.typing,built:r.review?null:r.built,target:unit().keys[unit().build[1]]};
    state.lastTrip={at:recap.at,record:r};state.history.push(recap);delete state.runs[state.unit];persist();celebrate=true;go('win');return
  }
  const old=phase();r.listenedKey=null;r.step++;r.done=false;r.chosen=0;r.hint=false;r.wrong=null;r.assisted=false;
  if(extraActive())openExtra();
  stopAll();persist();
  if(phase()!==old){go('study');return}
  if(phase()===1)scene?.reset();
  drawTask(true);
  window.scrollTo(0,0)
}
function takeBreak(){
  showModal(`<div class="rest">${pic('face')}<h2 id="dialog-title">休息一下吧</h2><p>你已经完成 ${solved(run())} 步了。${volatile?'请保留当前页面。':'进度已保存，下次就从这里继续。'}</p><button class="primary full" data-act="close">继续学习</button><button class="text-btn" data-act="home">回到首页</button></div>`)
}
function handleStudy(action,k,i,b){
  switch(action){
    case 'showtime':starPage=completeLessons()===course.length?2:0;go('theater');break;
    case 'reel':playReel();break;
    case 'galaxy':starPage=i;go('theater');break;
    case 'spot':spotlight(k);break;
    case 'spotnext':spotlight(starsOrdered[(starsOrdered.indexOf(starKey)+1)%starsOrdered.length]);break;
    case 'pause':takeBreak();break;
    case 'answer':answerWord(k);break;
    case 'place':place(i);break;
    case 'hint':run().assisted=true;run().hint=true;persist();drawTask();break;
    case 'next':goNext();break;
    case 'recenter':scene?.reset();break;
    case 'postcard':saveCard(b);break;
    case 'inspect':{
      const on=q('.finale').classList.toggle('explore');
      b.innerHTML=icon(on?'chart':'cube',20)+(on?'查看成果':'探索小岛');
      b.setAttribute('aria-pressed',String(on));window.dispatchEvent(new Event('resize'));break;
    }
    case 'fireworks':if(state.quiet||reduced.matches){note('减少动态效果已开启');break}scene?.cheer();fireworks();chime('finish');break;
    case 'nextlesson':choose((state.unit+1)%course.length);go('islands');break;
  }
}
document.addEventListener('keydown',e=>{
  if(modal.open||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
  if(page!=='study')return;
  if(e.key==='Escape'){takeBreak();return}
  if(phase()===4)return;
  if(e.key==='Enter'&&run().done&&['BODY','MAIN'].includes(document.activeElement.tagName)){goNext();return}
  const digit=Number(e.key);
  if(digit>0&&digit<5)qa('.choice,.pick-icon,.tile,.reply')[digit-1]?.click()
})
function results(h){
  const count=Object.values(h.ear).filter(Boolean).length;
  const earlier=past(h.u).slice(0,-1).at(-1);
  const before=earlier&&Object.values(earlier.ear).filter(Boolean).length;
  const recovered=Object.keys(h.ear).filter(k=>h.ear[k]&&h.read[k]===false);
  const progress=earlier&&before<count?`比上次多听出 ${count-before} 个词！`:recovered.length?`认图时需要帮忙的 ${recovered.map(k=>words[k].en).join('、')}，这次只听声音就认出来了！`:count===4?'只听声音，四个词全找对了！':`${4-count} 个词借助提示或重试后找到了。`;
  return {count,progress,weak:Object.keys(h.ear).filter(k=>!h.ear[k])}
}
function finishView(){
  const l=unit(),h=recap,{count,progress,weak}=results(h),w=words[h.target];
  const doneAll=completeLessons()===course.length,last=state.unit===course.length-1;
  const sentenceRec=h.built?h:past().filter(a=>a.built).at(-1);
  const intro=!h.built?'听力复习完成':doneAll?'六座小岛都亮了！':l.scene+'亮了！';
  root.innerHTML=`<main class="finale${celebrate?' new':''}">
   <div class="night-sky"></div><div class="stars"></div>
   <div class="win-top">${recap.at===state.lastTrip?.at?Steps.prev('回看上题'):''}<button data-act="home">${icon('home',20)}学习首页</button><span><button data-act="inspect" aria-pressed="false">${icon('cube',20)}探索小岛</button>${moreSettings}</span></div>
   <div class="victory"><section class="unlocked"><div class="win-title"><small>${icon('spark',20)}${celebrate?intro:l.scene}</small><h1 lang="en">${count===4?'Fantastic!':'Well done!'}</h1></div>
   <div id="reward-island"></div>
   <div class="play-guide"><span>${icon('drag',19)}左右拖动，点物品听英语</span><button data-act="fireworks" title="再放一次烟花">${icon('spark',19)}放烟花</button></div>
   </section>
   <section class="result"><div class="result-heading"><div><small>第 ${state.unit+1} 课 · ${l.zh}</small><h2>我的学习成果</h2></div>${pic('prize')}</div>
   <div class="score-box"><div class="score"><strong>独立听出</strong><b>${count} <small>/ 4</small></b></div>
   <div class="score-items">${l.keys.map(k=>`<button class="${h.ear[k]?'independent':'support'}" data-act="play" data-key="${k}">${pic(k)}<span>${words[k].en}</span>${icon(h.ear[k]?'check':'speaker',14)}</button>`).join('')}</div>
   <p>${progress}</p>${h.story?.length?`<p>${route==='little'?'听故事':'读短文'}和接话　独立完成 ${h.story.filter(Boolean).length} / 2</p>`:''}${h.typing?.length?`<p>拼写　无提示拼对 ${h.typing.filter(Boolean).length} / 2</p>`:''}</div>
   ${sentenceRec?`<div class="learned"><b>${sentenceRec.built[1]?'我独立拼出了新句子':'我跟着提示拼出了新句子'}</b><div><div class="sentence">${example(w)}</div>${hear(w.key+'_s',22)}</div></div>`:''}
   ${completeLessons()>=3?`<button class="theater-ticket mini" data-act="showtime"><span>${icon('spark')}${doneAll?'看我的六句英语秀':'开启星空剧场'}</span>${icon('play',19)}</button>`:''}
   <div class="final-actions"><button class="primary full" data-act="${weak.length?'review':last?'chart':'nextlesson'}" data-idx="${state.unit}">${weak.length?'再练一次听力':last?'查看成长记录':'去下一课'}</button>
   <button class="text-btn" data-act="postcard">${icon('save',20)}保存纪念卡</button></div>
   </section></div><canvas id="fire" aria-hidden="true"></canvas></main>`;
  scene=World.make(q('#reward-island'),{unit:state.unit,win:true,quiet:state.quiet||reduced.matches,select:k=>speak(k),solved:l.keys,launch:celebrate});
  if(!scene.webgl)q('.play-guide span').textContent='点物品听英语';
  if(celebrate){
    chime('finish');
    if(!state.quiet&&!reduced.matches)fireworks()
  }
}
let fireId=0;
function fireworks(){
  const c=q('#fire');if(!c)return;
  const ctx=c.getContext('2d'),W=c.width=innerWidth,H=c.height=innerHeight;
  const start=performance.now(),id=++fireId;
  const colors=['#ffe889','#ff9aa4','#8ffbe9','#a9c7ff','#fffadb','#fdbe72'];
  const particles=[];
  for(let b=0;b<6;b++){
    let x=W*[.12,.86,.44,.68,.21,.92][b], y=H*(.14+Math.random()*.39);
    for(let i=0;i<45;i++){
      const a=i/45*2*Math.PI,spd=55+Math.random()*122;
      particles.push({x,y,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,delay:b*.39,life:1+Math.random()*.65,color:colors[(b+i%2)%6]})
    }
  }
  for(let i=0;i<95;i++)particles.push({x:Math.random()*W,y:-40-Math.random()*200,vx:(Math.random()-.5)*120,vy:95+Math.random()*110,delay:Math.random()*1.35,life:2.9,color:colors[i%6],paper:true})
  function frame(now){
    if(!c.isConnected||id!==fireId)return;
    ctx.clearRect(0,0,W,H);
    if(state.quiet||reduced.matches)return;
    for(const p of particles){
      const t=(now-start)/1000-p.delay;
      if(t<0||t>p.life)continue;
      const d=1-Math.pow(1-t/p.life,2.4);
      const x=p.x+p.vx*(p.paper?t:d),y=p.y+p.vy*(p.paper?t:d)+t*t*45;
      ctx.globalAlpha=Math.min(.94,2*(1-t/p.life));ctx.fillStyle=p.color;
      if(p.paper){
        ctx.save();ctx.translate(x+Math.sin(p.vy+t*5)*18,y);ctx.rotate(t*4+p.x);ctx.fillRect(-4,-3,9,Math.cos(t*4)*6);ctx.restore()
      }else{
        ctx.beginPath();ctx.arc(x,y,2.4*(1-.6*t/p.life),0,Math.PI*2);ctx.fill()
      }
    }
    if(now-start<4600)requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}
async function saveCard(b){
  b.disabled=true;
  try{
    const c=document.createElement('canvas');c.width=1200;c.height=1530;
    const g=c.getContext('2d'),l=unit(),h=recap,{count}=results(h),w=words[h.target];
    const bg=g.createLinearGradient(0,0,280,1500);
    bg.addColorStop(0,'#202466');bg.addColorStop(.48,'#536bd9');bg.addColorStop(1,'#ee98c5');g.fillStyle=bg;g.fillRect(0,0,1200,1530);
    for(let i=0;i<95;i++){g.fillStyle='#ffffff8c';g.beginPath();g.arc((i*233)%1200,(i*i*73)%1530,1+i%4,0,Math.PI*2);g.fill()}
    const label=(s,y,n,col='#fff')=>{g.fillStyle=col;g.font='900 '+n+'px Nunito,"Microsoft YaHei",sans-serif';g.textAlign='center';g.fillText(s,600,y,1080)};
    label('小喵英语     ✦     '+state.name+' 的成长纪念卡',98,34,'#ffe699');
    label(l.scene+' · '+l.en,201,68);
    const snapshot=scene.capture();
    if(snapshot){const ratio=Math.min(1130/snapshot.width,700/snapshot.height);g.drawImage(snapshot,600-snapshot.width*ratio/2,559-snapshot.height*ratio/2,snapshot.width*ratio,snapshot.height*ratio)}
    else {
      for(let i=0;i<4;i++){
        g.fillStyle=['#ffedcc','#daefff','#fff4bc','#ffdee3'][i];g.beginPath();g.arc(221+253*i,540,106,0,Math.PI*2);g.fill();
        g.fillStyle='#183863';g.font='900 36px Nunito, sans-serif';g.fillText(words[l.keys[i]].en,221+253*i,554,186)
      }
    }
    g.fillStyle='#fffcfa';g.beginPath();g.roundRect(70,914,1060,525,55);g.fill();
    label('独立听出 '+count+' / 4 个词',1015,55,'#163865');
    l.keys.forEach((k,i)=>{g.font='900 39px Nunito, sans-serif';g.fillStyle=h.ear[k]?'#087465':'#a15e14';g.fillText((h.ear[k]?'✓ ':'↻ ')+words[k].en,213+i*259,1112,234)});
    label('✓  独立答对        ↻  提示或重试后答对',1160,28,'#546681');
    if(h.story?.length)label((route==='little'?'听故事':'读短文')+'和接话    '+h.story.filter(Boolean).length+' / 2'+(h.typing?.length?'       独立拼写    '+h.typing.filter(Boolean).length+' / 2':''),1215,30,'#38538b');
    label(w.sentence,1296,53,'#2262d3');label(w.cn,1364,35,'#36516f');
    label(new Date(h.at).toLocaleDateString('zh-CN')+'      ·      '+l.zh,1494,27);
    const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='小喵英语-'+l.zh+'-成长纪念卡.png';a.click();note('纪念卡已生成')
  }catch(e){note('当前浏览器无法保存，请截屏留念')}
  finally{b.disabled=false}
}

