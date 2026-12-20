'use strict';
const StudioTracks={"1":"01 Starter-At school","2":"02 Starter-Study skills","3":"03 Starter-Numbers","4":"04 Starter-Days of the week","5":"05 Unit 1 Big task","6":"06 Unit 1 Topic words","7":"07 Unit 1 Rhyme time","8":"08 Unit 1 Talking time","9":"09 Unit 1 Reading time","10":"10 Unit 1 Sound","11":"11 Unit 2 Big task","12":"12 Unit 2 Topic words","13":"13 Unit 2 Rhyme time","14":"14 Unit 2 Talking time","15":"15 Unit 2 Story time","16":"16 Unit 2 Sound","17":"17 Unit 3 Big task","18":"18 Unit 3 Topic words","19":"19 Unit 3 Chant time","20":"20 Unit 3 Talking time","21":"21 Unit 3 Sound","22":"22 Unit 3 Reading time","23":"23 Unit 4 Big task","24":"24 Unit 4 Topic words","25":"25 Unit 4 Fun time","26":"26 Unit 4 Talking time","27":"27 Unit 4 Sound","28":"28 Unit 4 Story time","29":"29 Unit 5 Big task","30":"30 Unit 5 Topic words","31":"31 Unit 5 Chant time","32":"32 Unit 5 Talking time","33":"33 Unit 5 Sound","34":"34 Unit 5 Reading time","35":"35 Unit 6 Big task","36":"36 Unit 6 Topic words","37":"37 Unit 6 Rhyme time","38":"38 Unit 6 Talking time","39":"39 Unit 6 Story time","40":"40 Unit 6 Sound","41":"41 Unit 7 Big task","42":"42 Unit 7 Topic words","43":"43 Unit 7 Fun time","44":"44 Unit 7 Talking time","45":"45 Unit 7 Story time","46":"46 Unit 7 Sound","47":"47 Unit 8 Big task","48":"48 Unit 8 Topic words","49":"49 Unit 8 Song time","50":"50 Unit 8 Sound","51":"51 Unit 8 Talking time","52":"52 Unit 8 Story time","53":"53 Unit 9 Big task","54":"54 Unit 9 Topic words","55":"55 Unit 9 Chant time","56":"56 Unit 9 Talking time","57":"57 Unit 9 Reading time","58":"58 Unit 9 Sound","59":"59 Unit 10 Big task","60":"60 Unit 10 Topic words","61":"61 Unit 10 Song time","62":"62 Unit 10 Talking time","63":"63 Unit 10 Stress","64":"64 Unit 10 Story time","65":"65 Words to use-Unit 1","66":"66 Words to use-Unit 2","67":"67 Words to use-Unit 3","68":"68 Words to use-Unit 4","69":"69 Words to use-Unit 5","70":"70 Words to use-Unit 6","71":"71 Words to use-Unit 7","72":"72 Words to use-Unit 8","73":"73 Words to use-Unit 9","74":"74 Words to use-Unit 10"};
const Studio=(()=>{
const {books,units,terms,labels}=StudioData,all=units.flat(),day=86400000;
books.forEach((book,k)=>book.quiz.push(PrintChecks[k]));
const titles=['我的学校','我的同学','动物的家','集体生日','走访水乡','秋日出行','健康早餐','诚实守信','时间的秘密','天气预报'];
const prizes=['星光学士帽','樱桃领结','小熊耳罩','生日礼帽','海风水手巾','金秋橡果帽','草莓奶油帽','翡翠勋章','月亮眼镜','彩虹雨帽'];
const cats=['hat','neck','ears','hat','neck','hat','hat','neck','eyes','hat'];
const db=()=>state.studio??={lines:{},q:{},mem:{},wear:{},saved:{},earned:{}};
const re=new RegExp('\\b('+Object.keys(labels).sort((a,b)=>b.length-a.length).join('|')+')\\b','gi');
const btn=(a,s,k='',c='',off=false)=>`<button type="button" class="st-btn ${c}" data-act="st-${a}" data-key="${k}" ${off?'disabled':''}>${s}</button>`;
const listen=(id,txt='听发音')=>`<button class="st-btn st-sound" data-act="play" data-key="vocab${id}">${icon('speaker',18)}${txt}</button>`;
const pdf=(p,s='看课本')=>`<button class="st-btn" data-act="t-pages" data-key="${p}">${icon('book',18)}${s}</button>`;
const bar=(n,total)=>`<span class="st-bar"><i style="width:${100*n/total}%"></i></span>`;
const key=(b,i)=>b+'-'+i;
const mem=id=>db().mem[id]??{};
const due=()=>all.filter(i=>mem(i).due<=Date.now()).sort((a,b)=>mem(a).due-mem(b).due);
const count=b=>books[b].lines.filter((_,i)=>db().lines[key(b,i)]).length;
const quizCount=b=>books[b].quiz.filter((_,i)=>db().q[key(b,i)]).length;
const linesDone=b=>count(b)===books[b].lines.length;
const complete=u=>[2*u,2*u+1].every(k=>linesDone(k)&&quizCount(k)===5)&&units[u].every(i=>mem(i).spell&&mem(i).use);
const weekUnit=()=>Math.max(1,Journey.dateInfo(Journey.current()).w.unit||1);
const voice=s=>s.replace(re,m=>`<button data-act="st-card" data-key="${labels[m.toLowerCase()]}" class="st-hit">${m}</button>`);
let u=0,b=0,index=0,view='map',task,round,quiz,earned,group=0,returnDaily=false;
function info(u){let list=units[u],a=2*u;return {read:count(a)+count(a+1),max:books[a].lines.length+books[a+1].lines.length,qa:quizCount(a)+quizCount(a+1),use:list.filter(id=>mem(id).use).length,typed:list.filter(id=>mem(id).spell).length,total:list.length}}
function entry(number,spell=false){
 let n=number?number-1:db().unit??(weekUnit()-1),s=info(n);
 return `<section class="st-entry"><div>${pic(spell?'prize':'listen')}<span><strong>${spell?'四上 · Words to use':'四上 · 原声跟读'}</strong><small>Unit ${n+1}　${spell?'独立拼对 '+s.typed+' / '+s.total:'跟读 '+s.read+' / '+s.max+' 句 · 理解 '+s.qa+' / 10'}</small></span></div><div>${due().length?btn('due',`复习 ${due().length} 词`,n):''}${btn(spell?'spellEntry':'map',spell?'练本单元':'进入单元',n,'st-primary')}${spell?btn('map','换单元',n):btn('spellEntry','词表拼写',n)}</div></section>`
}
function report(no){
 const recovered=all.filter(id=>mem(id).recovered),retained=all.filter(id=>mem(id).retained),weak=all.filter(id=>mem(id).weak)
 return `<section class="st-report"><h2>四上 · 单元掌握记录</h2><p>跟读复原 ${Object.keys(db().lines).length} 句，其中录音回听 ${Object.values(db().lines).filter(l=>l.mode==='record').length} 句。其余由孩子或同伴确认开口。理解题 ${Object.keys(db().q).length} / 100。</p><p>独立拼对 ${all.filter(id=>mem(id).spell).length} / ${all.length} · 从提示到独立 ${recovered.length} · 一周后仍能拼对 ${retained.length}</p>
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
let plan=null,selectedDay=null
function nextStep(o){
 let k=o.b
 for(let j=o.start;j<o.end;j++)if(!db().lines[key(k,j)])return ['story',j]
 if(o.quiz&&!linesDone(k))return ['story',null]
 if(o.quiz&&quizCount(k)<5)return ['quiz',k]
 if(o.ids.some(i=>!mem(i).use))return ['use']
 if(o.ids.some(i=>!mem(i).spell))return ['spell']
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
function calendar(){
 const days=Array.from({length:10},(_,i)=>studioPlan(u,i))
 const d=selectedDay??days.findIndex(o=>nextStep(o)[0]!=='finished')
 const o=days[d<0?9:d],step=nextStep(o)[0]
 return `<section class="st-plan"><div><b>第 ${o.d+1} 天 · ${books[o.b].zh}</b><p>第 ${o.start+1}–${o.end} 句${o.quiz?'，读完做 5 道理解题':''}　·　用法和拼写 ${o.ids.length} 项</p><small>${o.ids.map(i=>mem(i).spell?terms[i].en:terms[i].zh).join('　/　')}</small></div>
 ${step==='finished'?btn('day',complete(u)?'领取纪念':'下一小步',-1,'st-tint'):btn('day',({story:'跟读今天的句子',quiz:'解开阅读题',use:'在新句中练习',spell:'独立拼写'})[step],o.d,'st-primary')}
 <div class="st-blocks">${days.map(x=>btn('pick',(nextStep(x)[0]==='finished'?'✓ ':'')+(x.d+1),x.d,'st-mini '+(x.d===o.d?'picked':nextStep(x)[0]==='finished'?'complete':''))).join('')}</div></section>`
}
function progress(){
 if(!plan||plan.u!==u||view==='map'||view==='wardrobe')return ''
 const [step]=nextStep(plan)
 const message=({story:'听原声，合书复原',quiz:'找出阅读线索',use:'把词放进新句子',spell:'独立拼出今天的词',finished:'今天的任务完成了'})[step]
 const help=({story:'去跟读',quiz:'去阅读',use:'去练用法',spell:'去拼写',finished:'收好进度'})[step]
 const jump=step==='finished'||view==='summary'||(view==='story'&&task.stage==='end'&&step!=='story')
 return `<div class="st-progress">第 ${plan.d+1} 天　·　${message}${jump?btn('follow',help,'','st-mini'):''}</div>`
}
function map(){
 const s=info(u),done=complete(u),revisit=due(),profile=db()
 return `<div class="st-maphead"><div><small>四年级上册　/　单元任务</small><h1>Unit ${u+1} · ${titles[u]}</h1></div><div class="st-row"><label>切换单元 <select id="st-unit">${titles.map((t,i)=>`<option value="${i}" ${i===u?'selected':''}>${complete(i)?'✓ ':''}${i+1}　${t}</option>`).join('')}</select></label>${btn('wardrobe',icon('star',17)+'小喵衣橱')}</div></div>
 <div class="st-mapgrid"><article class="st-pass"><small>第 ${2*u+2}–${2*u+3} 周　·　${done?'全项完成':'每次一小组'}</small><h2>${done?'获得了'+prizes[u]:'给小喵赢一件'+prizes[u]}</h2>
 <div class="st-steps">${[['跟读复原',s.read,s.max],['阅读理解',s.qa,10],['词句用法',s.use,s.total],['独立拼写',s.typed,s.total]].map(([k,n,l])=>`<span>${k}<b>${n} / ${l}</b>${bar(n,l)}</span>`).join('')}</div>
 <div class="st-row">${done?btn('wardrobe','去试穿',u,'st-primary'):btn('continue',s.read||s.typed||s.use?'继续这一关':'开始第一句',u,'st-primary')}${revisit.length?btn('due',`到期复习 · ${revisit.length}`,u):''}</div></article>
 <aside class="st-mascot"><div id="st-pet"></div><span>${btn('pet','和我击掌','','st-tag')} ${btn('wardrobe',`收藏 ${Object.keys(profile.earned).length} / 10`,'','st-tag')}</span></aside></div>
 ${calendar()}<h2>听课文，接住每一句</h2><div class="st-pair">${[2*u,2*u+1].map(k=>{let t=books[k];return `<article class="st-book"><button class="st-thumb" data-act="t-pages" data-key="${t.page},${t.page+1}" aria-label="打开课本第 ${t.page} 页">${pic('text'+t.page)}<span>p. ${t.page}</span></button><div><small>${k%2?'02　阅读与故事':'01　情景对话'}</small><h3>${t.title}</h3><p>${t.zh}</p><div class="st-row">${btn('story',`跟读 ${count(k)}/${t.lines.length}`,k,'st-tint')}${btn('quiz',`理解 ${quizCount(k)}/5`,k)}</div></div></article>`}).join('')}</div>
 <div id="st-words" class="st-maphead"><div><h2>Words to use <small>${s.total} 项</small></h2><p>先在句中用，再关掉提示拼。每次 3 个，错过的词会再回来。</p></div>${pdf('87,88,89','核对词表')}</div>
 <div class="st-row">${btn('use','练用法 '+s.use+'/'+s.total,u,'st-tint')}${btn('spell','练拼写 '+s.typed+'/'+s.total,u,'st-primary')}${btn('weak','再练易错词',u)}<button class="st-btn" data-act="spell">自由拼写</button>${btn('map','切换单元',u)}</div>
 <div class="st-list">${units[u].map(id=>{let t=terms[id],m=mem(id);return `<article>${btn('card',`<b>${t.en}</b><small>${t.zh}</small>`,id,'st-word')}<span>${btn('singleUse',m.use?'✓ 用过':'用法',id,'st-mini')}${btn('single',m.weak?'再练':m.spell?'✓ 拼对':m.assisted?'去独拼':'拼写',id,'st-mini '+(m.spell&&!m.weak?'st-ok':''))}</span></article>`}).join('')}</div>
 <p class="st-help">跟读、理解、用法和独立拼写全部完成，即可收藏本单元配饰。慢慢来，离开时会记住已完成的小步。</p>
 <details class="st-archive"><summary>全册资料 · 74 段原声和 86 张课本页</summary><div class="st-row"><select id="st-archive" aria-label="选择录音">${Object.keys(StudioTracks).map(k=>`<option value="${k}">${StudioTracks[k]}</option>`).join('')}</select><audio id="st-audio" src="${audioURL('tb1')}" preload="none" controls></audio></div><div class="st-row">${Array.from({length:86},(_,j)=>pdf(j+4,'p. '+(j+4))).join('')}</div></details>`
}
function startMap(n){if(grant())return;plan=null;selectedDay=null;u=Math.max(0,Math.min(9,Number(n)||0));db().unit=u;persist();open('map')}
function open(which){view=which;go('studio')}
function render(){
 document.title='小喵英语 · 四上单元练习'
 root.innerHTML=nav()+`<main class="wrap st-main"><div class="st-crumb">${view==='map'?'<button class="st-back" data-act="home">‹　学习首页</button>':btn('map','‹　Unit '+(u+1)+' · '+titles[u],u,'st-back')}${returnDaily?'<button class="st-back" data-act="t-begin" data-idx="'+Journey.current()+'">返回今日课</button>':`<span>${Object.keys(db().earned).length} / 10 枚单元徽章</span>`}</div><div id="st-body"></div></main>`
 paint()
}
function paint(){
 stopAll();scene?.dispose();scene=null;
 q('#st-body').innerHTML=progress()+({map,story,quiz:quizPanel,spell:spellPanel,summary,wardrobe})[view]()
 if(q('#st-pet'))scene=World.make(q('#st-pet'),{unit:0,studio:true,choices:[],quiet:state.quiet||reduced.matches,wear:db().wear,select:()=>scene?.cheer()})
 if(view==='story'){let el=q('.st-cue.active');if(el)el.parentNode.scrollLeft=el.offsetLeft-el.parentNode.offsetLeft-110}
 if(view==='spell')drawLetters()
}
function card(id,node){
 const t=terms[id],form=node?.classList.contains('st-hit')?node.textContent:'',line=node?.closest('.st-sentence,.st-transcript')?.innerText
 const example=t.clean?`${t.pre}<mark>${t.options[0]}</mark>${t.post}`:''
 const variants={preparing:'am preparing 表示正在准备。',continues:'Tortoise 是一个角色，动词用第三人称单数。',broke:'break 的过去式，事情已经发生。',ducks:'he 后面用动词的第三人称单数。',warmer:'warm 的比较级，表示更加暖和。',children:'child 的不规则复数。', "let's":'Let us 的缩写，表示提议一起做。','looks up':'主语是 Little Lamb，所以 look 加 s。'}
 const changed=form&&form.toLowerCase()!==t.en.toLowerCase(),which=changed?variants[form.toLowerCase()]||'这里用的是复数形式。':''
 const name=({名:'名词',名动:'名词 / 动词',专:'专有名词',短:'固定搭配',动:'动词',形:'形容词',副:'副词',名副:'名词 / 副词'})[t.pos]||t.pos
 const shape=t.en.includes(' ')?1:t.pos==='动'||t.pos==='名动'?2:0
 if(view==='spell'&&page==='studio'&&round&&!round.finished&&round.id===id)assist(id)
 showModal(`<article class="st-folio ${['mint','sky','amber'][shape]}"><div class="st-band"><small>UNIT ${t.u+1}　·　${t.clean?'WORDS TO USE':'课文拓展'}</small><div class="st-card-art">${pic(['reader','listen','prize'][shape])}</div><h2 id="dialog-title" lang="en">${t.en}</h2><p><b>${name}</b>　${t.zh}</p>${listen(id,t.orig?'听词表原声':'听示范音')}${line&&!node.closest('.st-printed')?btn('inContext','听原句') :''}</div>
 <div class="st-paper">${line?`<small>回到这句</small><blockquote lang="en">${escapeText(line).replace(form,`<mark>${form}</mark>`)}</blockquote>`:''}
 <p>${which}${t.why}</p>${example?`<div class="st-sample"><small>换个场景</small><p lang="en">${example}</p></div>`:''}
 ${t.clean?`<details><summary>拆开听 · 美式拼读 ${ipaOf(t.clean)}</summary>${partRow(t.clean)}</details>`:''}
 <div class="st-row">${btn('save',db().saved[id]?'已放进小口袋 ✓':'放进小口袋',id,'st-tint')}${view==='map'&&page==='studio'&&t.clean?btn('singleUse','试一道用法题',id,'st-primary'):btn('close','回到练习','','st-primary')}</div></div></article>`,'st-dialog')
 if(line){modal.dataset.line=node.closest('[data-line]')?.dataset.line??index;modal.dataset.book=node.closest('[data-book]')?.dataset.book??b}
 modal.scrollTop=0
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
    if(credit&&!document.hidden){task.heard=true;task.busy=false;updateVoice()}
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
 if(view==='story'&&task){task.busy=false;task.recording=false;if(q('#st-voice'))updateVoice()}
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
  if(credit&&!document.hidden){task.busy=false;if(replay)task.replayed=true;else task.heard=true;updateVoice()}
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
function startStory(k,i){
 b=Number(k);u=b>>1
 index=i??books[b].lines.findIndex((_,n)=>!db().lines[key(b,n)])
 if(index<0)index=0
 group=0;newCue();open('story')
}
function newCue(){
 task={heard:false,mode:'',stage:'listen',chosen:[],line:books[b].lines[index][2]}
}
function story(){
 const t=books[b],n=count(b),l=t.lines[index],show=task.stage!=='order'
 return `<div class="st-maphead"><div><small>${t.zh}　·　课本第 ${t.page} 页</small><h1>${t.title}</h1></div><div class="st-row">${pdf(`${t.page},${t.page+1}`)}${btn('quiz','理解题 '+quizCount(b)+'/5',b)}</div></div>
 <div class="st-cues" aria-label="逐句选择">${t.lines.map((l,i)=>btn('cue',`${db().lines[key(b,i)]?'✓ ':''}${i+1}`,i,'st-cue '+(i===index?'active':''))).join('')}</div>
 <section class="st-stage"><div class="st-row between"><small>第 ${index+1} 句　/　已复原 ${n} 句</small><small>${['听原声','开口读','合书复原','完成'].map((x,i)=>`<span class="${['listen','say','order','end'][i]===task.stage?'lit':''}">${x}</span>`).join(' · ')}</small></div>
 ${show?`<p class="st-sentence" lang="en" data-line="${index}">${voice(l[2])}</p>`:''}
 <div id="st-voice">${voiceControls()}</div></section>
 ${task.stage==='order'?'':`<details class="st-note"><summary>原声和课本哪里不同？</summary><p>${t.diff}</p></details><details class="st-note"><summary>全文 · 点亮色词块看用法</summary>${transcript(b)}</details><details class="st-note"><summary>新版课本 · 点词精读</summary>${printed(b)}</details>`}`
}
function printed(k){
 return '<p class="st-help">书面版和录音版有些不同。蓝色词块可以点开，听词、看用法。</p>'+books[k].lines.map((l,i)=>PrintPassages[k][i]??l[2]).filter(Boolean).map(t=>'<div class="st-transcript st-printed"><span lang="en">'+voice(t)+'</span></div>').join('')
}
function transcript(k){
 return books[k].lines.map((l,i)=>`<div class="st-transcript" data-book="${k}" data-line="${i}">${btn('sample',icon('speaker',18),k+','+i,'st-mini')} <span lang="en">${voice(l[2])}</span></div>`).join('')
}
function voiceControls(){
 const t=task,blocked=t.busy||t.recording
 const row=`<div class="st-row center">${btn('hear',icon('speaker',20)+(t.busy?'播放或加载中…':t.heard?'再听一次':'听这一句'),'','st-primary',blocked)}${btn('slow','慢速 0.8×','','',blocked)}</div>`
 if(t.stage==='order')return orderPanel()
 if(t.stage==='end')return `<div class="st-well"><b>${Object.keys(db().lines).length===3?'获得星星领结，去小喵衣橱试穿吧！':group%3===0?'三句连起来了！':'完整复原了这一句！'}</b><p>${linesDone(b)?'整篇已经读完，去揭开故事里的线索。':`已经完成 ${count(b)} / ${books[b].lines.length} 句，随时可以停下来。`}</p><div class="st-row center">${btn('map','歇一歇',u)}${Object.keys(db().lines).length===3?btn('wardrobe','试穿领结'):''}${group%3===0&&!linesDone(b)?btn('use','换一组词句',u):''}${btn('nextCue',plan&&nextStep(plan)[0]!=='story'?'今天的下一步':linesDone(b)?'去做理解题':'接下一句','','st-primary')}</div></div>`
 if(t.recording)return `<p class="st-glow">正在本机录音 · 读完就停</p>${btn('endRec','结束并回听','','st-primary')}`
 const canMic=window.AudioContext&&navigator.mediaDevices?.getUserMedia&&window.MediaRecorder&&!t.noMic
 if(t.stage==='say')return `<p>${t.voice?'听听自己的声音，和原声比一比。':'照着上面的句子，大声读一遍。'}</p><div class="st-row center">${t.voice?btn('replay','听我的录音','','',blocked)+btn('record','重新录','','',blocked):''}${btn('confirm',t.voice?'已对照，合书试试':'我读完了，合书试试','','st-primary',t.busy||t.voice&&!t.replayed)}</div>${row}`
 return `${row}<p>${t.heard?'轮到你读了。选一种方式，再合书还原。':'先把原声听完。带下划线的词可以点开。'}</p>
 <div class="st-row center">${btn('say','自己读 / 同伴读','','st-tint',!t.heard||t.busy)}${canMic?btn('record','录音跟读','','',!t.heard||t.busy):''}</div>
 <small class="st-help">录音可选，仅在本机临时回放，离开本句即丢弃。没有发音打分。</small>`
}
function updateVoice(){if(page==='studio'&&view==='story'&&q('#st-voice'))q('#st-voice').innerHTML=voiceControls()}
function order(){
 if(!task.heard||task.busy||task.voice&&!task.replayed)return
 if(!task.voice&&performance.now()-task.at<minEcho()){note('慢慢来，把整句读给小喵听。');return}
 const words=task.line.replace(/[.,!?:“”]/g,'').split(/\s+/).filter(Boolean),size=Math.ceil(words.length/5)
 let chunks=[]
 for(let j=0;j<words.length;j+=size)chunks.push(words.slice(j,j+size).join(' '))
 if(chunks.length===1){
  const extras=['Maybe','Never','Fine','Thanks','Sorry','Right'].filter(x=>x!==chunks[0])
  task.bank=shuffled([chunks[0],...shuffled(extras).slice(0,2)])
 }else{
  task.bank=shuffled(chunks)
  if(task.bank.join(' ')==chunks.join(' '))task.bank.push(task.bank.shift())
 }
 task.mode=task.voice?'record':'self';task.voice=null
 task.chunks=chunks;task.stage='order';paint()
}
function orderPanel(){
 return `<h2>听过的${task.chunks.length>1?'句子，按顺序接回来':'词是哪一个'}？</h2><p class="st-assembly">${task.chosen.map(i=>`<b>${task.bank[i]}</b>`).join(' ')||'从下方点选'}</p>
 <div class="st-row center">${task.bank.map((w,i)=>btn('chunk',w,i,'st-chip',task.chosen.includes(i))).join('')}</div>
 <p role="status">${task.msg||'慢慢想，也可以再听一遍。'}</p>${btn('hear',icon('speaker',18)+'再听原声','','',task.busy)} ${btn('againCue','回去重读')}`
}
function chunk(i){
 if(task.stage!=='order'||task.chosen.includes(i)||!task.heard||!task.mode)return
 if(task.chunks[task.chosen.length]!==task.bank[i]){
  task.msg='这个词块还要等一等。听听前后顺序。';task.missed=true;updateVoice();return
 }
 task.msg='';task.chosen.push(i);chime('tap')
 if(task.chosen.length===task.chunks.length){
  db().lines[key(b,index)]={at:Date.now(),mode:task.mode,retry:!!task.missed};group++;task.stage='end';persist();chime('good')
  if(grant())return
  paint()
 }else updateVoice()
}

// A correction is useful practice. Only an unprompted pass earns a check.
function beginQuiz(k,ids){
 const reading=!ids
 if(reading){b=k;u=b>>1;if(!linesDone(k)){note('先读完这篇的每一句，就能解锁理解题。');return}}
 let items=ids||books[b].quiz.map((_,i)=>i)
 const todo=items.filter(i=>reading?!db().q[key(b,i)]:!mem(i).use)
 const list=(todo.length?todo:items).slice(0,reading?5:3)
 quiz={reading,list,queue:[...list],ok:[],retry:[]}
 nextQ()
}
function nextQ(){
 if(!quiz.queue.length){round={list:quiz.list,reading:quiz.reading,usage:!quiz.reading};open('summary');return}
 const id=quiz.queue.shift(),t=terms[id]
 let [question,...rest]=quiz.reading?books[b].quiz[id]:[t.pre+'___'+t.post,...t.options,t.why]
 Object.assign(quiz,{id,question,why:rest[3],options:rest.slice(0,3),choices:shuffled([0,1,2]),done:false,wrong:null})
 open('quiz')
}
function quizPanel(){
 const {reading,question,list,choices,options,ok,id,why,wrong,done}=quiz,t=terms[id]
 return `<section class="st-stage st-quiz"><small>${reading?books[b].title+(id===4?'　·　依据新版课本':'　·　依据录音版'):'Words to use　·　换个场景'}　${ok.length} / ${list.length}</small>${bar(ok.length,list.length)}
 <h2>${done&&wrong===null&&!reading?question.replace('___',`<mark>${options[0]}</mark>`):question}</h2>
 <div class="st-answers">${choices.map((i,n)=>btn('choice',`<small>${'ABC'[n]}</small> ${options[i]}`,i,'st-choice '+(done&&i===0?'right':wrong===i?'miss':''),done)).join('')}</div>
 ${done?`<div class="st-explain"><b>${wrong===null?'这次你找到了！':'再见一次，这道题放到本组后面。'}</b><p>${why}</p><div class="st-row center">${reading?'':btn('card',t.en,id)+listen(id)}${btn('nextQ',quiz.queue.length?'下一题':'看看成果','','st-primary')}</div></div>`:'<p>想一想，再选最合适的一项。</p>'}</section>
 ${reading?`<details class="st-note" ${id===4?'open':''}><summary>${id===4?'对照新版课本找线索':'回到录音原文找线索'}</summary>${id===4?printed(b):transcript(b)}</details>`:''}`
}
function choice(i){
 if(quiz.done)return
 const {reading,id}=quiz;quiz.done=true
 if(i){
  quiz.wrong=i;quiz.queue.push(id);quiz.retry.push(id)
  if(!reading){let m=db().mem[id]??={};m.usageMiss=true;m.weak=true;m.due=Date.now()+10*60000}
 }else{
  quiz.ok.push(id)
  if(reading)db().q[key(b,id)]=Date.now()
  else {let m=db().mem[id]??={};m.use=Date.now();m.usageMiss=false}
  chime('good')
 }
 persist();paint()
}
function spellSet(ids,blend=false){
 let start=ids.filter(id=>!mem(id).spell).slice(0,3)
 if(!start.length)start=ids.slice().sort((x,y)=>(mem(x).last||0)-(mem(y).last||0)).slice(0,3)
 if(blend){
  let older=due().find(i=>!start.includes(i))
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
 m.weak=true;m.assisted=true;m.due=Date.now()+10*60000;m.level=0;persist()
}
function spellPanel(){
 const r=round,t=terms[r.id]
 return `<section class="st-stage st-spell"><div class="st-row between"><small>UNIT ${t.u+1}　·　${r.again.includes(r.id)?'再遇见':t.u===u?'Words to use':'穿插复习'}</small><small>本组独立拼对 ${r.good.length} / ${r.list.length}</small></div>${bar(r.good.length,r.list.length)}
 <div class="st-prompt">${pic('reader')}<div><h1>${t.zh}</h1><small>${r.word.length} 个字母${t.en.includes(' ')?' · 空格和标点自动填入':''}</small></div>${listen(r.id,'听一听')}</div>
 <div id="st-slots"></div><div id="st-msg" role="status"></div>
 <div id="st-tools">${btn('hint','提示一格')}${btn('erase','退一格')}${btn('card','看词卡',r.id)}</div>
 <div class="st-keys">${['qwertyuiop','asdfghjkl','zxcvbnm'].map(row=>`<div>${row.split('').map(k=>btn('key',k,k,'st-key')).join('')}</div>`).join('')}</div>
 <small class="st-help">键盘或点字母都行。拼对一组，点音标听发音。用了提示，稍后再独立试一次。</small></section>`
}
function drawLetters(){
 let r=round,t=terms[r.id],n=r.input.length
 const groups=partsFor(t.clean),ws=t.en.split(' ');let j=0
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
    return `<span class="st-part"><span>${cells}</span>${ready?bitButton(part):'<i></i>'}</span>`
  }).join('')}</div>`
 }).join('')
 q('#st-msg').textContent=r.msg||' '
 qa('.st-key').forEach(el=>el.classList.toggle('lit',el.dataset.key===r.hint))
 if(r.finished){
 q('#st-tools').innerHTML=`<div class="st-win">${r.help?'':'<span class="st-spark">✦</span> '}<b>${t.en}</b>　${ipaOf(t.clean)}<p>${t.pre}<mark>${t.options[0]}</mark>${t.post}</p>${btn('card','复习词卡',r.id)} ${btn('nextSpell',r.queue.length?'下一词':'看看成果','','st-primary')}</div>`
 q('.st-keys').hidden=true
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
 const t=terms[id],part=partsFor(t.clean).flatMap(g=>g.list).find(p=>p.end===i+1)
 if(r.input===r.word){
  r.finished=true
  let m=db().mem[id]??={},now=Date.now()
  if(r.help){
   if(!r.again.includes(id)){r.queue.push(id);r.again.push(id)}
   r.msg='拼完整了！留一枚小脚印，下次试试自己拼。'
  }else{
   if(m.weak){r.recovered.push(id);m.recovered=true}
   if(m.last&&now-m.last>=7*day)m.retained=true
   m.weak=!!m.usageMiss;m.spell=now
   if(!m.last||now-m.last>=day||m.assisted&&m.level===0){
    m.last=now;m.level=Math.min(5,(m.level||0)+1);m.due=now+[1,3,7,14,30][m.level-1]*day
   }
   r.good.push(id);r.msg=r.recovered.includes(id)?'上次还要提示，这次自己拼出来了！':'独立拼对！送给你一颗星。'
  }
  persist();chime(r.help?'save':'good');speak('vocab'+id)
 }else{
  chime('tap')
  if(state.phonemeAuto&&part?.phones.length)playParts(part.phones,null)
 }
 drawLetters()
}
function summary(){
 let r=round,s=info(u),pass=complete(u)
 let text=r.reading?`读完了 ${books[b].lines.length} 句，解开了 5 道题。`:r.usage?`用 ${r.list.length} 个词读懂了新句子。`:`独立拼对 ${r.good.length} / ${r.list.length} 个词。`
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
 </div><div class="st-badges">${[...prizes,'星星领结'].map((v,i)=>{
 const have=i===10?Object.keys(db().lines).length>=3:db().earned[i],on=db().wear[cats[i]||'neck']===i+1
 return btn(have?'wear':'locked',`<span>${have?'✦':'◇'}</span><b>${v}</b><small>${on?'已穿戴 · 取下':i===10?have?'试穿':'读完 3 句':`Unit ${i+1} · ${have?'试穿':'查看任务'}`}</small>`,i,`st-badge ${on?'worn':''} ${have?'':'locked'}`)
 }).join('')}</div></section>
 <section class="st-report"><h2>我的小口袋</h2><p>把想再读的词卡放进来，下次再试一次。</p><div class="st-row">${saved.map(id=>btn('card',terms[id].en,id,'st-tint')).join('')}${saved.some(id=>terms[id].clean)?btn('pocket','拼口袋里的词','','st-primary'):''}</div></section>`
}
function action(a,k,node){
 if(page!=='studio'&&!modal.open){plan=null;returnDaily=page==='daily';earned=null}
 if(page==='daily')q('#album')?.pause()
 if(page==='studio'&&['map','wardrobe','continue'].includes(a)&&grant())return
 const i=Number(k)
 switch(a){
 case 'map':earned=null;startMap(i);break
 case 'words':earned=null;startMap(db().unit??(weekUnit()-1));q('#st-words')?.scrollIntoView({block:'start'});break
 case 'continue':{
  const day=Array.from({length:10},(_,d)=>studioPlan(u,d)).find(o=>nextStep(o)[0]!=='finished')
  if(day){plan=day;followPlan()}else open('wardrobe')
  break
 }
 case 'pick':selectedDay=i;paint();break
 case 'calendarDay':u=Math.floor(i/10);plan=studioPlan(u,i%10);followPlan();break
 case 'day':if(i<0){action('continue');break}plan=studioPlan(u,i);followPlan();break
 case 'follow':followPlan();break
 case 'story':startStory(i);break
 case 'cue':startStory(b,i);break
 case 'againCue':startStory(b,index);break
 case 'hear':case 'slow':playCue(b,index,a==='slow',true);break
 case 'replay':playCue(b,index,false,true,true);break
 case 'sample':playCue(...k.split(',').map(Number));break
 case 'inContext':playCue(+modal.dataset.book,+modal.dataset.line);break
 case 'say':if(task.heard&&!task.busy){task.stage='say';task.at=performance.now();paint()}break
 case 'record':record();break
 case 'endRec':endRecord();break
 case 'confirm':if(task.stage==='say')order();break
 case 'chunk':chunk(i);break
 case 'nextCue':
  if(plan&&nextStep(plan)[0]!=='story')return followPlan()
  if(linesDone(b))return beginQuiz(b)
  index=books[b].lines.findIndex((_,j)=>j>index&&!db().lines[key(b,j)])
  if(index<0)index=books[b].lines.findIndex((_,j)=>!db().lines[key(b,j)])
  newCue();paint();break
 case 'card':card(i,node);break
 case 'save':if(db().saved[i])delete db().saved[i];else db().saved[i]=true
  persist();node.textContent=db().saved[i]?'已放进小口袋 ✓':'放进小口袋';chime('save');break
 case 'close':closeModal();break
 case 'quiz':beginQuiz(i);break
 case 'use':beginQuiz(null,units[u]);break
 case 'singleUse':beginQuiz(null,[i]);break
 case 'choice':choice(i);break
 case 'nextQ':if(!grant())nextQ();break
 case 'spellEntry':case 'spell':u=i;spellSet(units[u],true);break
 case 'afterUse':spellSet(round.list);break
 case 'single':spellSet([i]);break
 case 'weak':spellSet(units[u].filter(id=>mem(id).weak));break
 case 'due':u=i;spellSet(due());break
 case 'pocket':spellSet(Object.keys(db().saved).map(Number).filter(id=>terms[id].clean));break
 case 'key':case 'erase':case 'hint':letter(a==='key'?k:a);break
 case 'nextSpell':if(!grant())nextSpell();break
 case 'pet':scene?.cheer();chime('good');break
 case 'wardrobe':plan=null;earned=null;open('wardrobe');break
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
document.addEventListener('keydown',e=>{
 if(page!=='studio'||view!=='spell'||modal.open||e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return
 if(round.finished){if(e.key==='Enter'&&!e.repeat&&document.activeElement===document.body)action('nextSpell');return}
 if(/^[a-z]$/i.test(e.key)||e.key==='Backspace'){e.preventDefault();if(!e.repeat)letter(e.key==='Backspace'?'erase':e.key.toLowerCase())}
})
document.addEventListener('change',e=>{
 if(e.target.id==='st-unit')startMap(+e.target.value)
 if(e.target.id==='st-archive'){stopAll();q('#st-audio').src=audioURL('tb'+e.target.value)}
})
return {entry,report,lessonLink,exitLink,action,render,complete,info,grant}
})();

