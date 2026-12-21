'use strict';
function nav(){
 const navItems=[['home','home','今天','今日学习'],['sh-open','isle','小岛','趣味小岛'],[route==='primary'?'st-words':'spell','spell','拼写','拼写乐园'],['t-shelf','book','单词本','单词本'],['chart','chart','成长','成长记录']];
 const selection=({home:0,calendar:0,shore:1,islands:1,spell:2,studio:Studio.onWords()?2:undefined,shelf:3,book:3,chart:4})[page];
 return `<header class="mast"><div class="mast-in wrap">
   <div class="mast-title"><button class="mast-brand" aria-label="小喵英语" data-act="home">${pic('face')}<span>小喵英语</span></button>
   <button class="profile-switch" data-act="profiles" aria-haspopup="dialog" aria-label="切换路线，当前${pathLabels[route]}">${pathLabels[route]}${icon('down',18)}</button></div>
   <div class="main-links" role="navigation" aria-label="主要页面">${navItems.map(([a,ic,name,full],n)=>`<button data-act="${a}" aria-label="${full}" ${n===selection?'aria-current="page"':''} data-idx="-1">${icon(ic,25)}<span>${name}</span><b>${full}</b></button>`).join('')}</div>
   <div class="mast-actions"><button data-act="t-adult" ${page==='adults'?'aria-current="page"':''} class="for-family" aria-label="家长 / 老师">${icon('family',21)}<span>家长<span> / 老师</span></span></button>
   <button class="round mast-sound" aria-label="奖励音效" data-act="sound" aria-pressed="${state.sound}" title="${state.sound?'关闭':'开启'}奖励音效">${icon(state.sound?'speaker':'mute',21)}</button>
   ${moreSettings}<button class="mast-profile" data-act="profile" aria-label="个人资料" title="${escapeText(state.name)}">${pic(state.avatar)}</button></div>
 </div></header>`
}
function profilesDialog(){
 showModal(`<h2 id="dialog-title">谁来学英语？</h2><p class="muted">两条路线各有自己的学习记录。</p><div class="switch-list">
 ${Object.entries(pathLabels).map(([id,label])=>`<button class="path-option" data-act="route" data-key="${id}" aria-pressed="${route===id}" aria-label="${label}">${pic(profiles[id].avatar)}<span><b>${label}</b><small>${id==='little'?'听音找图 · 每天 10–15 分钟':'四上同步 · 每天 15–25 分钟'}</small></span>${icon(route===id?'check':'next',24)}</button>`).join('')}</div>
 <div class="t-actions"><button class="text-btn" data-act="profile">改头像与昵称</button><button class="outline-btn" data-act="t-adult">家长与老师</button></div>`,'profiles-modal')
}
const Today=(()=>{
const J=Journey,{data,current,dateInfo,primary,completed,word}=J;
const count=(...args)=>Term.count(...args);
const weekLine=(...args)=>Term.weekLine(...args);
const btn=(...args)=>Term.btn(...args);
const wordTile=(...args)=>Term.wordTile(...args);
const play=(...args)=>Term.play(...args);
const fmt=ts=>new Date(ts).toLocaleDateString('zh-CN',{month:'numeric',day:'numeric'});
function usefulTask(){
 const s=data(),last=s.last?.mode==='lesson'?s.last:s.days[s.lessonReplay?.i];
 const today=!!last&&new Date(last.at).toDateString()===new Date().toDateString()&&!s.runs[current()];
 return {i:today?last.i:current(),today}
}
function homeView(){
 const s=data(),{i,today}=usefulTask(),{w,j,d,hrs}=dateInfo(i),r=s.runs[i],finished=completed()===105&&!r;
 const ahead=r?.tasks.filter(t=>t.done||t.p?.done).length??0,tag=primary()?w.unit?`Unit ${w.unit}`:'Starter':'亲子启蒙';
 const due=J.openDue().length,st=primary()?Studio.pending():null,sh=Shore.pending(),unit=primary()?Math.max(0,w.unit-1):w.index;
 const quote=d.model.match(/[^.?!]+[.?!]?/)?.[0]||w.en;
 const dayName=finished?'学期成果展':d.name;
 const active=today||finished;
 const fine=finished?'My English Show':quote;
 const mainLabel=finished?'去看学期展':today?'看看今天的成果':r?'继续学习':s.days[i]?'再练一次':'开始学习';
 const clue=r?.tasks[r.pos];
 const after=primary()&&w.unit?Studio.todayLink(w,i):'';
 return `<main class="wrap term-home start-page">
 <section class="lesson-book">
  <div class="today-illustration cover-${w.cover} ${active?'day-over':''}">
    ${pic(w.cover,'hero-print')}
    <div class="story-copy">
      <div class="story-meta"><span class="ribbon">${finished?'21 周完成':today?'今天完成啦':`第 ${w.index+1} 周 · ${j<5?'第 '+(j+1)+' 天':'周末'}`}</span><span>${icon('clock',18)}${hrs} 分钟</span></div>
      <h1 class="${dayName.length>=7?'long-title':''}">${dayName}</h1>
      <p class="hero-saying ${fine.length>32?'smaller':''}" lang="en">${fine}</p>
      ${r?`<p class="tiny-place"><span>已完成 ${ahead}/${r.tasks.length}</span><b>${clue?.title||'接着练'}</b></p>`:''}
      ${btn(finished?'festival':today?'proof':'begin',mainLabel+icon('right',24),'primary do-now','',i)}
    </div>
  </div>
  <aside class="my-week">
    <div><div><small>${tag} · 第 ${w.index+1} 周</small><h2>${w.title}</h2></div>${btn('plan',icon('open',20)+'课表','view-calendar')}</div>
    ${weekLine(w)}
    <div class="week-stamp"><span>${icon('flag',18)}${w.work}</span><b>${count(w.index)} / 5</b></div>
  </aside>
 </section>
 ${active&&!finished?`<div class="hold"><span>${icon('leaf',22)}今天的一课已经完成，可以休息了。</span>${btn('begin','下一课 · '+J.dInfo(current()).name,'text-btn','',current())}</div>`:''}
 ${(due||s.runs.drill||st||sh)?`<section class="resumes" aria-label="继续其他练习">
    <h2>接着上次</h2><div>${st?Studio.resumeLink():''}
    ${sh?`<button data-act="sh-begin" data-key="${sh.k}">${icon('isle',20)}${sh.name} · 第 ${sh.pos} 步</button>`:''}
    ${s.runs.drill?btn('resume','继续上次的词句练习'):due?btn('review',icon('repeat',20)+'复习 '+due+' 个旧词'):''}</div></section>`:''}
 <div class="practice-rows">
   <section class="home-words"><div class="line-title"><h2>${icon('book',26)}这周的词</h2>${btn('shelf','打开词库'+icon('next',17),'text-btn','',w.index)}</div>
    <div class="home-words-grid">${w.items.map(wordTile).join('')}</div>
   </section>
   <section class="side-shelf"><div class="line-title"><h2>${icon('bag',26)}练习口袋</h2></div>
     <div class="pocket-list">
      ${primary()?after||`<button data-act="st-map" data-key="${unit}" class="pocket-row">${icon('headphones',36)}<span><b>四上原声跟读</b><small>选学 · 从 Unit 1 开始</small></span>${icon('next',22)}</button>`:''}
      <button data-act="sh-open" data-key="${unit}" class="pocket-row">${icon('isle',36)}<span><b>趣味小岛</b><small>${primary()?Shore.unitName(unit)+' · 情境挑战':'听音找物 · '+w.work}</small></span>${icon('next',22)}</button>
      <button data-act="room" class="pocket-row">${icon('chat',36)}<span><b>发音小屋</b><small>字母、音标和嘴形</small></span>${icon('next',22)}</button>
      ${primary()?'':`<button data-act="t-weekSpell" data-idx="${w.index}" class="pocket-row">${icon('spell',36)}<span><b>试试拼写</b><small>本周的四个词</small></span>${icon('next',22)}</button>`}
    </div>
   </section>
 </div>
 <footer class="st-foot">${volatile?'当前浏览器未能保存进度，请保留本页。':'学习记录保存在这个浏览器里。'}${typeof embedded==='undefined'?'<a href="about.html">使用说明与素材来源</a>':''}</footer>
 </main>`
}
function latestPractice(){
 const choices=[];
 if(primary()){
   for(const [id,m] of Object.entries(state.studio?.mem||{})){
     const v=StudioData.terms[id];
     if(m.spell&&!m.assistedAfter)choices.push({at:m.spell,name:m.spellEvidence?.at===m.spell?'隔了一周，还能拼出来':m.recovered?'从需要提示到自己拼对':'你自己拼对了这个词',text:v.en,sound:'vocab'+id,u:v.u});
     if(m.use&&!m.usageMiss){
       const {line,sound}=Studio.exampleOf(id,m.useIsland??m.lastIsland)
       choices.push({at:m.use,name:m.useEvidence?.at===m.use?'隔周换一句，你还会用':'你会把它放进句子里了',text:line,sound,u:v.u})
     }
   }
   for(const [k,l] of Object.entries(state.studio?.lines||{})){
     const [b,n]=k.split('-').map(Number);
     choices.push({at:l.at,name:'这句原声你已经复原了',text:StudioData.books[b].lines[n][2],u:b>>1})
   }
 }
 const hit=Shore.practiceRows().reverse().find(({e})=>e.ok&&!Shore.db().mem[e.id]?.weak)
 if(hit){
   const {e,v,detail}=hit;
   const key=primary()?(e.alternate?'shoreUse':'shoreLine')+e.id:'say'+e.id+(e.line==null?'':'s'+e.line);
   choices.push({at:e.at,name:e.delayed?'换了个说法，你还会':'在小岛上自己答对了',text:detail,word:false,sound:key,isle:primary()?v.u:v.week})
 }
 return choices.sort((a,b)=>b.at-a.at)[0]
}
function growthFirst(){
 const s=data(),r=s.runs[current()],last=s.last;
 const ok=[...s.log].reverse().find(e=>e.ok&&e.cold&&!s.mem[e.id]?.weak)||[...s.log].reverse().find(e=>e.ok&&!e.selfRead&&!s.mem[e.id]?.weak),weak=J.openDue();
 const currentTask=J.dInfo(current()).name,st=primary()&&Studio.pending(),sh=Shore.pending();
 const e=latestPractice();
 if(e&&!r&&!ok?.proof&&e.at>Math.max(ok?.at||0,st?.at||0,sh?.at||0,last?.at||0)){
   return `<section class="proof-first">${pic('prize')}<div><p class="overline">${e.isle==null?'四上课本':'趣味小岛'} · ${fmt(e.at)}</p>
     <h2>${e.name}</h2><p lang="en">${e.text}</p>${e.sound?play(e.sound,e.word?'听词':'再听一次'):''}</div>
     <div class="t-actions">${e.isle!=null?'<button class="primary" data-act="sh-open" data-key="'+e.isle+'">回到小岛</button>':'<button class="primary" data-act="st-map" data-key="'+e.u+'">回到 Unit '+(e.u+1)+'</button>'}</div></section>`
 }
 return `<section class="proof-first">${pic(ok?'prize':'reader')}<div><p class="overline">${ok?`上次练习 · ${fmt(ok.at)}`:r||st||sh?'接着上次的练习':last?'最近完成的练习':'学完来这里看变化'}</p>
 <h2>${ok?ok.proof?'隔了一周，你还会！':ok.cold?'换了句话，你还会！':'这个词，你自己答对了':r?currentTask:st?st.label:sh?sh.name:last?last.mode==='lesson'?J.dInfo(last.i).name:'词句练习完成了':'第一句，从今天开始'}</h2>
 ${ok?`<p lang="en">${ok.line==null||ok.kind==='meaning'?word(ok.id).en:word(ok.id).sent[ok.line]}</p>${play('say'+ok.id+(ok.line==null||ok.kind==='meaning'?'':'s'+ok.line),'再听一次')}`:r?`<p class="proof-where"><span>上次停在「${r.tasks[r.pos].title}」</span><span>第 ${r.pos+1} / ${r.tasks.length} 步</span></p>`:'<p>今天学一句。隔天换个场景再试，看看自己还会不会。</p>'}
 </div><div class="t-actions">${r?btn('begin','继续学习','primary','',current()):weak.length?btn('review','试试换道题','primary'):st?Studio.resumeLink():sh?`<button class="primary" data-act="sh-begin" data-key="${sh.k}">回到小岛</button>`:last?btn('proof','看看上次的成果','primary'):btn('begin','去学第一句','primary','',current())}</div></section>`
}
return {homeView,growthFirst,usefulTask}
})();
