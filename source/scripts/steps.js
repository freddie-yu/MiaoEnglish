'use strict';
// One same-document entry while inside a view. Back can never push the user
// out of an unfinished task, and the home screen releases that entry.
const Steps=(()=>{
 let pushed=!!history.state?.miaoTask,inPop=false,retiring=false,keyboard=false;
 function needs(){return modal.open||page!=='home'}
 function sync(){
   if(inPop||retiring)return;
   if(needs()&&!pushed){
     try{history.pushState({miaoTask:true},'');pushed=true}catch{}
   }else if(!needs()&&pushed){
     retiring=true;
     try{history.back()}catch{retiring=false;pushed=false}
   }
 }
 function back(){
   if(modal.open){closeModal();return}
   if(page==='daily'){Lesson.back();return}
   if(page==='result'){Lesson.revisit();return}
   if(page==='studio'){Studio.back();return}
   if(page==='shore'){Shore.back();return}
   if(page==='study'||page==='win'){ClassicBack.step();return}
   if(page==='spell'&&SpellBack.step())return;
   if(page==='theater'){go('chart');return}
   if(page==='islands'){Shore.open();return}
   if(page==='book'){go('shelf');return}
   if(page!=='home')go('home')
 }
 function readChanged(){
   closeModal();
   if(['daily','shore','study'].includes(page))render();
   note(state.readInstead?'已切换为自读。听辨将单独记录。':'已恢复听读。')
 }
 function focus(){
   const host=q('main');if(!host||modal.open)return;
   host.tabIndex=-1;host.focus({preventScroll:true})
 }
 function prev(label='上一步',act='return',cls=''){
   return `<button type="button" data-act="${act}" class="step-back ${cls}" aria-label="${label}">${icon('back',20)}<span>${label}</span></button>`
 }
 window.addEventListener('popstate',e=>{
   if(retiring){retiring=false;pushed=false;sync();return}
   if(e.state?.miaoTask){pushed=true;sync();return}
   if(!pushed)return;
   pushed=false;inPop=true;
   try{back()}finally{inPop=false;sync()}
 });
 document.addEventListener('keydown',e=>{if(e.key==='Tab'||e.key==='Enter')keyboard=true},true);
 document.addEventListener('pointerdown',()=>{keyboard=false},true);
 function restore(selector){if(keyboard&&!modal.open)q(selector)?.focus({preventScroll:true})}
 queueMicrotask(sync);
 return {back,prev,focus,sync,restore,readChanged}
})();
