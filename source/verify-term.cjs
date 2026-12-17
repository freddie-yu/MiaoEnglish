const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,p),'utf8');
const at=p=>assert.ok(fs.statSync(path.join(__dirname,p)).size>256,p);
const clip=n=>at('assets/audio/'+n+'.mp3');
const image=n=>at('assets/images/'+n+'.webp');
const modules=['course','resources','phonics','term-content','term-sounds','term-talk','term-reader','term-engine'];
let app=vm.runInNewContext(modules.map(m=>read('scripts/'+m+'.js')).join('\n')+`
let route='',state={};
function persist(){}
function shuffled(a){return [...a]}
function dueTokens(){return []}
function setRoute(id){route=id;state={}}
;({J:Journey,setRoute,tonesUS,replyCards,listenPairs,blueBook,firstSounds})`,{});
const {J,setRoute,tonesUS}=app;
assert.equal(app.blueBook.length,21);
assert.equal(new Set(app.firstSounds.map(a=>a[0])).size,26);
for(const [n,chapter] of app.blueBook.entries()){clip('blueP'+n);assert.equal(chapter.length,5)}
for(const [k,example,chunk] of app.firstSounds){
   clip('soundL'+k);assert(example.includes(k)&&tonesUS[k.toUpperCase()]);chunk.split('+').forEach(s=>assert(tonesUS[s],s))
}
assert.equal(app.listenPairs.length,42);
assert.equal(Object.keys(app.replyCards).length,84);
for(const [id,lines] of Object.entries(app.replyCards)){
   clip('ask'+id);clip('tell'+id);
   assert(lines[2].toLowerCase().includes(J.word(id).en.toLowerCase()))
}
for(const [n,[a,b]] of app.listenPairs.entries()){
   clip('pairL'+n);assert.notEqual(J.word(a).im,J.word(b).im);
   assert(Math.max(J.word(a).week,J.word(b).week)<=Math.floor(n/2));
}
let tracks=new Set(),plan=new Set(),words=0,quizzes=0,cards=0;
for(const c of ['little','primary']){
 setRoute(c);
 assert.equal(J.weeks().length,21);
 for(let i=0;i<147;i++){
  const {w,j,d,guide,demo}=J.dateInfo(i);
  clip(demo);if(!J.primary())clip(guide);
  if(j<5){assert(!plan.has(d.doit));plan.add(d.doit)}
  if(J.primary()&&j<5){assert.equal(d.quiz.length,3);tracks.add(d.clip);assert(require('./textbook.json')[d.clip]);d.pp.forEach(n=>assert(n>=4&&n<=89));quizzes++}
  let r=J.stagePlan(i);
  for(const t of r.tasks){if(t.id&&t.kind!=='learn'){const v=J.word(t.id);assert(v);if(t.kind==='gap')assert(v.lines[t.line].includes('~'));J.observe(r,t,true)}cards++}
  J.finish(r);
 }
 assert.equal(J.completed(),105);assert.equal(J.mastered().length,21);
 for(const v of J.list()){
   if(v.im)image(v.im);
   clip('say'+v.id);clip('say'+v.id+'s0');clip('say'+v.id+'s1');
   const p=J.prompt(v.id);assert.equal(p.flat.map(x=>x.letters).join(''),p.letters);
   for(const f of p.flat)for(const phone of f.phones)assert(tonesUS[phone],v.en+' '+phone);
   words++
 }
}
assert.equal(tracks.size,74);assert.equal(plan.size,210);assert.equal(words,168);
setRoute('primary');
let r={i:0,records:[]},today=1000000000000;
function record(n,line,ok){J.observe(r,{id:'P0',line,kind:'gap',review:true},ok,today+n*86400000);return r.records.at(-1)}
record(0,0,false);
assert(J.data().mem.P0.weak);assert(!record(0,1,true).cold);assert(J.data().mem.P0.weak);
r.i++;assert(J.recall(1,4,today+86400000).includes('P0'));
assert(record(1,0,true).renewed);assert(!record(7,1,true).proof);assert(!record(14,1,true).proof);assert(record(22,0,true).proof);record(23,1,false);assert(!J.data().mem.P0.retained);
setRoute('little');assert.equal(Object.keys(J.data().mem).length,0);
console.log({weeks:42,core:plan.size,weekend:84,expressions:words,textbookQuestions:quizzes,tracks:tracks.size,sampleActivities:cards,retentionChecks:'passed'})

