'use strict';
const Journey=(()=>{
 const dayMs=86400000,intervals=[1,3,7,14,30],catalog={};
 for(const [path,weeks] of Object.entries(termContent)){
  weeks.forEach((w,i)=>{
    w.unit=path==='primary'?Math.ceil(i/2):i+1;w.index=i;
    w.items.forEach((v,n)=>{
      v.week=i;v.slot=n;catalog[v.id]=v;
      v.sent=v.lines.map(l=>l.replace('~',v.en));
      v.clean=v.en.toLowerCase().replaceAll("'","");
    })
  })
 }
 const data=()=>state.term??={cursor:0,mem:{},runs:{},days:{},log:[],stars:[],pinned:[],observations:{}};
 const primary=()=>route==='primary',weeks=()=>termContent[route],word=id=>catalog[id];
 const title=(i)=>primary()?i?`Unit ${Math.ceil(i/2)} · ${i%2?'上':'下'}`:'Starter':`第 ${i+1} 周`;
 const dInfo=i=>{
   let w=weeks()[Math.floor(i/7)],d=i%7;
   if(d<5)return w.days[d];
   const p=primary();
   const sat=p?`把「${w.work}」画成三格漫画，标出本周两个表达。再选一个前面学过的词改掉结局。`:`画两张小卡片，先用英语说给家人听。把两张卡交换位置，再用这周的英语介绍一遍。`;
   const sun=p?`不看范例，重新做一次「${w.work}」。请听众临时改一个条件，换一个时间、地点或人物再说一遍。`:`当一回小老师，给玩偶上课。带它念这周的两句话，再把主角换成另一件东西。`;
   return {name:d===5?'画给家人猜':'换我当小老师',doit:d===5?sat:sun,model:w.days[d===5?2:4].model,optional:true}
 };
 const list=()=>weeks().flatMap(w=>w.items);
 const completed=()=>Object.keys(data().days).filter(i=>+i%7<5).length;
 const finishedWeek=i=>[0,1,2,3,4].every(j=>data().days[i*7+j]);
 const mastered=()=>weeks().filter(w=>finishedWeek(w.index));
 const current=()=>data().cursor;
 function dateInfo(i){
   const w=weeks()[Math.floor(i/7)],j=i%7,d=dInfo(i),n=w.index*5+Math.min(j,4);
   return {i,w,j,d,n,hrs:primary()?'15–25':'10–15',demo:'demo'+(primary()?'P':'L')+(j===5?n-2:n),guide:j<5?'cn'+n:j===5?'cnSat':'cnSun'}
 }
 const openDue=(now=Date.now())=>Object.keys(data().mem).filter(id=>data().mem[id].due<=now).sort((a,b)=>data().mem[a].due-data().mem[b].due);
 function recall(i,max,now=Date.now()){
   const m=data().mem,w=Math.floor(i/7),pool=Object.keys(m).filter(k=>catalog[k]&&m[k].seen);
   const picks=[],put=k=>{if(k&&!picks.includes(k)&&picks.length<max)picks.push(k)};
   const cold=pool.filter(k=>now-m[k].last>=dayMs*.85).sort((a,b)=>m[a].last-m[b].last);
   const due=openDue(now);
   const weak=pool.filter(k=>m[k].weak&&m[k].session!==i).sort((a,b)=>m[a].last-m[b].last);
   put(due.find(k=>m[k].weak)||weak[0]);
   if(typeof Shore!=='undefined')put(Shore.forLesson()[0]);
   put(due.find(k=>now-m[k].last>=7*dayMs));
   put(due[0]);if(max>2)put(weak[1]);
   due.forEach(put);
   // When sessions are closer together, still bring known material back in a different setting.
   const back=pool.filter(k=>word(k).week<w).sort((a,b)=>m[a].last-m[b].last);
   put(back.find(k=>word(k).week===w-1));put(back.find(k=>word(k).week<=w-3));
   cold.forEach(put);back.forEach(put);
   pool.filter(k=>m[k].session!==i).sort((a,b)=>m[a].last-m[b].last).forEach(put);
   return picks
 }
 function legacy(){
   if(!primary())return;
   const found=dueTokens().find(k=>state.spells[k]?.ok===false);
   return found
 }
 function variant(id){
   const m=data().mem[id];
   if(!m)return 0;
   return (m.line??0)===0?1:0
 }
 function observe(r,t,ok,now=Date.now()){
   if(t.logged||!t.id)return;
   t.logged=true;
   const s=data(),m=s.mem[t.id]??={first:now,seen:0,fail:0,streak:0,weak:false,hits:0};
   const gap=m.last==null?0:Math.max(0,Math.floor((now-m.last)/dayMs));
   const changed=t.line!=null&&t.line!==m.line;
   const cold=gap>=1&&!!t.review&&changed&&!t.selfRead;
   const renewed=ok&&cold&&m.weak;
   const proof=ok&&cold&&gap>=7;
   if(!ok){
     m.weak=true;m.fail++;m.streak=0;m.due=now+dayMs;m.err=t.kind;m.lastError=now;m.retained=0
   }else if(t.selfRead){
     // Reading is real practice, but it is not evidence that a listening difficulty has gone away.
     m.due=Math.min(m.due||Infinity,now+dayMs);
   }else{
     m.hits++;
     if(!m.seen||gap>=1||(!m.weak&&m.hits===1)){
       m.streak=Math.min(intervals.length,(m.streak||0)+1);
       m.due=now+intervals[m.streak-1]*dayMs;
       if(gap>=1)m.weak=false
     }
     if(cold)m.used=now;
     if(renewed)m.recovered=now;
     if(proof)m.retained=now
   }
   m.last=now;m.seen++;m.session=r.i;m.kind=t.kind;m.ok=ok;
   if(t.line!=null)m.line=t.line;
   const ev={selfRead:!!t.selfRead,id:t.id,at:now,i:r.i,kind:t.kind,line:t.line,ok,gap,review:!!t.review,cold,renewed,proof};
   r.records.push(ev);s.log.push(ev);
   if(s.log.length>3600)s.log.splice(0,s.log.length-3600);
   persist()
 }
 function stagePlan(i,mode='lesson',one){
   const {w,j,d}=dateInfo(i),p=primary(),ids=w.items.map(x=>x.id),tasks=[];
   const focus=j<4?j:(w.index+j)%4;
   function add(kind,title,id,more={}){
     tasks.push({kind,title,id,...more})
   }
   const review=(id,n)=>{
     let m=data().mem[id],line=variant(id);
     const kind=p?(m?.err==='type'&&m.weak||n===1&&m?.streak>=2?'type':'gap'):'find';
     add(kind,mode==='lesson'?'还记得吗':'隔天再试',id,{line,review:true})
   };
   if(mode==='spell'||mode==='single'){
      (one?[one]:ids).forEach(id=>add('type','独立拼写',id,{line:variant(id),review:!!data().mem[id]}));
   }else if(mode==='review'){
      let picks=one?[one]:recall(i,5);
      if(!picks.length)picks=Object.keys(data().mem).slice(0,4);
      picks.forEach(review)
   }else{
      const previous=recall(i,p?4:3);
      previous.forEach(review);
      const leg=legacy();if(leg)add('type','再拼一个旧词',null,{legacy:leg});
      const rot=[0,1,2,3].map(n=>ids[(focus+n)%4]);
      const intro=(id)=>add('learn','先听再说',id,{line:j>3?1:0});
      if(j<4){
        intro(rot[0]);
        if(j===0)intro(rot[1]);
        if(!data().mem[rot[1]]&&j===2)intro(rot[1]);
      }else{
        const unseen=rot.filter(id=>!data().mem[id]);
        for(const id of unseen.slice(0,2))intro(id)
      }
      let learned=ids.slice(0,j===0?2:j===1?2:j===2?4:4);
      const seq=rot.filter(id=>learned.includes(id));
      if(p&&d.clip)add('track','课本原声',null,{clip:d.clip});
      if(p){
        for(const id of seq.slice(0,3))add('meaning','听懂再选',id,{line:0});
        for(const id of seq.slice(0,3))add('gap','换个场景',id,{line:j>=3?1:0});
        const spelling=seq.slice(0,j===4||j===6?3:2);
        for(const id of spelling)add('type','动手拼写',id,{line:j>=4?1:0});
        if(j===4)add('chapter','本周阅读',null);
        add('order','我来组句',null);
        // A difficult word also comes back as something to say to another person.
        const s=data();
        const retry=Object.entries(s.oral||{}).filter(([id,o])=>o.outcome!=='self'&&o.i!==i&&Date.now()-o.at>=dayMs).sort((a,b)=>a[1].at-b[1].at).map(x=>x[0]);
        const need=previous.filter(id=>s.mem[id]?.weak);
        const older=previous.filter(id=>word(id).week<w.index);
        const pool=[...new Set([...need,...retry,...older,...previous])];
        const target=pool.find(id=>!s.oral?.[id])||retry[0]||pool.sort((a,b)=>(s.oral?.[a]?.at||0)-(s.oral?.[b]?.at||0))[0]||seq[0];
        add('reply','生活接话',null,{target});
        if(w.unit===9)add('clock','拨动时钟',null,{value:[420,690,230,780,470,690,230,480,720,95][((w.index-17)*5+j)%10]})
      }else{
        if(j<4){
          const n=w.index*4+j,pass=Math.floor(n/26);
          // Repeat in different orders after the first complete pass.
          const number=pass===0?n:((n%26)*[1,5,7,11][pass]+pass*7)%26;
          add('letter','找字母',null,{number})
        }
        for(const id of seq)add('find','听音找一找',id);
        for(const id of seq.slice(0,3))add('find','听懂一句话',id,{line:j>=3?1:0});
        const part=j===2||j===4?w.index*2+(j===4?1:0):null;
        const pair=part==null?shuffled(seq).slice(0,2):listenPairs[part].slice(0,2);
        add('sequence',part==null?'记住顺序':'听句子，找老朋友',null,{pair,part});
        add('land','小岛寻宝',null,{ids:shuffled(seq)})
      }
      add('echo',p?'分角色跟读':'换我来说');
      add('make',j>4?'周末实践':j===4?'本周作品':'带到生活里')
   }
   return {i,mode,tasks,records:[],pos:0,start:Date.now(),real:'',seconds:0}
 }
 function finish(r){
    const s=data(),now=Date.now(),i=r.i;
    const before=mastered().length;
    if(r.committed)return s.last;
    const record={selfRead:r.tasks.filter(t=>t.selfRead).length,i,at:now,real:r.real,note:r.note||'',duration:Math.round(r.seconds),records:r.records,mode:r.mode,echo:r.echo,track:r.track,reply:r.reply,chapter:r.chapter};
    if(r.mode==='lesson'){
      const old=s.days[i];
      if(r.reply)(s.oral??={})[r.reply.target]={...r.reply,i,at:now};
      if(!record.note&&old?.note)record.note=old.note;
      if(r.real==='later'&&old&&old.real!=='later')record.real=old.real;
      s.days[i]=record;delete s.runs[i];
      if(s.cursor===i){
        const remaining=Array.from({length:147},(_,k)=>k).filter(k=>k%7<5&&!s.days[k]);
        s.cursor=remaining.find(k=>k>i)??remaining[0]??i
      }
      delete s.lessonReplay;
    }else{
      if(s.recent?.mode==='lesson')s.lessonReplay=s.recent;
      delete s.runs.drill
    }
    record.weekUp=mastered().length>before;
    s.last=record;delete s.runs.replay;
    s.recent={...r,committed:true,pos:r.tasks.length-1};persist();return record
 }
 function prompt(id){
    const v=word(id),groups=partsFor(v.clean),letters=v.clean.replaceAll(' ','');
    return {key:v.im||id,token:'term.'+id,cn:v.zh,en:v.clean,letters,groups,flat:groups.flatMap(x=>x.list),mode:v.en.includes(' ')?'phrase':'word',pronounce:'say'+id,entry:v}
 }
 return {data,word,weeks,list,primary,dInfo,dateInfo,completed,mastered,current,title,finishedWeek,openDue,stagePlan,observe,finish,prompt,recall,intervals}
})();

