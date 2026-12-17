'use strict';
// Cache only small letter/phoneme recordings. Keep the upstream audio files intact.
// Detect leading and trailing silence once, leaving enough room for soft consonants.
const shortClips=new Map();
let shortSource=null;
function stopShort(){
  if(shortSource){
    shortSource.onended=null;
    try{shortSource.stop()}catch{}
    shortSource.disconnect();shortSource=null
  }
}
function shortClip(id){
  if(shortClips.has(id))return shortClips.get(id);
  const bytes=Uint8Array.from(atob(embedded.audio[id].split(',')[1]),c=>c.charCodeAt(0));
  const decoded=ac.decodeAudioData(bytes.buffer).then(buffer=>{
    const samples=buffer.getChannelData(0),rate=buffer.sampleRate;
    let peak=0;
    for(const v of samples)peak=Math.max(peak,Math.abs(v));
    const start=Math.max(0,samples.findIndex(v=>Math.abs(v)>=peak*.009)/rate-.059);
    let end=samples.length-1;
    while(end>0&&Math.abs(samples[end])<peak*.009)end--;
    return {buffer,start,duration:Math.max(.1,Math.min(buffer.duration,end/rate+.105)-start)}
  });
  shortClips.set(id,decoded);return decoded
}
function playShort(id,expected,done,otherwise){
  if(typeof embedded==='undefined'||!window.AudioContext||state.slow||!/^(ipa\d+|abc[a-z])$/.test(id)){
    otherwise();return
  }
  try{
    ac??=new AudioContext();
    if(ac.state==='suspended')ac.resume().catch(()=>{});
    shortClip(id).then(({buffer,start,duration})=>{
      if(requestId!==expected)return;
      if(ac.state!=='running'){otherwise();return}
      const source=ac.createBufferSource();
      shortSource=source;source.buffer=buffer;source.connect(ac.destination);
      source.onended=()=>{
        source.disconnect();
        if(shortSource===source)shortSource=null;
        done()
      };
      source.start(0,start,duration)
    }).catch(()=>{if(requestId===expected)otherwise()})
  }catch{otherwise()}
}

