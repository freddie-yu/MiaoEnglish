'use strict';
const World=(()=>{
const T=window.THREE,pi=Math.PI,tau=2*pi;
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const set=(obj,x,y,z,parent)=>{obj.position.set(x,y,z);parent?.add(obj);return obj};
const group=(p,x=0,y=0,z=0)=>set(new T.Group(),x,y,z,p);
function make(host,opt={}){
  const {unit:u=0,model,win,select,launch,theater}=opt;
  if(route==='primary'&&!opt.wear)opt.wear=state.studio?.wear;
  const ensemble=opt.ensemble||Object.keys(words).slice(0,12);
  let angle=0,spin=0,active=opt.active||ensemble[0],orbitRings=[],carousel=[];
  let renderer;
  if(!T||!window.WebGL2RenderingContext)return simple(host,opt);
  try{
    renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
  }catch{return simple(host,opt)}
  const canvas=renderer.domElement;
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-6,6,4,-4,.1,90);
  const root=group(scene),world=group(root),visitors=[],items={},awards={},foliage=[],cache=new Map();
  let cat,head,leftPaw,rightPaw,tail,balloon,clouds=[],loops=[],quiet=!!opt.quiet,held=false;
  let disposed=false,handle=null,yaw=0,want=0,pitch=0,wantPitch=0;
  let t=0,last=0,glow=-8,focus=null,drag=null,launchTime=null;
  const solved=new Set(opt.solved||[]);
  const geo=new Set(),surfaces=new Set();
  host.appendChild(canvas);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.8));
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  const hemi=new T.HemisphereLight(0xfff8f6,0xefe0fa,1.93);scene.add(hemi);
  const sun=set(new T.DirectionalLight(0xfff3d8,2.13),-5,9,6,scene);
  set(new T.DirectionalLight(0xffe8bf,1.6),1,4,-4,scene);
  sun.castShadow=true;sun.shadow.mapSize.set(model?512:1024,model?512:1024);
  Object.assign(sun.shadow.camera,{left:model?-2:-7,right:model?2:7,top:model?2:7,bottom:model?-2:-7,near:.5,far:32});
  sun.shadow.normalBias=.018;sun.shadow.bias=-.0006;
  const navy=0x312033,white=0xfff7df,orange=0xfa8523,blue=0x1885ed,gold=0xffbf10,red=0xef3e30,rose=0xff8a84;
  function mat(c){
    if(typeof c==='object')return c;
    if(cache.has(c))return cache.get(c);
    const m=new T.MeshStandardMaterial({color:c,roughness:.68});cache.set(c,m);surfaces.add(m);return m
  }
  const baked=new T.MeshStandardMaterial({vertexColors:true,roughness:.7});surfaces.add(baked);
  const glowMat=new T.MeshBasicMaterial({color:0xffed8c});surfaces.add(glowMat);
  function mesh(p,g,c,x=0,y=0,z=0){
    const m=new T.Mesh(g,mat(c));geo.add(g);m.castShadow=m.receiveShadow=true;return set(m,x,y,z,p)
  }
  const ballGeo=new T.SphereGeometry(1,32,22),peaGeo=new T.SphereGeometry(1,12,9),tinyGeo=new T.SphereGeometry(1,8,6);
  function ball(p,c,x,y,z,rx,ry=rx,rz=rx){
    const m=mesh(p,rx>.49?ballGeo:rx>.108?peaGeo:tinyGeo,c,x,y,z);m.scale.set(rx,ry,rz);return m
  }
  function box(p,c,x,y,z,a,b,d,r=.09){
    return mesh(p,r?new T.RoundedBoxGeometry(a,b,d,2,Math.min(a*.49,b*.49,d*.49,r)):new T.BoxGeometry(a,b,d),c,x,y,z)
  }
  function cyl(p,c,x,y,z,r1,r2,h,n=28){return mesh(p,new T.CylinderGeometry(r1,r2,h,n),c,x,y,z)}
  function ring(p,c,x,y,z,r,width,arc=tau){return mesh(p,new T.TorusGeometry(r,width,10,56,arc),c,x,y,z)}
  function path(p,c,points,r=.035,n=14){
    const s=new T.CatmullRomCurve3(points.map(a=>v(...a)));
    return mesh(p,new T.TubeGeometry(s,n,r,8,false),c)
  }
  function slab(p,c,points,z,depth=.15,r=.032){
    const shape=new T.Shape();points.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();
    return mesh(p,new T.ExtrudeGeometry(shape,{depth,bevelEnabled:!!r,bevelSize:r,bevelThickness:r,bevelSegments:3}),c,0,0,z-depth/2)
  }
  function star(p,x,y,z,r,c=gold){
    const pts=Array.from({length:10},(_,i)=>[Math.sin(i*pi/5)*r*(i%2?.52:1),Math.cos(i*pi/5)*r*(i%2?.52:1)]);
    const obj=group(p,x,y,z);slab(obj,c,pts,0,r*.24,r*.1);return obj
  }
  function batch(p){
    // Merge rigid parts into a single vertex-colored draw call.
    p.updateWorldMatrix(true,true);const inv=p.matrixWorld.clone().invert(),single=[];
    p.traverse(o=>{
      if(!o.isMesh||o.material===baked||o.material.isMeshBasicMaterial)return;
      const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
      g.applyMatrix4(o.matrixWorld.clone().premultiply(inv));g.deleteAttribute('uv');
      const n=g.attributes.position.count,c=new Float32Array(n*3),color=o.material.color;
      for(let j=0;j<n;j++)color.toArray(c,3*j);
      g.setAttribute('color',new T.BufferAttribute(c,3));single.push(g)
    });
    if(!single.length)return;
    const merged=T.mergeGeometries(single,false);single.forEach(g=>g.dispose());p.clear();
    if(merged)mesh(p,merged,baked)
  }
  const shade=document.createElement('canvas');shade.width=shade.height=128;
  const ctx=shade.getContext('2d'),grad=ctx.createRadialGradient(64,64,1,64,64,64);
  grad.addColorStop(0,'rgba(51,30,72,.32)');grad.addColorStop(.56,'rgba(60,31,46,.17)');grad.addColorStop(1,'rgba(57,36,42,0)');
  ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);
  const shadowTex=new T.CanvasTexture(shade),shadeMat=new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false});
  surfaces.add(shadeMat);
  function shadow(p,x,y,z,r,w=.86){
    const m=mesh(p,new T.CircleGeometry(r,28),shadeMat,x,y,z);
    m.rotation.x=-pi/2;m.scale.y=w;m.castShadow=m.receiveShadow=false;return m
  }
  function paw(p,x,y,z,size){
    ball(p,white,x,y,z,size,size*.88,size*.91);
    ball(p,rose,x,y,z+size*.8,size*.43,size*.34,size*.13);
    for(let i=-1;i<=1;i++)ball(p,rose,x+size*.45*i,y+size*(i?.42:.53),z+size*(i?.65:.73),size*.14)
  }
  function animal(p,kitty=true){
    const skin=kitty?orange:0xb46b36,cream=kitty?white:0xffcc8b;
    const groupBody=group(p),g=group(groupBody),h=group(groupBody,0,1.83,0);
    ball(g,skin,0,.79,0,.81,.8,.65);
    ball(g,cream,0,.73,.26,.66,.7,.55);
    ball(g,skin,-.68,.35,.1,.4,.35,.46);ball(g,skin,.68,.35,.1,.4,.35,.46);
    paw(g,-.59,.32,.56,.355);paw(g,.59,.32,.56,.355);
    const scarf=ring(g,kitty?blue:red,0,1.05,0,.69,.13);scarf.rotation.x=pi/2;
    if(kitty){
      slab(g,blue,[[-.46,1.11],[.46,1.11],[.08,.62]],.802,.085,.03);
      star(g,.05,.91,.87,.111,gold);
    }else{
      for(let i of [-1,1])ball(g,red,i*.19,.99,.76,.22,.16,.12).rotation.z=i*.35;
      ball(g,0xff7358,0,.99,.87,.12)
    }
    ball(h,skin,0,.11,0,1.22,1,.96);ball(h,cream,0,-.25,.17,1.12,.67,.902);
    if(kitty){
      ball(h,white,0,-.01,.774,.384,.402,.226);
      for(let i=-1;i<=1;i++)ball(h,0xd85a20,i*.279,.83,.567,.076,.192,.081).rotation.x=-.78
    }
    for(let i of [-1,1]){
      if(kitty){
        const ear=group(h,.8*i,.73,-.04);ear.rotation.z=-i*.27;
        slab(ear,skin,[[-.36,-.29],[0,.515],[.41,-.31]],0,.23,.115);
        slab(ear,rose,[[-.219,-.2],[0,.31],[.219,-.2]],.23,.036,.049);
        for(let j=0;j<2;j++)path(h,0x65372c,[[.78*i,-.23+j*.105,.83],[1*i,-.185+j*.126,.738],[1.31*i,-.22+j*.18,.6]],.019,7)
      }else{
        ball(h,skin,i*.89,.78,0,.43,.47,.3);ball(h,cream,i*.89,.78,.21,.267,.31,.124)
      }
      ball(h,navy,i*.489,.123,.903,.166,.204,.108);
      ball(h,0xffffff,i*.46,.196,.998,.055);
      ball(h,rose,i*.747,-.112,.845,.156,.07,.053);
      ball(h,cream,i*.155,-.153,1.022,.22,.151,.095)
    }
    ball(h,navy,0,-.312,1.049,.16,.134,.049);
    ball(h,0xf46474,0,-.364,1.093,.098,.057,.02);
    ball(h,kitty?0xee6376:navy,0,-.079,1.13,.102,.065,.055);
    if(kitty&&win&&!opt.wear?.hat){
      const crown=group(h,0,1.15,.14);
      cyl(crown,gold,0,0,0,.47,.4,.25);ring(crown,0xffe260,0,-.11,0,.404,.051).rotation.x=pi/2;
      for(let j=0;j<7;j++){
        let x=.358*Math.sin(tau*j/7),z=.358*Math.cos(tau*j/7);
        cyl(crown,gold,x,.201,z,.035,.2,.39,8);ball(crown,0xffe779,x,.42,z,.075)
      }ball(crown,0xff4a45,0,.04,.448,.105,.107,.049);crown.rotation.z=-.14
    }
    const arms=[];
    for(let i of [-1,1]){
      const a=group(groupBody,i*.66,.906,.27);
      ball(a,skin,i*.22,-.055,.105,.39,.213,.214).rotation.z=i*.2;
      paw(a,i*.476,-.042,.214,.234);arms.push(a)
    }
    if(kitty){
      tail=group(groupBody,.31,.48,-.33);
      path(tail,skin,[[0,0,0],[.89,-.19,-.06],[1.44,.31,0],[1.61,.81,.1]],.19);
      ball(tail,cream,1.59,.8,.1,.21,.243,.206);batch(tail);
      // Child objects are batched with their parent so they move with the head and paws.
  if(kitty&&opt.wear){
   const {hat,neck,ears,eyes}=opt.wear;
   if(hat){
    const hatGroup=group(h,-.11,1.02,.15);hatGroup.rotation.z=.12;
    const color=({1:0x283f83,4:0xf76a8c,6:0xb66e3d,7:0xfff1da,10:0xffc32e})[hat]
    if(hat===1){
     cyl(hatGroup,color,0,.02,0,.56,.56,.32)
     box(hatGroup,0x354877,0,.19,0,1.22,.095,1.22,.04).rotation.y=.72
     path(hatGroup,gold,[[0,.26,0],[.75,.25,.09],[.83,.11,.11],[.83,-.22,.12]],.028)
     ball(hatGroup,gold,.83,-.23,.12,.065,.14,.065)
     star(hatGroup,0,.035,.58,.116,gold)
    }else if(hat===4){
     cyl(hatGroup,color,0,.31,0,.012,.52,1.03)
     for(let j=0;j<3;j++)ring(hatGroup,0xfff0b6,0,-.1+j*.235,0,.47-j*.116,.047).rotation.x=pi/2
     ball(hatGroup,gold,0,.88,0,.146)
    }else{
     ball(hatGroup,color,0,.035,0,.648,.36,.64)
     cyl(hatGroup,color,0,-.096,0,.58,.86,.189)
     if(hat===6){
      cyl(hatGroup,0x593b22,0,.42,0,.06,.08,.22).rotation.z=-.25
      ball(hatGroup,0x67a23d,.19,.48,.13,.242,.09,.115).rotation.z=.38
      for(let j=0;j<12;j++)ball(hatGroup,0xeeb265,.61*Math.sin(tau*j/12),.085,.61*Math.cos(tau*j/12),.055)
     }else if(hat===7){
      for(let i=0;i<10;i++)ball(hatGroup,white,.57*Math.sin(tau*i/10),.057,.57*Math.cos(tau*i/10),.148)
      ball(hatGroup,red,.07,.4,.1,.2,.223,.19)
      ball(hatGroup,0x58ac42,.1,.607,.15,.158,.048,.106)
     }else{
      ;[0xee6577,0xff9e42,0x83cf6a,blue].forEach((col,i)=>ring(hatGroup,col,0,.03,.65,.22-i*.05,.028,pi))
      ball(hatGroup,white,-.2,.03,.66,.105,.06,.05)
      ball(hatGroup,white,.2,.03,.66,.105,.06,.05)
     }
    }
   }
   if(eyes){
    for(let i of [-1,1])ring(h,0x473c86,i*.49,.112,1.122,.345,.042)
    box(h,0x473c86,0,.153,1.125,.27,.064,.063,.02)
    star(h,.717,.36,1.175,.117,gold)
   }
   if(ears){
    ring(h,0x944e3b,0,.14,-.09,1.27,.066,pi)
    for(let i of [-1,1]){
     ball(h,0x97553c,i*1.198,.237,.12,.282,.434,.46)
     ball(h,0xffc896,i*1.229,.257,.435,.188,.265,.159)
     ball(h,navy,i*1.227,.282,.58,.068)
    }
   }
   if(neck===2||neck===11){
    for(const i of [-1,1])ball(g,neck===2?0xe74365:0x8e65e9,i*.247,.889,.91,.29,.214,.117).rotation.z=i*.19
    star(g,0,.89,1.05,.159,gold)
   }else if(neck===5){
    slab(g,0x25bdb2,[[-.51,1.05],[.51,1.05],[0,.443]],.909,.04,.02)
    path(g,white,[[-.38,.97,.98],[0,.562,.98],[.38,.97,.98]],.041)
   }else if(neck===8){
    ring(g,gold,0,.75,.958,.23,.051);ball(g,0x14ba8b,0,.75,.965,.214,.214,.075);star(g,0,.75,1.051,.123,white)
   }
  }
      head=h;[leftPaw,rightPaw]=arms;batch(h);batch(g);arms.forEach(batch)
    }
    return groupBody
  }
  function extraShape(b,key){
    const pair=fn=>[-1,1].forEach(fn);
    function eye(x,y,z,r=.096){
      ball(b,navy,x,y,z,r,r*1.26,r*.78);
      ball(b,0xffffff,x-r*.19,y+r*.39,z+r*.68,r*.29)
    }
    function leaf(x,y,z,r){
      ball(b,0x4aa51b,x,y,z,r*.38,r*.149,r*.174).rotation.z=.45;
      path(b,0x81d32f,[[x-r*.29,y-r*.118,z+r*.081],[x,y,z+r*.175],[x+r*.276,y+r*.14,z+r*.117]],.015,6)
    }
    if(['cat','dog','sheep','duck','hen','pig'].includes(key)){
      const is=k=>key===k,beak=is('duck')||is('hen');
      const fur={cat:0xf88c22,dog:0xcd7130,duck:0xffc512,hen:0xfffae3,sheep:0x874742,pig:0xff8a9f}[key];
      ball(b,fur,0,.005,0,.837,.75,.731);
      if(is('sheep')){
        for(let i=0;i<15;i++){const a=i*tau/15;ball(b,0xfffbe9,Math.cos(a)*.693,Math.sin(a)*.641,-.033,.309)}
        for(let j=-2;j<=2;j++)ball(b,0xfffaee,.237*j,.517-.032*j*j,.465,.217)
      }
      if(is('cat')||is('dog'))ball(b,white,0,-.235,.222,.75,.521,.576);
      if(is('cat'))for(let j=-1;j<=1;j++)ball(b,0xbb451b,j*.228,.54,.446,.057,.142,.057).rotation.x=-.731;
      if(is('hen'))for(let j=-1;j<=1;j++)ball(b,red,.174*j,.725-.046*j*j,.043,.146,.241,.144);
      if(is('duck'))ball(b,gold,0,.724,.082,.094,.154,.071).rotation.z=.58;
      pair(i=>{
        if(is('cat')||is('pig')){
          const ear=group(b,.534*i,.52,-.035);ear.rotation.z=-.3*i;
          slab(ear,fur,[[-.291,-.192],[0,.398],[.31,-.179]],0,.17,.073);
          slab(ear,is('pig')?0xf96384:rose,[[-.16,-.116],[0,.241],[.168,-.123]],.184,.062,.021)
        }
        if(is('dog'))ball(b,0x6d3220,.759*i,-.027*i,.035,.293,.637,.37).rotation.z=.33*i;
        if(is('sheep'))ball(b,fur,.788*i,.2,.266,.31,.158,.159).rotation.z=-.327*i;
        eye(i*.343,.068,.697,.105);ball(b,is('pig')?0xef5577:0xff9679,.497*i,-.135,.613,.117,.061,.051);
        if(is('cat'))for(let j=0;j<2;j++)path(b,navy,[[.42*i,-.265+j*.081,.691],[.87*i,-.324+j*.153,.441]],.015)
      });
      if(beak){
        ball(b,0xea5522,0,-.186,.766,.323,.122,.241);ball(b,0xff8723,0,-.127,.799,.35,.109,.226)
      }else if(is('pig')){
        ball(b,0xffb3af,0,-.168,.716,.316,.202,.149);
        pair(i=>ball(b,0xbb3b5b,.105*i,-.17,.856,.047,.076,.032))
      }else{
        const zz=is('sheep')?.756:.815;
        ball(b,navy,0,-.302,zz,.118,.119,.047);ball(b,rose,0,-.354,zz+.04,.079,.053,.023);
        pair(i=>ball(b,white,.085*i,-.182,zz,.145,.116,.089));
        ball(b,is('cat')?rose:navy,0,-.131,zz+.092,.081,.058,.036)
      }
      b.scale.setScalar(is('sheep')?.932:1.03);return
    }
    if(['red','blue','green','yellow'].includes(key)){
      const c={red:0xfb1d30,blue:0x1264ed,green:0x34b649,yellow:0xffc300}[key];
      ball(b,c,0,.102,0,.797,.862,.797);
      cyl(b,c,0,-.745,0,.031,.132,.162);
      path(b,white,[[0,-.842,0],[.03,-.979,0],[-.07,-1.14,0]],.022);
      ball(b,0xfff9eb,-.365,.53,.579,.088,.164,.046).rotation.z=-.376;
      ball(b,white,-.49,.298,.609,.045);b.rotation.z=.1;return
    }
    if(['pear','peach','lemon','plum'].includes(key)){
      const color={pear:0x92ca21,peach:0xff796b,lemon:0xffcf00,plum:0x834198}[key];
      if(key==='lemon'){
        ball(b,color,0,0,0,.726,.902,.696);
        pair(i=>ball(b,color,0,i*.82,0,.183,.167,.202));b.rotation.z=-.68
      }else if(key==='peach'){
        pair(i=>ball(b,color,.209*i,-.029,0,.622,.724,.723).rotation.z=-i*.21);
      }else if(key==='pear'){
        const geoP=new T.SphereGeometry(1,38,34),p=geoP.attributes.position;
        for(let j=0;j<p.count;j++){const y=p.getY(j),r=.697-.226*Math.sin(y*2.53);p.setXYZ(j,p.getX(j)*r,.887*y-.08,p.getZ(j)*r)}
        geoP.computeVertexNormals();mesh(b,geoP,color)
      }else ball(b,color,0,-.083,0,.807,.829,.796);
      path(b,0x774021,[[0,.536,0],[.025,.798,.006],[-.082,1.006,0]],.058);
      leaf(.272,.829,.04,.96);if(key!=='lemon')ball(b,0xffe1b9,-.425,key==='pear'?-.069:.302,key==='pear'?.619:.578,.069,.096,.038).rotation.z=-.52;
      b.scale.setScalar(.955);return
    }
    switch(key){
      case 'fish':
        ball(b,0x219eff,-.12,0,0,.764,.607,.416);
        slab(b,0x186fdb,[[.418,0],[1,.476],[.907,0],[1,-.476]],0,.131,.064);
        ball(b,0x1670c9,.013,.481,-.022,.379,.286,.118);
        ball(b,0xffcf39,.082,-.094,.382,.314,.173,.089).rotation.z=-.32;
        eye(-.471,.09,.369);ball(b,rose,-.605,-.112,.311,.086,.039,.063);
        b.rotation.y=.17;break;
      case 'ship':
        slab(b,0xef4026,[[-1,-.36],[1,-.36],[.605,-.796],[-.588,-.796]],0,.543,.058);
        box(b,0xffecac,0,-.308,0,2.1,.133,.683,.059);
        cyl(b,0x6d3121,-.041,.34,0,.039,.05,1.387);
        slab(b,0xfffbf2,[[.032,.911],[.032,-.165],[.853,-.165]],0,.088,.029);
        slab(b,0x148bf9,[[-.154,.653],[-.154,-.165],[-.861,-.165]],0,.095,.029);
        slab(b,red,[[-.08,1.014],[-.498,.935],[-.08,.819]],0,.045,.02);
        for(let j=-1;j<=1;j++)ball(b,0xffdf71,j*.316,-.553,.334,.079,.079,.032);break;
      case 'beach':{
        const sea=cyl(b,0x19bff6,0,-.651,0,1.08,.919,.168);sea.scale.z=.704;
        ball(b,0xffcb66,0,-.522,.028,.914,.264,.663);
        const umb=group(b,-.137,.422,0);umb.rotation.z=.193;
        cyl(umb,0x955322,0,-.198,0,.039,.038,1.351);
        for(let j=0;j<8;j++){
          const a=j*tau/8,m=mesh(umb,new T.SphereGeometry(.863,8,9,a,tau/8+.01,0,pi/2),j%2?0xff5149:white,0,.05,0);
          m.scale.y=.615
        }
        star(b,.446,-.264,.425,.189,0xff5b21);break}
      case 'shell':
        for(let i=-3;i<=3;i++){
          const p=group(b,0,-.688,0);p.rotation.z=i*.332;
          ball(p,i%2?0xff917f:0xffb6a9,0,.691,-.046*Math.abs(i),.24,.847-.047*Math.abs(i),.273)
        }
        box(b,0xf8897e,0,-.721,0,.896,.276,.431,.124);ball(b,0xfff2df,0,-.458,.277,.186);break;
      case 'pen':
        cyl(b,red,0,-.122,0,.151,.142,1.45);
        cyl(b,0xffbf38,0,-.937,0,.154,.025,.256);
        cyl(b,navy,0,-1.088,0,.041,.013,.106);
        cyl(b,0xb71f38,0,.735,0,.207,.21,.83);
        cyl(b,gold,0,.364,0,.214,.214,.074);
        box(b,gold,.19,.766,.137,.083,.68,.082,.022);b.rotation.z=-.632;break;
      case 'pin':
        cyl(b,0x95b0c6,0,-.61,0,.072,.019,.933);
        cyl(b,blue,0,.066,0,.514,.689,.223);
        ball(b,blue,0,.143,0,.567,.216,.577);
        cyl(b,0x1668e2,0,.45,0,.331,.444,.635);
        cyl(b,0x2c96ff,0,.798,0,.517,.52,.166);b.rotation.set(.385,.1,-.561);break;
      case 'ruler':
        box(b,0xffbc20,0,0,0,2.276,.645,.233,.092);
        for(let i=-9;i<=9;i++)box(b,0x603521,i*.101,.216-(i%3?0:.063),.118,.03,i%3?.133:.256,.019,.008);
        b.rotation.z=.635;break;
      case 'bag':
        ring(b,0xb53627,0,.511,0,.395,.103,pi);
        box(b,0xff623d,0,-.156,0,1.791,1.382,.805,.216);
        box(b,0xf74732,0,.2,.257,1.767,.708,.441,.207);
        box(b,gold,0,-.063,.506,.341,.34,.124,.056);
        box(b,0xf7ffbf,0,-.065,.559,.184,.099,.054,.022);b.rotation.y=-.14;break;
      case 'moon':{
        const pts=[];
        for(let i=0;i<=28;i++){const a=1.35+i*(tau-2.7)/28;pts.push([.92*Math.cos(a),.92*Math.sin(a)])}
        for(let i=0;i<=24;i++){const a=-1.85-i*(tau-3.7)/24;pts.push([.483+.88*Math.cos(a),.864*Math.sin(a)])}
        slab(b,0xffca24,pts,0,.217,.041);star(b,.44,.133,0,.22,0xffb620);b.rotation.z=.37;break}
      case 'star':star(b,0,-.04,0,.954,0xffb400);pair(i=>eye(i*.21,.016,.22,.051));ball(b,navy,0,-.136,.226,.073,.035,.019);b.rotation.z=.124;break;
      case 'tent':
        slab(b,0x28bc85,[[-1,-.628],[0,.949],[1,-.628]],0,1.176,.063);
        slab(b,0x0c535c,[[-.543,-.678],[0,.35],[.52,-.678]],.652,.085,.033);
        pair(i=>box(b,0xffd447,i*.476,.14,.716,.103,2.058,.107,.05).rotation.z=i*.587);
        box(b,0x08786b,0,-.707,0,2.135,.127,1.43,.063);b.rotation.y=-.218;break;
      case 'hat':case 'cap':{
        const sun=key==='hat',c=sun?0xffba29:0xe92d3c;
        ball(b,c,0,.045,0,.793,.722,.753);
        if(sun){
          cyl(b,0xff5934,0,-.119,0,.797,.792,.193);
          ball(b,c,0,-.306,0,1.167,.136,1.095)
        }else{
          ball(b,c,0,-.222,.587,.85,.109,.793);
          ball(b,0xbb2131,0,.744,0,.074);
          star(b,.049,.206,.746,.214,white)
        }
        b.rotation.set(.214,-.503,-.156);break}
      case 'cup':
        ring(b,0x2a92f7,.756,.042,0,.356,.12);
        cyl(b,0x2198f9,-.142,-.076,0,.765,.617,1.436,48);
        ring(b,0x79c8ff,-.142,.632,0,.707,.072).rotation.x=pi/2;
        cyl(b,0x085eab,-.142,.649,0,.654,.65,.029);star(b,-.246,-.098,.696,.229,0xffd21c);
        b.rotation.x=.243;break;
      default:throw new Error('No model available for '+key)
    }
  }
  const bookMaps=[];
  function object(p,key){
    const a=group(p),b=group(a);
    if(opt.labels?.[key]){
      const idx=Object.keys(opt.labels).indexOf(key),color=[0x3284ef,0xe96c50,0x24b694,0x9862db][idx%4];
      box(b,color,0,0,-.12,1.84,1.5,.16,.085);
      box(b,0xfff5d1,.04,0,.012,1.66,1.35,.18,.06);
      box(b,color,0,0,.158,1.84,1.5,.136,.078);
      box(b,0xffcf49,-.79,0,.03,.13,1.493,.435,.056);
      star(b,.042,.44,.267,.171,0xffde60);
      box(b,0xffffff,.052,-.13,.224,1.54,.66,.058,.05);
      const tex=document.createElement('canvas');tex.width=512;tex.height=210;
      const ctx=tex.getContext('2d');ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#16335a';
      const label=opt.labels[key],lines=label.length>10&&label.includes(' ')?[label.split(' ')[0],label.split(' ').slice(1).join(' ')]:[label];
      ctx.font='900 81px Nunito,Arial,sans-serif';
      lines.forEach((s,j)=>ctx.fillText(s,256,lines.length===1?105:59+91*j,480));
      const map=new T.CanvasTexture(tex);map.colorSpace='srgb';bookMaps.push(map);
      const m=new T.MeshBasicMaterial({map,transparent:true});surfaces.add(m);
      const cover=mesh(b,new T.BoxGeometry(1.51,.596,.001),m,.052,-.13,.258);cover.castShadow=false;
      if(model)b.rotation.y=.18;return a
    }
    switch(key){
      case 'bread':{
        const outline=[[-.628,-.82],[.628,-.82],[.71,-.71],[.71,.31],[.84,.42],[.875,.59],[.78,.796],[.55,.907],[.255,.914],[0,.88],[-.31,.937],[-.596,.887],[-.8,.78],[-.894,.57],[-.84,.422],[-.708,.31],[-.709,-.696]];
        slab(b,0xbb541c,outline,0,.38,.088);
        slab(b,0xffbe56,outline.map(([x,y])=>[x*.944,y*.927]),.278,.02,.053);
        slab(b,0xffdf87,outline.map(([x,y])=>[x*.89,y*.851]),-.263,.016,.046);
        box(b,0xffed69,.018,.142,.393,.52,.51,.158,.086).rotation.z=.17;
        for(let i=0;i<10;i++){
          const an=i*2.4;ball(b,0xe3993c,.48*Math.cos(an),.08+.61*Math.sin(an),.333,.029+(i%3)*.008,.034,.019)
        }b.rotation.z=.115;break
      }
      case 'milk':{
        box(b,0xfaffff,0,-.19,0,1.19,1.62,1.01,.09);
        box(b,blue,0,-.8,0,1.203,.409,1.029,.081);
        for(const i of [-1,1]){
          box(b,blue,0,.798,.25*i,1.22,.114,.715,.052).rotation.x=i*.776;
          for(let j=0;j<3;j++)ball(b,0x2595f3,i*.589,-.44+j*.355,j%2?.2:-.16,.028,.17,.189);
          ball(b,navy,i*.284,.28,.523,.107,.103,.037);ball(b,0xfdfdf5,i*.281,.277,.544,.057,.061,.023)
        }
        box(b,blue,0,1.091,0,1.201,.18,.137,.045);
        ball(b,white,0,.037,.524,.351,.321,.059);ball(b,rose,0,-.066,.578,.205,.107,.038);
        for(let i of [-1,1]){ball(b,navy,.15*i,.128,.579,.044);ball(b,navy,.093*i,-.056,.619,.021)}
        const link=group(b,.23,.908,.313);link.rotation.x=.8;cyl(link,0x94dafa,0,0,0,.159,.159,.12);
        b.rotation.y=-.24;b.scale.setScalar(.92);break
      }
      case 'egg':{
        const pts=Array.from({length:48},(_,i)=>{let an=i*tau/48,r=.887+.05*Math.cos(6*an)+.083*Math.sin(3*an);return [r*Math.cos(an)*1.08,r*Math.sin(an)]});
        slab(b,0xf4b060,pts,-.064,.078,.069);slab(b,0xfffdf0,pts,.02,.133,.078);
        ball(b,0xffa000,.032,-.003,.133,.5,.496,.335);
        ball(b,0xffde6e,-.153,.202,.41,.098,.039,.032).rotation.z=.69;
        b.rotation.x=-.67;b.rotation.z=.21;break
      }
      case 'apple':{
        const shape=new T.SphereGeometry(1,40,30),points=shape.attributes.position;
        for(let j=0;j<points.count;j++){
          const x=points.getX(j),y=points.getY(j),z=points.getZ(j),r=Math.hypot(x,z),a=Math.atan2(z,x);
          const f=.93+.09*y+.039*Math.cos(5*a)*y*y;
          points.setXYZ(j,x*f,.908*y-.023-.312*y*Math.exp(-r*r*8)+.064*y*r*Math.cos(5*a),z*f)
        }
        shape.computeVertexNormals();mesh(b,shape,0xec1c2d);
        path(b,0x72331a,[[0,.549,0],[0,.773,0],[-.119,1.139,.06]],.075);
        ball(b,0x71b812,.251,.945,0,.382,.164,.132).rotation.z=.453;
        ball(b,0xff9694,-.49,.347,.736,.117,.047,.046).rotation.z=.52;
        b.scale.setScalar(.943);break
      }
      case 'book':{
        box(b,0xffebc9,.023,0,0,1.44,1.794,.337,.063);
        for(let i of [-1,1])box(b,0x1685e0,0,0,i*.184,1.56,1.881,.091,.049);
        box(b,0x1267b9,-.708,0,0,.211,1.87,.472,.101);
        star(b,.09,.137,.254,.373,gold);box(b,red,.389,-.914,.081,.217,.4,.04,.014);
        b.rotation.set(-.18,-.27,-.15);break
      }
      case 'pencil':{
        cyl(b,0xffae0a,0,-.043,0,.247,.247,1.658,10);
        cyl(b,0xdadfec,0,.762,0,.255,.255,.233,24);
        cyl(b,0xff8a90,0,.959,0,.23,.23,.244);
        ball(b,0xff8a90,0,1.073,0,.23,.092,.23);
        cyl(b,0xffd598,0,-1.057,0,.245,.065,.372,10);cyl(b,navy,0,-1.315,0,.077,.005,.16,12);
        b.rotation.z=-.68;break
      }
      case 'backpack':{
        box(b,0xf7a30a,0,-.03,0,1.56,1.79,.81,.36);
        box(b,0xffc120,0,-.358,.442,1.34,.831,.33,.15);
        box(b,0xd47c1a,0,-.203,.612,1.15,.06,.045,.021);
        box(b,white,.39,-.286,.657,.089,.205,.052,.025);
        for(let i of [-1,1]){
          ring(b,0x149992,.506*i,-.045,-.4,.398,.103).scale.set(.62,1.65,1);
          box(b,0xf49f1b,i*.754,-.447,0,.286,.648,.632,.13)
        }
        ring(b,0x159596,0,.835,.03,.223,.071);
        box(b,0xffe7b3,0,.396,.393,.48,.24,.073,.031);b.rotation.y=.271;break
      }
      case 'eraser':box(b,0xf5758e,0,0,0,1.918,1,.692,.155);box(b,0x68c4ff,.014,0,0,.951,1.042,.734,.1);b.rotation.set(.367,.302,.458);break;
      case 'ball':{
        const pal=[0xef4939,white,0x1785ea,gold,white,0xf04524,0x169ded,0xffd438];
        pal.forEach((c,i)=>mesh(b,new T.SphereGeometry(.933,10,22,i*pi/4,pi/4+.0005),c));
        ball(b,white,0,.909,0,.226,.07,.226);
        b.rotation.set(.84,.45,-.46);break
      }
      case 'bear':{const bear=animal(b,false);bear.scale.setScalar(.614);bear.position.y=-.934;break}
      case 'kite':{
        const pts=[[0,1.08],[.873,.239],[0,-.68],[-.873,.239]];
        for(let i=0;i<4;i++)slab(b,[red,blue,gold,0x12bb98][i],[pts[i],pts[(i+1)%4],[0,.237]],0,.09,.024);
        path(b,0xbc7423,[[0,-.604,0],[.174,-.84,.02],[.638,-.934,.042]],.031);
        for(let i=0;i<3;i++)box(b,i===1?blue:red,.17+i*.236,-.84-i*.054,.045,.12,.302,.091,.045).rotation.z=.26;
        b.rotation.z=.244;break
      }
      case 'car':{
        box(b,0xed292b,0,-.072,0,1.857,.78,.964,.23);
        box(b,0xf03a31,-.132,.355,0,1.25,.889,.862,.253);
        for(let i of [-1,1]){
          for(let j of [-1,1]){
            box(b,0x71dbff,-.146+.247*i,.489,j*.423,.414,.391,.05,.025);
            const wheel=group(b,.568*i,-.39,j*.451);wheel.rotation.x=pi/2;
            cyl(wheel,navy,0,0,0,.321,.321,.23);
            cyl(wheel,white,0,.131*j,0,.17,.17,.041)
          }
          ball(b,0xffd96c,.914,.001,i*.266,.05,.124,.139)
        }
        box(b,0xaddef5,.931,-.225,0,.085,.109,.797,.041);b.rotation.y=-.337;break
      }
      default:extraShape(b,key)
    }
    batch(a);return a
  }
  function flower(p,x,y,z,s,i){
    const g=group(p,x,y,z);g.scale.setScalar(s);g.rotation.x=-.56;
    for(let k=0;k<5;k++)ball(g,i%2?0xff9fce:0xfffcdf,.11*Math.cos(k*tau/5),.11*Math.sin(k*tau/5),0,.09,.1,.05);
    ball(g,gold,0,0,.062,.082)
  }
  function tree(p,x,z,size,color){
    const a=group(p,x,0,z);a.scale.setScalar(size);
    cyl(a,0x924934,0,.76,0,.119,.19,1.5,14);
    ball(a,color,0,1.69,0,.82,1.08,.79);ball(a,color,.418,1.43,0,.59,.67,.62);ball(a,color,-.45,1.6,0,.532,.77,.59);
    for(let j=0;j<3;j++)ball(a,0xffc751,(j-1)*.42,j%2?2.06:1.67,.685,.087)
  }
  function cloud(x,y,z,size){
    const p=group(scene,x,y,z);p.scale.setScalar(size);
    ball(p,0xfffeff,-.716,0,0,.67,.48,.59);ball(p,0xfffeff,0,.183,0,.787,.719,.596);ball(p,0xfffeff,.821,0,0,.518,.416,.527);
    ball(p,0xfffeff,.21,-.132,.187,1.03,.438,.641);batch(p);p.children[0].castShadow=false;
    clouds.push([p,x,y])
  }
  function airship(x,y,z,s,color){
    const p=group(scene,x,y,z);p.scale.setScalar(s);
    for(let i=0;i<10;i++){
      const a=tau*i/10;
      ball(p,i%2?0xffe7a7:color,.43*Math.sin(a),.6,.43*Math.cos(a),.32,.813,.316)
    }
    cyl(p,0xb85a27,0,-.626,0,.243,.182,.336,10);
    for(const i of [-1,1])path(p,0x994324,[[.19*i,-.57,0],[.31*i,.17,0]],.02);
    batch(p);loops.push([p,x,y])
  }
  function build(){
    const base=group(world),cover=[0x91d852,0x5ed8a1,0x8fda64][u%3];
    // Rounded, terraced floating island with a grassy shelf and pebble edges.
    cyl(base,0xc87e4e,0,-.69,0,4.73,3.63,1.078,56).scale.z=.807;
    ball(base,0xc47b55,0,-.925,0,3.94,.767,3.08);
    cyl(base,0xf1b964,0,-.393,0,4.789,4.566,.355,56).scale.z=.818;
    cyl(base,cover,0,-.142,0,4.828,4.768,.4,56).scale.z=.814;
    const edge=ring(base,cover,0,-.099,0,4.753,.169);edge.rotation.x=-pi/2;edge.scale.y=.813;
    for(let j=0;j<34;j++){
      const a=tau*j/34,X=Math.sin(a),Z=Math.cos(a),r=.4+.109*Math.sin(j*6.1);
      ball(base,j%2?0x99dc51:cover,4.56*X,-.15,3.7*Z,r,r*.9,r*.825);
      if(j%2===1)ball(base,0xab6545,X*3.7,-.966,Z*2.98,.48,.49,.486);
      if(j%2===0)flower(base,4.57*X,.134,3.644*Z,.71,j%3);
      if(win)ball(base,j%2?0xffdf3d:0xff9e2e,4.6*X,-.566,3.78*Z,.109)
    }
    const leaves=[[0x49b54e,0x72c33e],[0x2bafa2,0x54c481],[0xfa83ac,0xd772ec]][u%3];
    tree(base,-2.86,-1.87,1.064,leaves[0]);tree(base,-3.9,-1.141,.64,leaves[1]);
    tree(base,3.69,-1.23,.83,leaves[0]);tree(base,2.56,-2.193,.999,leaves[1]);
    for(let side of [-1,1]){
      for(let j=0;j<5;j++){
        ball(base,j%2?0x27a55e:0x60c457,(1.28+j*.698)*side,.198,-1.22+.13*j,.497,.423,.54);
      }
      const plants=group(world);foliage.push(plants);
      for(let j=0;j<7;j++){
        let x=side*(1.82+j*.41);flower(plants,x,.52+Math.sin(j)*.214,-.583,1,j)
      }
      for(let j=0;j<5;j++)flower(plants,side*(2.414+j*.33),.226,2.605-j*.223,.916,j);
      batch(plants)
    }
    if(win){
      const rainbow=[0xff576f,0xffb52c,0xffea76,0x4ae698,0x45cfff,0xa386fc];
      rainbow.forEach((c,i)=>ring(base,c,0,.32,-2.6,3.7-.136*i,.082,pi));
      for(let j=0;j<14;j++){
        const a=tau*j/14;star(base,4.51*Math.sin(a),-.555,3.815*Math.cos(a),.18,0xffda24).rotation.y=a
      }
    }
    // Blue or coral checkered picnic cloth
    const cloth=[0xf06353,0x3182df,0xf69438][u%3];
    for(let x=-3;x<4;x++)for(let z=-2;z<3;z++){
      const n=Number(x%2===0)+Number(z%2===0);
      box(base,[white,0xffc8a6,cloth][n],x*.51,.081,z*.47-.779,.515,.035,.473,0)
    }
    batch(base);shadow(world,0,.113,-.8,1.7);
    cat=animal(world);cat.position.set(0,.156,-.82);cat.scale.setScalar(1.026);
    const display=opt.choices||course[u].keys;
    const seats=[[],[[0,2.327]],[[-1.76,2.12],[1.76,2.12]],[[-2.628,1.15],[0,2.327],[2.628,1.15]],[[-3.242,.812],[-1.126,2.327],[1.126,2.327],[3.242,.812]]];
    display.forEach((key,i)=>{
      const [x,z]=seats[display.length][i];
      const plate=group(world,x,.16,z);
      cyl(plate,0xffedba,0,.048,0,1.038,.941,.215,44);
      cyl(plate,0xfffdf5,0,.169,0,1.04,.99,.129,44);
      ring(plate,0xfffcf8,0,.228,0,.986,.069).rotation.x=pi/2;
      batch(plate);shadow(world,x,.111,z,1.31);shadow(world,x,.415,z,.94);
      const count=opt.qty?.[key]||1;
      const part=count>1?group(world):object(world,key);
      if(count>1)for(let j=0;j<count;j++){
        const piece=object(part,key);piece.scale.setScalar(count===2?.53:.48);
        piece.position.set(j===2&&count===3?0:j%2?.53:-.53,count===2?0:j<2?-.44:.49,0)
      }
      part.scale.setScalar(.825);part.position.set(x,1.245,z);
      part.userData.key=key;plate.userData.key=key;
      items[key]=part;visitors.push(plate,part);
      // A generous, invisible hit target makes slim items easy to tap.
      const shell=mesh(part,new T.SphereGeometry(1.054,12,8),new T.MeshBasicMaterial({visible:false}));
      surfaces.add(shell.material);shell.castShadow=false;shell.receiveShadow=false;
      const a=star(world,x-.702,2.101,z+.081,.248,0xffbd00);a.userData.key=key;awards[key]=a;visitors.push(a)
    });
    if(!win){cloud(-5.82,1,-4,1.08);cloud(5.3,2.05,-4.2,.894)}
    cloud(-4.38,-1.788,1,.625);cloud(4.55,-1.8,.482,.67);
    if(win){
      cloud(-2.84,-2.522,0,1.08);cloud(3.36,-2.464,0,.786);
      airship(4.439,3.321,-1,.844,red);airship(-4.46,2.69,-1,.68,0x4a86ff);
      for(let j=0;j<22;j++){
        const a=tau*j/22, x=(5.67+.64*Math.sin(4*j))*Math.sin(a), y=1+Math.cos(a)*3.776;
        const ob=star(scene,x,y,-.495,.061+(j%4)*.045,glowMat);
        loops.push([ob,x,y])
      }
    }
  }
  function setupTheater(){
    const podium=group(world);
    cyl(podium,0x7356ed,0,-.106,0,1.55,1.32,.323,64);
    cyl(podium,0xfddd84,0,.086,0,1.46,1.56,.149,64);
    cyl(podium,0xfffbcc,0,.145,0,1.446,1.416,.111,64);
    ring(podium,0xffc321,0,-.268,0,1.355,.068).rotation.x=pi/2;
    batch(podium);shadow(world,0,.209,0,1);
    cat=animal(world);cat.scale.setScalar(.683);cat.position.set(0,.232,0);
    const bands=[0xa79afa,0x67cafb,0xffe7a5];
    bands.forEach((color,i)=>{
      const band=new T.MeshBasicMaterial({color,transparent:true,opacity:i===0?.61:.26,depthWrite:false});
      surfaces.add(band);
      const orbit=ring(world,band,0,1.267,0,4.36+i*.19,.013);
      orbit.rotation.x=pi/2+.387+i*.026;orbit.scale.y=.814;orbit.castShadow=false;
      orbitRings.push(orbit)
    });
    ensemble.forEach((key,i)=>{
      const part=object(world,key);items[key]=part;part.userData.key=key;visitors.push(part);
      const shell=mesh(part,new T.SphereGeometry(1.168,12,8),new T.MeshBasicMaterial({visible:false}));
      surfaces.add(shell.material);shell.castShadow=shell.receiveShadow=false;
      const halo=ring(world,glowMat,0,0,0,1.193,.025);
      halo.castShadow=false;carousel.push([part,halo,key])
    });
    for(let j=0;j<21;j++){
      const a=j*2.4, x=(3+.598*Math.cos(4*j))*Math.sin(a),y=1.4+1.794*Math.cos(a);
      const ob=star(scene,x,y,-.146,.039+(j%5)*.023,glowMat);
      ob.children[0].castShadow=false;loops.push([ob,x,y])
    }
    spin=-ensemble.indexOf(active)*tau/ensemble.length;angle=spin+(quiet?0:1.3)
  }
  if(opt.studio){
    cat=animal(world);shadow(scene,0,.04,0,1.5,.68);
    for(let j=0;j<6;j++){const x=(j%2?1:-1)*(1.64+.26*Math.sin(j)),y=.86+Math.floor(j/2)*1.13;loops.push([star(world,x,y,-.52,j%2?.12:.085,j%2?gold:white),x,y])}
  }else if(theater)setupTheater();
  else if(model){
    items[model]=object(world,model);
    shadow(scene,0,-1.193,0,1.112,.725);
    yaw=want=-.18
  }else build();
  function resize(){
    if(disposed)return;
    const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight),aspect=w/h;
    const height=opt.studio?Math.max(4.67,4.24/aspect):theater?Math.max(7.02,10.9/aspect):model?Math.max(opt.compact?2.49:3.18,(opt.compact?2.55:3.28)/aspect):Math.max(win?9.33:7.796,(win?11.93:10.45)/aspect),cy=opt.studio?1.91:theater?1.27:model?0:win?.805:.66;
    camera.top=height*.5;camera.bottom=-camera.top;camera.right=height*aspect*.5;camera.left=-camera.right;
    camera.position.set(0,cy+(opt.studio?2.1:model?3.3:8.51),24);
    camera.lookAt(0,cy,0);camera.updateProjectionMatrix();renderer.setSize(w,h,false);show()
  }
  function renderFrame(){
    const tm=quiet?0:t,d=t-glow,elastic=quiet||d>=1?0:Math.sin(pi*d)**2;
    yaw+=(want-yaw)*(quiet?1:.235);pitch+=(wantPitch-pitch)*(quiet?1:.235);
    if(!launchTime)launchTime=performance.now();
    const rise=win&&launch&&!quiet?Math.min(1,(performance.now()-launchTime)/1460):1;
    const entry=(1-rise)**3;
    root.position.y=(model?.04:.068)*Math.sin(tm*1.722)-entry*2.45;
    root.rotation.y=yaw+(model?.254*Math.sin(tm*1.22):win?.113*Math.sin(tm*.54):0)-entry*pi*.69;
    root.rotation.x=pitch;
    if(theater){
      root.rotation.y=0;root.position.y=0;
      angle+=(spin-angle)*(quiet?1:.162);
      carousel.forEach(([m,halo,k],i)=>{
        const a=angle+i*tau/carousel.length,front=Math.cos(a),selected=k===active;
        m.position.set(4.36*Math.sin(a),1.267-1.34*front,3.276*front);
        const size=(.624+.073*front)+(selected?.15+.096*elastic:0);
        m.scale.setScalar(size);
        m.rotation.y=.21*Math.sin(tm*1.85+i);
        halo.visible=selected;halo.position.copy(m.position);
        halo.scale.setScalar(size*1.075);halo.rotation.x=-.341;
      })
    }
    if(!model){
      cat.position.y=theater?.232+elastic*.15:.157+elastic*.376;
      head.rotation.z=.06*Math.sin(tm*1.8)+elastic*.11;
      tail.rotation.z=.107*Math.sin(tm*2.1);
      leftPaw.rotation.z=-(win?.69:.113)-elastic*.79;
      rightPaw.rotation.z=(win?.856+.237*Math.sin(tm*4):.142)+elastic*.778;
      for(let i=0;i<foliage.length;i++)foliage[i].visible=solved.size>=2;
      if(!theater)for(const [k,m] of Object.entries(items)){
        const on=k===focus;
        awards[k].visible=solved.has(k);
        awards[k].rotation.y=.469*Math.sin(tm*2.54);
        awards[k].rotation.z=.21*Math.sin(tm*3.1);
        m.position.y=1.245+(on?.278*elastic:0);
        m.rotation.y=on&&d<1&&!quiet?tau*(d*d*(3-2*d)):0;
        m.scale.setScalar(.821+(on?.1*elastic:0))
      }
      clouds.forEach(([m,x,y],i)=>{m.position.x=x+Math.sin(tm*.47+i)*.226;m.position.y=y+Math.cos(tm*.7+i)*.098});
      loops.forEach(([m,x,y],i)=>{m.position.y=y+Math.sin(tm*.99+i)*.143;m.rotation.z=.14*Math.sin(tm*.896+i);if(i>1)m.rotation.y=tm+i})
    }
    renderer.render(scene,camera)
  }
  function animate(now){
    handle=null;if(held||disposed||document.hidden)return;
    if(now-last>=(drag?14:31)||quiet){t+=Math.min(.24,(now-last)*.001);last=now;renderFrame()}
    if(!quiet)handle=requestAnimationFrame(animate)
  }
  function show(){if(!disposed&&!held){renderFrame();if(!quiet&&!handle)handle=requestAnimationFrame(animate)}}
  const ray=new T.Raycaster();
  function hit(e){
    const b=canvas.getBoundingClientRect();
    ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),camera);
    let o=ray.intersectObjects(visitors,true).find(h=>h.object.parent.visible)?.object;
    while(o&&!o.userData.key)o=o.parent;
    return o?.userData.key
  }
  canvas.onpointerdown=e=>{
    if(!e.isPrimary)return;
    canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,yaw:theater?spin:want,pitch:wantPitch,moved:false}
  };
  canvas.onpointermove=e=>{
    if(!drag){canvas.style.cursor=!model&&hit(e)?'pointer':'grab';return}
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(Math.hypot(dx,dy)>5)drag.moved=true;
    if(!drag.moved)return;
    if(theater)spin=drag.yaw+dx*6/host.clientWidth;else want=drag.yaw+dx*(model?.016:.0095);
    if(model)wantPitch=Math.max(-1.2,Math.min(1.2,drag.pitch+dy*.012));
    if(quiet)show()
  };
  canvas.onpointerup=e=>{
    if(!drag)return;
    if(!drag.moved){
      const key=model||hit(e);
      if(key){glow=t;focus=key;select?.(key)}
      else {glow=t;focus=null}
    }
    if(drag.moved&&theater){const i=Math.round(-spin*ensemble.length/tau);select(ensemble[(i%ensemble.length+ensemble.length)%ensemble.length])}
    drag=null;show()
  };
  canvas.onpointercancel=()=>{drag=null};
  let observer=new ResizeObserver(resize);observer.observe(host);resize();
  return {webgl:true,spot(k){const a=-ensemble.indexOf(k)*tau/ensemble.length;spin=a+Math.round((spin-a)/tau)*tau;active=k;glow=t;show()},reset(){want=Math.round(want/tau)*tau;wantPitch=0;show()},
    found(k){glow=t;focus=k;solved.add(k);show()},cheer(){glow=t;focus=null;show()},
    quiet(v){quiet=v;show()},pause(v){held=v;if(!held)show()},
    capture(){
      // Frame the reward head-on even if the learner pressed Save during the reveal.
      const prevY=root.position.y,prevR=root.rotation.y;
      root.rotation.y=0;root.position.y=0;renderer.render(scene,camera);
      const copy=document.createElement("canvas");copy.width=canvas.width;copy.height=canvas.height;
      copy.getContext('2d').drawImage(canvas,0,0);
      root.rotation.y=prevR;root.position.y=prevY;renderer.render(scene,camera);return copy
    },
    dispose(){
      disposed=true;observer.disconnect();cancelAnimationFrame(handle);
      bookMaps.forEach(t=>t.dispose());geo.forEach(g=>g.dispose());surfaces.forEach(m=>m.dispose());shadowTex.dispose();
      sun.shadow.dispose();renderer.dispose();renderer.forceContextLoss();canvas.remove()
    }
  }
}
function simple(host,opt){
  const {model,select,unit:u,solved=[]}=opt;
  if(opt.studio){
    host.innerHTML='<div class="st-fallback">'+pic('face')+'<span>'+[opt.wear?.hat?'♛':'',opt.wear?.eyes?'◉ ◉':'',opt.wear?.neck?'★':''].join(' ')+'</span></div>'
  }else if(opt.theater){
    if(opt.labels){
      host.innerHTML='<div class="theater-grid">'+opt.ensemble.map(k=>'<button data-act="t-showBook" data-key="'+k+'">'+opt.labels[k]+'</button>').join('')+'</div>'
    }else host.innerHTML='<div class="theater-grid">'+(opt.ensemble||Object.keys(words)).map(k=>'<button data-act="spot" data-key="'+k+'" aria-label="'+words[k].zh+'">'+pic(k)+'</button>').join('')+'</div>'
  }else if(model){
    host.innerHTML=opt.labels?.[model]?'<strong class="term-book">'+opt.labels[model]+'</strong>':pic(model);host.onclick=()=>select(model)
  }else{
    const art=k=>opt.qty?.[k]>1?'<span class="count-art">'+pic(k).repeat(opt.qty[k])+'</span>':opt.labels?.[k]?'<b>'+opt.labels[k]+'</b>':pic(k);
    host.innerHTML='<div class="fallback-world"><div class="fallback-dish"></div>'+pic(opt.win?'prize':'face','fallback-pet')+'<div class="small-choices">'+(opt.choices||course[u].keys).map(k=>'<button aria-label="'+(opt.labels?.[k]||words[k]?.zh||k)+'" class="pick-icon '+(solved.includes(k)?'got':'')+'" data-fallback="'+k+'">'+art(k)+'</button>').join('')+'</div></div>';
    host.onclick=e=>{const k=e.target.closest('[data-fallback]')?.dataset.fallback;if(k)select(k)}
  }
  return {webgl:false,spot(k){qa('button',host).forEach(b=>b.classList.toggle('lit',b.dataset.key===k))},reset(){},capture(){return null},cheer(){},quiet(){},pause(){},found(k){q('[data-fallback="'+k+'"]',host)?.classList.add('got')},dispose(){host.onclick=null}}
}
return {make};
})();
