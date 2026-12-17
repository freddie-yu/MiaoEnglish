'use strict';
// Hand-aligned graphemes in the same US symbol set as the source chart.
// + marks two sounds represented by one spelling group. A dash marks a silent letter.
const spellMap={
  bread:'b:b r:r ea:e d:d',milk:'m:m i:ɪ l:l k:k',egg:'e:e gg:g',apple:'a:æ pp:p le:ə+l',
  book:'b:b oo:ʊ k:k',pencil:'p:p e:e n:n c:s i:ə l:l',backpack:'b:b a:æ ck:k p:p a:æ ck:k',eraser:'e:ɪ r:r a:eɪ s:s er:ɚ',
  ball:'b:b a:ɔː ll:l',teddy:'t:t e:e dd:d y:i',bear:'b:b ear:er',kite:'k:k i:aɪ t:t e:-',car:'c:k ar:ɑːr',
  cat:'c:k a:æ t:t',dog:'d:d o:ɑː g:g',fish:'f:f i:ɪ sh:ʃ',duck:'d:d u:ʌ ck:k',
  pear:'p:p ear:er',peach:'p:p ea:iː ch:tʃ',lemon:'l:l e:e m:m o:ə n:n',plum:'p:p l:l u:ʌ m:m',
  red:'r:r e:e d:d',blue:'b:b l:l ue:uː',green:'g:g r:r ee:iː n:n',yellow:'y:j e:e ll:l ow:oʊ',
  ship:'sh:ʃ i:ɪ p:p',sheep:'sh:ʃ ee:iː p:p',beach:'b:b ea:iː ch:tʃ',shell:'sh:ʃ e:e ll:l',
  pen:'p:p e:e n:n',pin:'p:p i:ɪ n:n',ruler:'r:r u:uː l:l er:ɚ',bag:'b:b a:æ g:g',
  hen:'h:h e:e n:n',pig:'p:p i:ɪ g:g',moon:'m:m oo:uː n:n',star:'s:s t:t ar:ɑːr',
  tent:'t:t e:e n:n t:t',hat:'h:h a:æ t:t',cap:'c:k a:æ p:p',cup:'c:k u:ʌ p:p',
  some:'s:s o:ʌ m:m e:-',a:'a:ə',an:'a:ə n:n',my:'m:m y:aɪ',big:'b:b i:ɪ g:g',white:'wh:w i:aɪ t:t e:-',
  on:'o:ɑː n:n',the:'th:ð e:ə',pink:'p:p i:ɪ n:ŋ k:k',long:'l:l o:ɑː ng:ŋ',
  sweet:'s:s w:w ee:iː t:t',purple:'p:p ur:ɝː p:p le:ə+l',little:'l:l i:ɪ tt:t le:ə+l',
  bright:'b:b r:r igh:aɪ t:t',in:'i:ɪ n:n',sun:'s:s u:ʌ n:n'
};
const stressed={pencil:'ˈpen.səl',teddy:'ˈted.i',yellow:'ˈjel.oʊ',eraser:'ɪˈreɪ.sɚ',backpack:'ˈbæk.pæk',lemon:'ˈlem.ən',ruler:'ˈruː.lɚ',apple:'ˈæp.əl',little:'ˈlɪt.əl',purple:'ˈpɝː.pəl'};
const chunkTip={
 'ea:e':'这里的 ea 读 /e/，和 head 里的元音一样。','oo:ʊ':'这里的 oo 读短音 /ʊ/，不用把声音拉长。','oo:uː':'这里的 oo 是圆唇长音 /uː/。','sh:ʃ':'把 sh 放在一起，像轻轻说“嘘”。','ee:iː':'两个 e 一起读 /iː/，嘴角稍稍向两边展开。',
 'ch:tʃ':'ch 两个字母一起读成 /tʃ/。','ck:k':'ck 合在一起只发一个 /k/。','ea:iː':'这里的 ea 和 sheep 里的 ee 读音相同。','igh:aɪ':'igh 三个字母一起读 /aɪ/。','c:s':'这里的 c 读 /s/，和 cat 里的 c 不同。','wh:w':'这里的 wh 一起读 /w/。','le:ə+l':'结尾 le 轻轻带过。点音标可以慢慢听里面的两个音。','ear:er':'这里的 ear 合起来读 /er/。','e:-':'词尾的 e 在这里不单独发音。','ng:ŋ':'ng 合起来读一个鼻音 /ŋ/。','n:ŋ':'注意，pink 中的 n 在 k 前读 /ŋ/。'
};
function partsFor(text){
  let cursor=0;
  return text.toLowerCase().split(' ').map((word,n)=>{
    const list=spellMap[word].split(' ').map(code=>{
      const [letters,sound]=code.split(':'),phones=sound==='-'?[]:sound.split('+');
      const start=cursor;cursor+=letters.length;
      return {letters,phones,start,end:cursor,code,word,n}
    });
    return {word,list,ipa:stressed[word]||list.flatMap(p=>p.phones).join('')}
  })
}
const ipaOf=text=>'/'+partsFor(text).map(v=>v.ipa).join(' ')+'/';
const isABC=s=>/^[A-Z]$/.test(s);
const audioFor=s=>tonesUS[s][0];
const voiceLabel=s=>isABC(s)?s+' '+s.toLowerCase():'/'+s+'/';
function playParts(phones,node,after){
  if(!phones.length){note('这个字母在这里不单独发音。');return}
  const clips=phones.map(audioFor);
  function step(i){
    if(i>=clips.length)return;
    speak(clips[i],{end:()=>{node?.classList.remove('playing');if(i<clips.length-1)waiting=setTimeout(()=>step(i+1),85);else after?.()}});
    node?.classList.add('playing')
  }
  step(0)
}
function bitButton(part,index=''){
  const {letters,phones}=part;
  return `<button class="bit ${!phones.length?'silent':''}" data-act="bit" data-key="${phones.join('+')}" data-part="${index}" aria-label="${letters} ${phones.length?'听音 '+phones.join(' '):'不单独发音'}" ${phones.length?`data-sound="${audioFor(phones[0])}"`:''}>${phones.length?'/'+phones.join('')+'/':'不发音'}</button>`
}
function partRow(en){
  return `<div class="phoneline">${partsFor(en).map(({list})=>`<div>${list.map(p=>`<span><b>${p.letters}</b>${bitButton(p)}</span>`).join('')}</div>`).join('')}</div>`
}
const mouthByPhone={'iː':0,'i':0,'ɪ':0,'ʊ':1,'u':1,'uː':1,'æ':2,'e':2,'eɪ':5,'ɑː':3,'ʌ':3,'ɔː':4,'ɔɪ':5,'aɪ':5,'ə':6};
const pronunciationTips={
 'p':'双唇合起再放开，轻轻送气。','b':'双唇合起再放开，摸摸喉咙有没有轻微振动。','t':'舌尖抵住上牙后面，再轻轻弹开。','d':'舌尖碰上牙后面的牙龈，发出短促的声音。','k':'舌头后面抬起，放开时让气出来。','g':'舌头后面抬起，发声时感受喉咙的振动。','v':'上牙轻碰下唇，出气的同时发声。','f':'上牙轻碰下唇，让气从中间穿过。','θ':'舌尖轻放在上下牙之间，送气。','ð':'舌尖轻放在上下牙之间，带着声音送气。','ʃ':'嘴唇微微向前，像在轻声提醒大家安静。','tʃ':'舌尖先抵住上牙后面，再放开送气。','s':'让气从舌尖和牙齿之间轻轻穿过。','z':'像 /s/ 一样出气，喉咙也发声。','m':'闭上双唇，轻轻哼，让声音从鼻腔出来。','n':'舌尖碰上牙后面，气从鼻腔出来。','ŋ':'舌根抬起，舌尖放松，声音从鼻腔出来。','l':'舌尖轻抵上牙后方，让气从两侧通过。','r':'舌头稍向后，舌尖不要碰到上颚。','h':'嘴巴放松，像向镜面轻轻呵气。','w':'先圆唇，然后顺着下一个音打开。','j':'像 yes 的开头那样快速滑向下一个音。',
 'æ':'张开嘴，舌头靠前。试试 cat 的中间音。','iː':'嘴角向两边展开，声音拉长一点。','ɪ':'嘴唇放松，声音短一些，和 sheep 的 ee 比一比。','ʌ':'嘴唇放松，嘴巴自然张开。','ə':'嘴巴放松，轻轻带过，常出现在非重读音节。','ʊ':'嘴唇稍圆，短短地发声。','uː':'嘴唇收圆，气流持续久一点。','e':'嘴角微张，开口比 /æ/ 小。','eɪ':'从 /e/ 滑向 /ɪ/。','aɪ':'先张开嘴，再滑向 /ɪ/。','oʊ':'开口后慢慢收圆嘴唇。'
};
let labMode='abc',labSound='A',listenQuiz=null;
function soundRoom(){
  labMode=route==='little'?'abc':'phones';labSound=labMode==='abc'?'A':'ɪ';listenQuiz=null;paintRoom()
}
const groups=()=>{const ipa=Object.keys(tonesUS).filter(x=>!isABC(x));return [ipa.slice(0,26),ipa.slice(26)]}
function roomText(){
  const s=labSound,[id,eg]=tonesUS[s],mouth=mouthByPhone[s];
  let example=isABC(s)?Object.values(words).find(w=>w.en[0]===s.toLowerCase()):Object.values(words).find(w=>partsFor(w.en).some(g=>g.list.some(p=>p.phones.includes(s))));
  const spelling=example&&partsFor(example.en).flatMap(v=>v.list).find(v=>isABC(s)?v.start===0:v.phones.includes(s));
  const title=isABC(s)?'字母名读 /'+eg+'/':pronunciationTips[s]||'先点喇叭听清楚，再跟着慢慢读。';
  const hints=spelling&&!isABC(s)?(alternatives[spelling.letters]||[]).map(x=>x==='ʧ'?'tʃ':x).filter(x=>x!==s&&tonesUS[x]):[];
  return `<section class="room-demo"><div class="sample-badge ${mouth!==undefined?'with-mouth':''}"><button data-act="play" data-key="${id}" aria-label="听 ${s}">${voiceLabel(s)} ${icon('speaker',22)}</button>${mouth!==undefined?`<button class="show-mouth" data-act="mouth" aria-expanded="false" aria-controls="mouth-chart">看口型 ${icon('down',15)}</button>`:''}</div>
    <div><p>${title}</p>${example?`<div class="lab-example">${pic(example.key)}<span><b>${example.en}</b> ${example.zh}<small>${spelling.letters} 在这里 ${spelling.phones.length?'读 /'+spelling.phones.join('')+'/':'不发音'}</small></span>${hear(example.key,20)}</div>`:`<small>${isABC(s)?'试试找出大写和小写的样子。':'例词参考　'+({tra:'tree',dra:'dream',ho:'horse'}[eg]||eg)}</small>`}
    ${hints.length?`<div class="also">${spelling.letters} 还可能读 ${hints.map(x=>`<button data-act="play" data-key="${audioFor(x)}">/${x}/</button>`).join(' ')}</div>`:''}</div></section>${mouth!==undefined?`<div id="mouth-chart" hidden><img src="${mouthURL('m'+mouth)}" alt="/${s}/ 口型对照示意图"><p>对着镜子试一试，留意嘴角和下巴怎么动。${mouth===5?`看${s==='aɪ'?'第一':s==='eɪ'?'第二':'第三'}排，顺着箭头从一个音滑向另一个音。`:'黑色线条画出了相近元音的口型。'}</p></div>`:''}`
}
function paintRoom(){
  const list=labMode==='abc'?[Object.keys(tonesUS).filter(isABC)]:groups();
  const area=`<h2 id="dialog-title">发音小屋</h2><div class="tab-control">${[['abc','26 个字母'],['phones','美式发音'],['quiz','听音找字母']].map(([id,label])=>`<button data-act="room-tab" data-key="${id}" aria-pressed="${labMode===id}">${label}</button>`).join('')}</div>
    ${listenQuiz?quizPanel():`<div id="sound-demo">${roomText()}</div>
    <div class="lab-grid">${list.map((part,i)=>`<h3>${labMode==='abc'?'点一个字母，听听它的名字':i?'辅音和常见组合':'元音和常见组合'}</h3><div>${part.map(s=>`<button data-act="room-sound" data-key="${s}" aria-pressed="${labSound===s}">${voiceLabel(s)}</button>`).join('')}</div>`).join('')}</div>`}
    <p class="source-note">发音资料取自《一千小时》美式英语语音。字母名和字母在单词里的读音可能不同。</p>`;
  showModal(area,'sound-room')
}
function nextLetter(){
  const abc=Object.keys(tonesUS).filter(isABC),old=listenQuiz?.round||0;
  const pool=shuffled(abc).filter(x=>!listenQuiz?.used.includes(x)).sort((a,b)=>Number(!!state.letters[a])-Number(!!state.letters[b]));
  const key=pool[0];
  listenQuiz={key,used:[...(listenQuiz?.used||[]),key],choices:shuffled([key,...shuffled(abc.filter(x=>x!==key)).slice(0,2)]),round:old+1};
  paintRoom();if(state.auto)speak(audioFor(key))
}
function quizPanel(){
  const r=listenQuiz;
  return `<section class="quiz-board"><p>第 ${r.round} / 5 题 · 听到的是哪个字母？</p><button class="hear-now" data-act="play" data-key="${audioFor(r.key)}">${icon('speaker',22)}听一听</button><div>${r.choices.map(x=>`<button data-act="letter-guess" data-key="${x}" ${r.done?'disabled':''} class="${r.done&&r.key===x?'right':r.miss===x?'oops':''}">${voiceLabel(x)}</button>`).join('')}</div>
  ${r.done?`<p>找到了，是 ${r.key}！已独立认出 ${Object.keys(state.letters).length} 个字母。</p><button class="primary" data-act="${r.round===5?'close':'letter-next'}">${r.round===5?'完成':'下一题'}</button>`:r.miss?`<p>刚才点的是 ${r.miss}，再听一次吧。</p>`:''}</section>`
}
function phonicsAction(act,k,b){
  if(act==='room')soundRoom();
  else if(act==='bit'){if(k)playParts(k.split('+'),b);else note('这个字母在这里不单独发音。')}
  else if(act==='mouth'){
    const panel=q('#mouth-chart');panel.hidden=!panel.hidden;
    b.setAttribute('aria-expanded',!panel.hidden);
    b.innerHTML=panel.hidden?'看口型 '+icon('down',15):'收起口型';
    if(!panel.hidden){panel.scrollIntoView({block:'nearest'});speak(audioFor(labSound))}
  }else if(act==='room-tab'){
    labMode=k;listenQuiz=null;if(k==='quiz'){nextLetter();return true}
    labSound=k==='abc'?'A':'ɪ';paintRoom()
  }else if(act==='room-sound'){
    labSound=k;qa('[data-act="room-sound"]').forEach(x=>x.setAttribute('aria-pressed',x===b));
    q('#sound-demo').innerHTML=roomText();if(q('#sound-demo').getBoundingClientRect().top<modal.getBoundingClientRect().top)q('#sound-demo').scrollIntoView({block:'start'});speak(audioFor(k))
  }else if(act==='letter-guess'){
    const r=listenQuiz;if(k===r.key){r.done=true;if(!r.miss)state.letters[k]=true;persist();paintRoom();chime('good')}
    else{r.miss=k;paintRoom();speak(audioFor(r.key))}
  }else if(act==='letter-next')nextLetter();
  else return false;
  return true
}

