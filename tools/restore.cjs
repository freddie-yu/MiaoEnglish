'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto'),zlib=require('node:zlib');
const root=path.resolve(__dirname,'..'),media=path.join(root,'media'),source=path.join(root,'source');
const entries=require('../media/index.json');
const hash=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const seen=new Set();
for(const [key,meta] of Object.entries(entries)){
 assert(/^[a-z]+-\d\d\.tar\.gz$|^(three\.min\.js|nunito\.woff2)$/.test(key),'Invalid media container');
 const buf=fs.readFileSync(path.join(media,key));
 assert.equal(hash(buf),meta.sha256,`Checksum failed for ${key}`);
 if(!meta.files){fs.writeFileSync(path.join(source,'lib',key),buf);continue}
 const tar=zlib.gunzipSync(buf,{maxOutputLength:6*1024*1024});
 let off=0;
 for(const file of meta.files){
   assert(/^(audio\/[\w-]+\.(mp3|wav)|images\/[\w-]+\.webp|mouth\/[\w-]+\.svg)$/.test(file),file);
   assert(!/\/(tb|text)\d+\./.test(file)&&!seen.has(file),`Unexpected or duplicate asset ${file}`);
   const header=tar.subarray(off,off+512);
   assert.equal(header.toString('ascii',0,100).split('\0')[0],file);
   assert.equal(header[156],48,'Only ordinary files may be extracted');
   const size=parseInt(header.toString('ascii',124,136),8);
   off+=512;assert(size>0&&size+off<=tar.length);
   const out=path.join(source,'assets',file);
   fs.mkdirSync(path.dirname(out),{recursive:true});
   fs.writeFileSync(out,tar.subarray(off,off+size));seen.add(file);
   off+=512*Math.ceil(size/512)
 }
 assert.equal(tar.length-off,1024,'Unexpected trailing data in '+key);
}
console.log(`Restored ${seen.size} media files.`)

