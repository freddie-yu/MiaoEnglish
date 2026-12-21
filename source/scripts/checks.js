'use strict';
// Indexed by the fixed 105 school days and the 21 linked chapters.
// A competing answer, a first hint that points to evidence, then an extra choice for Units 6–10.
const Checks=(()=>{
 const listening=[
  // Starter
  ["Is this your red crayon?","都提到红蜡笔。想想你是借来用、问是谁的，还是想借给对方。"],
  ["Could you write it down, please?","没听清，想请对方再说一遍。写下来是另一种请求。"],
  ["twelve","先听几十，再听个位。twelve 是十二。"],
  ["Tuesday","从 Monday 往后数两步，不要停在星期二。"],
  ["a postcard","听 James 要贴到板上的东西，特别留意词尾。"],
  // Unit 1 · 上
  ["bookshop","借完会归还。在学校里，哪里专门借书？"],
  ["in the art room","跟着 sing 这句听。别把唱歌和画画的地方混了。"],
  ["The classroom is too small.","换地方的原因和完成项目需要的设备有关。"],
  ["vine","先把 wall 的第一个音拖长，嘴唇收圆，听听哪个词也这样开头。"],
  ["my way to school","要选出校园中最喜欢的一处，想想应介绍地方还是路线。"],
  // Unit 1 · 下
  ["music room","这里需要画笔和颜料，听房间名的第一个词。"],
  ["wood","听这种植物的名字，它也是熊猫爱吃的食物。"],
  ["in the computer room","找对话开始时 James 所在的地方，不要选最后约好的地方。"],
  ["big hats","留意形状的比喻。下雨时会撑起什么？"],
  ["The library is next to the hall.","想想哪一句是在解释自己能在这里做什么。名称和位置还没有告诉我们理由。"],
  // Unit 2 · 上
  ["polite","说话有礼貌和主动伸手帮忙是两种不同的优点。"],
  ["James","听到 please 时往前找人名。谁总把礼貌用语挂在嘴边？"],
  ["Minmin","想想最后公布的谜底，重点听谁经常帮人学英语。"],
  ["exam","six 的末尾能听到两个连在一起的辅音。把三个词都读一遍比一比。"],
  ["a name list","活动里要给出线索，让别人猜是谁。"],
  // Unit 2 · 下
  ["sometimes","想象七次里每次都这样，哪个词表示一次也不例外？"],
  ["They turn the rope faster.","James 还跟不上。注意听他们改变的是方向、速度，还是收起了绳子。"],
  ["carry the books","留意 help 后面的动作和教室里的物品。"],
  ["He watches his friends skip.","故事的开头和结尾不一样。听听他最后自己学会了什么。"],
  ["This is May, my classmate.","猜人时先讲特点，保留名字到最后才揭晓。"],
  // Unit 3 · 上
  ["giraffe","注意 long nose 这条线索，想想谁能用鼻子卷起食物。"],
  ["Shanghai","留意 from 后面的地名。听两个音节的开头。"],
  ["drinking","在水边喝水和在水里游动不同。注意听动作词的开头。"],
  ["winter","读 very 时，上牙轻碰下唇。找一个同样开头的词。"],
  ["a zoo map","成果要记录一种动物的家、特征和本领。"],
  // Unit 3 · 下
  ["brown bear","两种熊都能在冷天生活，哪一种生活在北极海冰附近？"],
  ["thin fur","看清修饰毛皮的词。冷天需要怎样的毛皮？"],
  ["in a dry desert","留意住处附近能不能找到食物和饮水。"],
  ["The ice is getting thicker.","关注气温变化对冰面的影响。海冰是变多还是在消失？"],
  ["It lives near water.","本领说的是能做什么，和外表、住处不同。"],
  // Unit 4 · 上
  ["a birthday present","收到它就知道何时何地来参加活动。礼物通常是带去送人的。"],
  ["a birthday card","注意带来的是写给孩子的话，还是一张贺卡。"],
  ["some words and pictures","这封信的特别之处是不用文字，想一想还能怎样讲故事。"],
  ["hen","she 的 e 要拉长。试着把每个词读给自己听。"],
  ["our whole school","留意活动是给同一组过生日的人，还是给所有学生。"],
  // Unit 4 · 下
  ["a birthday candle","想想这碗面里能吃到哪样食物。"],
  ["a big birthday party","面条很长，祝愿也和长长久久有关。"],
  ["a basketball player","两种球类都可以当职业。再听 player 之前是哪种球。"],
  ["soup noodles and a cake","重点听奶奶十岁时的回忆，留意表示“只有”的词。"],
  ["We will meet at nine.","at nine 说的是几点。找到能回答 Where 的一句。"],
  // Unit 5 · 上
  ["bookshop","听地点名，哪个地方专门制作和出售面包？"],
  ["museum","注意 new 修饰的地点，别选歌谣中所有提到的地方。"],
  ["less than 400 years","不光听数字，还要辨别“四百多年”和“大约四百年”。"],
  ["sun","读 amazing 中间的辅音时摸摸喉咙，有振动。再比较三个词。"],
  ["a bus ticket","要让同伴看见这个地方是什么样，想想需要带什么。"],
  // Unit 5 · 下
  ["theatre","听地点名，找专门放映电影的地方。"],
  ["a train","想想威尼斯的水道，游客要用哪种交通工具？"],
  ["They forgot the camera.","注意相机在不在手边。问题出在设备本身还是忘带了？"],
  ["the mountains","回听 restaurants 之后的方位词，抓住靠近的景物。"],
  ["This is a photo of two bridges.","说出有几座桥和解释为什么喜欢是两件事。"],
  // Unit 6 · 上
  ["fly north","两种方向都能飞。回想天气转凉时，鸟往暖和的哪边去。","read a book"],
  ["plant fruit trees","注意动词。果子已成熟，他们是栽树还是把果子从树上摘下来？","buy fruit"],
  ["a Wutong flower","梧桐树上落下来的是什么？留意季节和颜色。","a Wutong seed"],
  ["ear","year 和 ear 的开头不同。year 前面有一个短促的滑音。","eyes"],
  ["a diary","留意任务要用简短的诗句来写秋天。","a letter"],
  // Unit 6 · 下
  ["apple tree","果园里既有树也有果子，问题问的是能从树上摘下的东西。","apple juice"],
  ["feed birds","两项都和鸟有关。听听是在观察它们，还是给它们食物。","draw a bird"],
  ["many","注意很多年前和现在的区别，别只记住后来看到的树林。","ten"],
  ["low","留意说话人抬头看风筝时说的方向和高度。","heavy"],
  ["The sky is blue.","找带着强烈赞叹的语气，比较陈述、提问和感叹。","What colour is the sky?"],
  // Unit 7 · 上
  ["toast","哪种早餐盛在碗里，需要用勺子舀着吃？","a sandwich"],
  ["soya beans","豆子和用豆子做的饮料不一样。听完整词组。","baozi"],
  ["once a week","听数字后有没有 or，James 给了一个大致的范围。","four times"],
  ["chips","先听 shout 的开头 /ʃ/，再找末尾相同的辅音。留意有的词不止一个辅音。","box"],
  ["school lunch","注意在一天里的哪一餐做调查。","dinner"],
  // Unit 7 · 下
  ["meal","一个词指吃的一顿饭，另一个指把菜名列出的清单。","plate"],
  ["animal protein","两项都含 protein。注意豆浆的原料来自哪里。","vitamin C"],
  ["porridge","听清谁在说，找 Shenshen 自己最喜欢的那样早餐。","an egg"],
  ["sugar","不要只凭水果的甜味猜，回听水果们自己介绍的营养名称。","protein"],
  ["How many eggs do you eat?","一个问吃几个，一个问多久吃一次。试着用“每周两次”回答。","Do you eat eggs?"],
  // Unit 8 · 上
  ["tell a story","要如实说明发生的事，留意 tell 后面的名词。","keep a secret"],
  ["She gives things back late.","三句话都说借来的东西，注意归还的时间。","She loses them."],
  ["a doll's leg","先认出是哪件玩具，再辨别具体的身体部位。","a toy boat"],
  ["kit","kite 和 kit 只差一个 e。读出来，听中间的音。","seat"],
  ["a story about a king","故事讲了一个事例。最后要写的是能给其他人用的建议。","a birthday invitation"],
  // Unit 8 · 下
  ["full","观察花盆里有没有东西。一个词表示空，一个表示满。","open"],
  ["a pot with a little plant","注意男孩手里的花盆，别选其他孩子种出来的东西。","a bag of seeds"],
  ["The seeds were too dry.","听国王说发种子前做过什么。这是所有种子都不能发芽的原因。","The children planted them too late."],
  ["tomorrow morning","妈妈的建议是立刻行动，还是等一天？","next week"],
  ["We should break our word.","两句都提到 word，注意前面的动作，哪句说的是守信？","We should tell a lie."],
  // Unit 9 · 上
  ["clock face","一个是钟面，两个是指针。长针每走一小格表示什么？","watch"],
  ["half past twelve","先听 half past，再听后面的小时数。","twelve o'clock"],
  ["eleven in the evening","先分清数字，再听上午还是晚上。按录音里的这次通话作答。","seven in the evening"],
  ["key","question 的开头有两个紧挨在一起的辅音，试着慢慢读。","cat"],
  ["a paper clock","钟面是游戏里可能用到的工具，听清最后的作品是什么。","a school map"],
  // Unit 9 · 下
  ["ten to three","离下一个整点还差十分钟。想想接下来到几点整。","four past ten"],
  ["a clock","说话者在讲过去、现在和未来。找出钟表测量的东西。","the sun"],
  ["a birthday party","两个都是聚会。注意 Lily 在等哪个特别的日子。","a phone call"],
  ["tomorrow","then 表示那时，听和那时相对的时间。","soon"],
  ["What day is it?","看钟能回答的是具体时刻，星期几要看日历。","Where is the clock?"],
  // Unit 10 · 上
  ["wind","都和风有关。想想 It is 后面要用哪一个词形来描述天气。","rainy"],
  ["make a kite","两句都提到风筝。听是制作还是放飞。","read a weather report"],
  ["cold and sunny","气温和天色都要对上。听上海会不会下雨。","warm and rainy"],
  ["rainy","试着拍两下手，哪一个词是第二下更重？","cloudy"],
  ["a weather chart","看图表收集信息后，还要向听众播报什么？","a breakfast menu"],
  // Unit 10 · 下
  ["temperature","数字后面跟计量单位。temperature 表示温度这个量。","weather"],
  ["a sun hat","先判断接下来会不会下雨，再听乌龟给的建议。","a raincoat"],
  ["32 degrees","注意是 twenty 开头还是 thirty 开头，别把十位和个位倒过来。","13 degrees"],
  ["They fly away.","留意描述飞行高度的词，不是飞去了哪里。","They stop flying."],
  ["the weather in just one city","要分别说到两个城市，别漏掉其中一处。","the time in both cities"]
 ];
 const chapter=[
  ["大声读书","留意 Sam 开口的 Shh，想想这个声音想让别人做什么。"],
  ["the art room","他们去了两个地点。看 First 和 Then 后面的顺序。"],
  ["a drawing of a sports field","注意 stick 的宾语。不要只选图里可能出现的一处地点。"],
  ["shy","他们主动带迷路的同学去美术教室。这个行动说明了什么？"],
  ["They play the same sport every day.","两个人本来兴趣不同，书的主题让什么连在了一起？"],
  ["It rains at the zoo.","找 Splash 前后的动作，看看纸上的小象为什么也在游泳。"],
  ["a white rabbit","读完所有线索。除了白色，还要符合北极附近、尾巴短和擅长游泳。"],
  ["in the library","以最后一张通知为准。日期和时间没变，地点改了。"],
  ["the school map","分清信里讲的事和 Sam 放进书里珍藏的东西。"],
  ["They need a new book.","想想明天的早餐，再比较两条路分别经过哪些店。"],
  ["shop at the same supermarket","两张照片里哪种场所都在？Sam 说 still 时在说哪项活动？"],
  ["Spring is here.","把黄叶和往南飞的鸟放到一起判断季节。"],
  ["Back in the north, the birds build nests.","最后一句既要符合画，还要写出秋天鸟的动向。"],
  ["Sam needs it for his milk.","找出谁用第二只碗，再想一想什么早餐要用勺子。"],
  ["four days","先圈出原有的两天。加上 Monday 后，别把同一天算两遍。"],
  ["He thinks Lin tore the page.","留意 Instead 后面他做的选择，以及本可以瞒住的事。"],
  ["They hide their empty pot.","同学提出的建议和两人实际拍照时的选择有什么不同？"],
  ["at seven in the morning","两根指针告诉你几点，Sam 写下的几个词决定是早上还是晚上。"],
  ["ten past five","先从两人的第一组时间算时差。通话时这个差仍然相同。"],
  ["the day of the show","Lin 说 same time。看看地图上新画的箭头指向哪里。"],
  ["a list of rainy cities","天气播报发生在前面。读最后几句，找大家下一个晴天要做什么。"]
 ];
 function read(kind,{w,n,d}){
   const story=kind==='chapter';
   const [question,answer,other]=story?blueBook[w.index].slice(2):d.quiz;
   const [near,cue,more]=story?chapter[w.index]:listening[n];
   const title=story?question:({
     18:'six 的 x 和哪个词里的 x 发音相同？',
     55:'秋天，录音里的鸟往哪里飞？',
     75:'哪个短语表示说实话？',
     78:'哪个词和 lie、right、time 的元音相同？',
     88:'哪个词和 question 一样以 /kw/ 开头？',
     100:'播报 1°C 时，one 后面接哪个词？'
   })[n]||question;
   const contrast=!story&&n===0?'Would you like my red crayon?':!story&&n===18?'xylophone':other;
   return {title,cue,answer,choices:[answer,contrast,near,...more?[more]:[]]}
 }
 // Discard a confusable form after hearing the sentence. Never add another valid tile.
 function decoys(bits,limit=1){
   const found=[];
   const add=s=>{if(s&&!bits.includes(s)&&!found.includes(s)&&found.length<limit)found.push(s)};
   const pairs=[['is','are'],['has','have'],['was','were'],['does','do'],['this','these'],['he','she'],['its',"it's"],['an','a'],['often','always'],['in','on'],['on','at'],['to','from'],['for','with'],['there','their'],['my','your'],['our','their'],['a','the'],['can','could'],['we','they'],['hour','minute'],['past','to'],['ten','two'],['his','her'],['it','they'],['you','I'],['like','likes'],['will','would'],['meet','met'],['south','north'],['morning','evening'],['first','last'],['every','each'],['how','what'],['may','can'],['of','for'],['before','after'],['thank','think'],['please','pleased'],['one','two'],['now','then'],['am','is']];
   for(const [a,b] of pairs)for(const tile of bits){
     const m=tile.match(new RegExp('\\b('+a+'|'+b+')\\b','i'));if(!m)continue;
     let alt=m[0].toLowerCase()===a.toLowerCase()?b:a;
     if(/^[A-Z]/.test(m[0])&&m[0]!=='I')alt=alt[0].toUpperCase()+alt.slice(1);
     add(tile.slice(0,m.index)+alt+tile.slice(m.index+m[0].length));
     if(found.length===limit)return found;
   }
   return found
 }
 return {read,decoys};
})();

