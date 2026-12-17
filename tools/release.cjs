'use strict';
const {execFileSync}=require('node:child_process');
const processEnv=process.env;
const run=async()=>{
 // Keep deployment credentials out of GitHub. The Vercel Git app builds the exact checked revision.
 execFileSync(process.execPath,['tools/build.cjs'],{stdio:'inherit'});
 if(processEnv.VERCEL_ENV!=='production')return;
 const sha=processEnv.VERCEL_GIT_COMMIT_SHA;
 if(!/^[0-9a-f]{40}$/.test(sha||''))throw Error('Missing Git commit SHA on production build');
 const repo='freddie-yu/MiaoEnglish';
 const url=`https://api.github.com/repos/${repo}/actions/workflows/ci.yml/runs?event=push&head_sha=${sha}&per_page=5`;
 for(let n=0;n<14;n++){
   if(n)await new Promise(resolve=>setTimeout(resolve,9000));
   let run;
   try{
     const r=await fetch(url,{headers:{Accept:'application/vnd.github+json','User-Agent':'MiaoEnglish-release-check','Cache-Control':'no-cache'},signal:AbortSignal.timeout(7000)});
     if(!r.ok){console.log('CI status response:',r.status);continue}
     const {workflow_runs}=await r.json();
     run=workflow_runs.find(item=>item.head_sha===sha&&item.event==='push'&&item.head_branch==='master'&&item.repository?.full_name===repo);
   }catch(e){console.log('CI check unavailable:',e.message);continue}
   console.log('GitHub Actions',sha,run?.html_url||'awaiting push run',run?.status||'pending');
   if(run?.status!=='completed')continue;
   if(run.conclusion==='success'){console.log('Verified GitHub CI:',run.id,run.conclusion);return}
   throw Error(`CI was ${run.conclusion}, blocking publication.`)
 }
 throw Error('No successful GitHub CI result before timeout. Keep the last good deployment.')
};
run().catch(e=>{console.error(e);process.exitCode=1})

