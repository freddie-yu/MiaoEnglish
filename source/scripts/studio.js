'use strict';
const StudioTracks={"1":"01 Starter-At school","2":"02 Starter-Study skills","3":"03 Starter-Numbers","4":"04 Starter-Days of the week","5":"05 Unit 1 Big task","6":"06 Unit 1 Topic words","7":"07 Unit 1 Rhyme time","8":"08 Unit 1 Talking time","9":"09 Unit 1 Reading time","10":"10 Unit 1 Sound","11":"11 Unit 2 Big task","12":"12 Unit 2 Topic words","13":"13 Unit 2 Rhyme time","14":"14 Unit 2 Talking time","15":"15 Unit 2 Story time","16":"16 Unit 2 Sound","17":"17 Unit 3 Big task","18":"18 Unit 3 Topic words","19":"19 Unit 3 Chant time","20":"20 Unit 3 Talking time","21":"21 Unit 3 Sound","22":"22 Unit 3 Reading time","23":"23 Unit 4 Big task","24":"24 Unit 4 Topic words","25":"25 Unit 4 Fun time","26":"26 Unit 4 Talking time","27":"27 Unit 4 Sound","28":"28 Unit 4 Story time","29":"29 Unit 5 Big task","30":"30 Unit 5 Topic words","31":"31 Unit 5 Chant time","32":"32 Unit 5 Talking time","33":"33 Unit 5 Sound","34":"34 Unit 5 Reading time","35":"35 Unit 6 Big task","36":"36 Unit 6 Topic words","37":"37 Unit 6 Rhyme time","38":"38 Unit 6 Talking time","39":"39 Unit 6 Story time","40":"40 Unit 6 Sound","41":"41 Unit 7 Big task","42":"42 Unit 7 Topic words","43":"43 Unit 7 Fun time","44":"44 Unit 7 Talking time","45":"45 Unit 7 Story time","46":"46 Unit 7 Sound","47":"47 Unit 8 Big task","48":"48 Unit 8 Topic words","49":"49 Unit 8 Song time","50":"50 Unit 8 Sound","51":"51 Unit 8 Talking time","52":"52 Unit 8 Story time","53":"53 Unit 9 Big task","54":"54 Unit 9 Topic words","55":"55 Unit 9 Chant time","56":"56 Unit 9 Talking time","57":"57 Unit 9 Reading time","58":"58 Unit 9 Sound","59":"59 Unit 10 Big task","60":"60 Unit 10 Topic words","61":"61 Unit 10 Song time","62":"62 Unit 10 Talking time","63":"63 Unit 10 Stress","64":"64 Unit 10 Story time","65":"65 Words to use-Unit 1","66":"66 Words to use-Unit 2","67":"67 Words to use-Unit 3","68":"68 Words to use-Unit 4","69":"69 Words to use-Unit 5","70":"70 Words to use-Unit 6","71":"71 Words to use-Unit 7","72":"72 Words to use-Unit 8","73":"73 Words to use-Unit 9","74":"74 Words to use-Unit 10"};
const Studio=(()=>{
const {books,units,terms,labels}=StudioData,all=units.flat(),day=86400000;
books.forEach((book,k)=>book.quiz.push(PrintChecks[k]));
const titles=['我的学校','我的同学','动物的家','集体生日','走访水乡','秋日出行','健康早餐','诚实守信','时间的秘密','天气预报'];
const prizes=Outfit.titles.slice(0,10),cats=Outfit.slots;
const db=()=>state.studio??={lines:{},q:{},mem:{},wear:{},saved:{},earned:{}};
const re=new RegExp('\\b('+Object.keys(labels).sort((a,b)=>b.length-a.length).join('|')+')\\b','gi');
const btn=(a,s,k='',c='',off=false)=>`<button type="button" class="st-btn ${c}" data-act="st-${a}" data-key="${k}" ${off?'disabled':''}>${s}</button>`;
const listen=(id,txt='听发音')=>`<button class="st-btn st-sound" data-act="play" data-key="vocab${id}">${icon('speaker',18)}${txt}</button>`;
const useSound=(id,label='听例句',island=false)=>`<button class="st-btn st-sound" data-act="play" data-key="${island?'shoreLine':'shoreUse'}${id}">${icon('speaker',18)}${label}</button>`;
const pdf=(p,s='看课本')=>`<button class="st-btn" data-act="t-pages" data-key="${p}">${icon('book',18)}${s}</button>`;
const bar=(n,total)=>`<span class="st-bar"><i style="width:${100*n/total}%"></i></span>`;
const key=(b,i)=>b+'-'+i;
const mem=id=>db().mem[id]??{};
// Spelling and using a word in a sentence are distinct retrieval tasks. Old
// profiles have only a spelling deadline, so derive their first usage review.
const reviewIntervals=[1,3,7,14,30]
const knowsUse=i=>!!mem(i).use&&!mem(i).usageMiss
const knowsSpelling=i=>!!mem(i).spell&&!mem(i).assistedAfter
const useAt=i=>mem(i).useDue??(mem(i).usageMiss?mem(i).due||0:mem(i).use?mem(i).use+day:Infinity)
const usageDue=()=>all.filter(i=>useAt(i)<=Date.now()).sort((a,b)=>Number(!!mem(b).usageMiss)-Number(!!mem(a).usageMiss)||useAt(a)-useAt(b))
const spellingDue=()=>[...new Set([...all.filter(i=>mem(i).due<=Date.now()).sort((a,b)=>mem(a).due-mem(b).due),...typeof Shore!=='undefined'?Shore.forSpelling():[]])]
const due=()=>[...new Set([...usageDue(),...spellingDue()])]
function review(ids,weak=false){
 if(!ids.length){note('暂时没有需要重练的词。');return}
 const usage=ids.filter(i=>weak?mem(i).usageMiss:useAt(i)<=Date.now())
 const spelling=weak?null:new Set(spellingDue())
 const spell=ids.filter(i=>weak?!mem(i).usageMiss||mem(i).assistedAfter:spelling.has(i))
 // Correct a known difficulty before an ordinary timed review.
 const useFirst=usage.length&&(weak||usage.some(i=>mem(i).usageMiss)||!spell.some(i=>mem(i).assistedAfter))
 const first=useFirst?usage:spell
 if(!first.length)return
 u=terms[first[0]].u;plan=null
 const group=first.filter(i=>terms[i].u===u)
 if(useFirst)beginQuiz(null,group)
 else spellSet(group)
}
const count=b=>books[b].lines.filter((_,i)=>db().lines[key(b,i)]).length;
const quizCount=b=>books[b].quiz.filter((_,i)=>db().q[key(b,i)]).length;
const linesDone=b=>count(b)===books[b].lines.length;
const complete=u=>!!db().earned[u]||[2*u,2*u+1].every(k=>linesDone(k)&&quizCount(k)===5)&&units[u].every(i=>knowsSpelling(i)&&knowsUse(i));
const weekUnit=()=>Math.max(1,Journey.dateInfo(Journey.current()).w.unit||1);
const voice=s=>s.replace(re,m=>`<button data-act="st-card" data-key="${labels[m.toLowerCase()]}" class="st-hit">${m}</button>`);
let u=0,b=0,index=0,view='map',task,round,quiz,earned,group=0,returnDaily=false;
function info(u){let list=units[u],a=2*u;return {read:count(a)+count(a+1),max:books[a].lines.length+books[a+1].lines.length,qa:quizCount(a)+quizCount(a+1),use:list.filter(id=>knowsUse(id)||db().earned[u]&&mem(id).use).length,typed:list.filter(id=>knowsSpelling(id)||db().earned[u]&&mem(id).spell).length,total:list.length}}
function entry(number,spell=false){
 let n=number?number-1:db().unit??(weekUnit()-1),s=info(n);
 return `<section class="st-entry"><div>${pic(spell?'prize':'listen')}<span><strong>${spell?'四上 · Words to use':'四上 · 原声跟读'}</strong><small>Unit ${n+1}　${spell?'独立拼对 '+s.typed+' / '+s.total:'跟读 '+s.read+' / '+s.max+' 句 · 理解 '+s.qa+' / 10'}</small></span></div><div>${due().length?btn('due',`复习 ${due().length} 词`,n):''}${btn(spell?'spellEntry':'map',spell?'练本单元':'进入单元',n,'st-primary')}${spell?btn('map','换单元',n):btn('spellEntry','词表拼写',n)}</div></section>`
}
function evidence(){
 const cache=db(),done=Object.keys(cache.lines).length,typed=all.filter(id=>mem(id).spell)
 const rescued=typed.filter(id=>mem(id).recovered&&!mem(id).weak),independent=typed.filter(id=>mem(id).retained&&!mem(id).weak)
 const saved=Object.keys(cache.saved)
 const hasAny=done||typed.length||Object.keys(cache.q).length||saved.length
 if(!hasAny&&!pending())return ''
 const badges=Object.keys(cache.earned).length
 const group=independent.length?independent:rescued.length?rescued:typed.filter(knowsSpelling)
 const latest=group.slice().sort((a,b)=>mem(b).spell-mem(a).spell).slice(0,5)
 return `<section class="st-report st-evidence"><div class="line-title"><h2>${icon('headphones',23)}四上 · 我的足迹</h2>${btn('wardrobe','小喵衣橱',u,'st-tint')}</div>
 ${done||typed.length?`<p>听读复原 <strong>${done}</strong> 句　·　独立拼对 <strong>${typed.length}</strong> 项${badges?'　·　解锁 '+badges+' 件配饰':''}</p>`:''}
 ${latest.length?`<b>${independent.length?'隔了一周，还是能拼对':rescued.length?'从需要提示到自己拼对':'这些词，你可以自己拼'}</b><div class="st-row">${latest.map(id=>btn('card',terms[id].en,id,'st-mini')).join('')}</div>`:''}
 ${saved.length?`<details><summary>我的小口袋 · ${saved.length} 个收藏</summary><div class="st-row">${saved.map(id=>btn('card',terms[id].en,id,'st-mini')).join('')}</div></details>`:''}
 ${resumeLink()}
 </section>`
}
// Use the same sentence and recording in the exercise, the family view and export.
function exampleOf(id,island=false){
 const [sentence,answer]=ShoreBook.problem(id,!island)
 return {line:sentence.replace('___',answer),html:sentence.replace('___','<mark>'+answer+'</mark>'),sound:(island?'shoreLine':'shoreUse')+id}
}
function latestTransfer(ids){
 const id=ids.filter(i=>mem(i).useEvidence).sort((a,b)=>mem(b).useEvidence.at-mem(a).useEvidence.at)[0]
 if(id==null)return ''
 const {gap,island}=mem(id).useEvidence
 const before=exampleOf(id,!island),after=exampleOf(id,island)
 return `<section class="st-recall"><strong>隔了 ${gap} 天，还会用 ${terms[id].en}</strong>
 <div><small>上次</small><span lang="en">${before.html}</span></div>
 <div><small>再试</small><span lang="en">${after.html}</span></div>
 ${useSound(id,'听这次的句子',island)}</section>`
}
function report(no){
 const recovered=all.filter(id=>mem(id).recovered),retained=all.filter(id=>mem(id).retained),transfer=all.filter(id=>mem(id).useRetained),weak=all.filter(id=>mem(id).weak)
 return `<section class="st-report"><h2>四上 · 单元掌握记录</h2><p>跟读复原 ${Object.keys(db().lines).length} 句，其中录音回听 ${Object.values(db().lines).filter(l=>l.mode==='record').length} 句。其余由孩子或同伴确认开口。理解题 ${Object.keys(db().q).length} / 100。</p><p>独立拼对 ${all.filter(id=>mem(id).spell).length} / ${all.length} · 从提示到独立 ${recovered.length} · 一周后仍能拼对 ${retained.length}${transfer.length?` · 隔周换句也会用 ${transfer.length}`:''}</p>
 ${latestTransfer(transfer)}
 ${weak.length?`<p>下次一起试　${weak.slice(0,12).map(id=>btn('card',terms[id].en,id,'st-mini')).join(' ')}</p>`:''}<details><summary>查看 10 个单元</summary>${units.map((ids,n)=>{const s=info(n);return `<p>${btn('map','Unit '+(n+1),n,'st-mini')} 跟读 ${s.read}/${s.max}　理解 ${s.qa}/10　用法 ${s.use}/${s.total}　拼写 ${s.typed}/${s.total}　${complete(n)?'已通关':''}</p>`}).join('')}<small>独立拼对指在一轮中无提示、无错字完成。跟读记录包含听完、开口确认和句子还原，未进行发音评分。周课表记录到课学习，单元通关另按以上四项核验。</small></details>${entry(no)}</section>`
}
function lessonLink(d){
 let k=books.findIndex(t=>t.n===d.clip)
 return k>=0?btn('story',`逐句跟读 · ${count(k)}/${books[k].lines.length}`,k,'st-primary'):d.clip>=65?btn('map','本单元全部词条',d.clip-65):''
}
function exitLink(w,i){
 const a=w.unit-1
 const d=(w.index%2?0:5)+i%7
 if(d>9||i%7>=5)return btn('map','查看四上单元',a)
 const next=nextStep(studioPlan(a,d))[0]
 return next==='finished'?btn('map',`Unit ${w.unit} · ${complete(a)?'查看通关纪念':'查看单元足迹'}`,a,'st-primary st-exit'):btn('calendarDay',`Unit ${w.unit} · 第 ${d+1} 天　跟读和词表`,a*10+d,'st-primary st-exit')
}
let plan=null,selectedDay=null,onWordPage=false
// An activity has one resumable point and a short, read-only trail of answered
// questions. Audio buffers, streams and playback timers never enter localStorage.
let slot='',trail=[],ahead=[],from='home',priorSummary=null,returnIndex=-1
function pockets(){return db().drafts??={}}
const copy=obj=>obj==null?null:JSON.parse(JSON.stringify(obj))
function safeLine(t){
 if(!t)return null
 const {heard,mode,stage,chosen,line,chunks,bank,msg,missed,rechecking}=t
 return {heard,mode,stage:t.voice&&stage==='say'?'listen':stage,chosen,line,chunks,bank,msg,missed,rechecking}
}
function frame(){
 return copy({u,b,index,view,plan,selectedDay,group,task:view==='story'?safeLine(task):null,
   round:view==='spell'||view==='summary'?round:null,quiz:view==='quiz'?quiz:null})
}
function apply(f){
 if(!f)return
 u=f.u;b=f.b;index=f.index;view=f.view;plan=f.plan;group=f.group;selectedDay=f.selectedDay
 task=f.task;round=f.round;quiz=f.quiz
 if(quiz&&!quiz.reading&&!quiz.done){
   const [question,a,b,c,why]=ShoreBook.problem(quiz.id,!quiz.island)
   Object.assign(quiz,{question,options:[a,b,c],why})
 }
 if(task?.stage==='say')task.at=performance.now()
}
function openSaved(f){
 stopAll();apply(copy(f));go('studio')
}
function frozen(){return ahead.length>0}
function savePoint(){
 if(page!=='studio'||!slot||frozen()||!['story','quiz','spell'].includes(view))return
 if(view==='story'&&!task||view==='quiz'&&!quiz||view==='spell'&&!round)return
 const storage=pockets()
 const at=Date.now()
 storage[slot]={current:frame(),trail:copy(trail.slice(-10)),at}
 if(view==='story'){
   const cues=db().cues??={}
   if(task.stage==='end')delete cues[key(b,index)]
   else if(task.heard||task.stage!=='listen'||task.chunks)cues[key(b,index)]=copy(safeLine(task))
   else if(!db().lines[key(b,index)])delete cues[key(b,index)]
 }
 // Cap secondary practice drafts; the current unit and full-unit sets take precedence.
 const keys=Object.keys(storage).sort((a,b)=>storage[a].at-storage[b].at)
 for(let name of keys.slice(0,-36))delete storage[name]
 db().lastSlot=slot;persist()
}
function closePoint(){
 if(slot){delete pockets()[slot];if(db().lastSlot===slot)delete db().lastSlot}
 slot='';ahead=[];persist()
}
function remember(){
 if(['story','quiz','spell'].includes(view)&&!frozen()){
   trail.push(frame());if(trail.length>10)trail.shift()
 }
}
function resume(id){
 const pick=pockets()[id]
 if(!pick)return false
 slot=id;ahead=[];trail=copy(pick.trail||[]);openSaved(pick.current)
 return true
}
function begin(id,force=false){
 const activePlan=plan
 const f=pockets()[id]?.current
 if(f&&(f.round?.finished&&!f.round.queue.length||f.quiz?.done&&!f.quiz.queue.length))delete pockets()[id]
 if(!force&&pockets()[id]){
   // Re-entering from the day plan keeps that plan, without discarding typed letters.
   if(activePlan&&activePlan.u===pockets()[id].current.u)pockets()[id].current.plan=activePlan
   if(resume(id))return true
 }
 slot=id;ahead=[];trail=[]
 return false
}
function pending(n,kind){
 const slots=Object.entries(pockets()).filter(([k,d])=>{
   const f=d.current
   if(n!=null&&f.u!==n||kind&&f.view!==kind)return false
   if(f.view==='story')return f.task.stage!=='end'
   if(f.view==='quiz')return !f.quiz.done||f.quiz.queue.length
   return f.view==='spell'&&(!f.round.finished||f.round.queue.length)
 }).sort((a,b)=>b[1].at-a[1].at)
 if(!slots.length)return null
 const [id,d]=slots[0],f=d.current
 let name=f.view==='story'?books[f.b].zh+' · 第 '+(f.index+1)+' 句':f.view==='spell'?terms[f.round.id].zh+' · 已拼 '+f.round.input.length+' / '+f.round.word.length:(f.quiz.reading?'阅读':'词句')+' · 已过 '+f.quiz.ok.length+' / '+f.quiz.list.length+' 题'
 return {id,u:f.u,label:name,at:d.at}
}
function resumeLink(n,kind){
 let target=pending(n,kind)
 return target?btn('resume',icon('play',17)+'接着练 · '+target.label,target.id,'st-resume'):''
}
function rewind(){
 if(!trail.length)return false
 const current=frame()
 ahead.push(current);openSaved(trail.pop());return true
}
function advance(){
 if(!ahead.length)return false
 trail.push(frame());openSaved(ahead.pop());return true
}
function leave(){
 savePoint()
 if(from==='shore'){Shore.open(u,true);return}
 if(returnDaily&&Journey.data().runs[returnIndex]){Lesson.start(returnIndex);return}
 go(['home','calendar','shelf','adults','chart','result','spell'].includes(from)?from:'home')
}
function returnToUnit(n){
 if(from==='shore')from='home'
 startMap(n)
}
function back(){
 if(view==='map'){leave();return}
 if(view==='story'&&!frozen()){
   if(task.stage==='say'||task.stage==='order'){
     stopAll()
     if(task.stage==='order'){task.stage='say';task.at=performance.now();task.rechecking=true}
     else{task.stage='listen';task.voice=null}
     paint();Steps.focus();return
   }
 }
 if(rewind())return
 if(view==='story'&&index>0){
   if(db().lines[key(b,index-1)]){
     ahead.push(frame());index--;newCue();paint();Steps.focus()
   }else startStory(b,index-1)
   return
 }
 startMap(u)
}
function suspend(){
 savePoint();slot='';trail=[];ahead=[];priorSummary=null
}
function rewindName(){
 if(view==='map')return returnDaily?'回到今日课':from==='shore'?'回到小岛':'返回'
 if(view==='story'&&!frozen()&&['order','say'].includes(task.stage))return '上一步'
 if(view==='summary')return '回看上题'
 if(trail.length)return view==='story'?'上一句':'上一题'
 if(view==='story'&&index>0)return '上一句'
 return '返回单元'
}
window.addEventListener('pagehide',savePoint)

function nextStep(o){
 let k=o.b
 for(let j=o.start;j<o.end;j++)if(!db().lines[key(k,j)])return ['story',j]
 if(o.quiz&&!linesDone(k))return ['story',null]
 if(o.quiz&&quizCount(k)<5)return ['quiz',k]
 if(!db().earned[o.u]&&o.ids.some(i=>!knowsUse(i)))return ['use']
 if(!db().earned[o.u]&&o.ids.some(i=>!knowsSpelling(i)))return ['spell']
 return ['finished']
}
function followPlan(){
 if(grant())return
 const [step,val]=nextStep(plan)
 if(step==='story')return startStory(plan.b,val??undefined)
 if(step==='quiz')return beginQuiz(val)
 if(step==='use')return beginQuiz(null,plan.ids)
 if(step==='spell')return spellSet(plan.ids,true)
 selectedDay=null;plan=null;open('map')
}
function todayLink(w,i){
 const a=w.unit-1,d=(w.index%2?0:5)+i%7
 const o=i%7<5?studioPlan(a,d):null,ready=o&&nextStep(o)[0]!=='finished'
 const top='Unit '+w.unit+' · 原声与拼写'
 const sub=ready?'第 '+(d+1)+' 天 · '+portion(o):titles[a]+' · 查看单元'
 return btn(ready?'calendarDay':'map',icon('headphones',36)+'<span><b>'+top+'</b><small>'+sub+'</small></span>'+icon('next',22),ready?10*a+d:a,'pocket-row')
}
function portion(o){
 return [o.end-o.start+' 句跟读',o.quiz?'5 题理解':'',o.ids.length?o.ids.length+' 项词句':''].filter(Boolean).join(' · ')
}
function calendar(){
 const days=Array.from({length:10},(_,i)=>studioPlan(u,i))
 const d=selectedDay??days.findIndex(o=>nextStep(o)[0]!=='finished')
 const o=days[d<0?9:d],step=nextStep(o)[0]
 const finished=step==='finished',done=complete(u),pendingDay=days.find(x=>nextStep(x)[0]!=='finished')
 const tail=o.ids.length?o.ids.map(i=>mem(i).spell?terms[i].en:terms[i].zh).join('　/　'):'今天专心听对话，下一次再练单词'
 const label=({story:'去听第 '+((nextStep(o)[1]??o.start)+1)+' 句',quiz:'去做理解题',use:'换个场景用一用',spell:'独立拼写'})[step]
 return `<section class="st-plan">
 <div class="st-agenda">${pic('listen','st-day-art')}<span class="ribbon">${finished?'已完成':'第 '+(o.d+1)+' 天'}</span><h2>${books[o.b].zh}</h2><p>${portion(o)}</p>
 <small>${tail}</small>
 ${done?btn('wardrobe','试穿新配饰',u,'st-primary'):finished?btn('day','去第 '+(pendingDay.d+1)+' 天',pendingDay.d,'st-tint'):btn('day',label+icon('right',20),o.d,'st-primary')}</div>
 <div class="st-date"><b>单元课表</b><div class="st-blocks">${days.map(x=>{
 const end=nextStep(x)[0]==='finished'
 return `<button class="st-btn st-mini ${x.d===o.d?'picked':''} ${end?'complete':''}" data-act="st-pick" data-key="${x.d}" aria-pressed="${x.d===o.d}" aria-label="第 ${x.d+1} 天 · ${end?'已完成':portion(x)}">${end?icon('check',18):x.d+1}</button>`
 }).join('')}</div><small>共 10 天 · 可自选</small></div></section>`
}
function progress(){
 if(!plan||plan.u!==u||view==='map'||view==='wardrobe')return ''
 const [step]=nextStep(plan)
 const message=({story:'听原声，合书复原',quiz:'找出阅读线索',use:'把词放进新句子',spell:'独立拼出今天的词',finished:'今天的任务完成了'})[step]
 const help=({story:'去跟读',quiz:'去阅读',use:'去练用法',spell:'去拼写',finished:'收好进度'})[step]
 const jump=step==='finished'&&view!=='summary'&&view!=='story'&&!(round?.finished||quiz?.done)
 return `<div class="st-progress">第 ${plan.d+1} 天　·　${message}${jump?btn('follow',help,'','st-mini'):''}</div>`
}
function map(){
 const s=info(u),done=complete(u),revisit=due(),profile=db()
 const entrance=`<div class="st-maphead st-unit-heading"><div><small>四上同步　·　第 ${2*u+2}–${2*u+3} 周</small><h1>Unit ${u+1} · ${titles[u]}</h1></div><div class="st-row"><label><span>切换单元</span> <select id="st-unit">${titles.map((t,i)=>`<option value="${i}" ${i===u?'selected':''}>${complete(i)?'✓ ':''}${i+1}　${t}</option>`).join('')}</select></label></div></div>`
 const learn=`${calendar()}${resumeLink(u)}
 <h2>课文原声</h2><div class="st-pair">${[2*u,2*u+1].map(k=>{let t=books[k];return `<article class="st-book"><button class="st-thumb" data-act="t-pages" data-key="${t.page},${t.page+1}" aria-label="打开课本第 ${t.page} 页">${pic('text'+t.page)}<span>p. ${t.page}</span></button><div><small>${k%2?'02　阅读与故事':'01　情景对话'}</small><h3>${t.title}</h3><p>${t.zh}</p><div class="st-row">${btn('story',`跟读 ${count(k)}/${t.lines.length}`,k,'st-tint')}${btn('quiz',linesDone(k)?`理解 ${quizCount(k)}/5`:'读完解锁理解题',k,'',!linesDone(k))}</div></div></article>`}).join('')}</div>
 `
 const drill=`<div id="st-words" class="st-maphead"><div><h2>Words to use <small>${s.total} 项</small></h2><p>先在句中用，再自己拼。每组最多 3 个新词，还会遇到旧词。</p></div>${pdf('87,88,89','核对词表')}</div>
 ${onWordPage?resumeLink(u,'spell'):''}
 <div class="st-row st-practice-links">${btn('use','练用法 '+s.use+'/'+s.total,u,'st-tint')}${btn('spell','练拼写 '+s.typed+'/'+s.total,u,'st-primary')}${btn('weak','再练易错词',u)}<button class="st-btn" data-act="spell">自由拼写</button></div>
 <div class="st-list">${units[u].map(id=>{let t=terms[id],m=mem(id);return `<article>${btn('card',`<b>${t.en}</b><small>${t.zh}</small>`,id,'st-word')}<span>${btn('singleUse',m.usageMiss?'再用一次':m.use?'✓ 用过':'用法',id,'st-mini')}${btn('single',m.assistedAfter?'再拼一次':m.spell?'✓ 拼对':m.assisted?'去独拼':'拼写',id,'st-mini '+(knowsSpelling(id)?'st-ok':''))}</span></article>`}).join('')}</div>
 `
 return entrance+(onWordPage?drill+'<div class="st-offer">'+btn('map','去本单元逐句跟读',u,'st-tint')+'</div>':learn+drill)+`
 <button class="st-isle" data-act="sh-open" data-key="${u}">${icon('isle',35)}<span><b>去趣味小岛 · ${Shore.unitName(u)}</b><small>在新场景里试试 Unit ${u+1} 的词</small></span>${icon('next',24)}</button>
  <div class="st-mapgrid"><article class="st-pass"><small>第 ${2*u+2}–${2*u+3} 周　·　${done?'全项完成':'每次一小组'}</small><h2>${done?'获得了'+prizes[u]:'本单元奖励 · '+prizes[u]}</h2>
 <div class="st-steps">${[['跟读复原',s.read,s.max],['阅读理解',s.qa,10],['词句用法',s.use,s.total],['独立拼写',s.typed,s.total]].map(([k,n,l])=>`<span>${k}<b>${n} / ${l}</b>${bar(n,l)}</span>`).join('')}</div>
 <div class="st-row">${btn('wardrobe',icon('star',18)+'小喵衣橱')}${revisit.length?btn('due',`到期复习 · ${revisit.length}`,u):''}</div></article>
 <aside class="st-mascot"><div id="st-pet"></div><span>${btn('pet','和我击掌','','st-tag')} ${btn('wardrobe',`收藏 ${Object.keys(profile.earned).length} / 10`,'','st-tag')}</span></aside></div>
 <p class="st-help">跟读、理解、用法和独立拼写全部完成，即可收藏本单元配饰。慢慢来，离开时会记住已完成的小步。</p>
 <details class="st-archive"><summary>全册资料 · 74 段原声和 86 张课本页</summary><div class="st-row"><select id="st-archive" aria-label="选择录音">${Object.keys(StudioTracks).map(k=>`<option value="${k}">${StudioTracks[k]}</option>`).join('')}</select><audio id="st-audio" src="${audioURL('tb1')}" preload="none" controls></audio></div><div class="st-row">${Array.from({length:86},(_,j)=>pdf(j+4,'p. '+(j+4))).join('')}</div></details>`
}
function startMap(n,words=false){onWordPage=words;savePoint();if(grant())return;suspend();plan=null;selectedDay=null;u=Math.max(0,Math.min(9,Number(n)||0));db().unit=u;persist();open('map')}
function open(which){
 if(which==='summary'||which==='wardrobe'){closePoint();if(which==='wardrobe')trail=[]}
 view=which;go('studio')
}
function render(){
 document.title='小喵英语 · 四上单元练习'
 const focus=['story','quiz','spell','summary'].includes(view);
 document.body.dataset.practice=focus?'studio':'';
 root.innerHTML=(focus?'':nav())+`<main class="wrap st-main"><div class="st-crumb">
  ${Steps.prev(rewindName(),'st-back','st-back')}
  <span class="st-crumb-info">${view==='map'?onWordPage?'单元拼写':'四上课本':`Unit ${u+1} · ${titles[u]}`}</span>
  ${view==='map'?'<span>'+Object.keys(db().earned).length+' / 10 枚徽章</span>':`<div class="st-top-actions">${focus?moreSettings:''}${focus?btn('returnDay',returnDaily?'回今日课':'暂停',u,'st-pause'):btn('map','回单元',u,'st-pause')}</div>`}
 </div><div id="st-body"></div></main>`
 paint()
}
function paint(){
 stopAll();scene?.dispose();scene=null;
 q('#st-body').innerHTML=progress()+({map,story,quiz:quizPanel,spell:spellPanel,summary,wardrobe})[view]()
 if(q('#st-pet'))scene=World.make(q('#st-pet'),{unit:0,studio:true,choices:[],quiet:state.quiet||reduced.matches,wear:db().wear,select:()=>scene?.cheer()})
 const back=q('.st-back')
 if(back){back.querySelector('span').textContent=rewindName();back.setAttribute('aria-label',rewindName())}
 if(view==='spell')drawLetters()
 if(view==='summary'&&q('#st-isle-win'))displayWords()
 if(frozen()){
   q('#st-body').insertAdjacentHTML('afterbegin','<div class="st-rewind" role="status">回看中 · 不重复计分'+btn('forward','回到下一步','','st-tint')+'</div>')
   qa('#st-body [data-act="st-chunk"],#st-body [data-act="st-replay"],#st-body [data-act="st-choice"]').forEach(el=>el.disabled=true)
 }
 savePoint()
}
function card(id,node){
 const t=terms[id],form=node?.classList.contains('st-hit')?node.textContent:'',line=node?.closest('.st-sentence,.st-transcript')?.innerText
 const example=t.clean?`${t.pre}<mark>${t.options[0]}</mark>${t.post}`:''
 const variants={begins:'这里的主语是单数，begin 变成 begins。',began:'began 是 begin 的过去式。',preparing:'am preparing 表示正在准备。',continues:'Tortoise 是一个角色，动词用第三人称单数。',broke:'break 的过去式，事情已经发生。',ducks:'he 后面用动词的第三人称单数。',warmer:'warm 的比较级，表示更加暖和。',children:'child 的不规则复数。', "let's":'Let us 的缩写，表示提议一起做。','looks up':'主语是 Little Lamb，所以 look 加 s。'}
 const changed=form&&form.toLowerCase()!==t.en.toLowerCase(),which=changed?variants[form.toLowerCase()]||'这里用的是复数形式。':''
 const name=({名:'名词',名动:'名词 / 动词',专:'专有名词',短:'固定搭配',动:'动词',形:'形容词',副:'副词',名副:'名词 / 副词'})[t.pos]||t.pos
 const shape=t.en.includes(' ')?1:t.pos==='动'||t.pos==='名动'?2:0
 if(view==='spell'&&page==='studio'&&!frozen()&&round&&!round.finished&&round.id===id){assist(id);savePoint()}
 const quote=line&&!node.closest('.st-printed'),phrase=t.en.includes(' '),theme=['mint','sky','amber'][shape]
 showModal(`<article class="st-folio ${theme}"><div class="st-card-side">
 <div class="st-band"><small>UNIT ${t.u+1}　·　${t.clean?'WORDS TO USE':'课文拓展'}</small><div class="st-card-art">${pic(['reader','listen','prize'][shape])}</div>
 <h2 id="dialog-title" lang="en">${t.en}</h2><p><b>${name}</b>　${t.zh}</p>
 <div class="st-row">${listen(id,phrase?'听短语':'听单词')}${quote?btn('inContext',icon('headphones',18)+'听课文原句') :''}</div></div>
 <div class="st-paper">${line?`<blockquote lang="en">${escapeText(line).replace(escapeText(form),`<mark>${escapeText(form)}</mark>`)}</blockquote>`:''}
 <p class="st-usage-note">${which}${t.why}</p>${example?`<div class="st-sample"><div class="st-use-top"><small>换个场景</small>${useSound(id)}</div><p lang="en">${example}</p></div>`:''}
 ${t.clean?`<details><summary>拆开听 · 美式拼读 ${ipaOf(t.clean)}</summary>${partRow(t.clean)}</details>`:''}
 <div class="st-row">${btn('save',db().saved[id]?icon('check',18)+'已收藏':icon('heart',18)+'收藏',id,'st-tint')}${view==='map'&&page==='studio'&&t.clean?btn('singleUse','试一道用法题',id,'st-primary'):btn('testCard',icon('repeat',20)+'翻面猜一猜',id,'st-primary')}</div>
 <small class="st-save-place" role="status">${db().saved[id]?'已收进「小喵衣橱 → 我的小口袋」':''}</small>
 </div></div><div class="st-card-other" hidden></div></article>`,'st-dialog')
 if(line){modal.dataset.line=node.closest('[data-line]')?.dataset.line??index;modal.dataset.book=node.closest('[data-book]')?.dataset.book??b}
 modal.scrollTop=0
}
function flipCard(id,back=false){
 const t=terms[id],front=q('.st-card-side',modal),other=q('.st-card-other',modal)
 if(!front||!other)return
 front.hidden=!back;other.hidden=back;modal.scrollTop=0
 if(back){
   modal.setAttribute('aria-labelledby','dialog-title')
   q('[data-act="st-testCard"]',modal)?.focus({preventScroll:true})
   return
 }
 const peers=terms.filter(x=>x.u===t.u&&x.zh!==t.zh&&x.en!==t.en)
 const pool=[...shuffled(peers.filter(x=>x.pos===t.pos)),...shuffled(peers.filter(x=>x.pos!==t.pos))]
 const rivals=[]
 for(const x of pool)if(!rivals.some(y=>y.zh===x.zh))rivals.push(x)
 const list=shuffled([t,...rivals.slice(0,2)])
 other.dataset.correct=id
 other.innerHTML=`<div class="st-band"><small>词卡背面 · 不计分</small><h2 id="st-test-title" lang="en">${t.en}</h2>${listen(id,'听一遍')}</div>
 <div class="st-paper"><p>它在这里是什么意思？</p><div class="st-answers">${list.map(x=>btn('guess',x.zh,x.id,'st-choice')).join('')}</div>
 <p class="st-guess" role="status">随时可以翻回去看例句。</p>
 <div class="st-row">${btn('turnCard',icon('repeat',18)+'翻回正面',id,'st-tint')}${btn('close','回到练习','','st-primary')}</div></div>`
 modal.setAttribute('aria-labelledby','st-test-title')
 q('[data-act="st-guess"]',other)?.focus({preventScroll:true})
}
function guessCard(id,node){
 const other=q('.st-card-other',modal)
 if(!other||other.hidden)return
 const answer=Number(other.dataset.correct),right=id===answer
 node.classList.add(right?'right':'miss')
 q('.st-guess',other).textContent=right?'猜对了！试试读出刚才的那句话。':'这个意思是 '+terms[id].en+'。再听听看。'
 if(right){
   qa('[data-act="st-guess"]',other).forEach(x=>x.disabled=true)
   chime('good');Steps.restore('[data-act="st-turnCard"]')
 }else node.disabled=true
}

// A cancelled source never earns credit. Keep one decoded MP3 in memory.
let source,cache,track,recording,token=0;
let direct;
function cancelDirect(){
 if(!direct)return
 clearInterval(direct.timer);direct.el.onloadedmetadata=null;direct.el.onerror=null
 direct.el.pause();direct=null
}
// A locally opened, unpacked directory may not permit fetch(file:). Use the media element instead.
function playLocal(n,l,slow,credit,ticket){
 const el=new Audio(),ref={el}
 direct=ref
 const fail=()=>{if(direct===ref){cancelDirect();if(credit){task.busy=false;updateVoice()}note('请确认本机配套资源完整。')}}
 el.onerror=fail
 el.onloadedmetadata=()=>{
  if(ticket!==token)return
  el.currentTime=l[0];el.playbackRate=slow?.8:1
  ref.timer=setInterval(()=>{
   if(direct!==ref||ticket!==token)return
   if(el.currentTime>=l[1]||el.ended){
    cancelDirect()
    if(credit){if(!document.hidden)task.heard=true;task.busy=false;updateVoice();savePoint()}
   }
  },20)
 }
 el.src=audioURL('tb'+n);el.play().catch(fail)
}
function stop(){
 ++token;cancelDirect()
 if(source){source.onended=null;try{source.stop()}catch{}source.disconnect();source=null}
 if(recording){const r=recording;recording=null;clearTimeout(r.timer);r.rec.onstop=null;if(r.rec.state!=='inactive')r.rec.stop();r.stream.getTracks().forEach(t=>t.stop())}
 q('#st-body audio')?.pause()
 if(view==='story'&&task&&(task.busy||task.recording)){task.busy=false;task.recording=false;if(q('#st-voice'))updateVoice()}
 if((page!=='studio'||view!=='story')&&task)task.voice=null
}
window.stopStudio=stop
async function ctx(){
 ac??=new AudioContext()
 if(ac.state!=='running')await ac.resume()
 return ac
}
async function playCue(num,i,slow=false,credit=false,replay=false){
 stopAll();const ticket=token
 try{
 const t=books[num],l=t.lines[i]
 if(credit){task.busy=true;updateVoice()}
 if(!replay&&((location.protocol==='file:'&&typeof embedded==='undefined')||!window.AudioContext))return playLocal(t.n,l,slow,credit,ticket)
 const context=await ctx()
 if(!replay&&track!==t.n){
  const n=t.n;track=n
  cache=Promise.resolve().then(async()=>{
   const url=audioURL('tb'+n)
   const data=url.startsWith('data:')?Uint8Array.from(atob(url.split(',')[1]),c=>c.charCodeAt(0)).buffer:await fetch(url).then(r=>{if(!r.ok)throw Error('audio');return r.arrayBuffer()})
   return context.decodeAudioData(data)
  }).catch(e=>{if(track===n)track=null;throw e})
 }
 const buffer=replay?task.voice:await cache
 if(ticket!==token)return
 const s=context.createBufferSource();source=s;s.buffer=buffer;s.playbackRate.value=slow?.8:1;s.connect(context.destination)
 s.onended=()=>{
  if(ticket!==token)return;s.disconnect();source=null
  if(credit){task.busy=false;if(!document.hidden){if(replay)task.replayed=true;else task.heard=true}updateVoice();savePoint()}
 }
 if(replay)s.start();else s.start(0,l[0],l[1]-l[0])
 }catch(e){if(ticket===token){if(credit){task.busy=false;updateVoice()}note('这一句还没加载好，请再点一次原声。')}}
}
async function record(){
 if(!task.heard||task.busy||task.recording)return
 stopAll();const ticket=token
 let stream
 try{
 task.busy=true;updateVoice()
 const context=await ctx()
 stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true},video:false})
 if(ticket!==token){stream.getTracks().forEach(t=>t.stop());return}
 let rec=new MediaRecorder(stream),buf=[]
 rec.ondataavailable=e=>{if(e.data.size)buf.push(e.data)}
 rec.onstop=async()=>{
  stream.getTracks().forEach(t=>t.stop());if(ticket!==token)return
  recording=null;task.recording=false;task.busy=true;updateVoice()
  try{
   const sound=await context.decodeAudioData(await new Blob(buf,{type:rec.mimeType}).arrayBuffer())
   if(ticket!==token)return
   const a=sound.getChannelData(0);let voiced=0
   for(let j=0;j<a.length;j+=160)if(Math.abs(a[j])>.012)voiced++
   if(sound.duration<minEcho()/1000||voiced<sound.sampleRate/160*.025)throw Error('quiet')
   task.stage='say';task.voice=sound;task.replayed=false;task.busy=false;updateVoice();playCue(b,index,false,true,true)
  }catch{if(ticket===token){task.busy=false;note('还没听清，试着读完整句，也可以选择同伴跟读。');updateVoice()}}
 }
 rec.start();recording={stream,rec,timer:setTimeout(endRecord,30000)}
 task.busy=false;task.recording=true;task.voice=null;task.stage='listen';updateVoice()
 }catch{stream?.getTracks().forEach(t=>t.stop());if(ticket===token){task.busy=false;task.noMic=true;updateVoice();note('麦克风不可用，可以和同伴读或自己复述。')}}
}
function endRecord(){
 if(recording){clearTimeout(recording.timer);if(recording.rec.state==='recording')recording.rec.stop()}
}
function minEcho(){let l=books[b].lines[index];return Math.max(420,Math.min(5200,(l[1]-l[0])*490))}
function startStory(k,i,again=false){
 savePoint();b=Number(k);u=b>>1
 if(i==null&&!again&&pockets()['read.'+b]?.current?.task?.stage!=='end'&&resume('read.'+b))return
 index=i??books[b].lines.findIndex((_,n)=>!db().lines[key(b,n)])
 if(index<0)index=0
 begin('read.'+b,true);group=0;newCue(again);open('story')
}
function newCue(again=false){
 const saved=(db().cues??={})[key(b,index)]
 const done=db().lines[key(b,index)]
 task=!again&&saved&&!done?copy(saved):{heard:false,mode:'',stage:!again&&done?'end':'listen',chosen:[],line:books[b].lines[index][2]}
 if(task.stage==='say')task.at=performance.now()
}
function story(){
 const t=books[b],n=count(b),l=t.lines[index],show=task.stage!=='order'
 const steps=['listen','say','order','end'],stage=steps.indexOf(task.stage)
 return `<div class="st-maphead st-caption"><div><small>${t.zh} · 第 ${t.page} 页</small><h1 lang="en">${t.title}</h1></div>
 ${show?pdf(`${t.page},${t.page+1}`):''}</div>
 <details class="st-note st-sentences">
  <summary>第 ${index+1} / ${t.lines.length} 句 <span>已复原 ${n} 句 · 选句</span></summary>
  <div class="st-cues" aria-label="选择句子">${t.lines.map((l,i)=>{
   const got=!!db().lines[key(b,i)]
   return `<button class="st-btn st-cue ${i===index?'active':''}" data-act="st-cue" data-key="${i}" aria-label="第 ${i+1} 句，${got?'已完成':'未完成'}" ${i===index?'aria-current="step"':''}>${got?'✓ ':''}${i+1}</button>`
  }).join('')}</div>
 </details>
 <section class="st-stage st-record-page"><ol class="st-order-top">${['听原声','开口读','合书复原'].map((x,i)=>`<li ${stage===i?'aria-current="step"':''} class="${stage>i?'passed':stage===i?'lit':''}"><i>${stage>i?icon('check',16):i+1}</i>${x}</li>`).join('')}</ol>
 ${show?`<p class="st-sentence" lang="en" data-line="${index}">${voice(l[2])}</p>`:''}
 <div id="st-voice">${voiceControls()}</div></section>
 ${show?`<details class="st-note"><summary>阅读全文 · 点绿色词块看用法</summary>${transcript(b)}</details>
 <details class="st-note"><summary>新版课本 · 点词精读</summary>${printed(b)}</details>
 <details class="st-note"><summary>原声和课本哪里不同？</summary><p>${t.diff}</p></details>
 <div class="st-quiz-door">${btn('quiz',linesDone(b)?'理解题 '+quizCount(b)+'/5':'跟读完本篇，开启 5 道理解题',b,'',!linesDone(b))}</div>`:''}`
}
function printed(k){
 return '<p class="st-help">书面版和录音版有些不同。绿色词块可以点开，听词、看用法。</p>'+books[k].lines.map((l,i)=>PrintPassages[k][i]??l[2]).filter(Boolean).map(t=>'<div class="st-transcript st-printed"><span lang="en">'+voice(t)+'</span></div>').join('')
}
function transcript(k){
 return books[k].lines.map((l,i)=>`<div class="st-transcript" data-book="${k}" data-line="${i}"><button class="st-btn st-mini" data-act="st-sample" data-key="${k},${i}" aria-label="听第 ${i+1} 句原声">${icon('speaker',18)}</button> <span lang="en">${voice(l[2])}</span></div>`).join('')
}
function voiceControls(){
 const t=task,blocked=t.busy||t.recording
 const row=`<div class="st-row center">${btn('hear',icon('speaker',20)+(t.busy?'正在播放…':t.heard?'再听一次':'听这一句'),'','st-primary',blocked)}${btn('slow','慢速 0.8×','','',blocked)}</div>`
 if(t.stage==='order')return orderPanel()
 if(t.stage==='end'){
   const current=!!t.chunks,bonus=group>0&&Object.keys(db().lines).length===3&&current
   const title=bonus?'星星领结解锁啦！':!current?'这一句已复原':group>0&&group%3===0?'三句连起来了！':'完整复原了这一句！'
   return `<div class="st-well"><b>${title}</b><p>${linesDone(b)?'整篇已经读完，去找找故事里的线索。':`已完成 ${count(b)} / ${books[b].lines.length} 句，随时可以停下来。`}</p>
   <div class="st-row center">${btn('hear',icon('speaker',19)+'再听一次','','',blocked)}${frozen()?'':btn('againCue','重读这句')}${bonus&&!frozen()?btn('wardrobe','试穿领结'):''}
   ${btn('nextCue',frozen()?'回到下一步':plan&&nextStep(plan)[0]!=='story'?'今天的下一步':linesDone(b)?'去做理解题':'接下一句','','st-primary')}</div></div>`
 }
 if(t.recording)return `<p class="st-glow">正在本机录音 · 读完就停</p>${btn('endRec','结束并回听','','st-primary')}`
 const canMic=window.AudioContext&&navigator.mediaDevices?.getUserMedia&&window.MediaRecorder&&!t.noMic
 if(t.stage==='say')return `<p>${t.voice?'听听自己的声音，和原声比一比。':'照着上面的句子，大声读一遍。'}</p><div class="st-row center">${t.voice?btn('replay','听我的录音','','',blocked)+btn('record','重新录','','',blocked):''}${btn('confirm',t.voice?'已对照，合书试试':'我读完了，合书试试','','st-primary',t.busy||t.voice&&!t.replayed)}</div>${row}`
 return `${row}<p>${t.heard?'轮到你了，选一种方式开口读。':'听完这一句，就能开口读。点绿色词块看解释。'}</p>
 <div class="st-row center">${btn('say','自己读给小喵听','','st-tint',!t.heard||t.busy)}${canMic?btn('record','录音跟读','','',!t.heard||t.busy):''}</div>
 <small class="st-help">录音只供本机回听，离开本句就清除。</small>`
}
function updateVoice(){
 if(page!=='studio'||view!=='story'||!q('#st-voice'))return
 const active=document.activeElement
 const inside=q('#st-voice').contains(active),act=active?.dataset.act,k=active?.dataset.key
 q('#st-voice').innerHTML=voiceControls()
 if(inside){
   const next=qa('#st-voice [data-act]').find(node=>node.dataset.act===act&&node.dataset.key===k&&!node.disabled)
   if(next)next.focus({preventScroll:true})
   else q('#st-voice button:enabled')?.focus({preventScroll:true})
 }
}
function order(){
 if(!task.heard||task.busy||task.voice&&!task.replayed)return
 if(!task.voice&&performance.now()-task.at<minEcho()){note('慢慢来，把整句读给小喵听。');return}
 if(task.rechecking&&task.chunks){
   task.rechecking=false;task.stage='order';task.mode=task.voice?'record':'self';task.voice=null;paint();return
 }
 const words=task.line.replace(/[.,!?:“”]/g,'').split(/\s+/).filter(Boolean),size=Math.ceil(words.length/5)
 let chunks=[]
 for(let j=0;j<words.length;j+=size)chunks.push(words.slice(j,j+size).join(' '))
 if(chunks.length===1){
  const extras=['Maybe','Never','Fine','Thanks','Sorry','Right'].filter(x=>x!==chunks[0])
  task.bank=shuffled([chunks[0],...shuffled(extras).slice(0,2)])
 }else{
  task.bank=shuffled([...chunks,...Checks.decoys(chunks,u>=5?2:1)])
  if(task.bank.join(' ')==chunks.join(' '))task.bank.push(task.bank.shift())
 }
 task.mode=task.voice?'record':'self';task.voice=null
 task.chunks=chunks;task.chosen=[];task.msg='';task.stage='order';paint();Steps.focus()
}
function orderPanel(){
 return `<h2>听过的${task.chunks.length>1?'句子，按顺序接回来':'词是哪一个'}？</h2><p class="st-assembly">${task.chosen.map(i=>`<b>${task.bank[i]}</b>`).join(' ')||'从下方点选'}</p>
 <div class="st-row center">${task.bank.map((w,i)=>btn('chunk',w,i,'st-chip',task.chosen.includes(i))).join('')}</div>
 <p role="status">${task.msg||(task.bank.length>task.chunks.length?'有多余的词块，听清人物和动词再选。':'慢慢想，也可以再听一遍。')}</p>${btn('hear',icon('speaker',18)+'再听原声','','',task.busy)} ${btn('againCue','回去重读')}`
}
function chunk(i){
 if(task.stage!=='order'||task.chosen.includes(i)||!task.heard||!task.mode)return
 if(task.chunks[task.chosen.length]!==task.bank[i]){
  task.msg=task.chunks.includes(task.bank[i])?'这个词块还要等一等。听听前后顺序。':'这一块和原声有一点不同，留意人物、动作和小词。';task.missed=true;updateVoice();savePoint();return
 }
 task.msg='';task.chosen.push(i);chime('tap')
 if(task.chosen.length===task.chunks.length){
  const old=db().lines[key(b,index)]
  db().lines[key(b,index)]={at:old?.at||Date.now(),mode:old?.mode==='record'?'record':task.mode,retry:!!(old?.retry||task.missed)}
  if(!old)group++;task.stage='end';savePoint();persist();chime('good')
  if(grant())return
  paint()
 }else{updateVoice();savePoint()}
}

