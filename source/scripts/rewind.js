'use strict';
// Classic extension lessons and free spelling have older saved formats.
// Keep their existing answers immutable and move a view cursor through them.
const ClassicBack=(()=>{
 let old=null
 const preview=()=>old
 function clear(){old=null}
 function snap(r){
   const {previous,later,...body}=r
   return JSON.parse(JSON.stringify(body))
 }
 function remember(r){(r.previous??=[]).push(snap(r))}
 function load(r,s){
   for(let k of Object.keys(r))if(k!=='previous'&&k!=='later')delete r[k]
   Object.assign(r,s);persist();go('study')
 }
 function step(){
   if(page==='win'){
     if(!state.lastTrip||recap?.at!==state.lastTrip.at){go('islands');return}
     old=JSON.parse(JSON.stringify(state.lastTrip.record));old.previous?.pop()
     go('study');return
   }
   const r=run()
   if(!r?.previous?.length){clear();go('islands');return}
   ;(r.later??=[]).push(snap(r));load(r,r.previous.pop())
 }
 function forward(r){
   if(r.later?.length){remember(r);load(r,r.later.pop());return true}
   if(old){clear();celebrate=false;go('win');return true}
   return false
 }
 function heard(key){
    if(run()&&!run().done&&phase()<2&&target().key===key){run().listenedKey=key;persist()}
 }
 function ready(key){
    if(run().listenedKey===key)return true
    if(state.readInstead){run().assisted=true;return true}
    if(player.paused)speak(key)
    note('先听完再选。');return false
 }
 return {remember,forward,step,clear,preview,heard,ready}
})()
const SpellBack=(()=>{
 let from='home'
 function enter(p){from=p}
 function problem(r){
   const old=r.stages?.[r.index];if(old)return old;
   const a=r.answers[r.index],p=freshPuzzle(r.tokens[r.index]);
   if(a)Object.assign(p,{done:true,ok:a.ok,improved:a.improved,pos:toPrompt(p.token).letters.length})
   return p
 }
 function step(){
   const r=currentRound();
   if(!r||!r.index&&!r.finished){
     if(from==='studio'&&route==='primary'){go('home');Studio.action('words');return true}
     if(['islands','book','chart','shelf'].includes(from)){go(from);return true}
     return false
   }
   if(!r.finished)(r.stages??=[])[r.index]=r.p;
   r.finished=false;r.index=Math.max(0,r.index-1);r.p=problem(r);
   persist();go('spell');return true
 }
 return {problem,step,enter}
})()
