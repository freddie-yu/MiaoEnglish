'use strict';
// Run with node verify.cjs. Local checks only, using the bundled source and Git blob IDs.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict'),vm=require('node:vm');
const file=p=>path.join(__dirname,p);
const text=p=>fs.readFileSync(file(p),'utf8');
const manifest=JSON.parse(text('resources.json'));
const audio=fs.readdirSync(file('assets/audio')),images=fs.readdirSync(file('assets/images'));
const ids=new Set(audio.map(n=>path.parse(n).name));
assert.equal(ids.size,audio.length,'Duplicate audio IDs');
const requireAudio=id=>assert(ids.has(id),`Missing audio ${id}`);
const requireImage=id=>assert(images.includes(id+'.webp'),`Missing image ${id}`);
const checkAsset=(entry,sub,ext)=>{
  const bytes=fs.readFileSync(file(`assets/${sub}/${entry.id}.${ext}`));
  const hash=crypto.createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
  assert.equal(hash,entry.sha,`Unexpected contents of ${entry.file}`);
};
for(const x of Object.values(manifest.files))checkAsset(x,'audio','mp3');
for(const x of manifest.mouth)checkAsset(x,'mouth','svg');
const context=vm.createContext({});
const source=['course','paths','resources','phonics','spelling'].map(n=>text('scripts/'+n+'.js')).join('\n');
context.document={addEventListener(){}};
const api=vm.runInContext(source+`\n({useCourse,toPrompt,partsFor,voiceKey,tonesUS,alternatives,getWords:()=>words,getCourse:()=>course,routeVoices,paths})`,context);
for(const [s,info] of Object.entries(manifest.files))assert.equal(api.tonesUS[s][0],info.id);
assert.equal(JSON.stringify(api.alternatives),JSON.stringify(manifest.spell));
for(const key of Object.keys(api.routeVoices()))requireAudio(key);
let count=0,lessons=0;
for(const id of Object.keys(api.paths)){
  api.useCourse(id);
  const course=api.getCourse(),words=api.getWords();
  assert.equal(Object.keys(words).length,course.length*4);
  for(const l of course){
    requireImage(l.id);requireAudio(l.id);
    assert.equal(l.keys.length,4);assert.equal(l.story.length,11);
    for(const n of [0,3,4,6,8,9])requireAudio('story_'+l.id+'_'+n);
    for(const k of l.keys){
      const w=words[k];
      requireImage(k);requireAudio(k);requireAudio(api.voiceKey(k+'_s'));
      assert.equal(w.chunks.length,3);assert.equal(new Set(w.chunks).size,3);
      for(const m of ['word','phrase']){
        const t=api.toPrompt(m+'.'+k);
        assert.match(t.en,/^[a-z]+( [a-z]+)*$/);requireAudio(t.pronounce);
        assert.equal(t.flat.map(p=>p.letters).join(''),t.letters);
        for(const part of t.flat){
          assert.equal(t.letters.slice(part.start,part.end),part.letters);
          for(const phone of part.phones){
            assert(api.tonesUS[phone],`Missing /${phone}/ in ${t.en}`);requireAudio(api.tonesUS[phone][0])
          }
        }
        count++
      }
    }
    lessons++
  }
}
console.log(`OK: ${lessons} lessons, ${count} spelling prompts, ${audio.length} audio files, ${images.length} images, ${Object.keys(manifest.files).length+manifest.mouth.length} verified upstream files.`);

