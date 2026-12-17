// Simulate a regular school week in isolation. No browser data or real child records.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm'),path=require('node:path');
const names=['course','resources','phonics','term-content','term-sounds','term-talk','term-reader','term-engine'];
const code=names.map(m=>fs.readFileSync(path.join(__dirname,'scripts',m+'.js'),'utf8')).join('\n');
const clock={now:()=>now};
let now=0;
const env=vm.runInNewContext(code+`
let state={},route;
function reset(k){state={};route=k}
function persist(){}function dueTokens(){return []}function shuffled(x){return x.slice()}
;({J:Journey,reset})`,{Date:clock});
const {J,reset}=env;
for(const school of ['little','primary']){
 for(const misses of [false,true]){
  reset(school);
  const planned=[],mistakes=new Map(),retried=new Set(),bridges=new Set(),access=new Set();
  let main=0,seen=0,success=0,maxDue=0,interleaved=0,review=0;
  const D=86400000;
  for(let i=0;i<147;i++){
    if(i%7>=5)continue;
    now=D*(20000+i);const r=J.stagePlan(i);main++;
    assert(r.tasks.filter(t=>t.review).length<=(school==='little'?3:4));
    assert.equal(J.current(),i);
    const old=r.tasks.filter(t=>t.review);
    if(old.some(t=>J.word(t.id).week<Math.floor(i/7)))interleaved++;
    if(i>=7)review++;
    for(const t of r.tasks){
      if(t.kind==='reply'){bridges.add(t.target);r.reply={target:t.target,outcome:'self'}}
      if(!t.id||t.kind==='learn')continue;
      if(t.review){
        assert(access.has(t.id));planned.push(t.id);
        if(mistakes.has(t.id)&&mistakes.get(t.id)<i)retried.add(t.id);
      }
      access.add(t.id);
      const wrong=misses && !t.review && !mistakes.has(t.id) && +t.id.slice(1)%4===0 && ['type','find'].includes(t.kind);
      if(wrong)mistakes.set(t.id,i);
      J.observe(r,t,!wrong);
      const e=r.records.at(-1);
      if(e.cold&&e.gap>=7){seen++;if(e.ok)success++}
    }
    maxDue=Math.max(maxDue,J.openDue().length);
    J.finish(r);
  }
  const active=Object.keys(J.data().mem),confirmed=active.filter(k=>J.data().mem[k].retained);
  console.log({school,misses,main,interleaved,review,unique:active.length,roles:bridges.size,delayedAttempts:seen,delayedDistinct:confirmed.length,mistakes:mistakes.size,reappeared:retried.size,backlog:maxDue});
  assert.equal(main,105);assert.equal(active.length,84);
  assert.equal(mistakes.size,retried.size);
  assert(confirmed.length>=50);
 }
}
