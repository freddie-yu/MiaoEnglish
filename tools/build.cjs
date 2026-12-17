'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),src=path.join(root,'source'),dest=path.join(root,'dist');
process.chdir(root);
const read=p=>fs.readFileSync(path.join(src,p),'utf8');
const node=p=>execFileSync(process.execPath,[p],{stdio:'inherit'});
node('tools/restore.cjs');
for(const name of ['verify','verify-term','simulate-term'])node('source/'+name+'.cjs');
const html=read('index.html');
const deps=[...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m=>m[1]);
const scripts=deps.filter(k=>k.endsWith('.js'));
for(const f of scripts)new vm.Script(read(f),{filename:f});
const {lessons,choices}=vm.runInNewContext(['term-content','term-reader','term-talk','term-engine','media-ids','local-media'].map(n=>read(`scripts/${n}.js`)).join('\n')+`
let route='primary',state={};function audioURL(d){return d}
let lessons=0,choices=0;
for(let i=0;i<147;i++){
 if(i%7>=5) continue;
 const info=Journey.dateInfo(i),test=Classroom.lesson(info);
 if(test.original||test.quiz.length!==3||!test.quiz[2]||test.quiz[1]===test.quiz[2]||!info.d.model.includes(test.quiz[1])||info.d.model.toLowerCase().includes(test.quiz[2].toLowerCase()))throw Error('Invalid fallback #'+i);
 const {d}=info;
 if(!localDigests['tb'+d.clip]||d.pp.some(n=>!localDigests['text'+n]))throw Error('Missing classroom file id');
 lessons++;choices+=test.quiz.length-1
}
;({lessons,choices})`,{document:{addEventListener(){}}});
assert.equal(lessons,105);
console.log('Public listening exercises:',lessons,'options:',choices);
// Only these public runtime files can enter the output. Never copy the source tree wholesale.
if(fs.existsSync(dest)){
 assert(fs.lstatSync(dest).isDirectory()&&!fs.lstatSync(dest).isSymbolicLink());
 fs.rmSync(dest,{recursive:true})
}
const media=require('../media/index.json');
const files=new Set(['index.html','about.html',...deps,'lib/nunito.woff2','lib/nunito-LICENSE.txt','lib/three-LICENSE.txt','lib/everyone-can-use-english-LICENSE.txt']);
for(const item of Object.values(media))for(const name of item.files||[])files.add('assets/'+name);
const digest=crypto.createHash('sha256');
for(const name of Array.from(files).sort()){
 assert(/^[a-zA-Z0-9_./-]+$/.test(name)&&!name.includes('..')&&!name.startsWith('/')&&!/([^a-z]|^)(tb|text)\d+\.|\.(pdf|xlsx|csv|cjs)$/i.test(name),name);
 const input=path.join(src,name),out=path.join(dest,name);
 assert(fs.lstatSync(input).isFile(),name);
 fs.mkdirSync(path.dirname(out),{recursive:true});const bytes=fs.readFileSync(input);
 fs.writeFileSync(out,bytes);digest.update(name).update('\0').update(bytes)
}
const build=digest.digest('hex').slice(0,16);
const commit=process.env.VERCEL_GIT_COMMIT_SHA||process.env.GITHUB_SHA||'local';
fs.writeFileSync(path.join(dest,'version.json'),JSON.stringify({build,commit,files:files.size}));
console.log('Ready:',build,files.size,'files')

