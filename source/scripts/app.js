'use strict';
const q=(sel,scope=document)=>scope.querySelector(sel), qa=(sel,scope=document)=>[...scope.querySelectorAll(sel)];
const root=q('#app'), modal=q('#modal');
let state,volatile=false;
const defaults=id=>({unit:0,saved:[],runs:{},history:[],avatar:id==='little'?'listen':'reader',name:id==='little'?'小小探险家':'摘星少年',quiet:false,sound:true,slow:false,auto:true,phonemeAuto:false,wideKeys:typeof innerWidth==='number'&&innerWidth<=360,letters:{},spells:{},rounds:{},spellMode:'word',spellUnit:0,spellHistory:[],simpleKeys:id==='little'});
const storagePrefix='miao-english.v2.',profiles={};
let chosenPath='little';
try{
  chosenPath=localStorage.getItem(storagePrefix+'route')==='primary'?'primary':'little';
  for(const id of Object.keys(paths)){
    const persisted=localStorage.getItem(storagePrefix+id)||(id==='little'&&localStorage.getItem('miao-english.v1'));
    profiles[id]=Object.assign(defaults(id),JSON.parse(persisted||'{}'))
  }
}catch{volatile=true}
for(const id of Object.keys(paths))profiles[id]??=defaults(id);
const persist=()=>{try{
  localStorage.setItem(storagePrefix+route,JSON.stringify(state));
  localStorage.setItem(storagePrefix+'route',route)
}catch{volatile=true}};
useCourse(chosenPath);state=profiles[route];
function switchTo(id){
  if(route===id)return;
  if(page==='studio')Studio.suspend?.();
  persist();useCourse(id);state=profiles[id];
  sentenceIndex=0;filter='全部';recap=null;persist();go(['spell','book','chart','adults','calendar','shelf','islands'].includes(page)?page:'home')
}
const mouthURL=id=>typeof embedded!=='undefined'?embedded.mouth[id]:`assets/mouth/${id}.svg`;
function audioURL(name){
  const id=voiceKey(name);
  if(typeof embedded!=='undefined')return embedded.audio[id];
  const wav=['breakfast','school','toys',...Object.keys(baseWords),...Object.keys(baseWords).map(k=>k+'_s')].includes(id);
  return `assets/audio/${id}.${wav?'wav':'mp3'}`
}

