'use strict'
const assert=require('node:assert/strict')
const {verifyCI}=require('./release.cjs')
const sha='a'.repeat(40),ok={head_sha:sha,event:'push',head_branch:'master',repository:{full_name:'freddie-yu/MiaoEnglish'},status:'completed',conclusion:'success'}
const result=(...runs)=>({ok:true,json:async()=>({workflow_runs:runs})})
async function check(read,fail){
 let time=0,tries=0
 const req=verifyCI(sha,{now:()=>time,pause:async n=>{assert(n>0);time+=n},log(){},request:async url=>{
   assert.equal(new URL(url).searchParams.get('head_sha'),sha)
   assert(++tries<40)
   return read(tries,time)
 }})
 if(fail)await assert.rejects(req,fail)
 else await req
 return time
}
;(async()=>{
 await assert.rejects(verifyCI(''),/Missing Git commit/)
 assert.equal(await check(()=>result(ok)),0)
 const slow=await check((n,t)=>{
   if(n===1)return result()
   if(n===2)throw new Error('transient')
   if(n===3)return {ok:false,status:429,headers:{get:()=>15}}
   if(n===4)return result({...ok,head_sha:'b'.repeat(40)},{...ok,event:'pull_request'},{...ok,head_branch:'test'},{...ok,repository:{full_name:'another/repo'}})
   return t<220000?result({...ok,status:'in_progress',conclusion:null}):result(ok)
 })
 assert(slow>=220000&&slow<270000)
 for(const conclusion of ['failure','cancelled','skipped'])assert.equal(await check(()=>result({...ok,conclusion}),/blocking publication/),0)
 const end=await check(()=>result({...ok,head_sha:'b'.repeat(40)}),/before timeout/)
 assert.equal(end,12*60000)
 console.log('Release checks OK: delayed CI, rate limits, temporary failures, exact revision, fail closed.')
})().catch(err=>{console.error(err);process.exitCode=1})
