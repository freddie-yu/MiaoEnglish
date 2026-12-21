'use strict';
// Keep these IDs stable when changing the companion. The lesson record stores
// the number, never the model or the geometry. 1–10 are the unit rewards.
const Outfit=(()=>{
 const titles=['星光学士帽','樱桃领结','小熊耳罩','生日礼帽','海风水手巾','金秋橡果帽','草莓奶油帽','翡翠勋章','月亮眼镜','彩虹雨帽','星星领结'];
 const slots=['hat','neck','ears','hat','neck','hat','hat','neck','eyes','hat','neck'];
 function mount({hat,neck,ears,eyes},{head:h,body:g},{group,box,cyl,ball,ring,star,slab,path,white,gold,red,blue,navy,pi,tau}){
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
 return {titles,slots,mount}
})();

