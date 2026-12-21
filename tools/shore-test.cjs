'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const text=f=>fs.readFileSync('source/scripts/'+f+'.js','utf8')
const env={state:{},route:'primary',document:{addEventListener(){}},window:{addEventListener(){}},pic:k=>k,shuffled:a=>a.slice().reverse()}
const bundles=['term-content','term-reader','studio-data','studio-plan','checks','shore-data','term-engine','harbor-art','word-art','companion','shore']
const {C,J,Q,S,T,A,W,H}=vm.runInNewContext(bundles.map(text).join('\n')+'\n;({C:ShoreBook,J:Journey,Q:Checks,S:StudioData,T:TalkTogether,A:HarborArt,W:WordArt,H:Shore})',env)
const media=new Set(Object.values(require('../media/index.json')).flatMap(x=>x.files||[]))
const audio=name=>{const n='audio/'+name+'.mp3';assert(media.has(n),n);assert(fs.statSync('source/assets/'+n).size>900,n)}
const art=k=>assert(media.has(`images/${k}.webp`),k)
const normalize=x=>x.toLowerCase().replace(/[\s,.!?。？!"“”]+/gu,' ').trim()
let checks=0,choices=0
function checkQ(info,kind){
  const item=Q.read(kind,info),options=Array.from(item.choices,normalize)
  assert.equal(options.length,new Set(options).size,`${info.n}: ${options}`)
  assert.equal(options[0],normalize(item.answer))
  assert(item.cue&&item.title&&options.every(Boolean))
  if(kind==='track')assert.equal(options.length,info.w.unit>=6?4:3,info.n+' '+options)
  else assert(options.length>=3)
  checks++;choices+=options.length
}
for(const route of ['primary','little']){
 env.route=route;env.state={}
 const school=J.primary(),questions=school?T.primary:T.little
 assert.equal(questions.length,105)
 for(let i=0;i<147;i++){
   const d=J.dateInfo(i),c=T.script(d)
   assert(c.ask.length&&c.model===d.d.model&&c.tryNext.length)
   audio(c.sound);audio(c.demo)
   if(school&&d.j<5)checkQ(d,'track')
   if(school&&d.j===4)checkQ(d,'chapter')
 }
 for(const word of J.list()){
   if(school)assert(W.art(word),word.en)
   else art(word.im)
 }
 if(!school)for(let i=0;i<21;i++){
   const {tasks}=H.build(i)
   assert.equal(tasks.length,5)
   assert.equal(tasks.at(-1).kind,'hunt')
   assert.equal(new Set(tasks.slice(0,4).map(t=>t.id)).size,4)
   for(const t of tasks.slice(0,4)){
    assert(t.options.includes(t.id))
    assert(t.options.length>=2&&t.options.length<=4)
   }
 }
}
env.route='primary';env.state={}
assert.equal(checks,126)
assert.equal(C.islands.length,10);assert.equal(C.ports.length,30)
for(let i=0;i<10;i++){
  art('shore-isle'+i)
  const stops=C.ports.slice(i*3,i*3+3)
  const covered=Array.from(stops).flatMap(item=>Array.from(item.ids)).sort((a,b)=>a-b)
  assert.deepEqual(covered,Array.from(S.units[i]).sort((a,b)=>a-b),`Missing school words in Unit ${i+1}`)
  assert.equal(new Set(stops.map(x=>x.prop)).size,3)
}
for(const k of A.keys)art('shore-'+k)
for(const id of S.units.flat()){
  const word=S.terms[id],cue=W.art(word)
  assert(cue&&!cue.includes('undefined'),word.en)
  if(!cue.includes('<'))art(cue)
  const prop=W.keepsake(word)
  if(prop)art(A.keys.includes(prop)?'shore-'+prop:prop)
}
assert(!W.keepsake(S.terms.find(x=>x.en==='duck')),'duck is a verb in this unit')
const fresh=new Set()
for(const [k,t] of C.ports.entries()){
   assert(t.en&&t.mean&&t.pos&&t.hint&&t.title&&t.parts.length>1&&t.foil)
   assert(!t.parts.includes(t.foil))
   const group=H.build(k)
   assert.equal(group.tasks.at(0).kind,'spot')
   assert.equal(group.tasks.at(-1).kind,'order')
   assert.equal(group.tasks.length,t.ids.length+3)
   for(const item of group.tasks.filter(x=>x.kind==='apply')){
      assert(!fresh.has(item.id));fresh.add(item.id)
      assert(item.q.includes('___')&&item.why)
      assert.equal(item.q.split('___').length,2,'Exactly one blank in question '+item.id)
      assert.equal(new Set(item.answers.map(normalize)).size,3,`Conflicting options ${item.id}`)
      assert(item.answers.every(Boolean))
      assert.equal(C.word(item.id).u,t.unit)
   }
   const [model,caption]=H.extensionViews[k]
   assert(caption)
   for(const prop of [model,t.prop])art(A.keys.includes(prop)?'shore-'+prop:prop)
   for(const type of ['Item','Word','Task','End'])audio('shore'+type+k)
}
assert.equal(fresh.size,172)
let guided=0
for(const id of fresh){
 audio('shoreLine'+id)
 for(const alt of id<142?[false,true]:[false]){
   const [prompt,answer,b,c,why]=C.problem(id,alt),clue=C.first(id,alt)
   assert(clue&&clue.length>6&&clue!==why&&!clue.includes('___'),String(id))
   assert.equal(prompt.split('___').length,2)
   assert.equal(new Set([answer,b,c].map(o=>normalize(o+(alt?C.caseLabel(id,o):'')))).size,3,'Unique, including screen reader names: '+id)
   if(alt)audio('shoreUse'+id)
   guided++
 }
}
assert.equal(guided,314)
const past=Object.assign(H.db().mem,{0:{due:0,weak:true,last:100,port:0,alternate:false}})
const review=H.build(29).tasks.find(t=>t.review)
assert(review?.id===0&&review.alternate)
assert(H.forSpelling().includes(0))
past[0].alternate=true
assert(!H.build(29).tasks.find(t=>t.review).alternate)
assert.deepEqual(Array.from(Q.decoys(['work on a','project in groups'],1)),['work on an'])
console.log(`Transfer OK: ${checks} contexts and ${choices} options, 210 family prompts, 30 stops with ${fresh.size} items, 21 preschool hunts.`)
