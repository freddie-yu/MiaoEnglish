'use strict';
// Optional classroom files never leave this origin's browser storage.
const Classroom=(()=>{
 const urls=new Map();
 function set(id,blob){
   if(urls.has(id))URL.revokeObjectURL(urls.get(id));
   urls.set(id,URL.createObjectURL(blob))
 }
 function clear(){for(const url of urls.values())URL.revokeObjectURL(url);urls.clear()}
 let db;
 function request(req){return new Promise((resolve,reject)=>{
    req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)
 })}
 async function init(){
   try{
    const opening=indexedDB.open('miao-english-media-v1',1);
    opening.onupgradeneeded=()=>opening.result.createObjectStore('media');
    db=await request(opening);
    const table=db.transaction('media').objectStore('media');
    const [ids,files]=await Promise.all([request(table.getAllKeys()),request(table.getAll())]);
    ids.forEach((id,i)=>{if(Object.hasOwn(localDigests,id)&&files[i] instanceof Blob)set(id,files[i])});
    if(page==='adults'&&q('#local-summary'))q('#local-summary').textContent=status()
   }catch{db=null}
 }
 const write=async changes=>{
   if(!db)throw Error('Storage unavailable');
   const tx=db.transaction('media','readwrite'),table=tx.objectStore('media');
   if(!changes)table.clear();else for(const [id,blob] of changes)table.put(blob,id);
   return new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error)})
 };
 const ready=init();
 function status(){
   const n=[...urls.keys()].filter(k=>k.startsWith('tb')).length;
   return urls.size?`本机有 ${n} 条原声和 ${urls.size-n} 页课本。未导入的课次可听课程示范。`:'默认使用课程示范音。已有四上配套材料时，可以导入原声及课本页。'
 }
 function panel(){
   return `<details class="media-import"><summary>本机教材 · 导入或移除</summary><p id="local-summary">${status()}</p>
   <p>选择配套音频目录，或离线版 source 下的 assets 目录。仅在本机核对已知文件并保存，不会将文件发送到服务器。共用设备用完后请移除。</p>
   <div class="t-actions"><label class="outline-btn">选择文件夹<input id="local-folder" type="file" webkitdirectory multiple></label>
    <label class="outline-btn">选择音频文件<input id="local-files" type="file" accept="audio/mpeg" multiple></label>
    ${urls.size?'<button class="text-btn" id="clear-library">移除本机教材</button>':''}</div><p role="status" id="import-result"></p></details>`
 }
 function finish(text){
   if(page!=='adults')return;
   render();const el=q('.media-import');if(!el)return;el.open=true;q('#import-result').textContent=text
 }
 document.addEventListener('change',async e=>{
    if(!['local-folder','local-files'].includes(e.target.id))return;
    const files=Array.from(e.target.files);e.target.value='';
    const results=new Map(),progress=q('#import-result');
    if(!files.length)return;
    progress.textContent='正在本机核对材料…';await ready;
    try{
      for(const file of files){
        if(file.size>24*1024*1024)continue;
        const m=file.name.match(/^(?:(\d{2})\s.+\.mp3|tb(\d+)\.mp3|text(\d+)\.webp)$/i);
        if(!m)continue;
        const key=m[3]?'text'+Number(m[3]):'tb'+Number(m[1]||m[2]);
        if(!localDigests[key]||results.has(key))continue;
        const bytes=await file.arrayBuffer(),raw=await crypto.subtle.digest('SHA-256',bytes);
        const hash=Array.from(new Uint8Array(raw),v=>v.toString(16).padStart(2,'0')).join('');
        if(!localDigests[key].includes(hash))continue;
        results.set(key,new Blob([bytes],{type:m[3]?'image/webp':'audio/mpeg'}));
        progress.textContent=`已匹配 ${results.size} 个文件…`
      }
    }catch{progress.textContent='请在 HTTPS 页面中重新选择原文件。';return}
    if(!results.size){progress.textContent='没有匹配的录音或课本页，请选择本册配套资源的原始文件。';return}
    let saved=true;try{await write(results)}catch{saved=false}
    results.forEach((file,id)=>set(id,file));
    finish(`已匹配 ${results.size} 个文件。`+(saved?'材料已保存在当前浏览器。':'本机存储不可用，本次打开期间仍可使用。'))
 });
 document.addEventListener('click',async e=>{
    if(e.target.id!=='clear-library'||!confirm('从这个浏览器移除导入的课本和录音？学习记录和原始文件会保留。'))return;
    await ready;
    try{if(db)await write(null);clear();finish('本机教材已移除。')}catch{note('移除失败，请检查浏览器存储设置。')}
 });
 function lesson(info){
   const {d,w,j,demo}=info;
   const pages=(d.pp||[]).filter(p=>urls.has('text'+p));
   const audio=urls.get('tb'+d.clip);
   if(audio)return {pages,audio,quiz:d.quiz,original:true};
   // Select an alternate sentence from this week's lessons, never another correct excerpt.
   const sentence=text=>text.trim().split(/(?<=[.!?])\s+/)[0];
   const alt=Array.from({length:4},(_,i)=>w.days[(j+i+1)%5].model)
     .map(sentence).find(line=>!d.model.toLowerCase().includes(line.toLowerCase()));
   return {pages,audio:audioURL(demo),quiz:['你听到了下面哪一句？',sentence(d.model),alt],original:false}
 }
 return {panel,lesson,page:p=>urls.get('text'+p),ready}
})();