let page='home', filter='全部', sentenceIndex=0, scene=null, modalScene=null, wordLoop=[], wordIndex=0, toastTimer;
let reduced=matchMedia('(prefers-reduced-motion: reduce)');
function updateQuiet(){
  document.documentElement.classList.toggle('quiet',state.quiet||reduced.matches)
  scene?.quiet(state.quiet||reduced.matches);modalScene?.quiet(state.quiet||reduced.matches)
}
reduced.addEventListener?.('change',updateQuiet)
const unit=()=>course[state.unit], run=()=>page==='study'&&ClassicBack.preview()||state.runs[state.unit], past=(u=state.unit)=>state.history.filter(v=>v.u===u);
const escapeText=s=>String(s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const pic=(key,cls='',alt='')=>`<img class="${cls}" src="assets/images/${key}.webp" alt="${alt}" draggable="false">`;
const hear=(key,size=24,cls='',label='')=>`<button class="say ${cls}" data-act="play" data-key="${key}" aria-label="播放${key.endsWith('_s')?'例句':key.startsWith('story_')?'这段英语':label||words[key]?.en||'课题'}">${icon('speaker',size)}</button>`;
const saveBtn=(key)=>`<button class="fav" data-act="fav" data-key="${key}" aria-label="收藏 ${words[key].en}" aria-pressed="${state.saved.includes(key)}" title="${state.saved.includes(key)?'取消收藏':'加入收藏'}">${icon('star',23)}</button>`;
const buttonClose=`<button class="round close" data-act="close" aria-label="关闭">${icon('close')}</button>`;
const moreSettings=`<button class="round settings" data-act="settings" title="学习设置" aria-label="学习设置">${icon('settings',24)}</button>`;
function note(str){
  const t=q('#toast');const container=modal.open?modal:document.body;if(t.parentElement!==container)container.append(t);clearTimeout(toastTimer);t.textContent=str;t.classList.add('on');
  toastTimer=setTimeout(()=>t.classList.remove('on'),1950)
}
let player=new Audio(), requestId=0, playingList=false, waiting=null, ac;
function releaseAudio(){
  if(!state.sound||!window.AudioContext)return;
  try{ac??=new AudioContext();if(ac.state==='suspended')ac.resume().catch(()=>{})}catch{}
}
function chime(which='good'){
  if(!state.sound||!ac||ac.state==='closed')return;
  const tones={good:[660,880],start:[523,659,784],finish:[523,659,784,1046,988,1175,1319,1568],tap:[784],save:[784,1047],soft:[392]}[which];
  tones.forEach((f,i)=>{
    const t=ac.currentTime+i*(which==='finish'?.145:.085),o=ac.createOscillator(),g=ac.createGain();
    o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.06,t+.019);g.gain.exponentialRampToValueAtTime(.0001,t+(which==='finish'?.66:.32));
    o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.7)
  })
}
function clearSpeech(){
  requestId++; stopShort();player.pause(); player.onended=null;player.onerror=null;
  clearTimeout(waiting);
  qa('.playing,.sounding').forEach(b=>b.classList.remove('playing','sounding'));
}
function stopAll(){
  clearSpeech();playingList=false;endReel();window.stopStudio?.();
  qa('[data-act="all"]').forEach(b=>{b.innerHTML=icon('playall',20)+'全部播放';b.setAttribute('aria-pressed','false')})
}
function speak(key,opt={}){
  if(!opt.list)stopAll();else clearSpeech();
  const expected=requestId;
  const marks=qa(`[data-key="${key}"][data-act="play"]`);
  if(opt.list)marks.push(...qa(`[data-word="${key}"]`));
  marks.forEach(el=>el.classList.add('playing'));
  const done=()=>{if(expected!==requestId)return;marks.forEach(el=>el.classList.remove('playing'));if(page==='daily'&&!modal.open)Lesson.heard(key);if(page==='study'&&!modal.open)ClassicBack.heard(key);if(page==='shore'&&!modal.open)Shore.heard(key);opt.end?.()};
  const fail=()=>{if(expected!==requestId)return;stopAll();if(page==='daily'&&!modal.open)Lesson.unavailable(key);if(page==='shore'&&!modal.open)Shore.unavailable(key);note('未能播放，点喇叭重试或打开自读模式。')};
  playShort(key,expected,done,()=>{
  player.src=audioURL(key);
  player.playbackRate=opt.slow?.72:(state.slow?.83:1);
  player.preservesPitch=true;player.onended=done; player.onerror=fail; player.play().catch(fail)
  })
}
function playAll(){
  if(playingList){stopAll();return}
  const list=qa('.word-card').map(el=>el.dataset.word);
  if(!list.length)return;
  stopAll();playingList=true;
  qa('[data-act="all"]').forEach(b=>{b.innerHTML=icon('pause',20)+'停止播放';b.setAttribute('aria-pressed','true')})
  let i=0;
  const next=()=>{
    if(i===list.length||!playingList){stopAll();return}
    const card=q(`[data-word="${list[i]}"]`),rect=card.getBoundingClientRect();
    if(rect.bottom>innerHeight||rect.top<0)card.scrollIntoView({block:'center',behavior:state.quiet?'instant':'smooth'})
    speak(list[i++],{list:true,end:()=>{waiting=setTimeout(next,620)}})
  };next()
}
function showModal(html,css=''){
  stopAll();modalScene?.dispose();modalScene=null;
  if(q('#toast',modal))document.body.append(q('#toast',modal));
  modal.className=css;modal.setAttribute('aria-labelledby','dialog-title')
  modal.innerHTML=buttonClose+html;modal.scrollTop=0
  if(!modal.open){modal.showModal();Steps.sync()}
  document.body.classList.add('modal-open');
  scene?.pause(true)
}
function closeModal(){
  if(q('#toast',modal))document.body.append(q('#toast',modal));
  stopAll();if(modal.open)modal.close();modalScene?.dispose();modalScene=null;
  modal.replaceChildren();document.body.classList.remove('modal-open');
  scene?.pause(false);Steps.sync()
}
modal.addEventListener('cancel',e=>{e.preventDefault();closeModal()});
modal.addEventListener('click',e=>{
  const r=modal.getBoundingClientRect();
  if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))closeModal()
});
function settings(){
  const toggle=(id,title,detail)=>`<button data-act="toggle" data-key="${id}" class="setting-row" role="switch" aria-checked="${state[id]}"><span><strong>${title}</strong><small>${detail}</small></span><span class="switch"></span></button>`;
  showModal(`<h2 id="dialog-title">学习设置</h2><div class="opts">
  ${toggle('quiet','减少动态效果','关掉自动旋转、跳动和彩纸，保留手动操作')}
  ${toggle('slow','慢速朗读','单词和例句都读慢一些')}
  ${toggle('auto','自动朗读','进入新题时，自动播放英语')}
  ${toggle('readInstead','自读模式','不方便听声音时看文字做题。记录为自读，不计听辨。')}
  ${toggle('phonemeAuto','拼写时读音','每拼对一组字母，自动读出这个音。')}
  ${toggle('wideKeys','大按键','全键盘按 ABC 顺序排成五行，26 个字母都在。')}
  ${toggle('sound','奖励音效','只控制提示音，不影响英语朗读')}
  </div><p class="muted tiny">${volatile?'浏览器限制了存储，这次进度只能在当前页面保留。':'两条路线分开保存。进度只保存在这个浏览器里。'}</p><details class="credits-note"><summary>关于发音和素材</summary><p>字母、音素、拼读资料和口型图选自 ZuodaoTech 的《一千小时》。原书注明音素录音来自剑桥官网。四上课本原声来自本地配套音频。自编例句、词组、提示和对话使用本地合成语音。点读只播放声音，不录音或评分。</p><p>${typeof embedded==='undefined'?'媒体按需加载，详细出处见首页的使用说明。':'所有学习内容都在本机。详细出处见文件夹内的《课程和资源》。'}</p></details><button class="primary full" data-act="close">完成</button>`)
}
function profile(){
  showModal(`<h2 id="dialog-title">${pathLabels[route]} · 我的头像</h2><div class="avatars">${['listen','reader','face','prize'].map(k=>`<button data-act="avatar" data-key="${k}" aria-label="${({listen:'听音乐',reader:'读书',face:'微笑',prize:'奖杯'})[k]}小喵" aria-pressed="${k===state.avatar}">${pic(k)}</button>`).join('')}</div><label for="nickname">昵称</label><input id="nickname" maxlength="10" autocomplete="off" placeholder="给自己起个昵称" value="${escapeText(state.name)}"><button class="primary full" data-act="saveprofile">保存</button>`)
}
function lessonPicker(){
  showModal(`<h2 id="dialog-title">选择课程</h2><div class="lesson-list">${course.map((l,i)=>`<button class="unit-row ${i===state.unit?'selected':''}" data-act="pick" data-idx="${i}">${pic(l.id)}<span><strong>第 ${i+1} 课　${l.zh}</strong><small>${state.runs[i]?`已完成 ${solved(state.runs[i])} / ${totalSteps(state.runs[i])} 步`:past(i).some(h=>h.built)?'已完成 · 可以复习':l.en}</small></span>${i===state.unit?icon('check'):''}</button>`).join('')}</div>`)
}
// Navigation in daily-home.js
function wordCards(keys){
  return `<div class="cards">${keys.map(key=>{
    const w=words[key];
    return `<article class="word-card tone${w.tone}" data-word="${key}">
    <button class="preview" data-act="word" data-key="${key}" aria-label="查看 ${w.en} 的立体词卡"><span class="object">${pic(key)}</span>
    <span class="word-info"><strong lang="en">${w.en}</strong><span>${w.zh}</span></span></button>
    ${saveBtn(key)}${hear(key,23,'card-sound')}</article>`
  }).join('')}</div>`
}
const listenAll=`<button class="text-btn playall" data-act="all" aria-pressed="false">${icon('playall',20)}全部播放</button>`;
function example(w){
  return `<strong lang="en">${w.sentence.replace(w.en,'<em>'+w.en+'</em>')}</strong><span>${w.cn}</span>`
}
function home(){
  const l=unit(),w=words[l.keys[sentenceIndex]],r=run(),done=past().some(h=>h.built);
  return `<main class="wrap home">
    <button class="text-btn island-title" data-act="home">${icon('undo',18)}回到本学期</button>
    <section class="hero ${l.id}">
      ${pic(l.id,'banner',l.zh+'的小喵')}
      <div class="hero-content">
        <div class="hero-meta"><button data-act="units" class="lesson-tag" title="选择课程">${icon('open',19)}第 ${state.unit+1} 课 ${icon('down',15)}</button><span>${icon('clock',17)}${r?`已完成 ${solved(r)} / ${totalSteps(r)} 步`:done?'已完成':route==='little'?'约 4 分钟':'约 7 分钟'}</span></div>
        <h1>${l.zh}<svg viewBox="0 0 42 40" aria-hidden="true"><path d="m6 18 3-13m8 19L31 9M22 34l14-3" fill="none" stroke="#ffb318" stroke-width="6.5" stroke-linecap="round"/></svg></h1>
        <div class="sub-en" lang="en">${l.en}${hear(l.id,23)}</div>
        <div class="hero-buttons"><button class="primary start" data-act="start">${icon(r||!done?'play':'repeat',23)}${r?r.review?'继续听力':'继续学习':done?'再练一次':'开始学习'}</button><button class="spell-link" aria-label="练拼写" data-act="spellUnit" data-idx="${state.unit}">${icon('spell',23)}练拼写</button></div>
      </div>
    </section>
    <section class="today"><div class="section-head"><h2>今日单词 <span class="num">${l.keys.length}</span></h2>${listenAll}</div>
    ${wordCards(l.keys)}</section>
    <section class="example"><div class="example-cat">${pic('reader')}</div><div class="example-body"><div class="caption">今日句子</div><div class="sentence">${example(w)}</div></div><div class="example-tools">${hear(w.key+'_s',24)}<button class="text-btn" data-act="change">${icon('repeat',18)}换一句</button></div></section>
    <section class="extras"><div class="section-head"><h2>更多课程</h2><small>${pathLabels[route]} · 共 ${course.length} 课</small></div><div class="more-grid">${course.map((item,i)=>i===state.unit?'':`<button data-act="pick" data-idx="${i}" class="more-card">${pic(item.id)}<span>第 ${i+1} 课<strong>${item.zh}</strong><small>${item.en}</small></span></button>`).join('')}</div></section>
  </main>`
}
function card(key){
  wordIndex=wordLoop.indexOf(key);
  const w=words[key];
  showModal(`<div class="word-display tone${w.tone}"><div class="rotator"></div>${saveBtn(key)}<span class="drag-hint">${icon('cube',17)}拖动转一转</span></div>
    <div class="word-body"><div class="flash-word"><h2 id="dialog-title" lang="en">${w.en}</h2> ${hear(key,26)}</div><p>${w.zh}　<span class="ipa-inline">${ipaOf(w.en)}</span></p>${partRow(w.en)}
    <div class="flash-sentence"><div class="sentence">${example(w)}</div>${hear(key+'_s',22)}</div>
    <div class="word-foot"><button data-act="slow" data-key="${key}" class="text-btn">${icon('speaker',20)}慢速听</button><button class="text-btn" data-act="spellOne" data-key="${w.key}">${icon('spell',19)}拼一拼</button>${wordLoop.length>1?`<button class="primary" data-act="another">下一个词</button>`:''}</div></div>`,'word-dialog')
  modalScene=World.make(q('.rotator'),{model:key,quiet:state.quiet||reduced.matches,select:()=>speak(key)});
  if(!modalScene?.webgl)q('.drag-hint').innerHTML=icon('speaker',17)+'点图片听一听'
  if(state.auto)speak(key)
}
function latestScores(u){
  const vals={};
  for(const h of past(u)){Object.assign(vals,h.ear)}
  return vals
}
function reviewKeys(){
  return course.flatMap((l,i)=>{const scores=latestScores(i);return l.keys.filter(k=>scores[k]===false)})
}
function library(){
  const filtered=filter==='收藏'?state.saved:filter==='再练练'?reviewKeys():filter==='全部'?Object.keys(words):course.find(l=>l.label===filter).keys;
  return `<main class="wrap secondary">
    ${Term.portal('book')}<div class="section-head"><h1>小岛单词 <span class="num">${filtered.length}</span></h1>${filtered.length?listenAll:''}</div>
    <div class="filters">${['全部',...course.map(l=>l.label),'收藏','再练练'].map(f=>`<button data-act="filter" data-key="${f}" aria-pressed="${filter===f}">${f==='收藏'?icon('star',18):''}${f}</button>`).join('')}</div>
    ${filtered.length?wordCards(filtered):`<div class="empty">${pic('reader')}<h2>${filter==='收藏'?'把喜欢的词放在这里':'暂时没有需要复习的词'}</h2><p>${filter==='收藏'?'点词卡上的星星，就可以收藏它。':'听音时用过提示或选错的词会出现在这里。'}</p><button class="primary" data-act="${filter==='收藏'?'filter':'home'}" data-key="全部">${filter==='收藏'?'浏览单词':'回到首页'}</button></div>`}
    ${filter==='再练练'&&filtered.length?`<div class="review-line"><p>上次听音时，这些词需要一点帮助。</p><button class="primary" data-act="review" data-idx="${words[filtered[0]].u}">练习${course[words[filtered[0]].u].label}听力</button></div>`:''}
  </main>`
}
function growth(){
  const stats=course.map((l,i)=>latestScores(i)), listenCount=stats.reduce((a,s)=>a+Object.values(s).filter(Boolean).length,0),completed=completeLessons();
  const sentences=new Set(state.history.filter(h=>h.built?.[1]).map(h=>h.target));
  return `<main class="wrap secondary"><h1>成长记录</h1>
  ${Term.growthFirst()}${route==='primary'?Studio.evidence():''}${Term.summary()}
  <h2 class="island-title">趣味小岛 · 我的护照</h2>${Shore.ledger(true)}<details class="past-lessons"><summary>经典小岛 · 六课记录</summary><section class="overview">${pic('prize')}<div><strong>${escapeText(state.name)}</strong><p>${completed?'每座小岛都记得你学过的英语。':'完成第一课，就能点亮第一座小岛。'}</p></div><div class="numbers"><span><b>${completed}</b>完成课程</span><span><b>${listenCount}</b>独立听出</span><span><b>${sentences.size}</b>独立拼句</span></div></section>
  ${spellGrowth()}${completeLessons()>=3?`<button class="theater-ticket" data-act="showtime"><span>${icon('spark',33)}<span>已点亮 ${completed} 座小岛<strong>${completed===course.length?'我的六句英语秀':'我的星空剧场'}</strong></span></span><b>${icon('play',19)}进入剧场</b></button>`:''}
  <div class="section-head"><h2>经典六课</h2></div>
  <div class="records">${course.map((l,i)=>{
    const rounds=past(i),last=rounds.at(-1),r=state.runs[i],real=rounds.filter(a=>a.built).at(-1);
    return `<article>${pic(l.id,'record-img')}<div><h3>${l.scene}</h3><p>${last?`听音独立答对 ${Object.values(last.ear).filter(Boolean).length} / 4`:(r?`已完成 ${solved(r)} / ${totalSteps(r)} 步`:'完成「'+l.zh+'」后点亮')}</p>
    ${last?`<div class="chips">${l.keys.map(k=>`<button data-act="play" data-key="${k}" class="${stats[i][k]?'ok':''}">${stats[i][k]?icon('check',14):icon('speaker',14)}${words[k].en}</button>`).join('')}</div><div class="metrix">${real?`换词拼句 · ${real.built[1]?'独立完成':'跟着提示完成'}${real.story?.length?`<br>${route==='little'?'听故事':'读短文'}和接话 · 独立完成 ${real.story.filter(Boolean).length} / 2`:``}${real.typing?.length?`<br>拼写 · 无提示拼对 ${real.typing.filter(Boolean).length} / 2`:``}`:''}</div>`:''}
    <div class="record-actions">${last?`<button class="primary" data-act="visit" data-idx="${i}">回到小岛</button><button data-act="review" data-idx="${i}" class="text-btn">${r?'继续学习':'再听一次'}</button>`:`<button class="primary" data-act="begin" data-idx="${i}">${r?'继续学习':'开始学习'}</button>`}</div></div></article>`
  }).join('')}</div><p class="muted rule">每课按最近一次听音结果统计。第一次就选对，且没有看提示，计为独立听出。独立拼句只统计没有看示范、没有选错的换词题，每句计一次。</p>
  ${state.history.length?`<div class="section-head"><h2>练习足迹</h2></div><div class="log">${state.history.slice().reverse().map(a=>`<div><time>${new Date(a.at).toLocaleDateString('zh-CN')}</time><strong>${course[a.u].zh}${a.built?'':' · 听力'}</strong><span>独立听出 ${Object.values(a.ear).filter(Boolean).length} / 4</span></div>`).join('')}</div>`:''}</details></main>`
}
function render(){
  stopAll();if(modal.open)closeModal();scene?.dispose();scene=null;
  clearTimeout(toastTimer);q('#toast').textContent='';q('#toast').classList.remove('on');
  document.body.className=page;document.body.dataset.route=route;delete document.body.dataset.practice;delete document.body.dataset.shore;
  updateQuiet();
  document.title='小喵英语 · '+({home:'学习首页',book:'单词本',chart:'成长记录',study:unit().zh,win:unit().scene,theater:'星空剧场',spell:'拼写乐园'})[page]
  if(page==='studio')return Studio.render();
  if(page==='shore')return Shore.render();
  if(Term.renderPage())return;
  if(page==='spell')return spellPage();
  if(page==='study')return practice();
  if(page==='win')return finishView();
  if(page==='theater')return theaterView();
  root.innerHTML=nav()+({home,book:library,chart:growth}[page]());
}
function go(where){
  if(where==='spell'&&page!=='spell')SpellBack.enter(page);
  if(page==='studio'&&where!=='studio')Studio.suspend();
  if(page==='daily')Lesson.tick(true);
  page=where;render();window.scrollTo(0,0);Steps.sync();Steps.focus()
}
function choose(index){state.unit=index;state.spellUnit=index;if(state.spellMode==="single")state.spellMode="word";sentenceIndex=0;persist()}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
  releaseAudio();
  const act=b.dataset.act,k=b.dataset.key,i=Number(b.dataset.idx);
  if(act.startsWith('sh-')){Shore.act(act.slice(3),k,b);return}
  if(act.startsWith('st-')){Studio.action(act.slice(3),k,b);return}
  if(act.startsWith('t-')){Term.action(act.slice(2),k,i,b);return}
  if(phonicsAction(act,k,b)||spellAction(act,k,i,b)||readingAction(act,i))return;
  switch(act){
    case 'return':Steps.back();return;
    case 'profiles':profilesDialog();break;
    case 'route':if(k===route)closeModal();else switchTo(k);break;
    case 'home':case 'book':case 'chart':case 'spell':
      filter='全部';go(act);break;
    case 'filter':filter=k;render();break;
    case 'play':q('.prepare-audio audio')?.pause();q('#album')?.pause();speak(k);break;
    case 'slow':speak(k,{slow:true});break;
    case 'sound':
      state.sound=!state.sound;persist();b.innerHTML=icon(state.sound?'speaker':'mute',23);b.title=(state.sound?'关闭':'开启')+'奖励音效';b.setAttribute('aria-pressed',state.sound);
      note(state.sound?'奖励音效已开启':'奖励音效已关闭，仍可听英语');releaseAudio();chime('tap');break;
    case 'all':playAll();break;
    case 'fav': {
      const liked=!state.saved.includes(k);
      state.saved=liked?[...state.saved,k]:state.saved.filter(v=>v!==k);persist();
      qa(`[data-act="fav"][data-key="${k}"]`).forEach(x=>{x.setAttribute('aria-pressed',liked);x.title=liked?'取消收藏':'加入收藏'});
      if(liked)chime('save');
      if(page==='book'&&filter==='收藏'&&!liked){
        const item=q(`[data-word="${k}"]`);item?.remove();
        if(!modal.open)render()
      }
      note(liked?'已加入单词本的收藏':'已取消收藏');break;
    }
    case 'change':{
      sentenceIndex=(sentenceIndex+1)%4;const w=words[unit().keys[sentenceIndex]];
      q('.example .sentence').innerHTML=example(w); q('.example-tools .say').dataset.key=w.key+'_s';
      if(state.auto)speak(w.key+'_s');break;
    }
    case 'word':wordLoop=qa('.word-card').map(c=>c.dataset.word);card(k);break;
    case 'another':card(wordLoop[(wordIndex+1)%wordLoop.length]);break;
    case 'close':closeModal();break;
    case 'settings':q('#album')?.pause();settings();break;
    case 'toggle':
      state[k]=!state[k];persist();b.setAttribute('aria-checked',state[k]);updateQuiet();
      if(k==='wideKeys')arrangeFullKeys();
      if(k==='readInstead'){Steps.readChanged();return}
      if(k==='sound'){releaseAudio();chime('save');const m=q('[data-act="sound"]');if(m){m.innerHTML=icon(state.sound?'speaker':'mute',23);m.setAttribute('aria-pressed',state.sound);m.title=(state.sound?'关闭':'开启')+'奖励音效'}}
      break;
    case 'profile':profile();break;
    case 'avatar':qa('[data-act="avatar"]').forEach(a=>a.setAttribute('aria-pressed',a===b));break;
    case 'saveprofile':
      state.avatar=q('[data-act="avatar"][aria-pressed="true"]').dataset.key;
      state.name=q('#nickname').value.trim().slice(0,10)||'小小探险家';persist();render();break;
    case 'units':lessonPicker();break;
    case 'pick':choose(i);go('islands');break;
    case 'start':startRun(false);break;
    case 'begin':case 'review':choose(i);startRun(act==='review');break;
    case 'visit':choose(i);recap=past().at(-1);celebrate=false;go('win');break;
    default:handleStudy(act,k,i,b)
  }
});
modal.addEventListener('close',()=>{
  if(!modal.open&&page==='book'&&filter==='收藏')render()
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAll();scene?.pause(document.hidden||modal.open);modalScene?.pause(document.hidden)})

