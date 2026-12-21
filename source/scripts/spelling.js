'use strict';
// A card token points to a lesson word or its phrase. No answer history is shared between paths.
const spellingNames={word:'单词',phrase:'词组',review:'复习'};
function toPrompt(token){
  if(token.startsWith('term.'))return Journey.prompt(token.slice(5));
  const [mode,key]=token.split('.'),w=words[key],long=mode==='phrase';
  const en=long?w.combo:w.en,cn=long?w.comboZh:w.zh,pronounce=long?w.phraseAudio:key;
  const groups=partsFor(en),flat=groups.flatMap(g=>g.list);
  return {key,token,cn,en,pronounce,groups,flat,letters:en.replaceAll(' ',''),mode,unit:w.u}
}
function freshPuzzle(token){
  const p=toPrompt(token);
  const alphabet='abcdefghijklmnopqrstuvwxyz';
  const choices=Array.from(new Set(p.letters));
  const extra=route==='little'?1:3;
  choices.push(...shuffled([...alphabet].filter(x=>!choices.includes(x))).slice(0,extra));
  return {token,pos:0,errorCount:0,hints:0,last:'',clue:'',keys:shuffled(choices),done:false,mode:state.simpleKeys?'tiles':'keys'}
}
function dueTokens(){
  return Object.entries(state.spells).filter(([_,v])=>!v.ok||v.next<=Date.now()).sort((a,b)=>a[1].next-b[1].next).map(([k])=>k)
}
function recordSpell(p){
  const prev=state.spells[p.token],ok=!p.hints&&!p.errorCount;
  const dt=Date.now(),streak=ok?(prev?.streak||0)+1:0;
  state.spells[p.token]={
    tries:1+(prev?.tries||0),ok,streak,mode:p.mode,last:dt,first:prev?.first??ok,
    next:dt+([0,1,3,7,14,30][Math.min(5,streak)])*86400000
  };
  p.done=true;p.ok=ok;p.improved=!!prev&&!prev.ok&&ok;
  state.spellHistory.push({at:dt,token:p.token,ok,mode:p.mode,hints:p.hints,misses:p.errorCount});
  persist()
}
function masteryBar(mode,title,count){
  const total=Object.keys(words).length;
  return `<div class="skill-bar" role="img" aria-label="${title}，共 ${total} 题，最近无提示拼对 ${count} 题"><strong>${title}</strong><div>${course.map(l=>`<span>${l.keys.map(k=>{
    const s=state.spells[mode+'.'+k];
    return `<i class="${s?s.ok?'mastered':'retry':''}"></i>`
  }).join('')}</span>`).join('')}</div><b>${count} / ${total}</b></div>`
}
function spellGrowth(){
  const all=Object.entries(state.spells),list=all.filter(([_,v])=>v.ok);
  const n=prefix=>list.filter(([k])=>k.startsWith(prefix)).length,again=dueTokens();
  const improved=list.filter(([,v])=>!v.first).map(([t])=>toPrompt(t).en);
  return `<section class="spell-stats"><div><h3>${icon('spell',21)}我的拼写</h3>
   <p>${improved.length?`最初需要帮忙的 <strong>${improved.slice(-3).join('、')}</strong>${improved.length>3?' 等 '+improved.length+' 项':''}，现在自己拼对了！`:list.length?'每一格绿色，都是你自己拼对的一道题。':all.length?'已开始尝试，看看下次能不能少用一次提示。':'来拼第一个单词，看看声音是怎么拼起来的。'}</p>
   <div class="mastery">${masteryBar('word','单词',n('word'))}${masteryBar('phrase','词组',n('phrase'))}</div>
   <small>绿格表示最近一次没拼错、没看提示。橙格表示还可以再练练。</small>
   ${again.length?`<div class="due-list"><span>待复习</span>${again.slice(0,6).map(t=>`<button data-act="play" data-key="${toPrompt(t).pronounce}">${icon('speaker',16)}${toPrompt(t).en}</button>`).join('')}</div>`:''}
   <small class="edition-stat">听音认字母　${Object.keys(state.letters).length} / 26</small></div>
   <button class="primary" data-act="${again.length?'spellMode':'spell'}" data-key="review">${again.length?'复习 '+again.length+' 项':'去拼写'}</button></section>`
}
const roundKey=()=>state.spellMode==='review'?'review':state.spellMode==='single'?'single':state.spellMode+state.spellUnit;
const currentRound=()=>state.rounds[roundKey()];
function startRound(){
  const m=state.spellMode;
  const tokens=m==='review'?dueTokens().slice(0,4):course[state.spellUnit].keys.map(k=>m+'.'+k);
  if(!tokens.length)return;
  state.rounds[roundKey()]={tokens,answers:[],p:freshPuzzle(tokens[0]),index:0,finished:false};
  persist()
}
function activePuzzle(){
  if(page==='daily')return Lesson.puzzle();
  if(page==='study'&&run()?.extra>=2&&phase()===4)return run().spelling;
  if(page==='spell'&&currentRound()&&!currentRound().finished)return currentRound().p
}
function spellPicker(){
  showModal(`<h2 id="dialog-title">选一组来拼</h2><div class="lesson-list">${course.map((l,i)=>{
    const keys=l.keys.filter(k=>state.spells[(state.spellMode==='phrase'?'phrase':'word')+'.'+k]?.ok);
    return `<button data-act="spellUnit" data-idx="${i}" class="unit-row ${state.spellUnit===i?'selected':''}">${pic(l.id)}<span><strong>${l.zh}</strong><small>无提示拼对 ${keys.length} / 4</small></span>${state.spellUnit===i?icon('check',22):''}</button>`
  }).join('')}</div>`,'spell-picker')
}
function freeMenu(){
 const m=state.spellMode,n=dueTokens().length;
 showModal(`<h2 id="dialog-title">自由拼写</h2>
 <p class="week-desc">选一个玩法，练四个词就可以休息。每种玩法分别记进度。</p>
 <div class="tab-control">${Object.entries(spellingNames).map(([mode,name])=>`<button data-act="spellMode" data-key="${mode}" aria-pressed="${m===mode||(m==='single'&&mode==='word')}">${name}${mode==='review'&&n?' · '+n:''}</button>`).join('')}</div>
 <button data-act="spellPicker" class="outline-btn full free-choice">换一课 · ${course[state.spellUnit].zh} ${icon('down',16)}</button>
 ${Term.portal('spell')}${route==='primary'?Studio.entry(0,true):''}
 <button class="primary full" data-act="close">接着拼</button>`,'free-menu')
}
function spellPage(){
  if(state.spellMode==='single'&&!currentRound())state.spellMode='word';
  if(!currentRound())startRound();
  const r=currentRound(),m=state.spellMode,n=dueTokens().length;
  if(r&&!r.finished){
   document.body.dataset.practice='spell';
   root.innerHTML=`<header class="daily-head free-title">${Steps.prev(r.index?'上一题':'返回')}
      <button class="free-btn" data-act="freeMenu" aria-haspopup="dialog" aria-label="换课或拼写模式">${m==='review'?'易错词':course[state.spellUnit].zh} · ${spellingNames[m]||'单词'}${icon('down',16)}</button>
      <aside>${moreSettings}<button data-act="spellPause" class="round" aria-label="暂停拼写">${icon('pause',22)}</button></aside>
    </header><main class="wrap spell-page"><div id="spell-stage"></div></main>`;
   displayPuzzle(r.p,r.index,r.tokens.length);return
  }
  root.innerHTML=nav()+`<main class="wrap spell-page">${route==='primary'?Studio.entry(0,true):''}
  ${Term.portal('spell')}<header class="sp-head"><div><h1>拼写乐园</h1><button data-act="spellPicker" class="unit-btn">${course[state.spellUnit].zh}${icon('down',16)}</button></div>
    <div class="tab-control">${Object.entries(spellingNames).map(([mode,name])=>`<button data-act="spellMode" data-key="${mode}" aria-pressed="${m===mode||(m==='single'&&mode==='word')}">${name}${mode==='review'&&n?' · '+n:''}</button>`).join('')}</div>
  </header>
  <div id="spell-stage"></div></main>`;
  if(!r){
    q('#spell-stage').innerHTML=`<div class="empty">${pic('prize')}<h2>暂时没有要复习的拼写</h2><p>用过提示或输错过的题会留在这里。拼对后，明天再来试一次。</p><button class="primary" data-act="spellMode" data-key="word">练单词</button></div>`;
    return
  }
  q('#spell-stage').insertAdjacentHTML('beforebegin','<div class="spell-back">'+Steps.prev((r.finished||r.index)?'上一题':'返回')+'</div>');
  roundReward(r)
}
function displayPuzzle(p,index,max){
  const t=toPrompt(p.token),term=t.mode==='word'?'单词':'词组';
  const num=t.en.split(' ').map(s=>s.length);
  q('#spell-stage').innerHTML=`<section class="spell-box">
    <aside class="sp-pic tone${t.entry?t.entry.slot:words[t.key].tone}">
      <div class="sp-image" aria-label="${t.cn}">${t.entry?Term.art(t.entry,true):pic(t.key)}</div>
      <div class="sp-meaning"><h2>${t.cn}</h2><span>${num.length>1?num.join(' + ')+' 个字母':num[0]+' 个字母'}</span></div>
    </aside>
    <div class="sp-task">
      <div class="sp-prompt"><h2>${t.entry?'听音，拼出':'看图，拼出'}${term}</h2><span class="round-steps">${icon('star',20)} ${index+1} / ${max}</span></div>
      <div class="sp-audio"><button data-act="play" data-key="${t.pronounce}">${icon('speaker',21)}听发音</button><button data-act="slow" data-key="${t.pronounce}">慢速听</button></div>
      <div class="type-area">
        <div class="sp-row" id="display-letters"></div>
        <input class="typing" id="letters-input" aria-label="输入英文拼写" type="text" inputmode="none" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false">
      </div>
      <div id="spell-msg" role="status"></div>
      <div id="spell-controls"></div>
    </div>
  </section><div id="sp-keys"></div>`;
  const input=q('#letters-input');
  keepPuzzleVisible();
  input.addEventListener('input',e=>{
    if(e.isComposing)return;
    const value=input.value;input.value='';inputText(value)
  });
  input.addEventListener('compositionend',e=>{input.value='';inputText(e.data||'')});
  input.addEventListener('paste',e=>{e.preventDefault();note('一个一个敲字母，就能点亮音标。')});
  input.addEventListener('beforeinput',e=>{if(e.inputType==='deleteContentBackward'){e.preventDefault();eraseLetter()}});
  q('.type-area').addEventListener('click',ev=>{if(!p.done&&!ev.target.closest('button'))input.focus({preventScroll:true})});
  paintPuzzle(p,t);if(!p.done)input.focus({preventScroll:true});
  if(page==='study'&&state.auto&&!state.readInstead&&!p.done)speak(t.pronounce)
}
function keepPuzzleVisible(){
  requestAnimationFrame(()=>{
    const box=q('.spell-box'),keys=q('.keyboard');
    if(!box||!keys||innerWidth>750)return;
    const over=keys.getBoundingClientRect().bottom-innerHeight;
    const top=box.getBoundingClientRect().top-5;
    if(over>0&&top>0)window.scrollBy(0,Math.min(over+6,top))
  })
}
const keyLayout=()=>state.wideKeys?['abcdef','ghijkl','mnopqr','stuvwx','yz']:['qwertyuiop','asdfghjkl','zxcvbnm'];
// Keep the current selection, clues and progress when changing key size in a lesson.
function arrangeFullKeys(){
  const grid=q('.st-keys:not([hidden]),.keyboard:not(.easy) .key-rows');
  if(!grid)return;
  const buttons=new Map(qa('button[data-key]',grid).map(el=>[el.dataset.key,el]));
  const erase=q('.delete-key',grid);
  grid.replaceChildren(...keyLayout().map(chars=>{
    const row=document.createElement('div');
    row.append(...[...chars].map(c=>buttons.get(c)));
    return row
  }));
  if(erase)grid.lastElementChild.append(erase);
  grid.classList.toggle('wide-keys',!!state.wideKeys);
}
function keyPanel(p){
  const compact=state.simpleKeys;p.mode=compact?'tiles':'keys';
  const rows=compact?[p.keys]:keyLayout().map(row=>[...row]);
  return `<section class="keyboard ${compact?'easy':''}">
    <div class="key-label"><span>${icon('spell',20)}可以直接打字，也可以点字母</span><button data-act="keyboard">${compact?'用全键盘':'用候选字母'}</button></div>
    <div class="key-rows${!compact&&state.wideKeys?' wide-keys':''}">${rows.map((r,i)=>`<div>${r.map(c=>`<button data-act="type" data-key="${c}" class="type-key">${c}</button>`).join('')}${i===rows.length-1?`<button data-act="erase" class="delete-key" aria-label="退格">${icon('erase',22)}</button>`:''}</div>`).join('')}</div>
  </section>`
}
function paintPuzzle(p,t){
  const row=q('#display-letters');if(!row)return;
  const entry=t.groups.map(g=>{
    return `<div class="sp-word" style="--letters:${g.word.length}">${g.list.map(part=>{
      const revealed=p.pos>=part.end;
      return `<div class="sp-unit ${revealed?'revealed':''}" style="--span:${part.letters.length}">
        <div class="sp-letters">${[...part.letters].map((c,i)=>{
          const id=part.start+i,active=id===p.pos;
          return `<span class="sp-cell ${t.entry?.en.includes("'")&&id===6?'apostrophe':''} ${active?'here':''} ${id<p.pos?'solved':''} ${active&&p.last?'oops':''} ${p.clue&&active?'ghost':''}">${id<p.pos?(t.entry?.en==='Monday'&&id===0?'M':c):active?p.clue||p.last||'':''}</span>`
        }).join('')}</div>${revealed?bitButton(part,part.end):'<i class="wait-bit"></i>'}
      </div>`
    }).join('')}</div>`
  }).join('');
  row.innerHTML=entry;
  row.classList.toggle('long-spell',t.letters.length>8);
  row.style.setProperty('--total',t.letters.length+Math.max(0,t.groups.length-1));
  const msg=q('#spell-msg'),ctrl=q('#spell-controls'),keys=q('#sp-keys');
  const just=t.flat.find(a=>a.end===p.pos),mid=t.flat.find(a=>a.end>p.pos&&a.start<p.pos);
  msg.className=p.done?'won':p.last||p.clue?'correction':'';
  if(p.done){
    q('.spell-box').classList.add('won');q('#letters-input').disabled=true;
    msg.innerHTML=`<strong>${icon('check',20)}${p.improved?'上次需要帮忙，这回自己拼对了！':p.ok?'一口气拼对了！':'你把它拼完整了！'}</strong><span class="ipa-inline">${t.entry?t.entry.en+' ':''}${ipaOf(t.en)}</span>`;
    const next=page==='daily'?'继续':page==='study'?(run().extra===2?'拼词组':'试试拼句'):currentRound().index+1===currentRound().tokens.length?'领取成果':'下一题';
    ctrl.innerHTML=`<button class="text-btn" data-act="blend">${icon('headphones',19)}拆开听</button><button class="primary" data-act="typed-next">${next}</button>`;
    keys.innerHTML=`<div class="sp-usage">${pic('reader')}<div class="sentence">${t.entry?Lesson.use(t.entry):example(words[t.key])}</div>${hear(t.entry?Lesson.useVoice(t.entry):t.key+'_s',22)}</div>`;
    if(!scene){
      const wrap=q('.sp-image');wrap.innerHTML='';
      wrap.title='点击听发音，拖动转一转';
      scene=World.make(wrap,{model:t.key,labels:t.entry&&!t.entry.im?{[t.key]:t.entry.en}:null,compact:true,quiet:state.quiet||reduced.matches,select:()=>speak(t.pronounce)});
      if(!scene.webgl)wrap.classList.add('no-webgl')
    }
  }else{
    let tip=t.entry?.en.includes("'")?'撇号已留好，直接拼字母。':t.groups.length>1?'空格已留好，直接拼字母。':'每拼好一个音，点下方的音标听听看。';
    if(mid)tip='这几个字母合起来发音，再试一个字母。';
    if(just)tip=chunkTip[just.code]||`${just.letters} 在这里读 /${just.phones.join('')}/。点音标可以再听一次。`;
    if(p.last)tip=`这里还不是 ${p.last}。前面拼对的都在，再试一试。`;
    if(p.clue)tip=`这里填 ${p.clue}。再点一下这个字母吧。`;
    msg.textContent=tip;
    q('#letters-input').setAttribute('aria-label',`${t.cn}，${t.letters.length} 个字母，已输入 ${p.pos} 个`);
    ctrl.innerHTML=`<button class="hint" data-act="letterHelp">${icon('bulb',19)}提示一格</button><div class="sp-meter"><b>${p.pos}</b> / ${t.letters.length} 个字母</div>`;
    if(!q('.keyboard'))keys.innerHTML=keyPanel(p);
    qa('.type-key').forEach(k=>{k.classList.toggle('suggest',k.dataset.key===p.clue);k.classList.toggle('recent',k.dataset.key===p.last)});
    q('.delete-key').disabled=p.pos===0&&!p.last&&!p.clue
  }
}
function inputText(value){
  const p=activePuzzle();if(!p||p.done||modal.open)return;
  const chars=[...String(value).normalize('NFKC').toLowerCase().replace(/[\s'’]/g,'')];
  const t=toPrompt(p.token);
  if(chars.length&&chars.some(c=>!/[a-z]/.test(c))){note('请切换到英文键盘，或直接点下方字母。');return}
  if(!chars.length)return;
  releaseAudio();stopAll();
  for(const c of chars){
    p.clue='';
    if(t.letters[p.pos]!==c){p.errorCount++;p.last=c;if(page==='daily')Lesson.missed();break}
    p.pos++;p.last='';
    if(p.pos===t.letters.length){
      if(t.entry)Lesson.typed(p);else recordSpell(p);
      if(page==='daily'&&!t.entry)Lesson.typed(p);
      if(page==='study'){run().done=true;run().typing??=[];run().typing[run().extra-2]=p.ok;q('.study-top').innerHTML=progress()}
      break
    }
  }
  persist();paintPuzzle(p,t);
  if(p.done){
    const last=t.flat.at(-1);
    const whole=()=>{chime('good');if(state.auto&&!state.readInstead)speak(t.pronounce)};
    if(state.phonemeAuto&&last?.phones.length)playParts(last.phones,q(`[data-part="${last.end}"]`,q('#display-letters')),whole);
    else whole();
    return
  }
  if(p.last)return;
  const bit=t.flat.find(x=>x.end===p.pos);
  if(bit?.phones.length&&state.phonemeAuto)playParts(bit.phones,q(`[data-part="${bit.end}"]`,q('#display-letters')));
  else if(bit)chime('tap')
}
function eraseLetter(){
  const p=activePuzzle();if(!p||p.done)return;
  stopAll();if(!p.last&&!p.clue)p.pos=Math.max(0,p.pos-1);
  p.last=p.clue='';persist();paintPuzzle(p,toPrompt(p.token))
}
function spellHint(){
  const p=activePuzzle();if(!p||p.done)return;
  const t=toPrompt(p.token);p.hints++;p.clue=t.letters[p.pos];p.last='';if(page==='daily')Lesson.missed();
  speak(audioFor(p.clue.toUpperCase()));persist();paintPuzzle(p,t)
}
function blend(){
  const p=activePuzzle();if(!p?.done)return;
  const t=toPrompt(p.token),sequence=t.flat.flatMap(x=>x.phones.map(s=>({id:audioFor(s),part:x.end})));
  function play(i){
    qa('.sounding').forEach(el=>el.classList.remove('sounding'));
    if(i>=sequence.length){speak(t.pronounce);return}
    const x=sequence[i];speak(x.id,{end:()=>{waiting=setTimeout(()=>play(i+1),65)}});
    q(`[data-part="${x.part}"]`,q('.sp-row'))?.closest('.sp-unit')?.classList.add('sounding')
  }
  play(0)
}
function advancePuzzle(){
  const p=activePuzzle();if(!p?.done)return;
  stopAll();if(page==='daily'){Lesson.next();return}if(page==='study'){goNext();return}
  const r=currentRound();
  (r.stages??=[])[r.index]=p;
  if(!r.answers[r.index])r.answers[r.index]={token:p.token,ok:p.ok,improved:p.improved};
  if(++r.index>=r.tokens.length)r.finished=true;
  else r.p=SpellBack.problem(r);
  persist();go('spell')
}
function roundReward(r){
  const right=r.answers.filter(a=>a.ok),newly=r.answers.filter(a=>a.improved),terms=r.answers.map(a=>toPrompt(a.token));
  const earned=[...new Set(terms.map(t=>t.key))];
  q('#spell-stage').innerHTML=`<section class="spell-reward"><div id="spell-island"></div>
    <div class="round-proof"><span class="award-caption">${icon('spark',19)} 本轮完成</span><h2>${newly.length?'进步看得见！':right.length===r.tokens.length?'全都拼对了！':'拼写小岛亮起来了！'}</h2>
    <p>你无提示拼对了 <b>${right.length} / ${r.tokens.length}</b> 项。${newly.length?`${newly.map(o=>toPrompt(o.token).en).join('、')} 上次还需要帮忙。`:'点下面的英语，再听一遍。'}</p>
    <div class="round-words">${r.answers.map(a=>`<button class="${a.ok?'independent':''}" data-act="play" data-key="${toPrompt(a.token).pronounce}">${icon(a.ok?'check':'speaker',17)}${toPrompt(a.token).en}</button>`).join('')}</div>
    <div class="round-acts"><button class="primary" data-act="new-round">${state.spellMode==='word'?'挑战词组':state.spellMode==='review'&&dueTokens().length?'接着复习':'再来一轮'}</button><button class="text-btn" data-act="chart">看成长记录</button></div></div>
    </section><canvas id="fire" aria-hidden="true"></canvas>`;
  const u=terms[0].unit;
  scene=World.make(q('#spell-island'),{unit:u,win:true,quiet:state.quiet||reduced.matches,launch:true,choices:earned,solved:earned,select:k=>speak(terms.find(t=>t.key===k)?.pronounce||k)});
  if(!r.seen){chime('finish');if(!state.quiet&&!reduced.matches)fireworks();r.seen=true;persist()}
}
function spellAction(a,k,i,b){
  switch(a){
    case 'spellUnit':
      state.spellUnit=i;
      if(state.spellMode!=='phrase')state.spellMode='word';
      if(currentRound()?.finished)startRound();persist();go('spell');break;
    case 'spellOne':
      state.spellMode='single';state.spellUnit=words[k].u;
      state.rounds.single={tokens:['word.'+k],answers:[],p:freshPuzzle('word.'+k),index:0,finished:false};
      persist();go('spell');break;
    case 'spellMode':
      state.spellMode=k;
      if(currentRound()?.finished){delete state.rounds[roundKey()]}
      persist();go('spell');break;
    case 'freeMenu':freeMenu();break;
    case 'spellPause':
      showModal(`<h2 id="dialog-title">休息一下</h2><p class="week-desc">${volatile?'请保留这个页面。':'字母留在这里了。再进自由拼写，可以接着拼。'}</p>
      <button data-act="close" class="primary full">接着拼</button><div class="t-actions"><button data-act="freeMenu" class="outline-btn">换一组</button><button data-act="home" class="text-btn">回到首页</button></div>`);break;
    case 'spellPicker':spellPicker();break;
    case 'keyboard':{
      const p=activePuzzle();state.simpleKeys=!state.simpleKeys;if(p)p.mode=state.simpleKeys?'tiles':'keys';
      persist();q('#sp-keys').innerHTML='';paintPuzzle(p,toPrompt(p.token));keepPuzzleVisible();break
    }
    case 'type':inputText(k);break;
    case 'erase':eraseLetter();break;
    case 'letterHelp':spellHint();break;
    case 'typed-next':advancePuzzle();break;
    case 'blend':blend();break;
    case 'new-round':{
      const old=state.spellMode;
      if(old==='single'||(old==='review'&&!dueTokens().length))state.spellMode='word';
      else if(old==='word')state.spellMode='phrase';
      if(old===state.spellMode||currentRound()?.finished)delete state.rounds[roundKey()];
      persist();go('spell');break
    }
    default:return false
  }
  return true
}
document.addEventListener('keydown',e=>{
  const p=activePuzzle();if(!p||modal.open||e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return;
  if(p.done){if(e.key==='Enter'&&!e.repeat&&['MAIN','BODY'].includes(document.activeElement.tagName)){e.preventDefault();advancePuzzle()}return}
  if(e.key==='Backspace'){e.preventDefault();eraseLetter();return}
  if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();return}
  if(/^[a-z]$/i.test(e.key)){e.preventDefault();if(!e.repeat)inputText(e.key)}
});

