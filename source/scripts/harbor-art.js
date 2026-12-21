'use strict';
// Original miniatures. Shared helpers keep the lighting, materials and raycasts
// consistent with the free-play toys. Every prop fits a two-unit cube.
const HarborArt=(()=>{
 const leaf=0x489461,mint=0x45caa9,gold=0xffb832,cream=0xfff1d2,brick=0xc96036,
       bark=0x86502f,navy=0x302339,pink=0xff8783,peach=0xffc895,white=0xfffaf2,
       teal=0x147c8d,sky=0x50bbee,coral=0xe84646,honey=0xe6921f;
 const pi=Math.PI
 const keys=['pitch','palette','smile','panda','elephant','polar','letter','cake','soup','bakery','bridge','pine','bird','porridge','juice','banana','doll','pot','seed','clock','globe','umbrella','snowman',
   'gate','stairs','tiger','ice','slice','sticks','corner','passenger','autumnleaf','flock','spoon','repair','quarter','freeze']
 function craft(o,key,tools){
   const {ball,box,cyl,ring,star,path,slab,group}=tools
   function mini(key,x,y,z,size){
     const child=group(o,x,y,z);child.scale.setScalar(size);craft(child,key,tools);return child
   }
   const pair=f=>{f(-1);f(1)}
   function eyes(p,y,z,d=.24,r=.063){
     pair(i=>{
       ball(p,navy,d*i,y,z,r,r*1.26,r*.72)
       ball(p,white,d*i-r*.19,y+r*.37,z+r*.64,r*.27)
     })
   }
   function sprig(p,x,y,z){
     pair(i=>{ball(p,i>0?leaf:mint,x+.13*i,y+.094,z,.195,.074,.1).rotation.z=.52*i})
   }
   function bear(polar){
     const coat=polar?white:cream,ink=polar?cream:navy
     pair(i=>{
       ball(o,ink,.56*i,.61,-.06,polar?.232:.28)
       if(polar)ball(o,peach,.568*i,.624,.114,.127)
       ball(o,ink,.41*i,-.658,.19,.235,.194,.23)
     })
     ball(o,ink,0,-.375,-.045,.591,.518,.48)
     ball(o,coat,0,-.446,.242,.39,.424,.28)
     ball(o,coat,0,.206,.023,.826,.629,.6)
     pair(i=>{
       if(!polar)ball(o,navy,.324*i,.212,.533,.21,.255,.091).rotation.z=i*.51
       else ball(o,pink,.46*i,.107,.519,.106,.051,.03)
     })
     eyes(o,.225,polar?.606:.622,.304,.076)
     ball(o,polar?cream:white,0,.044,.587,.224,.159,.097)
     ball(o,navy,0,.1,.676,.091,.056,.034)
     path(o,navy,[[-.085,.017,.678],[0,-.023,.687],[.085,.017,.678]],.017)
     if(!polar){
       const cane=group(o,-.285,-.54,.638);cane.rotation.z=-.278
       cyl(cane,leaf,0,0,0,.065,.065,.8)
       for(const y of [-.22,.02,.265])cyl(cane,0xa7c24b,0,y,0,.08,.08,.038)
       sprig(cane,0,.32,0)
     }else{
       ring(o,sky,0,-.294,.03,.52,.138).rotation.x=pi/2
       box(o,teal,.205,-.478,.534,.24,.408,.094).rotation.z=.15
     }
     pair(i=>ball(o,ink,i*.455,-.43,.376,.154,.215,.186).rotation.z=i*.577)
     o.rotation.y=.118
   }
   function bowl(noodles){
     const c=noodles?brick:teal
     cyl(o,c,0,-.24,0,.858,.476,.737,44)
     ring(o,cream,0,.13,0,.828,.072).rotation.x=pi/2
     ring(o,cream,0,-.593,0,.436,.09).rotation.x=pi/2
     cyl(o,noodles?0xf2bc57:cream,0,.137,0,.791,.79,.047,45)
     if(noodles){
       for(let j=0;j<7;j++){
         let a=j*.14-.398,end=Math.sqrt(.47-a*a)
         path(o,white,[[-end,.14,a],[-.28,.17,a+.056],[.02,.15,a-.043],[end,.147,a+.018]],.053)
       }
       for(let j=0;j<2;j++)cyl(o,bark,.49+j*.16,.577,-.213,.042,.029,1.55).rotation.set(-.3,.11,-.427-j*.083)
       let g=group(o,-.27,.3,.07);g.rotation.x=.85
       ball(g,white,0,0,0,.31,.36,.12);ball(g,gold,0,-.03,.098,.187,.198,.09)
     }else{
       for(let j=0;j<23;j++){
         let a=2.4*j,r=Math.sqrt(j/23)*.728
         ball(o,j%4===0?0xffc976:white,r*Math.cos(a),.174,r*Math.sin(a),.096,.046,.056)
       }
       const sp=group(o,.51,.46,-.26);sp.rotation.z=-.61
       box(sp,peach,0,0,0,.162,1.118,.062);ball(sp,cream,0,-.39,.035,.26,.32,.119)
       for(let j=-1;j<=1;j++)path(o,white,[[j*.22-.25,.3,-.03],[j*.22-.18,.47,-.03],[j*.22-.236,.647,-.03]],.031)
     }
     eyes(o,-.178,.735);star(o,0,-.352,.704,.124,gold)
     o.rotation.x=.245
   }
   function cottage(t,c){
     box(t,cream,0,-.169,0,1.543,1.174,1.028,.097)
     box(t,brick,-.399,-.312,.51,.382,.84,.105)
     box(t,sky,.306,-.243,.509,.598,.531,.119)
     box(t,white,.306,-.243,.577,.049,.52,.038)
     ball(t,gold,-.293,-.278,.58,.046)
     box(t,c,0,.471,0,1.784,.292,1.167)
     for(let j=-3;j<=3;j++){
       let n=Math.abs(j)%2?cream:c
       box(t,n,.252*j,.274,.601,.26,.14,.485,.049).rotation.x=.302
       ball(t,n,.252*j,.168,.799,.129,.124,.11)
     }
     box(t,bark,0,-.78,0,1.793,.139,1.208)
   }
   function clock(t,quarter=false){
     const z=.223
     ball(t,teal,0,0,-.1,.81,.81,.296)
     ring(t,teal,0,0,.134,.716,.119)
     cyl(t,white,0,0,.12,.704,.704,.138,48).rotation.x=pi/2
     for(let j=0;j<12;j++){
       let a=j*pi/6
       box(t,navy,.569*Math.sin(a),.569*Math.cos(a),z,.048,j%3?.068:.14,.028).rotation.z=-a
     }
     if(quarter){
       ring(t,honey,0,0,z,.65,.034,pi/2)
       path(t,coral,[[0,0,z+.03],[.14,0,z+.03],[.49,0,z+.03]],.049)
       path(t,navy,[[0,0,z+.042],[-.112,-.146,z+.042],[-.236,-.312,z+.042]],.057)
     }else{
       path(t,coral,[[0,0,z+.03],[.002,.14,z+.03],[0,.47,z+.03]],.049)
       path(t,navy,[[0,0,z+.042],[-.093,-.146,z+.042],[-.198,-.339,z+.042]],.057)
     }
     ball(t,gold,0,0,z+.078,.091)
     pair(i=>{
       ball(t,gold,.59*i,.658,-.075,.338,.17,.268).rotation.z=i*-.61
       cyl(t,teal,.47*i,-.728,-.048,.07,.114,.296).rotation.z=i*.41
     })
   }
   switch(key){
     // Each concrete extension has a cue of its own, apart from the map clue.
     case 'gate':{
       box(o,0x79b764,0,-.68,0,2,.17,.95)
       pair(d=>{
         box(o,brick,d*.788,-.06,0,.325,1.29,.36)
         for(let i=0;i<4;i++)box(o,0xe38757,d*.788,-.43+.26*i,.181,.27,.106,.035)
         box(o,cream,d*.788,.546,0,.414,.185,.463)
         ball(o,gold,d*.788,.786,0,.146)
         box(o,teal,d*.29,-.114,.178,.632,.068,.064)
         box(o,teal,d*.29,-.515,.178,.632,.068,.064)
         for(let j=0;j<4;j++){
           const x=d*(.059+.157*j),h=.709+.055*j
           cyl(o,teal,x,-.56+h/2,.179,.046,.046,h)
           ball(o,teal,x,-.56+h,.179,.062)
         }
       })
       path(o,teal,[[-.77,.51,.028],[-.46,.617,.04],[0,.68,.05],[.46,.617,.04],[.77,.51,.028]],.065)
       star(o,0,.703,.142,.213,gold);o.rotation.set(.07,-.19,0);break
     }
     case 'stairs':{
       for(let i=0;i<4;i++){
         const h=.309*(i+1)
         box(o,i%2?gold:honey,-.716+.47*i,h/2-.696,.05,.495,h,.99,.04)
         box(o,cream,-.716+.47*i,h-.692,.05,.528,.06,1.012,.02)
       }
       path(o,teal,[[-.805,.27,0],[-.52,.45,0],[-.1,.779,0]],.066)
       slab(o,teal,[[-.352,.866],[.112,.949],[.05,.533]],0,.148,.036)
       o.rotation.set(.09,-.294,0);break
     }
     case 'tiger':{
       const orange=0xff993d
       pair(d=>{
         ball(o,bark,.583*d,.597,0,.267)
         ball(o,peach,.583*d,.6,.102,.19)
       })
       ball(o,orange,0,.04,0,.867,.754,.639)
       for(let i=-1;i<=1;i++){
         const stripe=ball(o,bark,.237*i,.597,.366,.065,i===0?.218:.164,.082)
         stripe.rotation.x=-.89;stripe.rotation.z=i*-.28
       }
       pair(d=>{
         for(let i=0;i<2;i++)ball(o,bark,.73*d,.08-.217*i,.303-i*.056,.141,.048,.079).rotation.z=d*(.25-i*.537)
         ball(o,cream,.18*d,-.195,.531,.226,.165,.149)
         ball(o,pink,.479*d,-.087,.51,.102,.051,.072)
       })
       eyes(o,.067,.617,.3,.078)
       ball(o,navy,0,-.136,.668,.106,.063,.044)
       path(o,bark,[[-.076,-.241,.665],[0,-.282,.661],[.076,-.241,.665]],.022)
       break
     }
     case 'ice':{
       for(let [x,y,z,r] of [[-.464,-.342,0,.41],[.377,-.324,.021,-.26],[.03,.36,.01,.178]]){
         const t=group(o,x,y,z);t.rotation.y=r
         box(t,0x68cce2,0,0,0,.777,.746,.747,.107)
         box(t,0xb7f1fc,0,.024,.349,.65,.619,.113,.082)
         box(t,0xeaffff,0,.349,0,.695,.082,.691,.041)
         box(t,white,-.076,.099,.414,.31,.046,.019).rotation.z=.825
         box(t,white,.095,.062,.414,.177,.036,.022).rotation.z=.825
       }
       o.rotation.x=.127;break
     }
     case 'slice':{
       cyl(o,0x79b7c8,0,-.48,0,1,1,.129)
       for(let [idx,h,c] of [[0,.21,0xf5b45c],[1,.098,pink],[2,.21,gold],[3,.124,white]]){
         const part=slab(o,c,[[-.826,.138],[.565,-.591],[.68,-.314],[.725,.045],[.69,.352],[.56,.594]],0,h,.025)
         part.rotation.x=pi/2;part.position.y=-.281+[0,.167,.332,.509][idx]
       }
       ball(o,cream,.144,.386,0,.222,.151,.206)
       ball(o,coral,.145,.553,0,.153)
       path(o,leaf,[[.145,.634,.01],[.19,.772,.01],[.283,.806,.01]],.029)
       o.rotation.set(.148,-.198,0);break
     }
     case 'sticks':{
       pair(i=>{
         const t=group(o,.157*i,0,0);t.rotation.z=-.069*i
         cyl(t,brick,0,0,0,.079,.038,2.028)
         cyl(t,coral,0,.758,0,.082,.078,.494)
         for(const y of [.549,.614,.92])cyl(t,gold,0,y,0,.087,.088,.024)
       })
       box(o,0x70bdae,0,-.511,-.094,.86,.232,.279)
       star(o,0,-.516,.075,.089,gold)
       o.rotation.z=-.572;break
     }
     case 'corner':{
       box(o,0x82be66,0,-.57,0,1.93,.167,1.768)
       box(o,0x779098,.596,-.464,0,.47,.058,1.783)
       box(o,0x779098,0,-.467,.53,1.943,.077,.453)
       for(let i=-1;i<2;i++)box(o,white,-.08+i*.29,-.421,.53,.145,.016,.032)
       mini('bakery',-.288,.003,-.197,.563)
       cyl(o,honey,.355,.021,.37,.032,.034,.952)
       box(o,teal,.318,.411,.37,.75,.245,.068)
       path(o,white,[[.499,.41,.418],[.366,.41,.418],[.151,.41,.418]],.022)
       slab(o,white,[[.205,.474],[.088,.413],[.205,.342]],.429,.027,.006)
       o.rotation.set(.215,-.48,.014);break
     }
     case 'passenger':{
       const person=(x,y,c)=>{
         const t=group(o,x,y,.013);ball(t,c,0,-.263,0,.203,.26,.182)
         ball(t,peach,0,.059,0,.224);ball(t,bark,0,.194,-.021,.249,.132,.236)
         eyes(t,.054,.207,.078,.029)
       }
       person(-.555,.301,teal);person(0,.39,honey);person(.532,.308,mint)
       slab(o,coral,[[-.929,-.146],[.929,-.146],[.643,-.582],[-.682,-.582]],0,.59,.058)
       box(o,cream,0,-.15,.016,2,.12,.691)
       for(const x of [-.482,0,.482])ball(o,teal,x,-.391,.366,.093,.093,.034)
       for(let i=-2;i<=2;i++)ball(o,sky,i*.339,-.693,.26,.258,.092,.212)
       o.rotation.set(0,.14,0);break
     }
     case 'autumnleaf':{
       const t=group(o,0,.12,0)
       slab(t,honey,[[0,-.71],[-.39,-.476],[-.595,-.181],[-.525,.25],[-.363,.562],[0,.86],[.349,.556],[.503,.231],[.567,-.176],[.399,-.477]],0,.155,.058)
       path(t,bark,[[.07,-1.029,.1],[0,-.589,.116],[0,.588,.136]],.035)
       pair(i=>{for(let j=0;j<3;j++){
         const y=-.461+.275*j
         path(t,0xd15320,[[.01*i,y,.122],[.195*i,y+.108,.127],[i*(.445-j*.065),y+.251,.127]],.022)
       }})
       t.rotation.z=-.43;break
     }
     case 'flock':{
       for(const [x,y,r] of [[-.484,.004,.51],[.436,.563,.428],[.495,-.506,.436]]){
         const j=mini('bird',x,y,0,r);j.rotation.y=.241
       }
       break
     }
     case 'spoon':{
       ball(o,teal,0,.412,0,.408,.56,.168)
       ball(o,0xaee2e6,0,.435,.078,.341,.479,.127)
       ball(o,white,-.18,.603,.177,.061,.133,.035).rotation.z=-.46
       box(o,teal,0,-.493,0,.158,1.037,.173)
       ball(o,gold,0,-.68,0,.144,.395,.127);star(o,0,-.688,.151,.073,white)
       o.rotation.z=.43;break
     }
     case 'repair':{
       const t=group(o);t.rotation.z=-.65
       box(t,teal,0,-.253,0,.294,1.179,.174)
       ring(t,teal,0,-.813,0,.151,.091)
       ring(t,teal,0,.57,0,.284,.119,1.436*pi).rotation.z=pi*.79
       box(t,gold,0,-.212,.103,.148,.527,.036)
       star(o,-.573,.507,.074,.182,honey);star(o,.486,-.561,.181,.135,gold);break
     }
     case 'quarter':clock(o,true);break
     case 'freeze':{
       box(o,teal,0,.202,0,.737,1.48,.379,.156)
       box(o,cream,0,.24,.163,.574,1.269,.166,.104)
       cyl(o,0xcddcdc,-.054,.164,.251,.096,.096,1.203)
       cyl(o,sky,-.054,-.361,.257,.088,.088,.35)
       ball(o,teal,-.009,-.56,.093,.452,.421,.292)
       ball(o,sky,-.01,-.554,.27,.318,.303,.133)
       for(let i=0;i<5;i++)box(o,bark,.173,-.141+i*.204,.271,.081,.027,.025)
       box(o,coral,-.015,.082,.37,.535,.042,.042)
       ring(o,coral,.529,.08,.18,.106,.034)
       for(let a=0;a<3;a++)box(o,0x72bced,-.571,.511,.048,.049,.462,.052).rotation.z=a*pi/3
       o.rotation.z=-.091;break
     }
     case 'pitch':{
       box(o,0x4fab68,0,-.508,0,1.89,.192,1.342,.102)
       for(let j=-2;j<=2;j++)box(o,white,j*.33,-.058,-.34,.036,.866,.027)
       for(let j=0;j<4;j++)box(o,white,0,.217*j-.351,-.34,1.327,.032,.038)
       pair(i=>{box(o,cream,.747*i,.016,-.29,.139,1.025,.165);box(o,cream,.747*i,-.37,0,.095,.066,.729)})
       box(o,cream,0,.5,-.29,1.62,.153,.165)
       const soccer=group(o,.115,-.041,.37)
       ball(soccer,white,0,0,0,.406)
       for(let i=0;i<5;i++){
         const a=i*pi*.4
         ball(soccer,navy,.344*Math.sin(a),.344*Math.cos(a),.133,.116)
       }
       ball(soccer,navy,0,0,.354,.132,.135,.061)
       o.rotation.set(.159,.237,0);break
     }
     case 'palette':{
       const p=group(o);p.rotation.set(-.119,.251,-.29)
       ball(p,peach,0,.02,0,.944,.696,.178)
       ball(p,bark,.163,-.369,.126,.147,.114,.06)
       for(let i=0;i<5;i++){
         let a=i*.8-.042
         ball(p,[teal,leaf,gold,coral,0xb881f3][i],.655*Math.cos(a),.414*Math.sin(a),.14,.14,.125,.089)
       }
       const brush=group(o,.458,-.036,.36);brush.rotation.z=-.583
       cyl(brush,bark,0,-.157,0,.077,.045,1.334)
       cyl(brush,gold,0,.467,0,.114,.111,.287)
       ball(brush,teal,0,.717,0,.116,.243,.119);break
     }
     case 'smile':{
       ball(o,gold,0,0,0,.884,.866,.57)
       eyes(o,.132,.542,.303,.091)
       path(o,navy,[[-.316,-.105,.523],[-.196,-.272,.552],[0,-.326,.537],[.198,-.272,.552],[.316,-.105,.523]],.043)
       pair(i=>ball(o,pink,.483*i,-.098,.48,.125,.079,.022))
       star(o,.63,.632,.415,.238,cream);break
     }
     case 'panda':case 'polar':bear(key==='polar');break
     case 'elephant':{
       const coat=0x8aadd4
       pair(i=>{
         ball(o,coat,i*.595,.21,-.13,.406,.506,.193)
         ball(o,0xe3aec5,i*.625,.215,.018,.303,.368,.107)
         cyl(o,coat,i*.26,-.434,-.069,.195,.224,.635)
         ball(o,cream,i*.249,-.695,.072,.167,.058,.107)
       })
       ball(o,coat,0,-.151,-.123,.563,.485,.44)
       ball(o,coat,0,.236,.09,.689,.593,.48)
       eyes(o,.21,.541,.261,.076)
       pair(i=>ball(o,white,i*.263,-.111,.556,.062,.21,.076).rotation.z=i*-.246)
       path(o,coat,[[0,.125,.552],[0,-.178,.705],[.106,-.386,.736],[.404,-.464,.724],[.559,-.296,.688]],.136,19)
       ball(o,coat,.565,-.283,.692,.158,.102,.158)
       sprig(o,-.126,.778,0);o.rotation.y=-.197;break
     }
     case 'letter':{
       box(o,0xffda92,0,0,0,1.798,1.234,.18)
       slab(o,cream,[[-.821,.552],[.821,.552],[.03,-.099],[0,-.126]],.116,.024,.032)
       pair(i=>path(o,white,[[i*.857,-.56,.104],[i*.59,-.35,.104],[i*.283,-.113,.104]],.023))
       ball(o,coral,0,-.08,.213,.232,.232,.095)
       star(o,0,-.08,.324,.136,gold);o.rotation.z=.171;break
     }
     case 'cake':{
       cyl(o,mint,0,-.579,0,.886,.806,.152)
       cyl(o,pink,0,-.182,0,.736,.736,.695)
       cyl(o,cream,0,-.234,0,.746,.746,.103)
       cyl(o,white,0,.17,0,.789,.769,.143)
       for(let i=0;i<12;i++){
         let a=i*pi/6;
         ball(o,white,.639*Math.cos(a),.132,.639*Math.sin(a),.159,.161,.154)
         if(i%2)ball(o,coral,.569*Math.cos(a),.295,.569*Math.sin(a),.102,.136,.102)
       }
       cyl(o,teal,0,.479,0,.078,.078,.541)
       ball(o,honey,0,.9,0,.105,.176,.106)
       ball(o,gold,0,.866,0.052,.066,.122,.065);break
     }
     case 'porridge':case 'soup':bowl(key==='soup');break
     case 'bakery':{
       cottage(o,coral)
       ball(o,honey,0,.673,0,.565,.199,.251)
       for(let j=-1;j<=1;j++)ball(o,cream,j*.211,.763,.195,.045,.124,.053).rotation.z=-.29
       o.rotation.y=.244;break
     }
     case 'bridge':{
       box(o,sky,0,-.443,0,1.915,.222,1.36)
       for(const z of [-.382,.382]){
         for(let j=-2;j<=2;j++){
           let x=j*.414,y=.224-.306*x*x
           cyl(o,brick,x,y,z,.065,.075,.792)
           ball(o,gold,x,y+.42,z,.081)
         }
         path(o,coral,[[-.909,.351,z],[-.51,.56,z],[0,.622,z],[.51,.56,z],[.909,.351,z]],.066)
       }
       for(let j=-5;j<=5;j++){
         const x=j*.16
         box(o,peach,x,.078-.46*x*x,0,.158,.093,.845,.034).rotation.z=-.82*x
       }
       o.rotation.set(.068,-.29,0);break
     }
     case 'pine':{
       cyl(o,bark,0,-.62,0,.121,.173,.525)
       for(let i=0;i<3;i++){
         const c=[0x078170,leaf,0xa3c745][i]
         cyl(o,c,0,-.126+.367*i,0,.049,.824-i*.156,.779,10)
         for(let k=0;k<6;k++){
           const a=k*pi/3+i,r=.532-i*.122
           ball(o,c,r*Math.sin(a),-.405+.369*i,r*Math.cos(a),.204,.12,.167)
         }
       }
       for(let i=0;i<3;i++)ball(o,i===1?coral:gold,.365-i*.326,-.344+.231*i,.571-i*.096,.082)
       break
     }
     case 'bird':{
       ball(o,0x368ea0,0,.007,0,.61,.524,.508)
       ball(o,cream,-.104,-.106,.209,.476,.427,.364)
       ball(o,sky,-.216,.316,.078,.48,.408,.419)
       ball(o,gold,-.545,.183,.417,.26,.104,.177)
       eyes(o,.31,.446,.267)
       ball(o,teal,.482,.224,0,.663,.242,.28).rotation.z=.535
       ball(o,mint,.605,.221,.112,.464,.133,.204).rotation.z=.584
       ball(o,teal,.449,-.19,-.394,.474,.109,.21).rotation.z=-.31
       pair(i=>ball(o,honey,.169*i,-.515,.079,.078,.084,.141))
       o.rotation.y=.134;break
     }
     case 'juice':{
       cyl(o,0xffcd69,0,-.072,0,.608,.426,1.368)
       cyl(o,0xff9318,0,.628,0,.557,.557,.038)
       ring(o,white,0,.656,0,.584,.048).rotation.x=pi/2
       ring(o,cream,0,-.742,0,.391,.063).rotation.x=pi/2
       cyl(o,mint,.149,.717,-.173,.068,.068,.738).rotation.z=-.44
       const fruit=group(o,-.508,.565,.049);fruit.rotation.set(pi/2+.14,.136,.165)
       cyl(fruit,honey,0,0,0,.337,.337,.124)
       cyl(fruit,cream,0,.074,0,.284,.284,.041)
       for(let j=0;j<8;j++){
         const a=j*pi/4,g=group(fruit,0,.136,0)
         g.rotation.y=a
         ball(g,honey,0,0,.139,.047,.026,.134)
       }
       eyes(o,.071,.499,.197)
       path(o,bark,[[-.105,-.037,.527],[0,-.085,.536],[.105,-.037,.527]],.021)
       o.rotation.z=-.097;break
     }
     case 'banana':{
       for(let j=0;j<3;j++){
         const t=group(o,-.136,.106,-.116+.118*j)
         t.rotation.z=j*.295-.314
         t.rotation.y=(j-1)*.422
         const r=[honey,0xffd331,0xffed4d][j]
         path(t,r,[[-.495,.566,.03],[-.568,.182,0],[-.326,-.27,0],[.109,-.479,0],[.577,-.401,.036],[.916,-.169,.069]],.153)
         ball(t,r,.899,-.175,.067,.129)
         ball(t,bark,.959,-.116,.083,.084)
       }
       box(o,leaf,-.633,.817,-.104,.251,.252,.246).rotation.z=.279
       o.rotation.z=.152;break
     }
     case 'doll':{
       ball(o,bark,0,.319,-.156,.584,.556,.459)
       ball(o,peach,0,.319,.053,.503,.473,.43)
       pair(i=>{
         ball(o,bark,.549*i,.453,-.094,.218,.315,.191)
         ball(o,coral,.449*i,.632,.147,.132)
         ball(o,peach,.194*i,-.625,.033,.121,.295,.14)
         ball(o,teal,.194*i,-.837,.065,.153,.113,.207)
         const arm=group(o,.263*i,-.172,.013)
         arm.rotation.z=i*(i===1?1.182:.648)
         ball(arm,peach,0,-.253,0,.121,.281,.159)
         ball(arm,pink,0,-.056,0,.161,.144,.178)
       })
       cyl(o,coral,0,-.384,0,.266,.478,.54)
       ring(o,cream,0,-.61,0,.448,.044).rotation.x=pi/2
       eyes(o,.264,.435,.197)
       path(o,brick,[[-.078,.174,.459],[0,.136,.457],[.078,.174,.459]],.02)
       star(o,0,-.354,.396,.12,gold)
       ball(o,bark,-.131,.658,.246,.445,.168,.201).rotation.z=.42
       o.rotation.z=-.14;break
     }
     case 'pot':{
       cyl(o,0xc96643,0,-.091,0,.695,.424,1.106)
       cyl(o,0xef9058,0,.415,0,.763,.743,.264)
       ring(o,peach,0,.538,0,.69,.079).rotation.x=pi/2
       cyl(o,bark,0,.549,0,.637,.637,.017,48)
       ring(o,cream,0,.035,0,.603,.036).rotation.x=pi/2
       for(let j=-2;j<=2;j++)ball(o,cream,.526*Math.sin(j*.592),-.191,.554*Math.cos(j*.592),.069)
       o.rotation.x=.221;break
     }
     case 'seed':{
       ball(o,bark,0,-.351,0,.713,.472,.531).rotation.z=-.137
       ball(o,0xc87946,.031,-.265,.101,.663,.442,.508).rotation.z=-.137
       path(o,leaf,[[.082,.026,.025],[.032,.314,0],[-.13,.543,0]],.057)
       ball(o,mint,.313,.624,0,.426,.209,.133).rotation.z=.548
       ball(o,leaf,-.387,.601,0,.434,.197,.174).rotation.z=-.395
       eyes(o,-.301,.586,.188,.059)
       path(o,bark,[[-.071,-.39,.581],[0,-.431,.576],[.071,-.39,.581]],.023);break
     }
     case 'clock':clock(o);break
     case 'globe':{
       box(o,bark,0,-.789,0,1.04,.163,.577)
       cyl(o,honey,0,-.588,0,.126,.145,.457)
       const globe=group(o,0,.136,0);globe.rotation.z=.307
       ring(globe,honey,0,0,-.098,.805,.057)
       cyl(globe,bark,0,0,0,.055,.055,1.78)
       ball(globe,sky,0,0,0,.702)
       for(let j=0;j<3;j++)ring(globe,0xa7dce6,0,.368*(j-1),0,j===1?.707:.604,.012).rotation.x=pi/2
       for(let j=0;j<4;j++)ring(globe,0x8ed7ef,0,0,0,.704,.012).rotation.y=j*pi/4
       for(let [x,y,a,b] of [[-.409,.281,.172,.151],[-.326,.19,.122,.124],[-.272,.052,.073,.134],[-.171,-.063,.162,.089],[-.195,-.181,.083,.188],[-.118,-.105,.077,.121],[.265,.303,.237,.11],[.123,.24,.097,.154],[.183,.084,.186,.131],[.247,-.047,.104,.22],[.476,.226,.122,.155],[.475,-.328,.097,.054],[-.099,.487,.083,.129]]){
         const z=Math.sqrt(.49-x*x-y*y)
         ball(globe,0x78c874,x,y,z,a,b,.074).rotation.set(-.594*y,1.35*x,-.24)
       }
       break
     }
     case 'umbrella':{
       path(o,bark,[[-.272,-.584,0],[-.276,-.766,0],[-.126,-.836,0],[0,-.746,0],[0,-.386,0],[0,.685,0]],.061)
       for(let j=0;j<8;j++){
         const g=group(o),r=j%2?coral:pink
         g.rotation.y=j*pi/4
         let cloth=ball(g,r,0,.444,.461,.358,.17,.546)
         cloth.rotation.x=.621
       }
       ball(o,honey,0,.823,0,.105,.146,.105)
       o.rotation.set(.067,.24,-.164);break
     }
     case 'snowman':{
       ball(o,0xf2faff,0,-.33,0,.647,.637,.597)
       ball(o,white,0,.334,0,.506,.462,.483)
       ring(o,coral,0,.01,0,.449,.118).rotation.x=pi/2
       box(o,coral,.227,-.203,.517,.18,.455,.113).rotation.z=.195
       const hat=group(o,-.063,.767,0);hat.rotation.z=.142
       ball(hat,teal,0,0,0,.479,.285,.454)
       ring(hat,mint,0,-.087,0,.424,.074).rotation.x=pi/2;ball(hat,cream,0,.306,0,.113)
       eyes(o,.378,.447,.186,.051)
       cyl(o,honey,0,.279,.541,.013,.071,.3).rotation.x=1.711
       pair(i=>path(o,bark,[[.427*i,-.238,0],[.667*i,-.203,0],[.904*i,.133,0]],.053))
       for(let i=0;i<2;i++)ball(o,navy,-.029,-.274-i*.219,.581,.05)
       o.scale.setScalar(.864);break
     }
   }
 }
 function landmarks(parent,u,api){
   const {group,box,ball,ring,cyl,slab,path,star}=api;
   const landmark=(x,y,z,r)=>{const t=group(parent,x,y,z);t.rotation.y=x>0?-.279:.279;t.scale.setScalar(r);return t}
   // Silhouettes mark the ten lesson themes without using text on the island.
   const left=landmark(-2.53,1.19,-1.926,1.375),right=landmark(2.703,.954,-1.899,1.129)
   if(u===0||u===1||u===4||u===6){
     const roof=[coral,teal,0,0,honey,0,0xf6a746][u]
     box(left,cream,0,-.146,0,1.736,1.339,.973)
     slab(left,roof,[[-.989,.504],[0,1.014],[.989,.504]],0,1.173,.056)
     box(left,bark,0,-.384,.492,.35,.82,.091)
     for(let i of [-1,1]){
       box(left,sky,.504*i,-.138,.52,.34,.49,.077)
       box(left,white,.504*i,-.127,.56,.035,.478,.053)
     }
     ball(left,white,0,.68,.558,.123)
     if(u===0||u===1){
       cyl(right,bark,0,.41,0,.044,.059,2.559)
       slab(right,roof,[[0,1.066],[.713,1.29],[.028,1.591]],0,.073)
       star(right,.265,1.338,.112,.095,gold)
     }else craft(right,u===4?'pine':'smile',api)
   }else if(u===2||u===5||u===7){
     for(const [g,c] of [[left,leaf],[right,mint]]){
       cyl(g,bark,0,-.147,0,.123,.157,1.298)
       for(let i=-1;i<=1;i++)ball(g,u===5?[0xe08830,0xf3b431,0xd36538][i+1]:c,i*.37,.486-.205*Math.abs(i),.163*Math.abs(i),.569,.746,.54)
       for(let i=-1;i<=1;i++)ball(g,i?gold:coral,i*.303,.431+i*.193,.733,.118)
     }
   }else if(u===3){
     for(const g of [left,right])for(let j=-1;j<=1;j++){
       let x=j*.417,y=j? .341:.823
       path(g,bark,[[x*.25,-.707,0],[x*.57,-.171,0],[x,y,0]],.014)
       ball(g,[coral,gold,mint][j+1],x,y,0,.363,.449,.378)
       ball(g,cream,x-.061,y+.198,.303,.061)
     }
   }else if(u===8){
     box(left,brick,0,-.024,0,1.113,1.685,1.119)
     cyl(left,teal,0,1.025,0,.018,.918,.714,4).rotation.y=pi/4
     ball(left,cream,0,.364,.56,.422,.422,.092)
     path(left,bark,[[0,.691,.674],[0,.364,.674],[.178,.247,.674]],.037)
     for(let j=0;j<4;j++)star(right,(j%2-.5)*.911,j*.372-.21,0,j%2?.206:.354,gold)
   }else{
     ball(left,gold,0,.514,0,.724)
     for(let j=0;j<8;j++){
       let a=j*pi/4;box(left,honey,.997*Math.sin(a),.514+.997*Math.cos(a),.035,.09,.299,.109).rotation.z=-a
     }
     for(let j=-1;j<=1;j++)ball(right,white,j*.41,.591-.199*Math.abs(j),0,.53,.48,.478)
     for(let j=-1;j<=1;j++)ball(right,sky,j*.39,-.212,.018,.067,.184,.086).rotation.z=-.204
   }
 }
 return {craft,landmarks,keys}
})();

