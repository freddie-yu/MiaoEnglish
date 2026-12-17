'use strict';
const Lesson=(()=>{
const J=Journey,{data,word,weeks,primary,dateInfo}=J,{btn,play,slow,art}=Term;
let key=0,last=0,waitingPair=0;
const session=()=>data().runs[key],nowTask=()=>session()?.tasks[session().pos],puzzle=()=>nowTask()?.p;
const useVoice=v=>'say'+v.id+'s'+(nowTask()?.line??0);
const use=v=>`<strong lang="en">${v.sent[nowTask()?.line??0]}</strong><span>${v.zh}</span>`;
function tick(stop=false){
  const r=session();
  if(last&&r&&page==='daily'&&!document.hidden)r.seconds+=Math.max(0,Math.min(65,(Date.now()-last)/1000));
  last=stop?0:Date.now();
  if(stop){clearTimeout(waitingPair);persist()}
}
setInterval(()=>{if(page==='daily'&&!document.hidden)tick()},20000);
document.addEventListener('visibilitychange',()=>{
 if(page!=='daily')return;
 if(document.hidden){q('#album')?.pause();tick(true)}else last=Date.now()
});
window.addEventListener('pagehide',()=>{if(page==='daily')tick(true)});
function start(i,mode='lesson',id){
 const s=data();
 const target=mode==='lesson'?String(i):'drill';
 let r=s.runs[target];
 if(!r||mode!=='lesson'&&(r.mode!==mode||(mode==='single'&&r.tasks[0].id!==id)||r.i!==i)){
   r=J.stagePlan(i,mode,id);
   if(!r.tasks.length){note('先练一组学期词，下次就有旧词可复习了。');return}
   s.runs[target]=r
 }
 key=target;persist();go('daily')
}
function resume(){
 if(!data().runs.drill)return;
 key='drill';go('daily')
}
function prepare(t,r,info){
 const {w,j,d}=info;
 if(t.ready)return;
 t.ready=true;
 const v=word(t.id),src=v?weeks()[v.week].items:[];
 const A=(arr)=>shuffled(arr);
 if(['find','meaning','gap'].includes(t.kind)){
   const choices=A(src.filter(x=>x.id!==t.id));
   const eligible=t.kind==='find'?choices.filter(x=>!v.sent[t.line??0].toLowerCase().includes(x.en.toLowerCase())):choices;
   t.options=A([t.id,...(eligible.length?eligible:choices).slice(0,!primary()&&v.week<2?1:2).map(x=>x.id)])
 }
 if(t.kind==='type')t.p=freshPuzzle(t.legacy||'term.'+t.id);
 if(t.kind==='track'||t.kind==='chapter')t.options=A([1,2]);
 if(t.kind==='letter'){
   const c=firstSounds[t.number][0];
   t.options=A([c,...A(firstSounds.map(a=>a[0]).filter(a=>a!==c)).slice(0,w.index<5?1:2)])
 }
 if(t.kind==='sequence'){
   t.found=[];
   const selected=new Set(t.pair.map(id=>word(id).im));
   const extra=A(w.items).filter(x=>!selected.has(x.im)).map(x=>x.id);
   t.options=A([...t.pair,...extra.slice(0,w.index===0&&j<2?1:2)])
 }
 if(t.kind==='land')t.found=[];
 if(t.kind==='order'){
    const all=d.model.match(/[^.?!]+[.?!]?/g)?.map(x=>x.trim())||[d.model];
    t.sentence=all.find(x=>x.split(' ').length>=4)||d.model;
    const parts=t.sentence.split(' '),n=Math.min(parts.length,4);
    t.pieces=Array.from({length:n},(_,i)=>parts.slice(Math.floor(i*parts.length/n),Math.floor((i+1)*parts.length/n)).join(' '));
    t.options=A(t.pieces.map((s,i)=>i));if(t.options.every((x,i)=>x===i))t.options.reverse();
    t.found=[]
 }
 if(t.kind==='clock')t.angle=(t.value+125)%720;
 if(t.kind==='echo')t.turn=0;
 if(t.kind==='make')r.note=data().days[r.i]?.note||'';
 persist()
}
function promptKey(t){
 if(t.kind==='letter')return audioFor(firstSounds[t.number][0].toUpperCase());
 if(t.kind==='reply')return 'ask'+t.target;
 if(t.kind==='meaning')return 'say'+t.id;
 if(t.kind==='find')return 'say'+t.id+(t.line!=null?'s'+t.line:'');
 if(t.kind==='learn')return 'say'+t.id;
 if(t.kind==='land')return 'say'+t.ids[t.found.length];
 return ''
}
function header(){
 const r=session(),{w,j}=dateInfo(r.i),t=nowTask();
 const p=r.pos+(t.done||t.p?.done?1:0);
 return `<header class="daily-head">${btn('pause',icon('close',23)+'<span>暂停</span>','leave-day')}<div><span>${w.title} · ${r.mode==='lesson'?Term.tags[j]:r.mode==='review'?'复习':'拼写'}</span><progress aria-label="本次进度" value="${p}" max="${r.tasks.length}"></progress><b>${p} / ${r.tasks.length}</b></div>${moreSettings}</header>`
}
function tag(t){
 const soundGuide=({letter:'cnABC',learn:'cnAct',find:'cnFind',sequence:'cnLink',land:'cnPlay',echo:'cnSam',make:'cnOff'})[t.kind];
 return `<div class="task-kicker"><span class="phase-tag">${icon(t.review?'repeat':t.kind==='type'?'spell':t.kind==='make'?'star':'headphones',18)}${t.title}</span>${!primary()&&soundGuide?play(soundGuide,'听要求','guide-btn'):''}</div>`
}
function draw(){
 const r=session(),t=nowTask();
 if(!r||!t){go('home');return}
 const info=dateInfo(r.i);prepare(t,r,info);last=Date.now();
 root.innerHTML=header()+`<main class="daily-task act-${t.kind}">${tag(t)}<div id="lesson-stage"></div></main>`;
 if(t.kind==='type'){
   const all=r.tasks.filter(x=>x.kind==='type');
   q('#lesson-stage').innerHTML='<div id="spell-stage"></div>';
   displayPuzzle(t.p,all.indexOf(t),all.length);
   if(t.id&&t.review&&!t.p.done){
     q('.sp-meaning').insertAdjacentHTML('beforeend',`<p class="spell-context">${word(t.id).lines[t.line].replace('~','____')}</p>`)
   }
   if(t.p.done)q('.spell-context')?.remove();
   return
 }
 paint();
 if(t.kind==='track')bindAlbum(t,info);
 if(t.kind==='land')buildLand(t,info);
 if(!state.auto||t.done)return;
 if(promptKey(t))speak(promptKey(t));
 else if(t.kind==='sequence')pair(t);
 else if(t.kind==='echo')speak(info.demo);
 else if(t.kind==='make'&&!primary())speak(info.guide)
}
function typed(p){
 const r=session(),t=nowTask();
 if(!t||t.logged)return;
 if(!t.legacy){
  p.done=true;p.ok=!p.hints&&!p.errorCount;
  p.improved=p.ok&&data().mem[t.id]?.weak&&Date.now()-data().mem[t.id]?.last>=86400000;
  J.observe(r,t,p.ok)
 }
 t.done=true;q('.spell-context')?.remove();
 q('.daily-head').outerHTML=header();persist()
}
function paint(){
 const r=session(),t=nowTask(),info=dateInfo(r.i),v=word(t.id);
 const el=q('#lesson-stage');
 q('.daily-head').outerHTML=header();
 if(t.kind==='track'&&q('#album')){q('#track-q').innerHTML=audioQuestion(t,info);return}
 if(t.kind==='land'&&q('#term-land')){q('#land-task').innerHTML=landTask(t);return}
 const drawBy={letter:letterTask,chapter:chapterTask,learn:learnTask,find:findTask,meaning:meaningTask,gap:gapTask,track:trackTask,order:orderTask,reply:replyTask,clock:clockTask,echo:echoTask,make:makeTask,sequence:sequenceTask,land:landView};
 el.innerHTML=drawBy[t.kind](t,info,v)
}
function next(){
 const r=session(),t=nowTask();if(!r||!t)return;
 if(!['learn','make','echo'].includes(t.kind)&&!t.done&&!t.p?.done)return;
 stopAll();tick(true);
 if(t.kind==='track'){const a=q('#album');if(a){a.pause();r.track={id:t.clip,seconds:Math.round(t.listened||0),ok:!t.help}}}
 r.pos++;
 if(r.pos>=r.tasks.length){
   J.finish(r);go('result')
 }else{persist();go('daily')}
}
function pause(){
 tick(true);q('#album')?.pause();
 showModal(`<div class="rest">${pic('face')}<h2 id="dialog-title">休息一下</h2><p>${volatile?'请保留这个页面。':'已保存到这一步。每次学一点就好。'}</p>${btn('continue','接着学','primary full')}${btn('leave','回到首页')}</div>`)
}
function answer(t,correct,wrong){
 if(t.done)return;
 const r=session();
 if(correct){
  t.done=true;t.wrong=null;
  J.observe(r,t,!t.help);
  stopAll();chime('good');
  if(state.auto&&t.id)speak(t.line!=null?'say'+t.id+'s'+t.line:'say'+t.id)
 }else{
  t.help=true;t.wrong=wrong;
  if(state.auto&&promptKey(t))speak(promptKey(t))
 }
 paint();persist();
 if(correct){const b=q('.t-next');if(b&&b.getBoundingClientRect().bottom>innerHeight)b.scrollIntoView({block:'nearest'})}
}
function nextButton(txt='下一步'){return btn('next',txt+icon('play',16),'primary t-next')}
function feedback(t,hint,done='',hide=false){
 return t.done?`<div class="answer-bar right" role="status"><span>${icon('check',21)}<span>${t.help?'再试一次就找到了！':t.review?'这一次答对了！':'答对了！'}${done?`<small>${done}</small>`:''}</span></span>${nextButton()}</div>`:
 `<div class="answer-bar ${t.help?'guided':''}">${t.help?`<span class="answer-help">${hint}</span>`:''}${!hide&&!t.help?btn('hint',icon('bulb',18)+'给我提示','hint'):''}</div>`
}
function learnTask(t,{w},v){
 return `<section class="term-learn"><div class="learn-art tone${v.slot}">${art(v)}</div><div>
 <p class="overline">跟着读两遍 · ${v.zh}</p><h1 lang="en">${v.en}</h1><div class="sound-pair">${play('say'+v.id,'听单词')}${slow('say'+v.id)}</div>
 ${primary()?partRow(v.clean):''}
 <div class="listen-example"><span lang="en">${v.sent[t.line]}</span>${hear('say'+v.id+'s'+t.line,21)}</div>
 ${nextButton('听懂了，试试看')}</div></section>`
}
function images(ids,t,mode='choose'){
 return `<div class="picture-row">${ids.map((id,i)=>{
  const v=word(id),picked=t.found?.includes(id);
  return `<button aria-label="${v.zh}" class="tone${v.slot} ${picked||t.done&&id===t.id?'right':id===t.wrong?'wrong':''}" data-act="t-${mode}" data-key="${id}" ${t.done||picked?'disabled':''}><span>${art(v)}</span>${t.done||t.help?`<b>${v.en}</b>`:''}${picked?`<i>${t.found.indexOf(id)+1}</i>`:''}</button>`
 }).join('')}</div>`
}
function findTask(t,_,v){
 const spoken=promptKey(t);
 return `<h1>${t.line==null?'你听到了哪个？':'听完，找一找'}</h1><div class="sound-pair">${play(spoken)}${slow(spoken)}</div>${images(t.options,t)}
 ${feedback(t,v.zh,t.line==null?v.en:v.sent[t.line])}`
}
function optionButtons(t,choices){
 return `<div class="word-options">${choices.map(([key,s,yes],i)=>`<button data-act="t-choose" data-key="${key}" class="${yes&&t.done?'right':t.wrong===String(key)?'wrong':''}" ${t.done?'disabled':''}><i>${i+1}</i><span>${s}</span></button>`).join('')}</div>`
}
function meaningTask(t,_,v){
 return `<h1>你听到了什么意思？</h1><div class="sound-pair">${play(promptKey(t))}${slow(promptKey(t))}</div>
 ${optionButtons(t,t.options.map(id=>[id,word(id).zh,id===v.id]))}
 ${feedback(t,`${v.en} · ${v.zh}`,`${v.en}　${ipaOf(v.clean)}`)}`
}
function gapTask(t,_,v){
 const sentence=v.lines[t.line].replace('~',`<em class="${t.done?'filled':''}">${t.done?v.en:'　　　'}</em>`);
 return `<h1>放进这句话里，选哪个？</h1><div class="cloze"><b>${v.zh}</b><p lang="en">${sentence}</p>${t.done?hear('say'+v.id+'s'+t.line):''}</div>
 ${optionButtons(t,t.options.map(id=>[id,word(id).en,id===v.id]))}
 ${feedback(t,`${v.en}　${v.zh}`,v.sent[t.line])}`
}
function audioQuestion(t,info){
 const {quiz}=Classroom.lesson(info);
 const [question,right]=quiz;
 return `<h2>${question}</h2>${optionButtons(t,t.options.map(n=>[n,quiz[n],n===1]))}${feedback(t,`听到这些关键词了吗？ ${right}`,right)}`
}
function trackTask(t,info){
 const {d,w,j}=info;
 const {original,pages,audio}=Classroom.lesson(info);
 if(t.original!==original){t.playhead=0;t.listened=0;t.wrong=null;t.help=false;t.done=false;t.original=original}
 const name=w.index===0?['At school','Study skills','Numbers','Days of the week','At school'][j]:
 d.clip>=65?'Words to use':d.clip===5+(w.unit-1)*6?'Big task':d.clip===6+(w.unit-1)*6?'Topic words':d.clip===7+(w.unit-1)*6?'听读活动':d.pp[0]===(10+(w.unit-1)*8)&&d.pp.length===2?'Talking time':d.pp.length===2?'阅读与故事':'语音练习';
 return `<section class="track-card">${pages.length?`<button class="page-thumb" data-act="t-pages" data-key="${pages.join(',')}"><img src="${Classroom.page(pages[0])}" alt="课本第 ${pages[0]} 页"><span>${icon('focus',16)}看大图</span></button>`:`<div class="listening-art">${pic(w.cover)}<b>${d.name}</b><small>${w.en}</small></div>`}<div class="track-side"><p class="overline">${J.title(w.index)} · ${original?name+' · 课本原声':'课程示范'} · 第 ${d.pp.join('、')} 页</p><h1>带着问题听一遍</h1>
 <audio id="album" aria-label="${original?'教材配套音频':'课程示范音频'}" controls controlslist="nodownload" preload="metadata" src="${audio}"></audio>
 <div class="album-buttons">${btn('back5',icon('undo',16)+'退 5 秒','outline-btn')}${btn('rate','慢速 0.8×','outline-btn')}${pages.length?btn('pages',icon('book',17)+'对照课本','outline-btn',pages.join(',')):''}</div>
 <div id="track-q">${audioQuestion(t,info)}</div></div></section>`
}
function bindAlbum(t,info){
 const a=q('#album');a.playbackRate=t.rate|| (state.slow?.8:1);
 const speed=()=>q('[data-act="t-rate"]').textContent=a.playbackRate===1?'慢速 0.8×':'原速 1×';
 speed();
 if(t.playhead)a.currentTime=t.playhead;
 let lastAt=0;
 a.onplay=()=>{stopAll();lastAt=performance.now()};
 a.onratechange=()=>{if(q('#album')===a)speed()};
 a.ontimeupdate=()=>{
   if(!a.paused&&!a.seeking){
     const x=performance.now();t.listened=(t.listened||0)+Math.min(1,(x-lastAt)/1000);lastAt=x
   }
   t.playhead=a.ended?0:a.currentTime
 };
 if(!t.done&&state.auto)a.play().catch(()=>{})
}
function letterTask(t){
 const [k,s,part]=firstSounds[t.number],letters=k==='q'?'qu':k;
 const phonics=bitButton({letters,phones:part.split('+')});
 return `<h1>你听到了哪个字母？</h1>
 <div class="sound-pair">${play(audioFor(k.toUpperCase()),'再听一次')}</div>
 <div class="alphabet-cards">${t.options.map(x=>`<button data-act="t-choose" data-key="${x}" class="${t.done&&k===x?'right':t.wrong===x?'wrong':''}" ${t.done?'disabled':''}>${x.toUpperCase()} <small>${x}</small></button>`).join('')}</div>
 ${t.done?`<div class="letter-match"><div><span>${letters} 在这个词里的声音</span><b>${s.replace(letters,'<em>'+letters+'</em>')}</b></div>${phonics}${hear('soundL'+k,22)}</div>`:''}
 ${feedback(t,'找一找 '+k.toUpperCase()+' '+k,'试试跟着读 '+s)}`
}
function chapterTask(t,{w}){
 const [title,story,question,yes,no]=blueBook[w.index];
 const key='blueP'+w.index;
 return `<section class="chapter-sheet"><div><p class="overline">蓝皮书的故事 · 第 ${w.index+1} 章</p>
 <h1 lang="en">${title}</h1><p lang="en" class="blue-text">${story}</p>
 <div class="sound-pair">${play(key,'听故事')}${slow(key)}</div></div>
 <div><p class="overline">回到故事里找线索</p><h2>${question}</h2>
 ${optionButtons(t,t.options.map(n=>[n,n===1?yes:no,n===1]))}
 ${feedback(t,yes,yes)}</div></section>`
}
function replyTask(t){
 const [prompt,hint,model]=replyCards[t.target],v=word(t.target);
 return `<section class="action-panel reply-panel"><div class="buddy">${pic('listen')}</div><div>
  <p class="overline">再用第 ${v.week+1} 周的英语 · 约 1 分钟</p>
  <h1>小喵问，你来答</h1>
  <div class="spoken-line"><p lang="en">${prompt}</p>${hear('ask'+t.target,22)}</div>
  <p>${hint}。先试着自己说，换个说法也可以。</p>
  <div class="t-actions">${slow('ask'+t.target)}${btn('reveal',t.show?'收起例句':'看一句示范','outline-btn')}</div>
  ${t.show?`<div class="listen-example"><b lang="en">${model}</b>${hear('tell'+t.target,21)}</div>`:''}
  <div class="make-choices">${btn('reply',t.revealed?'跟着说了一遍':'我自己说了','primary',t.revealed?'help':'self')}${btn('reply','下次再试','text-btn','later')}</div>
  <p class="reply-note">自己记录即可。这里没有录音和打分。</p></div></section>`
}
function orderTask(t,{d,demo}){
 return `<h1>听一听，把话说完整</h1><div class="sound-pair">${play(demo,'听示范')}${slow(demo)}</div>
 <div class="order-board">${t.pieces.map((p,i)=>`<span class="${t.found.includes(i)?'placed':''}">${t.found.includes(i)?p:''}</span>`).join('')}</div>
 <div class="mix-tiles">${t.options.map(i=>`<button data-act="t-place" data-idx="${i}" ${t.found.includes(i)?'disabled':''} class="${t.wrong===i?'wrong':''}">${t.pieces[i]}</button>`).join('')}</div>
 ${feedback(t,`下一块是 ${t.pieces[t.found.length]}`,t.sentence)}`
}
function clockTask(t){
 const value=t.value%720,labels={420:"seven o'clock",690:'half past eleven',230:'ten to four',60:"one o'clock",470:'ten to eight',480:"eight o'clock",0:"twelve o'clock",95:'twenty-five to two'};
 const h=Math.floor(t.angle/60)||12,m=t.angle%60;
 return `<h1>把时钟调到 <b>${labels[value]}</b></h1><div class="clock-board"><div class="clock-face">${Array.from({length:12},(_,i)=>`<b style="--a:${30*(i+1)}deg">${i+1}</b>`).join('')}<i style="transform:rotate(${t.angle/2}deg)"></i><i class="minute" style="transform:rotate(${6*m}deg)"></i></div>
 <section><b>${h}:${String(m).padStart(2,'0')}</b><div>${btn('dial','− 1 时','outline-btn','',-60)}${btn('dial','+ 1 时','outline-btn','',60)}</div><div>${btn('dial','− 5 分','outline-btn','',-5)}${btn('dial','+ 5 分','outline-btn','',5)}</div>${t.done?'':btn('clock-check','调好了','primary')}</section></div>
 ${feedback(t,`目标是 ${Math.floor(value/60)||12}:${String(value%60).padStart(2,'0')}`,labels[value])}`
}
function pair(t){
 if(t.part!=null){speak('pairL'+t.part);return}
 const [a,b]=t.pair;
 clearTimeout(waitingPair);
 speak('say'+a,{end:()=>{waitingPair=setTimeout(()=>{if(page==='daily'&&nowTask()===t&&!modal.open)speak('say'+b)},430)}})
}
function sequenceTask(t){
 return `<h1>先听两个，再按顺序点</h1><div class="sound-pair">${btn('pair',icon('speaker',20)+'再听一遍','sound-btn')}</div>${images(t.options,t,'sequence')}
 ${feedback(t,t.pair.map(x=>word(x).zh).join(' → '),t.part!=null?listenPairs[t.part][2]:t.pair.map(x=>word(x).en).join(' → '))}`
}
function landView(t){
 return `<section class="land-layout"><div id="term-land"></div><div id="land-task">${landTask(t)}</div></section>`
}
function landTask(t){
 const correct=t.ids[t.found.length];
 return `<p class="overline">找到了 ${t.found.length} / ${t.ids.length}</p><h1>${t.done?'都找到了！':'小喵想找哪个？'}</h1>
 ${t.done?nextButton('轮到我说'):play('say'+correct,'听一听')}
 ${images(t.options??=shuffled(t.ids),t,'land')}
 ${t.help&&!t.done?`<p>找找看，${word(correct).zh}在哪里？</p>`:''}`
}
function quantities(items){return Object.fromEntries(items.filter(v=>v.im&&v.week===11).map(v=>[v.im,v.slot+1]))}
function buildLand(t,{w}){
 const keys=t.ids.map(id=>word(id).im);
 scene=World.make(q('#term-land'),{unit:w.index%3,choices:keys,qty:quantities(t.ids.map(word)),solved:t.found.map(id=>word(id).im),quiet:state.quiet||reduced.matches,select:k=>{
   const id=t.ids.find(id=>word(id).im===k);
   if(!modal.open&&page==='daily'&&nowTask()===t)landPick(t,id)
 }});
 persist()
}
function landPick(t,id){
 if(t.done||t.found.includes(id)){speak('say'+id);return}
 if(t.ids[t.found.length]===id){
   t.found.push(id);scene?.found(word(id).im);chime('good');t.wrong=null;t.help=false;
   if(t.found.length===t.ids.length)t.done=true
 }else{t.help=true;t.wrong=id}
 paint();persist();
 if(!t.done&&state.auto)speak('say'+t.ids[t.found.length])
}
function echoTask(t,{w,d,demo}){
 const repeat=t.turn===0;
 return `<section class="action-panel"><div class="buddy">${pic(repeat?'listen':'face')}</div><div>
 <p class="overline">开口练习 · 约 ${primary()?'3–4':'2–3'} 分钟</p>
 <h1>${repeat?'听一句，跟着说两遍':'合上提示，换你来说'}</h1>
 <div class="spoken-line ${repeat||t.peek?'':'masked'}">${repeat||t.peek?`<p lang="en">${d.model}</p>${hear(demo,23)}`:`<span>${icon('chat',23)}${d.name}</span>`}</div>
 ${repeat?`<p>第一遍模仿声音，第二遍边说边做动作。</p><div class="t-actions">${slow(demo)}${btn('echo','遮住句子','primary')}</div>`:
 `<p>${primary()?'先说一遍，再把里面的人、东西或地点换一换。':'说给家人或玩偶听，轮流演两遍。'}</p>
 <div class="t-actions">${btn('peek',t.peek?'再藏起来':'听听提示')}${btn('echoDone','试过了','primary',t.peeked?'help':'self')}</div>${btn('echoDone','稍后开口','text-btn later','later')}`}</div></section>`
}
function makeTask(t,info){
 const {d,w,j,guide,demo}=info;
 return `<section class="take-home"><div class="work-cover">${pic(w.cover)}<strong>${w.work}</strong></div>
 <div><p class="overline">${j===4?'本周作品':'离屏实践'} · 约 ${primary()?'6–8':'4–6'} 分钟</p>
 <h1>${d.name}</h1><p class="work-brief">${d.doit}</p>
 <div class="t-actions">${primary()?'':play(guide,'听任务')}${play(demo,'听示范')}</div>
 <details><summary>看看示范句</summary><p lang="en">${d.model}</p></details>
 <label for="day-note">${primary()?'写下自己的一句话':'家人可以记下一句童言童语'} <small>选填 · 只保存在本机</small></label>
 <textarea id="day-note" maxlength="220" rows="2" placeholder="${primary()?'试着换个地点或人物……':'今天说了什么？'}">${escapeText(session().note||'')}</textarea>
 <div class="make-choices">${btn('make','我自己完成了','primary','self')}${btn('make','一起完成了','outline-btn','help')}${btn('make','留待实践','text-btn','later')}</div></div></section>`
}
function act(a,k,i,b){
 if(a==='celebrate'){if(state.quiet||reduced.matches){note('已开启减少动态效果');return}scene?.cheer();fireworks();chime('finish');return}
 const r=session(),t=nowTask();
 if(a==='again'&&data().last){const rec=data().last;start(rec.i,rec.mode,rec.mode==='single'?rec.records[0]?.id:undefined);return}
 if(a==='workDetail'){const record=data().days[i];if(record)workDialog(record);return}
 if(page!=='daily'||!t)return;
 switch(a){
 case 'pause':pause();return;
 case 'continue':closeModal();last=Date.now();return;
 case 'next':next();return;
 case 'hint':
  t.help=true;
  if(t.kind==='find')speak('say'+t.id);
  if(t.kind==='sequence')pair(t);
  break;
 case 'choose':
  if(t.done)return;
  if(t.kind==='letter'){
    const key=firstSounds[t.number][0];
    if(k===key&&!t.help)state.letters[key.toUpperCase()]=true;
    answer(t,k===key,k);
    if(t.done&&state.auto)speak('soundL'+key);
    return
  }
  if(t.kind==='chapter'){
    if(Number(k)===1)r.chapter=!t.help;
    answer(t,Number(k)===1,k);return
  }
  if(t.kind==='track')q('#album').pause();
  answer(t,t.kind==='track'?Number(k)===1:t.id===k,k);return;
 case 'place':
  if(t.done||t.found.includes(i))return;
  if(t.pieces[i]===t.pieces[t.found.length]){
    if(i!==t.found.length){const j=t.options.indexOf(i),s=t.options.indexOf(t.found.length);[t.options[j],t.options[s]]=[t.options[s],t.options[j]]}
    t.found.push(t.found.length);t.wrong=null;
    if(t.found.length===t.pieces.length){answer(t,true);return}
    chime('tap')
  }else{t.help=true;t.wrong=i}
  break;
 case 'dial':if(!t.done)t.angle=(t.angle+i+720)%720;break;
 case 'clock-check':answer(t,t.angle===t.value%720,'hour');return;
 case 'reveal':t.show=!t.show;t.revealed=true;if(t.show)speak('tell'+t.target);else stopAll();break;
 case 'reply':r.reply={target:t.target,outcome:k};t.done=true;next();return;
 case 'pair':pair(t);return;
 case 'sequence':
    if(t.done||t.found.includes(k))return;
    if(t.pair[t.found.length]===k){
      t.found.push(k);t.wrong=null;
      if(t.found.length===2){clearTimeout(waitingPair);answer(t,true);return}
      chime('tap')
    }else{t.wrong=k;t.help=true;pair(t)}
    break;
 case 'land':landPick(t,k);return;
 case 'echo':t.turn=1;stopAll();break;
 case 'peek':t.peek=!t.peek;t.peeked=true;if(t.peek)speak(dateInfo(r.i).demo);break;
 case 'echoDone':r.echo=k;next();return;
 case 'make':r.real=k;r.note=q('#day-note').value.trim();next();return;
 case 'back5':{
   const track=q('#album');track.currentTime=Math.max(0,track.currentTime-5);track.play().catch(()=>{});return
 }
 case 'rate':{const track=q('#album');track.playbackRate=t.rate=track.playbackRate===1?.8:1;persist();return}
 default:return
 }
 persist();paint()
}
function workDialog(rec){
 const {d,w,demo}=dateInfo(rec.i);
 showModal(`<p class="overline">第 ${w.index+1} 周 · ${w.work}</p><h2 id="dialog-title">${d.name}</h2><p class="work-brief">${d.doit}</p>
 ${rec.note?`<p class="own-sentence">${escapeText(rec.note)}</p>`:''}
 <details><summary>看看示范句</summary><p class="work-brief">${d.model}</p></details>${play(demo,'播放示范')}
   <label for="day-note">留下一句话</label>
   <textarea id="day-note" maxlength="220" rows="2">${escapeText(rec.note||'')}</textarea>
   <div class="t-actions">${btn('amend','自己完成','primary','self',rec.i)}${btn('amend','一起完成','outline-btn','help',rec.i)}${btn('day','再上一次课','text-btn','',rec.i)}</div>`,'term-work')
}
function reward(){
 const rec=data().last;if(!rec){go('home');return}
 const {i,records}=rec,{d,w,demo}=dateInfo(i),s=data(),p=primary();
 const recovered=records.filter(e=>e.renewed),delayed=records.filter(e=>e.proof),ids=[...new Set(records.map(e=>e.id))];
 const rank=records.filter(e=>e.ok).length;
 const win=rec.weekUp,drill=rec.mode!=='lesson',nextI=s.cursor;
 const items=drill?ids.slice(0,4).map(word):w.items;
 const keys=p?items.map(v=>v.id):[...new Set(items.map(v=>v.im))];
 const labels=p?Object.fromEntries(items.map(v=>[v.id,v.en])):null;
 const report=delayed[0]||recovered[0]||records.find(e=>e.cold&&e.ok);
 const status=report?`相隔 ${report.gap} 天，你${report.renewed?'把上次需要帮忙的词用对了':'换个题目也答对了'}。`:records.some(e=>!e.ok)?'需要再试的词，后面的课会带回来。':'今天这一步完成了。过几天换个问法再试。';
 root.innerHTML=`<main class="finale new term-reward"><div class="night-sky"></div><div class="stars"></div>
 <div class="win-top">${btn('leave',icon('home',19)+'首页')}<span>${btn('adult',icon('chart',19)+'学习详情')}${moreSettings}</span></div>
 <div class="victory"><section class="unlocked">
 <div class="win-title"><small>${icon('spark',18)}${win?`第 ${w.index+1} 周已点亮`:drill?'复习完成':d.name}</small><h1>${win?'Amazing!':'Well done!'}</h1></div>
 <div id="reward-island"></div><div class="play-guide"><span>${icon('drag',17)}点一点，听英语</span>${btn('celebrate','放烟花')}</div></section>
 <section class="result"><div class="result-heading"><div><small>${pathLabels[route]} · 第 ${w.index+1} 周</small><h2>${delayed.length?'隔了一周还答对了！':recovered.length?'这次自己答对了！':win?'我又完成了一周！':'今天我做到了'}</h2></div>${pic('prize')}</div>
 <div class="score-box"><div class="score"><strong>词句练习 · 首次答对</strong><b>${rank} <small>/ ${records.length}</small></b></div>
 <div class="earned-list">${ids.map(id=>play('say'+id,word(id).en,records.some(e=>e.id===id&&!e.ok)?'again':'')).join('')}</div>
 <p>${status}</p></div><section class="my-example" id="today-proof"></section>
 ${!drill?`<p class="practical">${({self:'生活任务 · 自己完成',help:'生活任务 · 和家人一起完成',later:'生活任务 · 留待实践'})[rec.real]}${rec.note?' · '+escapeText(rec.note):''}</p>`:''}
 ${J.mastered().length?btn('festival',icon('spark',19)+'看我的学期展','theater-ticket mini'):''}
 <div class="final-actions">${btn('leave','今天先到这里','primary full')}${btn('again','再练一次')}</div></section></div><canvas id="fire" aria-hidden="true"></canvas></main>`;
 const highlight=(v,read=true)=>{
   const idx=records.find(e=>e.id===v?.id)?.line??0;
   const sound=v?'say'+v.id+'s'+idx:demo;
   q('#today-proof').innerHTML=`<div><span>${v?v.zh:'任务示范'}</span><strong lang="en">${v?v.sent[idx]:d.model}</strong></div>${hear(sound,22)}`;
   if(read)speak(sound)
 };
 highlight(report?word(report.id):drill?items[0]:null,false);
 scene=World.make(q('#reward-island'),{unit:w.index%3,win:true,choices:keys,labels,qty:quantities(items),solved:keys,launch:true,quiet:state.quiet||reduced.matches,select:k=>highlight(items.find(v=>p?v.id===k:v.im===k))});
 if(!state.quiet&&!reduced.matches)fireworks();chime('finish')
}
document.addEventListener('input',e=>{if(page==='daily'&&e.target.id==='day-note'){session().note=e.target.value;persist()}});
document.addEventListener('keydown',e=>{
 if(page!=='daily'||e.repeat||e.ctrlKey||e.metaKey||e.altKey||modal.open||e.target.tagName==='TEXTAREA')return;
 if(e.key==='Escape'){pause();return}
 if(nowTask()?.kind==='type')return;
 if(/^[1234]$/.test(e.key))qa('[data-act="t-choose"],[data-act="t-place"],[data-act="t-land"],[data-act="t-sequence"]')[+e.key-1]?.click()
});
return {start,resume,draw,act,next,typed,puzzle,use,useVoice,tick,reward}
})();

