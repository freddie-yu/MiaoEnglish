'use strict';
const Term=(()=>{
const J=Journey,{data,word,weeks,primary,dateInfo,current,completed}=J;
const tags=['第一天','第二天','第三天','第四天','第五天','周末 · 画一画','周末 · 教一教'];
let panel='home',shelfWeek=-1,pickIdx=0,stageIndex=0,festivalWeek=0;
const actionButton=(a,txt,style='text-btn',k='',n=-1)=>`<button class="${style}" ${a==='plan'?'aria-label="全学期课程表"':''} data-act="t-${a}" data-key="${k}" data-idx="${n}">${txt}</button>`;
const btn=actionButton;
const play=(key,txt='听一听',cls='sound-btn')=>`<button class="${cls}" data-act="play" data-key="${key}">${icon('speaker',20)}${txt}</button>`;
const slow=k=>`<button class="slower" data-act="slow" data-key="${k}">慢速听</button>`;
const rate=(n,m)=>Math.round(100*n/(m||1));
const count=wi=>weeks()[wi].days.filter((_,i)=>data().days[wi*7+i]).length;
const total=()=>`${completed()} / 105`;
const label=(i)=>primary()?`${J.title(i)} · 第 ${i+1} 周`:`第 ${i+1} 周 · 幼儿启蒙`;
const age=()=>primary()?'四上同步':'亲子启蒙';
function art(v,conceal=false){
 if(!v.im){
   const art=WordArt.art(v)
   if(art)return art
   return pic(['reader','listen','face','prize'][v.slot])
 }
 if(v.im&&v.week===13){
   const prop=['<i class="chair-back"></i><i class="wood"></i><i class="leg"></i>','<i class="wood"></i><i class="leg"></i>','<i class="crate"></i>','<i class="tree-trunk"></i><i class="tree-top"></i>'];
   return `<span class="where-art item-${v.en}">${pic(v.im)}${prop[v.slot]}</span>`
 }
 if(v.im&&v.week===12){
   const paths=['<path d="M22 81Q50 2 78 81" stroke-dasharray="5 6"/><path d="M72 75L79 82L83 73"/>','<path d="M11 75Q20 67 30 75T50 75T70 75T90 75M11 87Q20 79 30 87T50 87T70 87T90 87"/>','<path d="M3 32H26M11 46H35M6 60H24M4 74H23"/><path d="M42 85H89M82 78L89 85L82 92"/>','<path d="M18 81l3 6m12-10 3 6m13-2 3 6m12-10 3 6m13-2 3 6"/>'];
   return `<span class="move-art act${v.slot}"><svg viewBox="0 0 100 100" fill="none" stroke="#2871da" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${paths[v.slot]}</svg>${pic(v.im)}</span>`
 }
 if(v.im&&v.week===17)return `<span class="mood-art">${pic(v.im)}<i>${['Zzz','♥',pic('apple'),'☹'][v.slot]}</i></span>`;
 if(v.im&&v.week===11)return `<span class="count-art n${v.slot+1}">${Array.from({length:v.slot+1},()=>pic(v.im)).join('')}</span>`;
 return pic(v.im)
}
function wordTile(v){
 const m=data().mem[v.id];
 return `<article class="term-tile tone${v.slot}"><button class="term-select" data-act="t-word" data-key="${v.id}"><span class="tile-figure">${art(v)}</span><b lang="en">${v.en}</b><span>${v.zh}</span></button>${hear('say'+v.id,21,'',v.en)}${m?`<span class="retain${m.weak?' weak':''}">${m.weak?'再练练':m.retained?'一周后答对':m.used?'隔天答对':'已练'}</span>`:''}</article>`
}
function weekLine(w){
 return `<div class="term-days">${w.days.map((d,n)=>{
   const i=w.index*7+n,done=data().days[i],running=data().runs[i];
   return `<button class="${done?'checked':''} ${i===current()?'selected':''}" ${i===current()?'aria-current="step"':''} aria-label="第 ${n+1} 天 · ${d.name} · ${running?'待继续':done?'已完成':'未完成'}" data-act="t-day" data-idx="${i}"><i>${done?icon('check',17):n+1}</i><span><small>${running?'继续练习':done?'已完成':n===4?'作品日':tags[n]}</small><strong>${d.name}</strong></span></button>`
 }).join('')}</div>`
}
// Dashboard uses the same dates and completion evidence as the lesson.
function homeView(){return Today.homeView()}
function growthFirst(){return Today.growthFirst()}
function weekDialog(idx){
 const w=weeks()[idx],s=data();
 showModal(`<h2 id="dialog-title">${w.title}</h2><p class="week-desc">${label(idx)} · ${w.en}</p><div class="t-day-list">${Array.from({length:7},(_,j)=>{
  const i=idx*7+j,{d}=dateInfo(i);
  return `<button data-act="t-day" data-idx="${i}" class="${i===current()?'today-row':''}"><i>${s.days[i]?icon('check',19):j+1}</i><span><b>${d.name}</b><small>${d.optional?'周末可选':s.runs[i]?'继续上次学习':primary()?`课本第 ${d.pp.join('、')} 页`:j===4?'动手做作品':w.items[j].en}</small></span>${icon('play',16)}</button>`
 }).join('')}</div><div class="t-actions">${btn('plan','21 周课程表')}${btn('weekSpell','本周拼写','outline-btn','',idx)}</div>`,'term-week')
}
function plan(){
 const w0=Math.floor(current()/7);
 return `<main class="wrap term-wrap"><header class="term-head"><div><h1>一学期的英语</h1><p>${primary()?'四上同步 · Starter 和 10 个单元':'亲子启蒙 · 从指一指到讲故事'} · 每周 5 天，周末可选</p></div>${btn('week','到当前周','outline-btn','',w0)}</header>
  <div class="term-count"><span>已完成 <b>${total()}</b> 次主课</span><div><i style="width:${rate(completed(),105)}%"></i></div></div>
  <div class="week-grid">${weeks().map((w,i)=>`<button class="term-week-card ${w0===i?'is-current':''}" data-act="t-week" data-idx="${i}"><span>${pic(w.cover)}<i>${i+1}</i></span><div><small>${label(i)}</small><h3>${w.title}</h3><p>${w.work}</p><div>${w.days.map((_,k)=>`<i class="${data().days[i*7+k]?'done':''}"></i>`).join('')}<b>${count(i)}/5</b></div></div></button>`).join('')}</div></main>`
}
function portal(origin){
 const idx=Math.floor(current()/7),w=weeks()[idx],s=origin==='spell',drill=data().runs.drill;
 return `<div class="term-portal"><span>${icon(s?'spell':'book',21)}<b>${s?'学期拼写':'本学期'}</b> <span>第 ${idx+1} 周 · ${w.title}</span></span><div>${drill?btn('resume','继续上次'):''}${s?btn('weekSpell','练本周','outline-btn','',idx):''}${btn('shelf','选词','outline-btn','',idx)}</div></div>`
}
function shelf(){
 const idx=shelfWeek<0?Math.floor(current()/7):shelfWeek;
 let entries=idx<21?weeks()[idx].items:idx===21?J.list().filter(v=>data().mem[v.id]?.weak):J.list();
 return `<main class="wrap term-wrap"><header class="term-head"><div><h1>学期词库</h1><p>点开词卡听例句，也可以单独练拼写。</p></div>${btn('review','穿插复习','outline-btn')}</header>
 ${primary()?Studio.entry(idx>0&&idx<=20?Math.ceil(idx/2):1):''}
 <div class="term-tools"><select aria-label="选择学期周次" id="term-select">${weeks().map((w,n)=>`<option value="${n}" ${n===idx?'selected':''}>第 ${n+1} 周 · ${w.title}</option>`).join('')}<option value="21" ${idx===21?'selected':''}>还要练一练</option><option value="22" ${idx===22?'selected':''}>全部 84 项</option></select>${idx<21?btn('weekSpell','拼这四个','outline-btn','',idx):''}${btn('shelf','看易错词','text-btn','',21)}<button class="text-btn" data-act="book">经典六课词库</button></div>
 <div class="term-tiles">${entries.map(wordTile).join('')}</div>${entries.length?'':'<p class="week-desc">目前没有易错词。可以从上方选一周来练习。</p>'}</main>`
}
function wordCard(id){
 const v=word(id);
 showModal(`<div class="study-figure tone${v.slot}">${art(v)}</div><h2 id="dialog-title">${v.en} ${hear('say'+id,22,'',v.en)}</h2><p class="week-desc">${v.zh}　${ipaOf(v.clean)}</p>${partRow(v.clean)}
 <div class="two-lines">${v.sent.map((s,n)=>`<div><strong lang="en">${s}</strong>${hear('say'+id+'s'+n,18,'','第 '+(n+1)+' 个例句')}</div>`).join('')}</div>
 <div class="t-actions">${btn('day','去第 '+(v.week+1)+' 周','text-btn','',v.week*7+v.slot)}${btn('single','拼一拼','primary',id)}</div>`,'term-card')
}
const fmt=ts=>new Date(ts).toLocaleDateString('zh-CN',{month:'numeric',day:'numeric'});
function stats(){
 const s=data(),all=Object.keys(s.mem),delayed=s.log.filter(e=>e.cold&&e.gap>=7);
 return {attempted:all.length,recovered:all.filter(id=>s.mem[id].recovered&&!s.mem[id].weak),retained:all.filter(id=>s.mem[id].retained),apply:all.filter(id=>s.mem[id].used&&!s.mem[id].weak),weak:all.filter(k=>s.mem[k].weak),delayed,works:Object.values(s.days).filter(item=>item.real&&item.real!=='later')}
}
function summary(){
 const a=stats(),s=data();
 return `<section class="term-summary"><div><p class="overline">${pathLabels[route]} · ${J.mastered().length} 周完成</p><h2>过几天，还会用吗？</h2>${a.attempted||completed()?`<div class="term-numbers">${[[total(),'主课'],[a.attempted,'已练表达'],[a.apply.length,'隔天换题答对'],[a.retained.length,'间隔 7 天答对']].map(([num,k])=>`<span><b>${num}</b>${k}</span>`).join('')}</div>`:`<p class="empty-proof">先在今天的课里独立答对一次。明天同一个词会换个问法，看看你能不能再用上它。</p>`}
  <details class="year-drawer"><summary>打开 21 周学习日历</summary><div class="progress-garden">${weeks().map((w,i)=>`<button data-act="t-week" data-idx="${i}" aria-label="第 ${i+1} 周完成 ${count(i)} 天" style="--fill:${count(i)*20}%" class="${count(i)===5?'grew':''}">${count(i)===5?icon('star',14):i+1}</button>`).join('')}</div></details>
  <p>${!a.attempted?'':a.recovered.length?`一开始需要帮助，隔天换题答对了 ${a.recovered.slice(-4).map(id=>word(id).en).join('、')}。`:'隔天换题要在至少 24 小时后第一次就答对，且没用提示。学期数据和下方的小岛拓展分开记录。'}</p>
  ${oldAndNew()}<div class="t-actions">${btn('adult','查看练习详情')}${J.mastered().length?btn('festival','我的学期展','outline-btn'):''}${a.attempted?btn('review','穿插复习','outline-btn'):''}</div></div></section>`
}
const recordKind={gap:'补全新句',find:'听句选图',meaning:'听音选义',type:'拼写',isle:'小岛听辨'};
function kindName(ev){
 if(ev.selfRead)return ev.kind==='find'?(ev.line==null?'读词选图':'读句选图'):ev.kind==='meaning'?'读词选义':'自读练习';
 return ev.kind==='find'&&ev.line==null?'听词选图':recordKind[ev.kind]
}
function evidence(ev){
 const v=word(ev.id);
 return `<div class="evidence"><time>${fmt(ev.at)}</time><span><b>${v.en}</b><small>${ev.gap?'相隔 '+ev.gap+' 天 · ':''}${kindName(ev)}${ev.line!=null&&ev.kind!=='meaning'?' · '+v.sent[ev.line]:''}</small></span><em class="${ev.ok?'okay':''}">${!ev.ok?'提示或重试':ev.proof?'一周后答对':ev.cold?'换题答对':'一次答对'}</em></div>`
}
function oldAndNew(){
 const s=data();
 const proof=s.log.slice().reverse().filter(e=>e.ok&&e.cold&&!s.mem[e.id].weak).sort((a,b)=>(Number(b.renewed)*2+Number(b.proof))-(Number(a.renewed)*2+Number(a.proof)))[0];
 if(!proof)return '';
 const prev=s.log.slice(0,s.log.indexOf(proof)).reverse().filter(e=>e.id===proof.id);
 if(!prev.length)return '';
 const earlier=(proof.renewed?prev.find(e=>!e.ok):null)||prev[0];
 const v=word(proof.id);
 const sample=(e,msg)=>`<div><span>${fmt(e.at)} · ${msg}</span><b>${e.line!=null&&e.kind!=='meaning'?v.sent[e.line]:v.en}</b>${hear('say'+e.id+(e.line!=null&&e.kind!=='meaning'?'s'+e.line:''),20)}</div>`;
 return `<div class="compare-term"><p class="overline">再看一次 · ${v.en} · 距前次练习 ${proof.gap} 天</p><div>${sample(earlier,earlier.ok?'上一次练习':'当时需要提示或重试')}${sample(proof,recordKind[proof.kind]+'，一次答对')}</div></div>`
}
const preview={primary:-1,little:-1};
function previewPicker(w,i){
 return `<div class="term-tools lesson-picker">
 <select id="pick-week" aria-label="预览周次">${weeks().map(x=>`<option value="${x.index}" ${w.index===x.index?'selected':''}>第 ${x.index+1} 周 · ${x.title}</option>`).join('')}</select>
 <select id="pick-day" aria-label="预览任务">${tags.map((s,n)=>`<option value="${n}" ${n===i%7?'selected':''}>${s} · ${J.dInfo(w.index*7+n).name}</option>`).join('')}</select>
 ${btn('previewNow','回到学生进度','text-btn')}</div>`
}
function teachingAudio(i,d){
 const p=primary();
 return `<div class="prepare-audio">${p&&d.clip?`<p><strong>听前问题</strong>　${d.quiz[0]}</p>
 <audio controls preload="metadata" aria-label="预听课本原声" src="${audioURL('tb'+d.clip)}"></audio><details><summary>核对参考答案</summary><p>${d.quiz[1]}</p></details>`:' '}
 <div class="teacher-example">${play(dateInfo(i).demo,'听示范')}<span>${d.model}</span></div>
 ${p&&i%7===4?`<details><summary>本周阅读 · ${blueBook[Math.floor(i/7)][0]}</summary><p>${blueBook[Math.floor(i/7)][1]}</p>${play('blueP'+Math.floor(i/7),'听故事')}<p>${blueBook[Math.floor(i/7)][2]}</p></details>`:''}</div>`
}
function festivalMemory(rows){
 const all=J.mastered(),first=all[0].index*7+4,last=all.at(-1).index*7+4;
 if(first===last)return oldAndNew();
 return `<section class="then-now"><h2>从第一个作品走到今天</h2>
 <div class="timeline-works">${[first,last].map(n=>{
   const {w,d,demo}=dateInfo(n),r=data().days[n];
   return `<article><small>第 ${w.index+1} 周 · ${w.work}</small><strong>${escapeText(r.note||d.model)}</strong><p>${r.note?'自己留下的一句话':'任务示范句'}</p>${play(demo,'听当时的示范')}</article>`
 }).join('')}</div>${oldAndNew()}</section>`
}
function adults(){
 const a=stats(),s=data(),teaching=panel==='teach';
 const choice=teaching&&preview[route]>=0?preview[route]:Today.usefulTask().i
 const info=dateInfo(choice),{w,d,i}=info,script=TalkTogether.script(info);
 const due=J.openDue(),needs=[...new Set([...a.weak,...due])];
 const recent=Object.values(s.days).filter(r=>r.reply).sort((a,b)=>b.at-a.at);
 const choices=[...new Set([...needs,...recent.map(r=>r.reply.target),...s.log.slice().reverse().map(e=>e.id),...w.items.map(v=>v.id)])];
 const id=choices.includes(pickIdx)?pickIdx:teaching?w.items[Math.min(i%7,3)].id:choices[0];
 const v=word(id),m=s.mem[id],line=(m?.line??0)===0?1:0;
 const ask=primary()?replyCards[id][1]+'。先播放问题，请孩子用英语回答。':'请孩子听后，从两张图中找出对应的东西。';
 const aim=primary()?[`听原声，找出和问题有关的一句话。`, `合书替换一个人物、地点或时间，再说一次。`,`把昨天卡住的表达放进本周任务，独立试一次。`]:['先听英语，再独立指向图片。','模仿一个动作，轮流下指令。','放下屏幕，在家里把听过的词用一次。'];
 const wins=a.delayed.filter(e=>e.ok).length;
 const challenge=escapeText(script.tryNext).replace(/([A-Za-z]+(?: [A-Za-z’'…]+){0,3} …\?)/g,'<span class="together" lang="en">$1</span>');
 return `<main class="wrap adult-area">
  <div class="term-head"><div><h1>家长与老师</h1><p>${escapeText(state.name)} · ${age()} · 第 ${w.index+1} 周 · 仅本机记录</p></div><div class="tab-control">${['home','teach'].map((key,ix)=>`<button data-act="t-panel" data-key="${key}" aria-pressed="${key===panel}">${ix?'备课与观察':'家庭陪练'}</button>`).join('')}</div></div>
  ${teaching?'<p class="view-hint">选周和任务只做预览，孩子的课程进度不变。</p>'+previewPicker(w,i):''}
  <div class="adult-grid">
   <article class="first-guidance"><p class="overline">${teaching?'课堂活动 · '+w.title:'今晚陪练 · 先试 2 分钟'}</p><h2>${d.name}</h2>
   ${teaching?`<p class="observe-target"><b>观察目标</b> ${challenge}</p><p>${d.doit===script.tryNext?'':d.doit}</p>`:`<div class="adult-script">
    <div class="family-opening"><span>你先说</span>${play(script.sound,'听提问')}</div>
    <b lang="en">${script.ask}</b>
    <p><strong>${primary()?'换个条件再试':'等孩子试一试'}</strong>${challenge}</p>
    <details><summary>听听可以怎么答</summary><div class="teacher-example"><span lang="en">${script.model}</span>${play(script.demo,'听示例')}</div></details>
   </div>`}
   ${teaching?`${d.clip?btn('pages','四上 · 第 '+d.pp.join('、')+' 页','text-btn',d.pp.join(',')):''}<div class="teaching-steps">${aim.map((l,n)=>`<p><b>${primary()?[5,7,8][n]:[3,4,5][n]} 分钟</b>${l}</p>`).join('')}</div><p>本周作品 · ${w.work}</p>${teachingAudio(i,d)}`:''}
   <div class="t-actions">${teaching?'':btn('week','调整课程','text-btn','',w.index)}${d.clip&&!teaching?btn('pages',`课本第 ${d.pp.join('、')} 页`,'outline-btn',d.pp.join(',')):''}${btn('day',i===current()?'开始本课':s.days[i]?'回顾这一课':'将本课设为当前并开始','outline-btn','',i)}</div></article>
   <article><label class="obs-label">${teaching?'选择观察词':'陪练内容'}<select id="obs-item">${choices.map(key=>`<option value="${key}" ${key===id?'selected':''}>第 ${word(key).week+1} 周 · ${word(key).zh}</option>`).join('')}</select></label>
   <p class="overline">${teaching?'课堂观察 · 只记在当前学生名下':m?.weak?'这项还需要帮助':m?'合上课本，换一句试试':'第一次陪练'}</p><h2>${primary()?'听问句，自己答':'听音找物'}</h2><p>${ask}</p>
    ${primary()?play('ask'+id,'播放问题'):`<div class="pair-figures">${[v,weeks()[v.week].items[(v.slot+1)%4]].sort((a,b)=>a.id.localeCompare(b.id)).map(x=>`<span>${art(x)}</span>`).join('')}</div>${play('say'+id+'s'+line,'播放问题')}`}
    <details><summary>讲完再揭晓</summary><p>${primary()?replyCards[id][2]:v.sent[line]}</p>${play(primary()?'tell'+id:'say'+id+'s'+line,'听示范')}</details>
    <p class="small">观察一次实际表达。记录与程序答题分开，随时可改。</p>
    <div class="observe-choices">${['自己说出','跟着提示说','下次再试'].map((txt,j)=>`<button data-act="t-observe" data-key="${id}" data-idx="${j}" aria-pressed="${s.observations[id]?.value===j}">${txt}</button>`).join('')}</div></article>
   ${primary()?'<article class="wide studio-report-row">'+Studio.report(w.unit)+'</article>':''}
   <article class="wide"><div class="term-head"><h2>主课的隔周复习</h2>${btn('print','打印本页','outline-btn')}</div><p>${a.delayed.length?`有 ${a.delayed.length} 次练习满足条件，其中 ${wins} 次首次答对。`:'主课还没有相隔满 7 天的换题记录。'} 同一项距上次练习满 7 天，题目换了语境，才计入。${primary()?'补句和拼写分别标记。':'听懂选图与自己开口分开看。'}</p>
   <div class="metric-cards">${[[completed(),'完成主课'],[a.works.length,'自报做过生活任务'],[a.weak.length,'有过困难，待再试'],[a.recovered.length,'提示后隔天换题答对']].map(x=>`<div><strong>${x[0]}</strong>${x[1]}</div>`).join('')}</div>
   ${oldAndNew()}${primary()&&Object.values(s.days).some(r=>r.chapter!=null)?`<h3>蓝皮书的故事</h3><p>读完 ${Object.values(s.days).filter(r=>r.chapter!=null).length} 章，其中 ${Object.values(s.days).filter(r=>r.chapter).length} 章在最近一次阅读时首次答对。可自行选择听读。</p>`:''}
   <h3>近期练习</h3>${s.log.length?s.log.slice(-8).reverse().map(evidence).join(''):'<p>练过第一题，这里就有具体记录。</p>'}
   ${needs.length?`<h3>优先带进下次练习</h3><div class="needed">${needs.slice(0,12).map(id=>btn('word',word(id).en+' · '+(s.mem[id].weak?'再试':fmt(s.mem[id].due)),'outline-btn',id)).join('')}</div>`:''}
   <div class="t-actions">${btn('plan','查看 21 周')}${s.log.length?btn('review','练一组','outline-btn'):''}${btn('export','导出学习记录','outline-btn')}</div></article>
   <article class="wide"><h2>趣味小岛 · 应用情况</h2>${Shore.ledger(true)}<p class="small">小岛上的独立应用和课内学习分开记录。用提示或答错的词会在之后的小岛里再出现。</p></article>
   <article class="wide"><h2>作品与观察</h2>
    ${recent.length?`<h3>生活接话 · 孩子自报</h3>${recent.slice(0,3).map(r=>`<div class="evidence"><time>${fmt(r.at)}</time><span><b>${word(r.reply.target).en}</b><small>${replyCards[r.reply.target][0]}</small></span><em class="${r.reply.outcome==='self'?'okay':''}">${({self:'自己回答',help:'看过示范',later:'下次再试'})[r.reply.outcome]}</em></div>`).join('')}`:''}
    <h3>成人观察</h3>
    ${Object.keys(s.observations).length?'':'<p>在上方记录一次孩子的实际表现。</p>'}
    ${Object.entries(s.observations).map(([id,o])=>`<p>${fmt(o.at)} · ${word(id).en} · ${['自己说出','跟着提示说','下次再试'][o.value]}</p>`).join('')}
    <h3>课后实践</h3><p class="small">点任务名称，重听示范或补记一次离屏实践。</p>
    ${Object.values(s.days).filter(x=>x.real||x.note).sort((a,b)=>b.at-a.at).map((x,n)=>`${n===6?'<details><summary>更早的任务</summary>':''}<div class="evidence"><time>${fmt(x.at)}</time><span>${btn('workDetail',J.dInfo(x.i).name,'text-btn','',x.i)}<small>${escapeText(x.note||J.dInfo(x.i).doit)}</small></span><em>${({self:'自报完成',help:'一起完成',later:'留待实践'})[x.real]||'已记录'}</em></div>`).join('')||'<p>可以口头完成，也可以留下作品中的一句话。这里不保存录音，也不自动给口语打分。</p>'}${Object.keys(s.days).length>6?'</details>':''}</article>
  </div></main>`
}
function reader(list,n=0){
 const pages=String(list).split(',').map(Number),p=pages[n];
 showModal(`<h2 id="dialog-title">四上 · 第 ${p} 页</h2><div class="page-controls">${pages.map((v,k)=>btn('pages','第 '+v+' 页',k===n?'active':'',list,k)).join('')}${btn('zoom','放大')}</div>
 <div class="reader-pane">${pic('text'+p,'','课本第 '+p+' 页')}</div>`,'reader-panel');
 modal.scrollTop=0
}
function exportRecords(){
 const columns=['日期','路线','学习周','第几天','词条','具体练习','题型','距前次天数','首次答对','间隔7天换题答对','家长或老师观察','生活实践','孩子写的内容','接话自报','练习方式','距前次已满24小时且换题答对'];
 const cells=[columns];
 for(const ev of data().log){
  const v=word(ev.id);
  cells.push([new Date(ev.at).toLocaleString('zh-CN'),pathLabels[route],Math.floor(ev.i/7)+1,ev.i%7+1,v.en,ev.line==null||ev.kind==='meaning'?'':v.sent[ev.line],kindName(ev),ev.gap,ev.ok?'是':'否',ev.ok&&ev.cold&&ev.gap>=7?'是':'否','','','','',ev.selfRead?'自读':['gap','type'].includes(ev.kind)?'文字':'听音',ev.cold&&ev.ok?'是':'否'])
 }
 for(const item of Object.values(data().days))cells.push([new Date(item.at).toLocaleString('zh-CN'),pathLabels[route],Math.floor(item.i/7)+1,item.i%7+1,'',J.dInfo(item.i).name,'生活任务','','','','',({self:'自己完成',help:'一起完成',later:'待实践'})[item.real],item.note]);
 for(const item of Object.values(data().days)){
  if(!item.reply)continue;
  const {target,outcome}=item.reply;
  cells.push([new Date(item.at).toLocaleString('zh-CN'),pathLabels[route],Math.floor(item.i/7)+1,item.i%7+1,word(target).en,replyCards[target][0],'生活接话','','','','','','',({self:'自己回答',help:'看过示范',later:'下次再试'})[outcome]]);
 }
 for(const [id,o] of Object.entries(data().observations))cells.push([new Date(o.at).toLocaleString('zh-CN'),pathLabels[route],word(id).week+1,'',word(id).en,'','观察','','','',['自己说出','跟着提示说','下次再试'][o.value]]);
 if(primary()&&state.studio){
  const s=state.studio;
  for(const [id,m] of Object.entries(s.mem)){
   const t=StudioData.terms[id];if(!t)continue;
   const push=(at,detail,title,gap='',changed='')=>cells.push([at?new Date(at).toLocaleString('zh-CN'):'',pathLabels[route],2*t.u+2,'',t.en,detail,title,gap,'',changed,'','','','','文字'])
   const usage=m.useEvidence,spelling=m.spellEvidence
   if(m.use){
     const source=m.useIsland??(!m.usageMiss&&m.lastIsland)
     const proof=usage?.at===m.use
     push(m.use,Studio.exampleOf(id,source).line,m.usageMiss?'单元用法上次答对，待再练':proof?'单元用法隔周换句答对':'单元用法已完成',proof?usage.gap:'',proof?'是':'')
     if(usage&&!proof)push(usage.at,Studio.exampleOf(id,usage.island).line,'单元用法隔周换句答对',usage.gap,'是')
   }else if(m.usageMiss)push(null,'需要再练','单元用法待独立完成')
   const noted=spelling&&spelling.at===m.spell
   push(m.spell,m.assistedAfter?'需要再练':m.recovered?'曾用提示，后独立完成':'',!m.spell?'尚待独立拼写':noted?'隔周独立拼对':'独立拼对',noted?spelling.gap:'')
   if(spelling&&!noted)push(spelling.at,'','隔周独立拼对',spelling.gap)
  }
  for(const [key,r]of Object.entries(s.lines)){
   const [b,i]=key.split('-').map(Number),book=StudioData.books[b];
   cells.push([new Date(r.at).toLocaleString('zh-CN'),pathLabels[route],b+2,'',book.title,book.lines[i][2],r.mode==='record'?'回听后复原':'自报跟读后复原'])
  }
  for(const [key,at]of Object.entries(s.q)){
   const [b,i]=key.split('-').map(Number),book=StudioData.books[b];
   cells.push([new Date(at).toLocaleString('zh-CN'),pathLabels[route],b+2,'',book.title,book.quiz[i][0],'理解题已完成'])
  }
 }
 for(const {e,v,gap,detail,title} of Shore.practiceRows()){
  const week=primary()?v.u*2+2:v.week+1;
  cells.push([new Date(e.at).toLocaleString('zh-CN'),pathLabels[route],week,'',v.en,detail,title,gap,e.selfRead&&!e.help?'自读':e.ok?'是':'否',e.delayed&&gap>=7?'是':'否','','','','',e.selfRead?'自读':primary()?'文字':'听音',e.delayed?'是':'否'])
 }
 const csv=cells.map(row=>columns.map((_,col)=>row[col]).map(s=>'"'+String(s??'').replace(/^\s*(?=[=+\-@])/,"'").replaceAll('"','""')+'"').join(',')).join('\r\n');
 const link=document.createElement('a');
 link.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));link.download='小喵英语-'+pathLabels[route]+'-学习记录.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),10000)
}
function festival(){
 const done=J.mastered(),size=7,groups=Math.ceil(done.length/size);
 stageIndex=Math.min(stageIndex,Math.max(0,groups-1));
 const rows=done.slice(stageIndex*size,stageIndex*size+size),ensemble=rows.map(w=>'W'+w.index),labels=Object.fromEntries(rows.map((w,j)=>[ensemble[j],'Week '+(w.index+1)]));
 const destination=ensemble.at(-1);
 root.innerHTML=`<main class="cosmos collection term-show"><div class="stars"></div><section class="win-top">${btn('leave',icon('home',19)+'首页')}${btn('adult','学习详情')}</section>
  <section class="show-title"><small>${icon('spark',18)}我的 ${done.length} 周 · ${completed()} 次主课</small><h1>${escapeText(state.name)}的英语展</h1><p>${done.length===21?'从第一句话到最后一场演出，点一本书，听当时的示范。':'每完成一周，新的一本书就会亮起来。'}</p></section>
  <div class="galaxies">${Array.from({length:groups},(_,i)=>`<button data-act="t-stage" data-idx="${i}" aria-pressed="${i===stageIndex}">第 ${i+1} 组</button>`).join('')}</div>
  <div id="orbit"></div><div id="show-work"></div><div class="exhibit-tail">${festivalMemory(rows)}</div><canvas id="fire" aria-hidden="true"></canvas></main>`;
 scene=World.make(q('#orbit'),{theater:true,win:true,ensemble,labels,active:destination,quiet:state.quiet||reduced.matches,select:k=>stageSpot(k)});
 stageSpot(destination,false);
 if(!reduced.matches&&!state.quiet)fireworks();
 chime('finish')
}
function stageSpot(k,read=true){
 const i=+k.slice(1),x=i*7+4,{demo,w,d}=dateInfo(x),r=data().days[x];
 festivalWeek=i;scene.spot(k);
 q('#show-work').innerHTML=`<section class="show-line"><div class="sentence"><span>第 ${i+1} 周 · ${w.work}</span><strong>${escapeText(r.note||d.model)}</strong><span>${r.note?'这是我留下的作品 · 喇叭播放示范':'本周示范句 · 试试换成自己的话'}</span></div>${hear(demo,21)}${J.mastered().length>1?btn('turn',i===J.mastered().at(-1).index?'翻回第一本':'翻到下一本','primary'):btn('plan','看看下一周','primary')}</section>`;
 if(read)speak(demo)
}
function renderPage(){
 const pages={home:['学习首页',homeView],calendar:['学期课程',plan],shelf:['学期词库',shelf],adults:['家长与老师',adults],islands:['趣味小岛',home]};
 if(page==='festival'&&!J.mastered().length)page='home';
 if(page==='daily'){document.title='小喵英语 · 今日学习';Lesson.draw();return true}
 if(page==='result'){document.title='小喵英语 · 今日成果';Lesson.reward();return true}
 if(page==='festival'){document.title='小喵英语 · 学期展';festival();return true}
 if(pages[page]){
  const [title,fn]=pages[page];document.title='小喵英语 · '+title;root.innerHTML=nav()+fn();return true
 }
 return false
}
function action(a,k,i,b){
 const s=data();
 switch(a){
   case 'plan':go('calendar');break;
   case 'week':weekDialog(i);break;
   case 'day':
     if(s.runs[s.cursor]&&s.cursor!==i){
       const prev=s.cursor;
       showModal(`<h2 id="dialog-title">要换一课吗？</h2><p>「${J.dInfo(prev).name}」还没完成。换课后可以从课表找回来。</p><div class="t-actions">${btn('begin','接着上次学','primary','',prev)}${btn('switchDay','去「'+J.dInfo(i).name+'」','outline-btn','',i)}</div>`);
       return
     }
     s.cursor=i;persist();Lesson.start(i);break;
   case 'switchDay':s.cursor=i;persist();Lesson.start(i);break;
   case 'proof':Lesson.proof(i);break;
   case 'begin':Lesson.start(i);break;
   case 'adult':go('adults');break;
   case 'islands':Shore.open();break;
   case 'leave':go('home');break;
   case 'shelf':shelfWeek=i;go('shelf');break;
   case 'previewNow':pickIdx='';preview[route]=-1;render();break;
   case 'panel':pickIdx='';panel=k;render();break;
   case 'amend':{
     const r=s.days[i];if(!r)break;
     r.real=k;r.note=q('#day-note',modal).value.trim();r.updatedAt=Date.now();
     persist();render();note('已保存这次实践');break
   }
   case 'observe':s.observations[k]={value:i,at:Date.now()};persist();render();note('已记入人工观察');break;
   case 'export':exportRecords();break;
   case 'print':window.print();break;
   case 'zoom':b.textContent=q('.reader-pane').classList.toggle('magnified')?'缩小':'放大';break;
   case 'pages':reader(k,Math.max(0,i||0));break;
   case 'word':wordCard(k);break;
   case 'weekSpell':Lesson.start(i*7,'spell');break;
   case 'single':Lesson.start(word(k).week*7+word(k).slot,'single',k);break;
   case 'review':Lesson.start(s.cursor,'review');break;
   case 'resume':Lesson.resume();break;
   case 'festival':stageIndex=Math.max(0,Math.ceil(J.mastered().length/7)-1);go('festival');break;
   case 'stage':stageIndex=i;go('festival');break;
   case 'showBook':stageSpot(k);break;
   case 'turn':{
     const list=J.mastered(),idx=(list.findIndex(w=>w.index===festivalWeek)+1)%list.length;
     if(Math.floor(idx/7)!==stageIndex){stageIndex=Math.floor(idx/7);go('festival')}
     stageSpot('W'+list[idx].index);break
   }
   default:Lesson.act(a,k,i,b)
 }
}
document.addEventListener('change',e=>{if(e.target.id==='pick-week'||e.target.id==='pick-day'){
   pickIdx='';preview[route]=Number(q('#pick-week').value)*7+(e.target.id==='pick-week'?0:Number(q('#pick-day').value));render()
 }if(e.target.id==='obs-item'){pickIdx=e.target.value;render()}if(e.target.id==='term-select'){shelfWeek=Number(e.target.value);render()}});
return {renderPage,action,summary,portal,art,btn,play,slow,label,tags,stats,wordTile,count,weekLine,growthFirst}
})();

