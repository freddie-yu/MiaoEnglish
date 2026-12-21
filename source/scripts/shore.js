'use strict';
const Shore=(()=>{
const J=Journey,C=ShoreBook,p=J.primary,day=86400000;
const db=()=>state.shore??={trips:{},seals:{},mem:{},log:[],saved:{}};
let view='map',u=0,port=0,from='home',looking=false;
const content=()=>p()?C.ports[port]:J.weeks()[port];
const att=()=>Object.keys(db().seals).length;
const run=()=>looking?db().last:db().trips[port];
const task=()=>run()?.tasks[run().pos];
const unit=()=>{const w=J.dateInfo(J.current()).w;return p()?Math.max(w.unit-1,0):w.index};
const unitName=i=>p()?C.islands[i][0]:J.weeks()[i].title;
const tag=i=>p()?`Unit ${i+1} · ${Studio.titles[i]}`:`第 ${i+1} 周`;
const title=k=>p()?C.ports[k].title:J.weeks()[k].work;
const source=k=>p()?Math.floor(k/3):k;
const word=id=>p()?C.word(id):J.word(id);
const ids=i=>p()?[3*i,3*i+1,3*i+2]:[i];
const primaryIcons=(k)=>C.ports[k].prop;
const art=k=>pic(HarborArt.keys.includes(k)?'shore-'+k:k);
const btn=(act,text,key='',style='',disabled=false)=>`<button type="button" data-act="sh-${act}" class="${style}" data-key="${key}" ${disabled?'disabled':''}>${text}</button>`;
const list=()=>p()?C.islands:J.weeks();
const seen=i=>ids(i).filter(k=>db().seals[k]).length;
function suggest(i){
 const stages=ids(i);return stages.find(k=>db().trips[k])??stages.find(k=>!db().seals[k])??stages[0]
}
function pending(){
 let x=Object.values(db().trips).sort((a,b)=>b.at-a.at)[0];
 return x?{i:source(x.k),k:x.k,at:x.at,name:title(x.k),pos:x.pos+1,total:x.tasks.length}:null
}
function startAt(i){
 if(i!=null&&i!==''&&Number.isInteger(+i)&&list()[+i])return Number(i);
 return pending()?.i??unit()
}
function open(i,restore=false){
 if(!restore&&page!=='shore')from=['studio','chart','result','adults'].includes(page)?page:'home';
 u=startAt(i);looking=false;view='map';go('shore')
}
function goHome(){
 if(from==='studio'&&p())Studio.returnToUnit(u);
 else go(from==='studio'?'home':from)
}
function begin(k){
 if(!Number.isInteger(k)||k<0||k>=(p()?30:21))return;
 if(page!=='shore')from=['studio','chart','result','adults'].includes(page)?page:'home';
 port=k;u=source(k);looking=false;
 const saved=db().trips[k];
 if(saved)for(const t of saved.tasks.filter(t=>t.kind==='apply'&&!t.done)){
   // Keep attempts, clues and shuffled positions while refreshing corrected wording.
   const [q,a,b,c,why]=C.problem(t.id,t.alternate)
   Object.assign(t,{q,answers:[a,b,c],why})
 }
 db().trips[k]??=build(k);
 view='run';persist();go('shore')
}
// Only independent first tries made after a gap count as delayed recall.
function weak(now=Date.now()){
 return Object.keys(db().mem).filter(k=>db().mem[k].weak||db().mem[k].due<=now)
   .sort((a,b)=>Number(db().mem[b].weak)-Number(db().mem[a].weak)||db().mem[a].last-db().mem[b].last)
   .map(k=>p()?+k:k)
}
function schoolWeak(){
 if(!p())return [];
 return Object.keys(state.studio?.mem||{}).map(Number).filter(k=>state.studio.mem[k].weak).sort((a,b)=>(state.studio.mem[a].due||0)-(state.studio.mem[b].due||0))
}
function termWeak(){
 if(!p())return J.openDue().concat(Object.keys(J.data().mem).filter(id=>J.data().mem[id]?.weak))
 const terms=Object.keys(J.data().mem).filter(id=>J.data().mem[id]?.weak).map(id=>J.word(id)?.en?.toLowerCase())
 return StudioData.units.flat().filter(id=>terms.includes(C.word(id).en.toLowerCase()))
}
function forSpelling(now=Date.now()){
 return p()?weak(now).filter(id=>id<142&&db().mem[id].due<=now&&(state.studio?.mem?.[id]?.spell||0)<db().mem[id].last):[]
}
function forLesson(){
 const match=weak().filter(id=>db().mem[id].weak).map(id=>word(id).en.toLowerCase());
 return J.list().filter(v=>match.includes(v.en.toLowerCase())&&J.data().mem[v.id]?.seen&&J.data().mem[v.id].last<db().mem[weak().find(id=>word(id).en.toLowerCase()===v.en.toLowerCase())]?.last).map(v=>v.id)
}
function bringBack(k,fresh,limit){
 const m=db().mem,old=Object.keys(m).map(id=>p()?+id:id).filter(id=>m[id].port!==k)
 const fromEarly=old.filter(id=>source(m[id].port)<source(k)).sort((a,b)=>m[a].last-m[b].last)
 const candidates=[...weak(),...schoolWeak(),...termWeak(),...fromEarly,...old.sort((a,b)=>m[a].last-m[b].last)]
 return [...new Set(candidates)].filter(id=>word(id)&&!fresh.includes(id)&&(!m[id]||m[id].port!==k||m[id].weak)).slice(0,limit)
}
function question(id,review=false,alternate=false){
 const [q,a,b,c,why]=C.problem(id,alternate);
 return {kind:'apply',id,q,why,answers:[a,b,c],options:shuffled([0,1,2]),review,alternate}
}
function findLittle(id,line,review=false){
 const v=J.word(id),items=J.weeks()[v.week].items;
 const pool=shuffled(items.filter(o=>o.id!==id&&!v.sent[line??0].toLowerCase().includes(o.en.toLowerCase())));
 const rivals=pool.length?pool:shuffled(items.filter(o=>o.id!==id));
 return {kind:'picture',id,line,review,options:shuffled([id,...rivals.slice(0,v.week<3?1:v.week<11?2:3).map(o=>o.id)])}
}
function build(k){
 const tasks=[],mem=db().mem,repeat=!!db().seals[k];
 if(p()){
   const x=C.ports[k],opts=shuffled(ids(x.unit));
   tasks.push({kind:'spot',options:opts});
   const pending=bringBack(k,[...x.ids,x.id],x.unit>=5?2:1);
   const fresh=x.ids.map(id=>question(id,false,!!(repeat&&mem[id]&&!mem[id].alternate)));
   const mixed=pending.map(id=>question(id,true,id<142&&!mem[id]?.alternate));
   for(let i=0;i<mixed.length;i++)fresh.splice(1+3*i,0,mixed[i]);
   tasks.push(...fresh,question(x.id));
   const tiles=[...x.parts,x.foil];
   if(x.unit>=6)for(const v of Checks.decoys(x.parts,2))if(!tiles.includes(v)){tiles.push(v);break}
   tasks.push({kind:'order',options:shuffled(tiles),found:[]})
 }else{
   const pool=shuffled(J.weeks()[k].items.map(v=>v.id));
   const earlier=bringBack(k,pool,k>=8?2:1);
   const line=repeat?0:1;
   tasks.push(findLittle(pool[0],null));
   if(earlier.length)tasks.push(findLittle(earlier[0],mem[earlier[0]]?.line===0?1:0,true));
   tasks.push(findLittle(pool[1],null),findLittle(pool[2],line));
   if(earlier.length>1)tasks.push(findLittle(earlier[1],mem[earlier[1]]?.line===0?1:0,true));
   tasks.push(findLittle(pool[3],line));
   tasks.push({kind:'hunt',options:shuffled(pool),order:shuffled(pool).slice(0,k<6?2:3),found:[]})
 }
 return {k,pos:0,tasks,at:Date.now(),repeat}
}
function record(t,ok,now=Date.now()){
 if(t.logged||t.id==null||looking)return
 const s=db(),m=s.mem[t.id]??={attempts:0,interval:0};
 const hours=m.last?(now-m.last)/3600000:0;
 const changed=t.kind==='apply'?!!m.alternate!==!!t.alternate:t.line!==m.line;
 const delayed=ok&&hours>=24&&changed&&!t.selfRead;
 const previousAt=m.last||0;
 t.logged=true;t.alone=ok;t.delayed=delayed;
 if(t.selfRead&&!t.help){m.due=m.due||now+day}
 else if(!ok){m.interval=0;m.weak=true;m.due=now+day;m.miss=now}
 else if(!m.last||hours>=24){
   m.weak=false;m.interval=Math.min(5,m.interval+1);m.due=now+[1,3,7,14,30][m.interval-1]*day
 }
 if(delayed)m.delayed=now;
 if(!ok&&!t.selfRead)delete m.delayed;
 Object.assign(m,{last:now,port,attempts:m.attempts+1,alternate:!!t.alternate,line:t.line});
 s.log.push({id:t.id,at:now,port,ok,delayed,hours:Math.floor(hours),previousAt,
   selfRead:!!t.selfRead,help:!!t.help,line:t.line,alternate:!!t.alternate,review:!!t.review});
 if(s.log.length>600)s.log.splice(0,s.log.length-600)
}
function complete(){
 const r=run();
 if(!r||looking||r.tasks.some(t=>!t.done))return;
 const scored=r.tasks.filter(t=>t.id!=null),total=scored.length;
 const own=scored.filter(t=>t.alone).length,s=db(),old=s.seals[port];
 s.seals[port]={at:Date.now(),first:old?.first||Date.now(),own,total,visits:(old?.visits||0)+1};
 r.newSeal=!old;r.at=Date.now();s.last=r;delete s.trips[port];
 persist();looking=true;view='win';go('shore');chime('finish')
}
function next(){
 const r=run();if(!r||!task()?.done)return;
 if(r.pos===r.tasks.length-1){
   if(looking){view='win';go('shore')}else complete();
   return
 }
 r.pos++;if(!looking)r.at=Date.now();persist();go('shore')
}
function back(){
 if(view==='map'){goHome();return}
 if(view==='win'){looking=true;view='run';run().pos=run().tasks.length-1;go('shore');return}
 const r=run();if(!r){open(u);return}
 if(!r.pos){open(u);return}
 r.pos--;persist();go('shore')
}
function soundKey(t){
 if(t.kind==='spot')return 'shoreTask'+port
 if(t.kind==='hunt')return 'say'+t.order[Math.min(t.found.length,t.order.length-1)]
 if(t.kind==='picture')return 'say'+t.id+(t.line!=null?'s'+t.line:'')
 if(t.kind==='order')return 'shoreEnd'+port
 return ''
}
function canAnswer(t){return !soundKey(t)||t.done||state.readInstead||t.heard===soundKey(t)}
function heard(code){
 const t=task();if(view!=='run'||t?.done||!t||code!==soundKey(t)||modal.open)return;
 t.heard=code;t.problem=false;persist();updateGate()
}
function unavailable(code){
 const t=task();if(t&&!t.done&&view==='run'&&soundKey(t)===code){t.problem=true;updateGate()}
}
function updateGate(){
 const t=task(),el=q('#shore-gate');if(!el||!t)return;
 if(!t.done&&state.readInstead&&soundKey(t)&&!t.selfRead){t.selfRead=true;persist()}
 el.textContent=t.done?'':state.readInstead&&soundKey(t)?'自读练习':t.problem?'声音没有播放。可以重听或在设置里开启自读模式。':canAnswer(t)?'':'先听完，再选。';
 for(const b of qa('[data-act="sh-pick"]'))b.setAttribute('aria-disabled',String(b.disabled||!canAnswer(t)))
}
function hearAgain(){
 let t=task();if(t&&soundKey(t))speak(soundKey(t))
}
function help(t){
 if(t.help)t.peek=true;
 t.help=true;record(t,false);persist();paint()
 const box=q('.sh-hint')
 if(box&&box.getBoundingClientRect().bottom>innerHeight)box.scrollIntoView({block:'nearest'})
 Steps.restore('.sh-hint')
}
function choose(k){
 const t=task(),r=run();if(page!=='shore'||view!=='run'||!t||t.done||looking||modal.open)return;
 if(!canAnswer(t)){if(player.paused)hearAgain();note('先听到最后，再选一选。');return}
 if(state.readInstead&&soundKey(t)&&t.heard!==soundKey(t))t.selfRead=true;
 const n=Number(k),idx=t.found?.length??0;
 const right=t.kind==='spot'?n===port:t.kind==='picture'?k===t.id:t.kind==='hunt'?k===t.order[idx]:t.kind==='apply'?n===0:t.options[n]===content().parts[idx];
 if(!right){
   t.wrong=k;t.misses=(t.misses||0)+1;help(t);return
 }
 if(t.kind==='hunt'||t.kind==='spot')scene?.found(p()?C.ports[n].prop:word(k).im);
 t.wrong=null;r.at=Date.now();
 if(t.found){
   t.found.push(k);
   if(t.found.length<(t.order||content().parts).length){
     chime('tap');paint();persist();if(t.kind==='hunt'&&state.auto&&!state.readInstead)hearAgain();return
   }
 }
 t.done=true;record(t,!t.help&&!t.selfRead);
 stopAll();chime('good');persist();paint()
 if(state.auto&&!state.readInstead){
   if(t.kind==='apply')speak((t.alternate?'shoreUse':'shoreLine')+t.id)
   if(t.kind==='picture')speak('say'+t.id)
   if(t.kind==='spot')speak('shoreItem'+port)
 }
 const b=q('[data-act="sh-next"]');if(b&&b.getBoundingClientRect().bottom>innerHeight)b.scrollIntoView({block:'nearest'});
 Steps.restore('[data-act="sh-next"]')
}
function mapStamp(k){
 const x=db().trips[k],s=db().seals[k],unit=source(k)
 return `<button class="port-link ${s?'stamped':''} ${k===suggest(unit)?'first-port':''}" data-act="sh-begin" data-key="${k}">
  ${p()?art(primaryIcons(k)):pic('listen')}<span><small>${x?`第 ${x.pos+1} / ${x.tasks.length} 步`:s?`已盖章 · 可重访`:p()?`第 ${k%3+1} 站 · ${C.ports[k].ids.length} 个课内词`:'听音寻宝'}</small>
  <strong>${title(k)}</strong>${p()?`<span>新朋友 · ${C.ports[k].en}</span>`:''}</span>
  ${icon(s&&!x?'check':'play',24)}</button>`
}
function travel(){
 const x=ids(u),k=suggest(u),current=db().trips[k];
 return `<main class="wrap sh-map">
  <div class="sh-crumb">${Steps.prev(from==='studio'?'回到单元':'返回','sh-back')}<b>趣味小岛</b><button data-act="sh-list">${icon('open',18)}${p()?'换单元':'换一周'}</button></div>
  <section class="sh-chart" data-region="${u}">
   <div class="sh-maphead"><div class="ribbon">${tag(u)}</div><h1>${unitName(u)}</h1>
    <p>${p()?C.islands[u][1]:'听声音，找一找，再带小喵认出老朋友。'}</p>
    <div class="sh-sail">${btn('begin',icon('play',21)+(current?'继续 · ':db().seals[k]?'重访 · ':'出发 · ')+title(k),k,'primary')}
    <small>${current?`第 ${current.pos+1} / ${current.tasks.length} 步`:p()?'每次一站 · 约 4–6 分钟':'亲子寻宝 · 约 3 分钟'}</small></div>
   </div>
   <div class="sh-bay"><div id="harbor"></div><span class="sh-locate">${icon('drag',18)}转一转，点物品听英语</span></div>
  </section>
  <div class="section-head"><h2>${p()?'这座岛的三站':'这周的宝物'}</h2><span class="muted">${seen(u)} / ${x.length} 枚印章</span></div>
  ${p()?`<div class="sh-destinations">${x.map(mapStamp).join('')}</div>`:`<div class="term-tiles">${J.weeks()[u].items.map(Term.wordTile).join('')}</div>`}
  ${p()?`<details class="sh-pocket"><summary>本单元 ${StudioData.units[u].length} 个课内词和 3 个拓展词</summary><div>${x.map(k=>[...C.ports[k].ids,C.ports[k].id].map(id=>btn('card',word(id).en,id,'soft-btn')).join('')).join('')}</div>
  <button data-act="sh-book" data-key="${u}" class="text-btn">回课本跟读和拼写</button></details>`:''}
  <details class="sh-pocket"><summary>我的小岛护照 · ${att()} / ${p()?30:21} 枚印章</summary>${ledger(true)}</details>
  <div class="sh-classic"><span>${pic('coast')}<span><b>经典小岛</b><small>原来的六课、拼写和星空剧场都在这里</small></span></span>${btn('classic','去看看','','outline-btn')}</div>
 </main>`
}
function allViews(){
 showModal(`<h2 id="dialog-title">${p()?'十座主题岛':'每周寻宝'}</h2><p class="muted">选一座小岛出发。完成的印章会留在护照里。</p>
 <div class="sh-index">${list().map((_,i)=>btn('select',`${p()?pic('shore-isle'+i):pic(J.weeks()[i].cover)}<span><small>${tag(i)}</small><b>${unitName(i)}</b></span><span>${seen(i)} / ${ids(i).length}</span>`,i,i===u?'current':'')).join('')}</div>`,'sh-list')
}
function practiceRows(){
 return db().log.map(e=>{
   const v=word(e.id),gap=e.previousAt>0||e.hours>0?Math.floor(e.hours/24):0;
   const prompt=p()?C.problem(e.id,e.alternate):null;
   return {v,gap,e,detail:p()?prompt[0].replace('___',prompt[1]):e.line==null?v.en:v.sent[e.line],
     title:p()?'小岛应用 · '+title(e.port):e.selfRead?'小岛读词选图':'小岛听音选图'}
 })
}
function ledger(full=false){
 const saved=Object.keys(db().saved),s=db(),later=Object.keys(s.mem).filter(k=>s.mem[k].delayed&&!s.mem[k].weak),missed=weak().filter(k=>s.mem[k].weak)
 return `<section class="sh-ledger">
   ${full?`<div class="sh-stamp-grid">${list().map((_,n)=>btn('select',`<b>${tag(n).split(' · ')[0]}</b><span>${ids(n).map(k=>`<i class="${s.seals[k]?'inked':''}">${s.seals[k]?icon('star',16):''}</i>`).join('')}</span><small>${seen(n)} / ${ids(n).length}</small>`,n)).join('')}</div>`:''}
   <p>${att()?`收集了 ${att()} 枚印章。`:'完成一站，收下一枚小岛印章。'}${later.length?`隔天换题，仍能独立答对 ${later.length} 个词。`:''}</p>
   ${missed.length?`<p>还会再遇到 ${missed.length} 个容易混淆的词</p><div class="sh-recall">${missed.slice(0,6).map(k=>btn('card',word(k).en,k,'soft-btn')).join('')}</div>`:''}
   ${p()&&saved.length?`<div class="sh-recall"><b>收藏的拓展词</b> ${saved.map(id=>btn('card',word(+id).en,id,'soft-btn')).join('')}</div>`:''}
   ${full?'':btn('open','去趣味小岛','','outline-btn')}
 </section>`
}
function header(){
 const r=run();
 return `<header class="daily-head sh-head">${Steps.prev(r.pos?'上一题':'返回','sh-back')}<div class="day-meter"><span>${looking?'回看 · ':''}${title(port)}</span><progress value="${r.tasks.filter(t=>t.done).length}" max="${r.tasks.length}" aria-label="本次完成"></progress><b>${r.pos+1} / ${r.tasks.length}</b></div><aside>${moreSettings}<button class="round" data-act="sh-pause" aria-label="暂停学习">${icon('pause',20)}</button></aside></header>`
}
function pick(t,k,html,yes=false){
 const off=t.done||t.found?.includes(String(k));
 return btn('pick',html,k,'sh-option '+(yes&&t.done||off&&t.found?.includes(String(k))?'correct':String(t.wrong)===String(k)?'miss':''),off)
}
function audio(t,txt){
 return `<div class="sound-pair">${Term.play(soundKey(t),txt)}${Term.slow(soundKey(t))}</div><div id="shore-gate" role="status"></div>`
}
function spot(t){
 const x=content()
 if(t.kind==='spot'){
   return `<h1>听线索，找到岛上的物品</h1>${audio(t,'听线索')}
   <p class="sh-detail" lang="en">${u<3||t.help||t.done||state.readInstead?x.hint:'先自己听，卡住了再看提示。'}</p>
   <div class="sh-icons">${t.options.map(k=>pick(t,k,art(C.ports[k].prop)+`<span>${C.ports[k].zh}</span>`,k===port)).join('')}</div>`
 }
 let id=t.order[Math.min(t.found.length,t.order.length-1)]
 return `<h1>${t.done?'找齐了！':state.readInstead?word(id).en:'小喵想找什么？'}</h1>${audio(t,'听一听')}
  <p class="sh-detail">找到了 ${t.found.length} / ${t.order.length} 件</p>
  <div class="sh-icons">${t.options.map(k=>pick(t,k,Term.art(word(k))+'<span class="sr-only">'+word(k).zh+'</span>',t.found.includes(k))).join('')}</div>`
}
function picture(t){
 const v=word(t.id);
 return `<h1>${state.readInstead?t.line==null?v.en:v.sent[t.line]:t.line==null?'听单词，点图片':'听句子，找图片'}</h1>
   ${audio(t,'再听一遍')}<div class="sh-pictures size-${t.options.length}">${t.options.map(id=>pick(t,id,`<span class="sh-pic tone${word(id).slot}">${Term.art(word(id))}</span><span class="sr-only">${word(id).zh}</span>${t.done?`<b>${word(id).en}</b>`:''}`,id===t.id)).join('')}</div>`
}
function applyTask(t){
 const w=word(t.id),d=t.id>=142;
 return `<div class="sh-focus"><span>${d?'岛上新词':t.review?`旧词新用 · Unit ${w.u+1}`:'帮小喵补全这句话'}</span></div>
 <h1 class="sh-context" lang="en">${t.q.replace('___',t.done?`<mark>${t.answers[0]}</mark>`:'<span class="sh-gap">___</span>')}</h1>
 <div class="sh-answers">${t.options.map((opt,i)=>pick(t,opt,`<i>${'ABC'[i]}</i><span lang="en">${t.answers[opt]}</span>${t.alternate&&C.caseLabel(t.id,t.answers[opt])?'<span class="sr-only">'+C.caseLabel(t.id,t.answers[opt])+'</span>':''}`,opt===0)).join('')}</div>
 ${t.done?`<div class="sh-use"><span>${btn('card',w.en,t.id,'sh-term')} ${w.zh}</span>${Term.play((t.alternate?'shoreUse':'shoreLine')+t.id,'听整句')}</div><p class="sh-explain">${t.why}</p>`:''}`
}
function arrange(t){
 const x=content();
 return `<h1>带走一句新本领</h1>${audio(t,'听整句')}
  <p class="sh-detail">${state.readInstead?x.parts.join(' '):'只选听到的词块，有多余的选项。'}</p>
  <div class="sh-built" aria-live="polite" lang="en">${x.parts.map((a,i)=>`<span class="${i<t.found.length?'placed':''}">${i<t.found.length?a:''}</span>`).join('')}</div>
  <div class="sh-order">${t.options.map((s,i)=>pick(t,i,`<span lang="en">${s}</span>`,false)).join('')}</div>`
}
function bottom(t){
 const x=content(),r=run();
 let good='',clue='';
 if(t.kind==='spot'){good=x.name+' · '+x.zh;clue=`这次要找${x.zh}。`}
 if(t.kind==='hunt'){good='听到的都找到了！';clue='找找看，'+word(t.order[t.found.length]||t.order[0]).zh+' 在哪儿？'}
 if(t.kind==='picture'){const v=word(t.id);good=t.line==null?v.en:v.sent[t.line];clue=v.zh}
 if(t.kind==='order'){good='词块都对上了。试着自己读一遍！';clue=t.misses>1||t.peek?'下一块是 '+(x.parts[t.found.length]||''):'留意说话的人和动词，没选中的词块里有一个很相似。'}
 if(t.kind==='apply'){good=t.help?'这次用对了。下一站再见！':t.delayed?'隔天换题，你还会用！':'放进新句子里也对了！';clue=t.misses>1||t.peek?t.why:C.first(t.id,t.alternate)}
 if(t.done)return `<div class="sh-okay" role="status"><span>${icon('check',22)}${good}</span>${btn('next',r.pos===r.tasks.length-1?'收好成果':'下一步'+icon('play',15),'','primary')}</div>`
 return `<div class="sh-hint" tabindex="-1">${t.help?`<span role="status">${t.wrong!=null?'<strong>再想想　</strong>':''}${clue}</span>`:''}${!t.peek&&(!t.help||t.kind==='apply'||t.kind==='order')?btn('hint',icon('bulb',18)+(t.help?'再给一点线索':'给我提示'),'','hint'):''}</div>`
}
function paint(){
 const t=task();if(!t||!q('#sh-body'))return;
 q('#sh-body').innerHTML=({spot,hunt:spot,picture,order:arrange,apply:applyTask})[t.kind](t)+bottom(t);
 q('.sh-head').outerHTML=header();updateGate()
 if(t.done)qa('.sh-fallback-taps [data-act="sh-pick"]').forEach(n=>n.dataset.act='sh-listen')
}
function endPage(){
 const r=run(),s=db().seals[port],x=content(),solo=r.tasks.filter(t=>t.alone),readOnly=r.tasks.filter(t=>t.selfRead&&t.id!=null&&!t.help),other=r.tasks.filter(t=>t.id!=null&&!t.alone&&(!t.selfRead||t.help)),delayed=solo.filter(t=>t.delayed);
 const learn=solo.find(t=>t.review)||solo[0]||other[0]||readOnly[0],v=learn?word(learn.id):null;
 const line=p()?x.parts.join(' '):v.sent[learn.line??0],listen=p()?'shoreEnd'+port:'say'+learn.id+'s'+(learn.line??0);
 return `<main class="wrap sh-congrats">
  <div class="sh-crumb">${Steps.prev('回看上题','sh-back')}<b>${tag(u)}</b>${btn('select','回小岛',u,'text-btn')}</div>
  <section class="sh-award">
  <div class="sh-bay"><div id="harbor"></div><div class="sh-seal">${icon('star',24)}${r.newSeal?'新印章':'重访'} · ${title(port)}</div></div>
  <div class="sh-certificate"><div class="ribbon">第 ${att()} / ${p()?30:21} 枚印章</div>
   <h1>${delayed.length?'上回学的，今天还会！':p()?seen(u)===3?'这一座岛，集齐了！':'在新地方用上英语了！':'小喵的宝物找齐了！'}</h1>
   <p>词句练习独立首答 ${s.own} / ${s.total}。${readOnly.length?'另外 '+readOnly.length+' 题看文字完成。':''}${other.length?'下次还会带上 '+other.map(t=>word(t.id).en).join('、')+'。':'过几天换道题，再试一次。'}</p>
   <div class="sh-keepsake"><span>送给今天的自己</span><strong lang="en">${line}</strong>${Term.play(listen,'再听一次')}</div>
   <div class="sh-finish-words">${r.tasks.filter(t=>t.id!=null).map(t=>btn('card',word(t.id).en,t.id,t.alone?'inked':'')).join('')}</div>
   <div class="sh-last">${btn('home','收好印章，今天到这里','','primary')}${p()?`<button class="text-btn" data-act="st-bridge" data-key="${port}">${icon('spell',18)}拼课内词</button>`:''}</div></div>
  </section></main>`
}
function buildScene(){
 const t=view==='run'?task():null,map=view==='map',win=view==='win',w=J.weeks()[p()?2*u+1:u];
 let opts=t?.options??(p()?ids(u):w.items.map(v=>v.id))
 const keys=opts.map(id=>p()?C.ports[id].prop:word(id).im)
 const solved=win?keys:p()?opts.filter(i=>t?t.done&&i===port:db().seals[i]).map(primaryIcons):t?t.found.map(id=>word(id).im):[];
 const quiet=state.quiet||reduced.matches
 scene=World.make(q('#harbor'),{unit:u%3,choices:keys,theme:p()?u:undefined,qty:!p()&&u===11?{ball:1,duck:2,star:3,egg:4}:undefined,quiet,win,launch:win,solved,
    select:k=>{
      if(page!=='shore'||modal.open)return;
      const id=opts[keys.indexOf(k)];if(id==null)return
      if(t&&!t.done){choose(String(id));return}
      speak(p()?'shoreItem'+id:'say'+id);scene?.cheer()
    }});
 if(!scene.webgl&&p()){
    const host=q('#harbor');
    const guide=q('.sh-locate');if(guide)guide.textContent='轻点物品听英语'
    // The pre-rendered illustration always has the original left-to-right order.
    const taps=ids(u).map(id=>btn(t&&!t.done?'pick':'listen',`<span class="sr-only">${C.ports[id].zh}</span>`,id,'')).join('')
    host.insertAdjacentHTML('beforeend','<div class="sh-fallback-taps">'+taps+'</div>')
    if(t)updateGate()
 }else if(scene.webgl){
    q('#harbor canvas')?.setAttribute('aria-hidden','true')
    if(!t)q('#harbor').insertAdjacentHTML('afterend','<div class="sh-sr-controls">'+opts.map(id=>btn('listen',(p()?C.ports[id].zh:word(id).zh)+' · 听英语',id)).join('')+'</div>')
 }
}
function render(){
 document.title='小喵英语 · 趣味小岛'
 if(view!=='map'&&(!run()||run().k!==port))view='map'
 document.body.dataset.shore=view;
 if(view==='map')root.innerHTML=nav()+travel();
 else if(view==='win')root.innerHTML=endPage();
 else{
   const t=task(),stage=['spot','hunt'].includes(t.kind);
   root.innerHTML=header()+`<main class="wrap sh-round ${stage?'with-view':''}">
    ${stage?'<div class="sh-bay"><div id="harbor"></div></div>':''}
    <section class="sh-question"><p class="sh-caption">${tag(u)} · ${t.review?'老朋友':title(port)}</p><div id="sh-body"></div></section></main>`;
   paint();
   if(!t.done&&state.auto&&!state.readInstead)hearAgain()
 }
 if(q('#harbor')){
   buildScene()
   if(!scene.webgl&&!p()){
     const guide=q('.sh-locate');if(guide)guide.textContent='轻点图片听英语'
     qa('#harbor [data-fallback]').forEach((button,i)=>{
       const opts=view==='run'?task().options:J.weeks()[u].items.map(v=>v.id)
       if(opts[i])button.setAttribute('aria-label',word(opts[i]).zh)
     })
   }
 }
}
const extensionViews=[
 ['gate','学校的 gate 是进出的校门。球场上进球的门叫 goal。'],
 ['book','想把图书馆的书借回家，用 borrow。'],
 ['stairs','去楼上的美术教室要上楼梯。'],
 ['smile','用笑脸迎接新同学。'],
 ['book','有些周日读故事，有些周日不读。'],
 ['ball','球飞过来，提醒朋友小心。'],
 ['tiger','找一找老虎额头上的条纹。'],
 ['elephant','想想大象怎样用鼻子搬东西。'],
 ['ice','水冻住了，就变成冰。'],
 ['letter','收到邀请函后，记得给朋友回信。'],
 ['slice','一整个是 a cake，切下一块是 a slice of cake。'],
 ['sticks','两根筷子合成一双。'],
 ['corner','面包店就在两条路相交的街角。'],
 ['bridge','从桥的一头走到另一头。'],
 ['passenger','船上的乘客不是开船的人。'],
 ['apple','这只苹果已经成熟，可以吃了。'],
 ['autumnleaf','秋天，有一片叶子落了下来。'],
 ['flock','几只鸟成群飞过农场的上空。'],
 ['spoon','用它舀一勺热粥。'],
 ['juice','原来想喝果汁，今天改喝牛奶。'],
 ['banana','先剥香蕉皮，再吃香蕉。'],
 ['repair','用工具把坏掉的玩具修好。'],
 ['pot','面对空花盆，敢于承认自己犯过的错。'],
 ['seed','答应每天给种子浇水，就要记得去做。'],
 ['quarter','分针走了四分之一圈，现在是 7:15。'],
 ['moon','看看月亮。再过十分钟会是几点？'],
 ['globe','转动地球仪，观察白天和黑夜。'],
 ['kite','有一阵微风，风筝轻轻地动了。'],
 ['umbrella','伞能挡雨，也可以去屋檐下避雨。'],
 ['freeze','红线标出零度，蓝色液柱停在红线下面。']
]
function card(key){
 const id=p()?Number(key):key;
 if(!p()){Term.action('word',id);return}
 if(id<142){Studio.action('card',key);return}
 const x=C.ports[id-142],[model,caption]=extensionViews[id-142];
 showModal(`<article class="sh-card"><span class="ribbon">Unit ${x.unit+1} · 岛上新词</span><div class="sh-mini-model" id="sh-mini"></div>
 <h2 id="dialog-title">${x.en}</h2><p>${x.pos} · ${x.mean}</p>${Term.play(C.sound(id),'听新词')}
 <p class="sh-card-clue">${caption}</p>
 <div class="listen-example"><span lang="en">${x.parts.join(' ')}</span>${hear('shoreEnd'+x.index,22,'','例句')}</div>
 <p>${x.test[4]}</p>${btn('save',db().saved[id]?'已收进护照':'收藏到护照',id,'soft-btn')}
 <button data-act="close" class="primary">回到小岛</button></article>`,'sh-dialog')
 modalScene=World.make(q('#sh-mini'),{model,quiet:state.quiet||reduced.matches,select:()=>speak(C.sound(id)),compact:true})
}
function act(a,k,b){
 switch(a){
 case 'open':open(k);return;
 case 'classic':go('islands');return;
 case 'book':if(from==='studio')Studio.returnToUnit(u);else Studio.action('map',String(u));return;
 case 'list':allViews();return;
 case 'select':open(Number(k));return;
 case 'card':card(k);return;
 case 'save':
   if(db().saved[k])delete db().saved[k];else db().saved[k]=true;
   persist();b.textContent=db().saved[k]?'已收进护照':'收藏到护照';note(db().saved[k]?'在小岛护照里可以找到':'已取消收藏');return
 case 'home':go('home');return;
 case 'pause':showModal(`<h2 id="dialog-title">歇一歇</h2><p>${volatile?'请保留这个页面。':'已保存到这道题。下次可以继续。'}</p><div class="t-actions"><button data-act="close" class="primary">接着学</button>${btn('select','回到小岛',u)}${btn('home','首页')}</div>`);return;
 case 'begin':begin(+k);return;
 case 'back':back();return;
 case 'listen':speak(p()?'shoreItem'+k:'say'+k);return;
 case 'next':next();return;
 case 'pick':choose(k);return;
 case 'hint':if(task()&&!task().done){if(task().kind!=='apply')task().peek=true;help(task())}return
 }
}
document.addEventListener('keydown',e=>{
 if(page!=='shore'||modal.open||view!=='run'||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.key==='Escape'){act('pause');return}
 if(/^[1-6]$/.test(e.key))qa('#sh-body [data-act="sh-pick"]')[+e.key-1]?.click()
})
return {open,begin,render,back,act,heard,unavailable,pending,att,ledger,practiceRows,unit,unitName,suggest,tag,extensionViews,weak,forLesson,forSpelling,build,db}
})();
