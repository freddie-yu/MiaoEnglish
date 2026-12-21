'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const text=n=>fs.readFileSync('source/scripts/'+n+'.js','utf8')
const context={state:{},document:{addEventListener(){}},window:{addEventListener(){}}}
const model=vm.runInNewContext(['course','paths','resources','phonics','term-sounds','studio-sounds','studio-data','studio-print','studio-plan','outfit','studio'].map(text).join('\n')+`
;({Studio,StudioData,PrintPassages,ReadingClues,partsFor,tonesUS,studioPlan})`,context)
const {Studio,StudioData:{terms,books,units,labels},PrintPassages,partsFor,tonesUS}=model
assert.equal(books.length,20)
assert.equal(PrintPassages.length,20)
assert.equal(model.ReadingClues.length,20)
for(let k=0;k<books.length;k++){
 const group=model.ReadingClues[k];assert.equal(group.length,5)
 group.forEach(([ns,hint],id)=>{
   assert(hint.length>6&&ns.length>0)
   for(const n of ns)assert(id===4?(PrintPassages[k][n]??books[k].lines[n]?.[2]):books[k].lines[n]?.[2],k+' / '+id+' / '+n)
 })
}
assert.deepEqual(Array.from(units,v=>v.length),[15,9,19,13,13,11,14,18,14,16])
const media=new Set(Object.values(require('../media/index.json')).flatMap(t=>t.files||[]))
for(let p=4;p<90;p++)assert(media.has(`images/text${p}.webp`))
for(let i=1;i<=74;i++)assert(media.has(`audio/tb${i}.mp3`))
const catalog=require('../source/textbook.json')
for(let i of Object.values(labels))assert(terms[i])
for(let t of terms)assert(media.has('audio/vocab'+t.id+'.mp3'))
const unique=new Set()
for(let [n,list] of units.entries()){
 const scheduled=Array.from({length:10},(_,d)=>model.studioPlan(n,d))
 assert.deepEqual(scheduled.flatMap(x=>Array.from(x.ids)),Array.from(list))
 for(let b of [2*n,2*n+1]){
  const days=scheduled.filter(x=>x.b===b)
  assert.deepEqual(days.flatMap(x=>Array.from({length:x.end-x.start},(_,i)=>i+x.start)),Array.from(books[b].lines.keys()))
  assert.equal(days.filter(x=>x.quiz).length,1)
 }
 for(let i of list){
  let t=terms[i]
  assert.equal(t.u,n);assert(t.zh&&t.why&&t.pos)
  assert.equal(new Set(t.options).size,3)
  assert.equal(t.clean,t.en.toLowerCase().replace(/[^a-z ]/g,'').replace(/ +/g,' '))
  assert(!unique.has(t.clean));unique.add(t.clean)
  for(let p of partsFor(t.clean)){
    assert.equal(p.list.map(l=>l.letters).join(''),p.word)
    for(let v of p.list.flatMap(q=>q.phones))assert(tonesUS[v],`${p.word} ${v}`)
  }
 }
}
const s=context.state
let count=0
for(let [b,t] of books.entries()){
 assert.equal(t.quiz.length,5)
 assert(t.diff&&t.n&&t.page)
 let end=0
 for(let [j,[a,z,line]]of t.lines.entries()){
  assert(a>=end&&z>a&&line.length>1&&z<=catalog[t.n].seconds+.5,`Unaligned ${t.n} ${a} ${line}`)
  end=z;count++
 }
 for(let q of t.quiz){assert(q.length===5&&q[4]);assert.equal(new Set(q.slice(1,4)).size,3)}
 for(let i of Object.keys(PrintPassages[b]))assert(t.lines[i])
}
for(let [n,list] of units.entries()){
 assert(!Studio.complete(n))
 for(let k of [n*2,n*2+1]){
   books[k].lines.forEach((_,i)=>s.studio.lines[k+'-'+i]={mode:'self'})
   books[k].quiz.forEach((_,i)=>s.studio.q[k+'-'+i]=1)
 }
 for(let i of list)s.studio.mem[i]={use:1,spell:1}
 assert(Studio.complete(n))
 for(let i of list)for(let p of ['use','spell']){
  s.studio.mem[i][p]=0;assert(!Studio.complete(n));s.studio.mem[i][p]=1
 }
 for(let key of ['lines','q']){
  const k=n*2+'-0',value=s.studio[key][k]
  delete s.studio[key][k];assert(!Studio.complete(n));s.studio[key][k]=value
 }
}
assert.equal(count,274)
console.log('Textbook OK:',count,'audio cues,',unique.size,'spelling targets, 100 comprehension and 142 usage questions, 10 mastery gates.')
