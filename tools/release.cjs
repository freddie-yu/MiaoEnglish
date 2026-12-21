'use strict';
const {execFileSync}=require('node:child_process');
// The CI job may run for ten minutes, and the runner may also spend time in a queue.
// Poll less frequently as the wait grows, with a hard upper bound even after transient failures.
async function verifyCI(sha,{request=fetch,now=Date.now,pause=ms=>new Promise(done=>setTimeout(done,ms)),log=console.log}={}){
 if(!/^[0-9a-f]{40}$/.test(sha||''))throw Error('Missing Git commit SHA on production build');
 const repo='freddie-yu/MiaoEnglish';
 const url=`https://api.github.com/repos/${repo}/actions/workflows/ci.yml/runs?event=push&head_sha=${sha}&per_page=5`;
 const until=now()+12*60000;
 for(let n=0;now()<until;n++){
   if(n)await pause(Math.min(until-now(),n<=6?12000:30000));
   if(now()>=until)break;
   let run;
   try{
     const r=await request(url,{headers:{Accept:'application/vnd.github+json','User-Agent':'MiaoEnglish-release-check','Cache-Control':'no-cache'},signal:AbortSignal.timeout(Math.max(1,Math.min(7000,until-now())))});
     if(!r.ok){
       log('CI status response:',r.status)
       const seconds=Number(r.headers?.get('retry-after'))
       if((r.status===429||r.status===403)&&seconds>0)await pause(Math.max(0,Math.min(until-now(),seconds*1000)))
       continue
     }
     const {workflow_runs}=await r.json();
     run=workflow_runs.find(item=>item.head_sha===sha&&item.event==='push'&&item.head_branch==='master'&&item.repository?.full_name===repo);
   }catch(e){log('CI check unavailable:',e.message);continue}
   log('GitHub Actions',sha,run?.html_url||'awaiting push run',run?.status||'pending');
   if(now()>=until)break;
   if(run?.status!=='completed')continue;
   if(run.conclusion==='success'){log('Verified GitHub CI:',run.id,run.conclusion);return}
   throw Error(`CI was ${run.conclusion}, blocking publication.`)
 }
 throw Error('No successful GitHub CI result before timeout. Keep the last good deployment.')
};
async function run(){
 // Vercel builds the same revision checked by GitHub, without exchanging CI credentials.
 execFileSync(process.execPath,['tools/build.cjs'],{stdio:'inherit'});
 if(process.env.VERCEL_ENV==='production')await verifyCI(process.env.VERCEL_GIT_COMMIT_SHA)
}
module.exports={verifyCI}
if(require.main===module)run().catch(e=>{console.error(e);process.exitCode=1})

