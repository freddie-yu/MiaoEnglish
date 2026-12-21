'use strict';
// Create reproducible flat POSIX tar archives without local paths, user names or timestamps.
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const folder=path.join(__dirname,'..','media'),src=path.join(__dirname,'..','source','assets');
const manifest={},chunks=new Map();
const hash=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const groups={};
for(const dir of ['audio','images','mouth']){
 for(const file of fs.readdirSync(path.join(src,dir)).sort()){
   const name=dir+'/'+file;

   assert(/^[\w-]+\.(mp3|webp|svg|wav)$/.test(file),file);
   const data=fs.readFileSync(path.join(src,name));assert(data.length>0);
   let category=dir;
   if(dir==='audio'){
     const m=file.match(/^(?:demo|say|cn|pair|blue|ask|tell|sound)([LP])?/);
     category=/^(ipa|abc)/.test(file)?'sounds':file.startsWith('story_')?'stories':m?m[1]==='P'?'primary':'little':'islands'
   }
   if(/^tb\d+\.mp3$/.test(file))category='textaudio';
   if(/^text\d+\.webp$/.test(file))category='textpage';
   if(/^vocab/.test(file))category='vocabulary';
   if(/^shore/.test(file))category=dir==='audio'?'shoresound':'shoreart';
   (groups[category]??=[]).push({name,data})
 }
}
const oct=(n,w)=>n.toString(8).padStart(w-1,'0')+'\0';
for(const [cat,files] of Object.entries(groups)){
 let p=0;
 while(p<files.length){
  const blocks=[],entries=[];
  let n=0;
  while(p<files.length&&n+files[p].data.length<1030000){
   const {name,data}=files[p++];const h=Buffer.alloc(512);
   h.write(name,0);h.write(oct(420,8),100);h.write(oct(0,8),108);h.write(oct(0,8),116);
   h.write(oct(data.length,12),124);h.write(oct(0,12),136);h.write('        0',148);h.write('ustar\0'+'00',257);
   h.write(oct(h.reduce((a,b)=>a+b,0),7)+' ',148);
   blocks.push(h,data,Buffer.alloc((512-data.length%512)%512));entries.push(name);n+=data.length
  }
  assert(entries.length>0,'Oversize media');
  blocks.push(Buffer.alloc(1024));
  const bytes=zlib.gzipSync(Buffer.concat(blocks),{level:6});
  const no=(chunks.get(cat)||0)+1;chunks.set(cat,no);
  const fname=cat+'-'+String(no).padStart(2,'0')+'.tar.gz';
  fs.writeFileSync(path.join(folder,fname),bytes);manifest[fname]={sha256:hash(bytes),files:entries}
 }
}
for(const f of ['three.min.js','nunito.woff2','noto-sc.woff2'])manifest[f]={sha256:hash(fs.readFileSync(path.join(folder,f)))};
fs.writeFileSync(path.join(folder,'index.json'),JSON.stringify(manifest,null,2)+'\n');
console.log('Wrote',chunks)

