'use strict';
function totalSteps(r){return r.review?4:10+(r.extras||0)}
const extraActive=()=>run()?.step===8&&run().extra<run().extras;
const completeLessons=()=>course.filter((_,i)=>past(i).some(h=>h.built)).length;
function openExtra(){
  const r=run(),l=unit();
  if(r.extra===0||r.extra===1){
    r.responses??=[shuffled([3,4]),shuffled([8,9])];r.showText=false
  }else if(extraActive()){
    const word=r.extra===2,key=l.keys[word?0:l.build[0]];
    r.spelling=freshPuzzle((word?'word.':'phrase.')+key)
  }
}
function drawReading(play=false){
  const r=run(),l=unit(),s=l.story,role=r.extra===1,primary=route==='primary',vo=i=>'story_'+l.id+'_'+i;
  const question=role?s[7]:s[2],body=role?s[6]:s[0],answer=role?8:3,detail=role?s[10]:s[5];
  const translated=primary&&!role&&r.showText;
  q('.study-top').innerHTML=progress();
  q('#task').innerHTML=`
    <div class="story-box">
    <div class="story-scene">${pic(l.id)}<div class="speech-bubble"><div class="story-text" lang="en">${body}</div>
    ${role||!primary?`<span>${role?s[7]:s[1]}</span>`:translated?`<span>${s[1]}</span>`:`<button class="text-btn" data-act="translation">${icon('bulb',17)}看看中文</button>`}
    ${hear(vo(role?6:0),22)}</div></div>
    <h1>${role?'轮到你接话了':question}</h1>
    <div class="responses">${r.responses[r.extra].map((idx,i)=>`<div class="response ${r.done&&idx===answer?'right':r.wrong===idx?'oops':''}"><button class="reply" data-act="reply" data-idx="${idx}" ${r.done?'disabled':''}><b>${i+1}</b><span>${s[idx]}</span></button>${hear(vo(idx),19)}</div>`).join('')}</div>
    </div>
    ${r.done?`<div class="feedback correct"><div class="fb-copy"><strong>${icon('check',20)}${role?'接得好！':'读懂了！'}</strong><div>${detail}</div></div><button class="primary" data-act="next">${role?primary?'试试拼写':'试试拼句':'去接话'}</button></div>`:
    r.hint||r.wrong!==null?`<div class="feedback assist"><p>${detail}</p><button class="hint" data-act="play" data-key="${vo(role?6:0)}">${icon('speaker',18)}再听一遍</button></div>`:
    `<div class="feedback neutral"><button class="hint" data-act="hint">${icon('bulb',19)}给我提示</button></div>`}`;
  if(play&&!r.done&&state.auto&&!state.readInstead)speak(vo(role?6:0))
}
function readingAction(act,i){
  if(page!=='study'||phase()!==3)return false;
  const r=run();
  if(act==='translation'){
    r.showText=true;if(!r.done)r.assisted=true;persist();drawReading();return true
  }
  if(act!=='reply')return false;
  if(r.done)return true;
  if(i===(r.extra?8:3)){
    r.done=true;r.wrong=null;r.story[r.extra]=!r.assisted;chime('good');if(state.auto)speak('story_'+unit().id+'_'+i)
  }else {r.assisted=true;r.wrong=i}
  persist();drawReading();return true
}
function moveOutsideExtra(r){
  r.listenedKey=null;r.done=false;r.hint=false;r.wrong=null;r.assisted=false;r.chosen=0;
  r.extra++;delete r.spelling;
  if(extraActive())openExtra();
  persist();go('study')
}
function hearTwo(r,w){
  const options=r.picks[r.step],l=unit();
  return `<h1>${state.readInstead?w.zh:'你听到的是哪个词？'}</h1>
    <div class="listen-word"><button class="say" aria-label="重听题目" data-act="play" data-key="${w.key}">${icon('speaker',28)}</button><button class="slower" data-act="slow" data-key="${w.key}">慢速听</button></div>
    <div class="choices contrasts">${options.map((k,i)=>{
      const v=words[k],yes=k===w.key&&r.done;
      return `<button class="choice tone${v.tone} ${yes?'yes':r.wrong===k?'oops':''}" data-act="answer" data-key="${k}" ${r.done?'disabled':''}><span class="keycap">${yes?icon('check',19):i+1}</span><span class="object">${pic(k)}</span><strong lang="en">${v.en}</strong><span class="ipa-inline">${ipaOf(v.en)}</span></button>`
    }).join('')}</div>
    ${r.hint||r.wrong!==null||r.done?`<p class="contrast-tip">${l.focus}</p>`:''}${panel(r,w)}`
}
function learningCue(w){
  const first=partsFor(w.en)[0].list[0],abc=w.en[0].toUpperCase();
  return `<div class="intro-phonics">${route==='little'?`<button class="letter-cue" data-act="play" data-key="${audioFor(abc)}">${abc} ${abc.toLowerCase()} ${icon('speaker',17)}</button><span>${first.letters} 在这里读</span>${bitButton(first)}`:partRow(w.en)}</div>`
}