// A correction is useful practice. Only an unprompted pass earns a check.
function beginQuiz(k,ids){
 const reading=!ids
 if(reading){b=k;u=b>>1;if(!linesDone(k)){note('先读完这篇的每一句，就能解锁理解题。');return}}
 if(begin(reading?'text.'+b:'use.'+u+'.'+ids.join('-')))return
 let items=ids||books[b].quiz.map((_,i)=>i)
 const todo=items.filter(i=>reading?!db().q[key(b,i)]:!knowsUse(i))
 const practice=reading?items:items.slice().sort((x,y)=>(mem(x).use||0)-(mem(y).use||0))
 const list=(todo.length?todo:practice).slice(0,reading?5:3)
 if(!reading&&(ids===units[u]||ids===plan?.ids)){
   const older=usageDue().find(i=>!list.includes(i))
   if(older!==undefined){
     if(list.length===3)list.pop()
     list.splice(1,0,older)
   }
 }
 quiz={reading,list,queue:[...list],ok:[],retry:[]}
 nextQ()
}
function nextQ(){
 if(!quiz.queue.length){round={list:quiz.list,reading:quiz.reading,usage:!quiz.reading};open('summary');return}
 const id=quiz.queue.shift(),m=mem(id)
 // The next draw uses the other context, including after a guided correction.
 const island=!quiz.reading&&!!(m.use||m.usageMiss)&&!m.lastIsland
 const [question,...rest]=quiz.reading?books[b].quiz[id]:ShoreBook.problem(id,!island)
 Object.assign(quiz,{id,island,question,why:rest[3],options:rest.slice(0,3),choices:shuffled([0,1,2]),done:false,wrong:null,help:0})
 open('quiz')
}
function evidenceLines(id){
 const [refs]=ReadingClues[b][id],print=id===4;
 return '<div class="st-source-lines"><small>'+(print?'新版课本 · 对照文字':'教材原声 · 点喇叭听线索')+'</small>'+refs.map(n=>{
   const line=print?(PrintPassages[b][n]??books[b].lines[n][2]):books[b].lines[n][2];
   const play=print?'':`<button class="st-btn st-mini" data-act="st-sample" data-key="${b},${n}" aria-label="听第 ${n+1} 句原声">${icon('speaker',18)}</button>`;
   return `<div class="st-transcript ${print?'st-printed':''}" data-book="${b}" data-line="${n}">${play}<span lang="en">${voice(line)}</span></div>`
 }).join('')+'</div>'
}
function guidance(){
 const {reading,id,help,why}=quiz;
 if(!help)return `<div class="st-help-control">${btn('clue',icon('bulb',17)+(reading?'找一条线索':'给我提示'),'','st-tint')}</div>`;
 const first=reading?ReadingClues[b][id][1]:ShoreBook.first(id,!quiz.island);
 const more=reading?(help>1?evidenceLines(id):''):(help>1?'<p>'+why+'</p>':'');
 return `<div class="st-coach" tabindex="-1"><div role="status">${quiz.wrong!=null?'<strong>再想想　</strong>':''}${first}${more}</div>${help>1?'':btn('clue',reading?(id===4?'看课本原句':'回听关键句'):'再给一点线索','','st-tint')}<small>先试着改对，稍后再自己做一次。</small></div>`
}
// Include the visible letter case when a screen reader would otherwise pronounce two choices alike.
function quizPanel(){
 const {reading,question,list,choices,options,ok,id,why,wrong,done,help}=quiz,t=terms[id]
 return `<section class="st-stage st-quiz"><small>${reading?books[b].title+(id===4?'　·　依据新版课本':'　·　依据录音版'):(t.u!==u?'穿插复习　·　Unit '+(t.u+1):'Words to use　·　换个场景')}　${ok.length} / ${list.length}</small>${bar(ok.length,list.length)}
 <h2>${reading?question.replace(/[？?]$/u,'')+'？':done?question.replace('___',`<mark>${options[0]}</mark>`):question}</h2>
 <div class="st-answers">${choices.map((i,n)=>btn('choice',`<small>${'ABC'[n]}</small> ${options[i]}${!reading&&ShoreBook.caseLabel(id,options[i])?'<span class="sr-only">'+ShoreBook.caseLabel(id,options[i])+'</span>':''}`,i,'st-choice '+(done&&i===0?'right':wrong===i?'miss':''),done)).join('')}</div>
 ${done?`<div class="st-explain" role="status"><b>${help?'这次对了！稍后再自己试一次。':wrong===null?'这次你找到了！':'再见一次，这道题放到本组后面。'}</b><p>${why}</p>${reading?`<details><summary>哪句话告诉我的？</summary>${evidenceLines(id)}</details>`:''}<div class="st-row center">${reading?'':btn('card',t.en,id)+useSound(id,'听例句',quiz.island)}${btn('nextQ',quiz.queue.length?'下一题':'看看成果','','st-primary')}</div></div>`:guidance()}</section>
 ${reading?`<details class="st-note"><summary>${id===4?'对照新版课本找线索':'回到录音原文找线索'}</summary>${id===4?printed(b):transcript(b)}</details>`:''}`
}
function markAssisted(){
 if(quiz.help)return
 if(!quiz.reading){
   const m=db().mem[quiz.id]??={}
   m.usageMiss=true;m.weak=true;m.lastIsland=!!quiz.island;m.useRetained=false;delete m.useEvidence
   m.useLevel=0;m.useDue=Date.now()+10*60000
 }
}
function clue(i){
 if(!quiz||view!=='quiz'||quiz.done||frozen())return
 markAssisted()
 quiz.help=Math.min(2,1+(quiz.help||0))
 if(i!=null)quiz.wrong=i
 paint()
 const box=q('.st-coach')
 if(box&&box.getBoundingClientRect().bottom>innerHeight)box.scrollIntoView({block:'nearest'})
 Steps.restore('.st-coach')
}
function choice(i){
 if(!quiz||view!=='quiz'||quiz.done||frozen()||!quiz.choices.includes(i))return
 if(i!==0){clue(i);return}
 const {reading,id}=quiz;quiz.done=true
 if(quiz.help){
   // A correction closes this attempt, never the item. A fresh draw still has to pass.
   quiz.queue.push(id)
   if(!quiz.retry.includes(id))quiz.retry.push(id)
 }else{
   quiz.ok.push(id)
   if(reading)db().q[key(b,id)]=Date.now()
   else {
     const m=db().mem[id]??={},now=Date.now(),changed=!!m.lastIsland!==!!quiz.island
     if(m.use&&now-m.use>=7*day&&!m.usageMiss&&changed){
       m.useRetained=true
       m.useEvidence={at:now,gap:Math.floor((now-m.use)/day),island:!!quiz.island}
     }
     if(!m.useDue||m.usageMiss||now-(m.useLast||m.use)>=day){
       m.useLast=now
       m.useLevel=Math.min(reviewIntervals.length,(m.useLevel||0)+1)
       m.useDue=now+reviewIntervals[m.useLevel-1]*day
     }
     m.use=now;m.lastIsland=m.useIsland=!!quiz.island;m.usageMiss=false;m.weak=!!m.assistedAfter
   }
 }
 chime('good');paint()
 const next=q('[data-act="st-nextQ"]')
 if(next&&next.getBoundingClientRect().bottom>innerHeight)next.scrollIntoView({block:'nearest'})
 Steps.restore('[data-act="st-nextQ"]')
}
function spellSet(ids,blend=false){
 if(!ids.length){note('暂时没有需要重练的词。');return}
 if(begin('type.'+u+'.'+ids.join('-')))return
 let start=ids.filter(id=>!knowsSpelling(id)).slice(0,3)
 if(!start.length)start=ids.slice().sort((x,y)=>(mem(x).last||0)-(mem(y).last||0)).slice(0,3)
 if(blend){
  let older=spellingDue().find(i=>!start.includes(i))
  if(older!==undefined)start.splice(1,0,older)
 }
 if(!start.length){note('暂时没有需要重练的词。');return}
 round={list:start,queue:[...start],good:[],recovered:[],again:[]}
 nextSpell()
}
function nextSpell(){
 const r=round
 if(!r.queue.length){open('summary');return}
 const id=r.queue.shift()
 Object.assign(r,{id,word:terms[id].clean.replaceAll(' ',''),input:'',msg:'',hint:'',help:false,finished:false})
 open('spell')
}
function assist(id){
 round.help=true
 let m=db().mem[id]??={}
 m.weak=true;m.assisted=true;m.assistedAfter=true;m.retained=false;delete m.spellEvidence;m.due=Date.now()+10*60000;m.level=0;persist()
}
function spellPanel(){
 const r=round,t=terms[r.id]
 return `<section class="st-stage st-spell"><div class="st-row between"><small>UNIT ${t.u+1}　·　${r.again.includes(r.id)?'再遇见':t.u===u?'Words to use':'穿插复习'}</small><small id="st-good-count" aria-live="polite">本组独立拼对 ${r.good.length} / ${r.list.length}</small></div>${bar(r.good.length,r.list.length)}
 <div class="st-prompt">${WordArt.art(t)||pic('reader')}<div><h1>${t.zh}</h1><small>${r.word.length} 个字母${t.en.includes(' ')?' · 空格和标点自动填入':''}</small></div>${listen(r.id,'听一听')}</div>
 <div class="st-typing"><div id="st-slots"></div><div id="st-phonemes"></div></div><div id="st-msg" role="status"></div>
 <div id="st-tools">${btn('hint',icon('bulb',18)+'提示')}${btn('erase',icon('erase',18)+'退格')}${btn('card',icon('book',18)+'词卡',r.id)}</div>
 <div class="st-keys${state.wideKeys?' wide-keys':''}">${keyLayout().map(row=>`<div>${row.split('').map(k=>btn('key',k,k,'st-key')).join('')}</div>`).join('')}</div>
 <small class="st-help">拼对一组字母，就能点音标听发音。用过提示的词，稍后再自己拼一次。</small></section>`
}
function drawLetters(){
 let r=round,t=terms[r.id],n=r.input.length
 const groups=partsFor(t.clean),ws=t.en.split(' ');let j=0,pi=0,sounds=[]
 const longest=Math.max(5,...ws.map(s=>s.length))
 q('#st-good-count').textContent='本组独立拼对 '+r.good.length+' / '+r.list.length;
 q('.st-spell .st-bar i').style.width=(100*r.good.length/r.list.length)+'%';
 q('#st-slots').style.setProperty('--n',String(longest))
 q('#st-slots').setAttribute('aria-label',r.word.length+' 个字母，已拼 '+n+' 个。'+r.input.split('').join(' '))
 q('#st-slots').innerHTML=ws.map(word=>{
  if(word==='…')return '<span class="st-auto">…</span>'
  const {list}=groups[j++];let p=0
  return `<div class="st-slword">${list.map(part=>{
    const ready=n>=part.end
    let cells=''
    for(let i=part.start;i<part.end;i++){
     if(word[p]==="'"){cells+='<sup>’</sup>';p++}
     const letter=word[p++]
     cells+=`<span class="st-cell ${i<n?'full':i===n?'now':''} ${i===n-1?'just':''}">${i<n?letter:i===n?r.hint:''}</span>`
    }
    const idx=String(pi++)
    if(ready)sounds.push('<div>'+bitButton(part,idx).replace('>', '><strong>'+part.letters+'</strong>')+'</div>')
    return `<span data-sound-group="${idx}" class="st-part"><span>${cells}</span></span>`
  }).join('')}</div>`
 }).join('')
 q('#st-phonemes').innerHTML=sounds.join('')
 q('#st-phonemes').setAttribute('aria-label','听各部分发音')
 q('#st-msg').textContent=r.msg||(r.help?'这次可以跟着提示拼。':' ')
 q('#st-msg').classList.toggle('earned',r.finished&&!r.help)
 qa('.st-key').forEach(el=>el.classList.toggle('lit',el.dataset.key===r.hint))
 savePoint()
 if(r.finished){
 q('#st-tools').innerHTML=`<div class="st-win">${r.help?'':'<span class="st-spark">✦</span> '}<b>${t.en}</b>　${ipaOf(t.clean)}<p>${t.pre}<mark>${t.options[0]}</mark>${t.post}</p>${useSound(r.id)} ${btn('card','复习词卡',r.id)} ${btn('nextSpell',r.queue.length?'下一词':'看看成果','','st-primary')}</div>`
 q('.st-keys').hidden=true
 q('.st-spell .st-help').hidden=true
 }
}
function letter(k){
 const r=round
 if(r.finished)return
 const i=r.input.length,id=r.id
 if(k==='erase'){r.input=r.input.slice(0,-1);r.hint='';r.msg='';drawLetters();return}
 if(k==='hint'||k!==r.word[i]){
  assist(id)
  if(k==='hint')r.hint=r.word[i]
  r.msg=k==='hint'?'试着敲下亮起的字母。':'前面的都保留。听听看，这一格还可能是什么？'
  drawLetters();return
 }
 r.input+=k;r.msg='';r.hint=''
 const cap=q('.st-key[data-key="'+k+'"]')
 if(cap&&!state.quiet&&!reduced.matches)cap.animate?.([{backgroundColor:'#bde4bc',transform:'translateY(2px)'},{backgroundColor:'#fffef8',transform:'none'}],{duration:240,easing:'cubic-bezier(.4,0,.2,1)'})
 const t=terms[id],part=partsFor(t.clean).flatMap(g=>g.list).find(p=>p.end===i+1)
 if(r.input===r.word){
  r.finished=true
  let m=db().mem[id]??={},now=Date.now()
  if(r.help){
   if(!r.queue.includes(id))r.queue.push(id)
   if(!r.again.includes(id))r.again.push(id)
   r.msg='拼完整了！留一枚小脚印，下次试试自己拼。'
  }else{
   if(m.assistedAfter){r.recovered.push(id);m.recovered=true}
   m.firstSpell??=m.spell||now
   if(m.spell&&now-m.spell>=7*day&&!m.assistedAfter){
     m.retained=true
     m.spellEvidence={at:now,gap:Math.floor((now-m.spell)/day)}
   }
   m.assistedAfter=false
   m.weak=!!m.usageMiss;m.spell=now
   if(!m.last||now-m.last>=day||m.assisted&&m.level===0){
    m.last=now;m.level=Math.min(reviewIntervals.length,(m.level||0)+1);m.due=now+reviewIntervals[m.level-1]*day
   }
   r.good.push(id);r.msg=r.recovered.includes(id)?'上次还要提示，这次自己拼出来了！':'独立拼对！送给你一颗星。'
  }
  persist();chime(r.help?'save':'good');if(state.auto&&!state.readInstead)speak('vocab'+id)
 }else{
  chime('tap')
  if(state.phonemeAuto&&part?.phones.length)playParts(part.phones,null)
 }
 drawLetters()
}
// Recreate the independent words in this round as a tiny, playable scene.
function displayWords(){
 const ids=round.good.slice(0,4),choices=ids.map(id=>'w'+id);
 const entries=fn=>Object.fromEntries(ids.map((id,i)=>[choices[i],fn(terms[id])]))
 scene=World.make(q('#st-isle-win'),{unit:u%3,theme:u,choices,labels:entries(t=>t.en),
  miniatures:entries(WordArt.keepsake),illustrations:entries(WordArt.art),
  quiet:state.quiet||reduced.matches,solved:choices,launch:true,win:true,select:k=>postcard(+k.slice(1))});
 postcard(round.recovered?.[0]??ids[0],false)
}
function postcard(id,play=true){
 if(!round?.good?.includes(id)||view!=='summary')return
 const t=terms[id],line=ShoreBook.problem(id)
 q('#st-postcard').innerHTML='<span>'+t.zh+' · '+(round.recovered.includes(id)?'从有提示到独立拼写':mem(id).retained?'一周后还会拼':'独立拼对')+'</span><b lang="en">'+line[0].replace('___','<mark>'+line[1]+'</mark>')+'</b>'
 qa('[data-act="st-postcard"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.key===String(id))))
 if(play){speak('shoreLine'+id);scene?.cheer()}
}
function summary(){
 let r=round,s=info(u),pass=complete(u)
 let text=r.reading?`读完了 ${books[b].lines.length} 句，解开了 5 道题。`:r.usage?`用 ${r.list.length} 个词读懂了新句子。`:`独立拼对 ${r.good.length} / ${r.list.length} 个词。`
 if(r.good?.length){
   return `<section class="st-souvenir">
      <div class="st-sky"><div class="ribbon">Unit ${u+1} · ${Shore.unitName(u)}</div><h1>拼对 ${r.good.length} 个词，收好啦！</h1><div id="st-isle-win"></div></div>
      <div class="st-post-body"><p>点点宝物，听这个词在新句子里怎么用。</p>
      <div class="st-row center">${r.good.map(id=>btn('postcard',icon('speaker',18)+terms[id].en,id,'st-post-btn')).join('')}</div>
      <p id="st-postcard" aria-live="polite"></p>
      <div class="st-mini-progress">Unit ${u+1} · 已独立拼对 ${s.typed} / ${s.total}${bar(s.typed,s.total)}</div>
      <div class="st-row center">${btn('map','回到单元',u)}${plan?btn('follow',nextStep(plan)[0]==='finished'?'收好进度':'今天的下一步','','st-primary'):s.typed<s.total?btn('spell','下一组拼写',u,'st-primary'):btn('map','看看单元进度',u,'st-primary')}</div></div></section>`
 }
 return `<section class="st-stage st-summary">${pic('prize')}<h1>${text}</h1>
 ${r.reading?'':`<div class="st-row center">${r.list.map(i=>btn('card',terms[i].en,i,'st-tint')).join('')}</div>`}
 ${r.recovered?.length?`<p>从要提示到独立写出　${r.recovered.map(i=>terms[i].en).join(' · ')}</p>`:''}
 <p>Unit ${u+1}　跟读 ${s.read}/${s.max}　理解 ${s.qa}/10　用法 ${s.use}/${s.total}　拼写 ${s.typed}/${s.total}</p>
 <div class="st-row center">${btn('map','休息一下',u)}${plan?btn('follow',nextStep(plan)[0]==='finished'?'收好进度':'今天的下一步','','st-primary'):pass?btn('wardrobe','查看我的收藏',u,'st-primary'):r.usage?btn('afterUse','把这组词拼出来',u,'st-primary'):r.reading?btn('use','换个情境试试',u,'st-primary'):btn('continue','下一小组',u,'st-primary')}</div></section>`
}
function grant(){
 const changed=units.findIndex((_,n)=>complete(n)&&!db().earned[n])
 if(changed<0)return false
 plan=null;earned=changed;u=earned;db().earned[u]=Date.now();db().wear[cats[u]]=u+1;persist()
 open('wardrobe');chime('finish');scene?.cheer();return true
}
function wardrobe(){
 const n=Object.keys(db().earned).length,s=info(u),saved=Object.keys(db().saved)
 return `<section class="st-closet ${earned!=null?'celebrate':''}"><div><small>小喵衣橱 · ${n} / 10</small><h1>${earned!=null?`解锁了${prizes[earned]}！`:'今天给小喵戴什么？'}</h1><p>${earned!=null?`Unit ${u+1} 的 ${s.read} 句跟读、10 道理解题和 ${s.total} 个词的用法与独立拼写都完成了。`:'跟读完成 3 句可系上星星领结。每通关一个单元，再添一件配饰。'}</p>
 <div class="st-mascot"><div id="st-pet"></div></div><div class="st-row center">${btn('pet','击掌！')}${btn('reset','恢复原装')}${btn('map','回单元',u)}</div>
 </div><div class="st-badges">${Outfit.titles.map((v,i)=>{
 const have=i===10?Object.keys(db().lines).length>=3:db().earned[i],on=db().wear[cats[i]||'neck']===i+1
 return btn(have?'wear':'locked',`<span>${have?'✦':'◇'}</span><b>${v}</b><small>${on?'已穿戴 · 取下':i===10?have?'试穿':'读完 3 句':`Unit ${i+1} · ${have?'试穿':'查看任务'}`}</small>`,i,`st-badge ${on?'worn':''} ${have?'':'locked'}`)
 }).join('')}</div></section>
 <section class="st-report"><h2>我的小口袋</h2><p>把想再读的词卡放进来，下次再试一次。</p><div class="st-row">${saved.map(id=>btn('card',terms[id].en,id,'st-tint')).join('')}${saved.some(id=>terms[id].clean)?btn('pocket','拼口袋里的词','','st-primary'):''}</div></section>`
}
function action(a,k,node){
 if(page!=='studio'&&(!modal.open||modal.classList.contains('free-menu'))){
   slot='';trail=[];ahead=[];plan=null;returnDaily=page==='daily';returnIndex=returnDaily?Lesson.session().i:-1;from=page;earned=null;u=db().unit??(weekUnit()-1)
 }
 if(frozen()&&['nextQ','nextCue','nextSpell','follow','forward','againCue','confirm','say','record','afterUse'].includes(a)){advance();return}
 if(frozen()&&['choice','chunk','key','hint','erase'].includes(a))return
 if(page==='daily')q('#album')?.pause()
 if(page==='studio'&&['map','wardrobe','continue'].includes(a)&&grant())return
 const i=Number(k)
 switch(a){
 case 'map':earned=null;startMap(i);break
 case 'bridge':u=Math.floor(i/3);spellSet(ShoreBook.ports[i].ids,true);break
 case 'back':back();break
 case 'forward':advance();break
 case 'returnDay':leave();break
 case 'resume':resume(k);break
 case 'words':earned=null;startMap(db().unit??(weekUnit()-1),true);break
 case 'continue':{
  const day=Array.from({length:10},(_,d)=>studioPlan(u,d)).find(o=>nextStep(o)[0]!=='finished')
  if(day){plan=day;followPlan()}else open('wardrobe')
  break
 }
 case 'pick':selectedDay=i;paint();Steps.restore('[data-act="st-pick"][aria-pressed="true"]');break
 case 'calendarDay':u=Math.floor(i/10);plan=studioPlan(u,i%10);followPlan();break
 case 'day':if(i<0){action('continue');break}plan=studioPlan(u,i);followPlan();break
 case 'follow':followPlan();break
 case 'story':startStory(i);break
 case 'cue':if(i===index)q('.st-sentences').open=false;else startStory(b,i);break
 case 'againCue':startStory(b,index,true);break
 case 'hear':case 'slow':playCue(b,index,a==='slow',true);break
 case 'replay':playCue(b,index,false,true,true);break
 case 'sample':playCue(...k.split(',').map(Number));break
 case 'inContext':playCue(+modal.dataset.book,+modal.dataset.line);break
 case 'say':if(task.heard&&!task.busy){task.stage='say';task.at=performance.now();paint();Steps.focus()}break
 case 'record':record();break
 case 'endRec':endRecord();break
 case 'confirm':if(task.stage==='say')order();break
 case 'chunk':chunk(i);break
 case 'nextCue':
  if(task.stage!=='end')return
  remember()
  if(plan&&nextStep(plan)[0]!=='story')return followPlan()
  if(linesDone(b))return beginQuiz(b)
  index=books[b].lines.findIndex((_,j)=>j>index&&!db().lines[key(b,j)])
  if(index<0)index=books[b].lines.findIndex((_,j)=>!db().lines[key(b,j)])
  newCue();open('story');break
 case 'card':card(i,node);break
 case 'testCard':flipCard(i);break
 case 'guess':guessCard(i,node);break
 case 'turnCard':flipCard(i,true);break
 case 'save':if(db().saved[i])delete db().saved[i];else db().saved[i]=true
  persist();node.innerHTML=db().saved[i]?icon('check',18)+'已收藏':icon('heart',18)+'收藏'
  q('.st-save-place',modal).textContent=db().saved[i]?'已收进「小喵衣橱 → 我的小口袋」':'已取消收藏'
  chime('save');break
 case 'close':closeModal();break
 case 'quiz':beginQuiz(i);break
 case 'use':beginQuiz(null,units[u]);break
 case 'singleUse':beginQuiz(null,[i]);break
 case 'clue':clue();break
 case 'choice':choice(i);break
 case 'nextQ':if(!quiz.done)return;remember();if(!grant())nextQ();break
 case 'spellEntry':case 'spell':u=i;spellSet(units[u],true);break
 case 'afterUse':spellSet(round.list);break
 case 'single':spellSet([i]);break
 case 'weak':review(units[u].filter(id=>mem(id).weak),true);break
 case 'due':review(due());break
 case 'pocket':spellSet(Object.keys(db().saved).map(Number).filter(id=>terms[id].clean));break
 case 'key':case 'erase':case 'hint':letter(a==='key'?k:a);break
 case 'nextSpell':if(!round.finished)return;remember();if(!grant())nextSpell();break
 case 'postcard':postcard(i);break
 case 'pet':scene?.cheer();chime('good');break
 case 'wardrobe':suspend();plan=null;earned=null;open('wardrobe');break
 case 'reset':db().wear={};persist();paint();break
 case 'locked':if(i<10)startMap(i);else note('读完任意三句就能戴上它。');break
 case 'wear':{
  if(i===10?Object.keys(db().lines).length<3:!db().earned[i])return
  const cat=cats[i]||'neck',wear=db().wear
  if(wear[cat]===i+1)delete wear[cat];else wear[cat]=i+1
  earned=null;persist();paint();scene?.cheer();chime('save');break
 }
 }
}
function lightPart(e){
 if(page!=='studio'||view!=='spell'||modal.open)return
 const bit=e.target.closest?.('#st-phonemes button')
 if(!bit)return
 const lit=e.type==='focusin'||e.type==='pointerover'||e.type==='click'
 const group=q('[data-sound-group="'+bit.dataset.part+'"]')
 if(group){
   group.classList.toggle('ringing',lit)
   if(e.type==='click')setTimeout(()=>group.classList.remove('ringing'),560)
 }
}
for(const event of ['pointerover','pointerout','focusin','focusout','click'])document.addEventListener(event,lightPart)
document.addEventListener('keydown',e=>{
 if(page!=='studio'||view!=='spell'||frozen()||modal.open||e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return
 if(round.finished){if(e.key==='Enter'&&!e.repeat&&['BODY','MAIN'].includes(document.activeElement.tagName))action('nextSpell');return}
 if(/^[a-z]$/i.test(e.key)||e.key==='Backspace'){e.preventDefault();if(!e.repeat)letter(e.key==='Backspace'?'erase':e.key.toLowerCase())}
})
document.addEventListener('change',e=>{
 if(e.target.id==='st-unit')startMap(+e.target.value,onWordPage)
 if(e.target.id==='st-archive'){stopAll();q('#st-audio').src=audioURL('tb'+e.target.value)}
})
return {entry,evidence,exampleOf,report,lessonLink,exitLink,todayLink,action,render,complete,info,grant,back,pending,resumeLink,suspend,savePoint,infoFor:info,titles,due,returnToUnit,onWords:()=>onWordPage}
})();

