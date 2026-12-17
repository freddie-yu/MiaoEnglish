'use strict';
// One stable course order per learner. The first three starter ids are kept for v1 progress.
const nest=[...starterUnits,
  {id:'pals',zh:'动物朋友',en:'Animal Friends',scene:'林间动物岛',label:'动物',build:[0,2],
    entries:[
      ['cat','小猫','I| see| a cat.','我看见一只小猫。','它会喵喵叫，脸上有胡须。',0],
      ['dog','小狗','I| see| a dog.','我看见一只小狗。','它有两只垂下来的耳朵，喜欢摇尾巴。',2],
      ['fish','小鱼','I| see| a fish.','我看见一条小鱼。','它在水里游，用尾巴划水。',1],
      ['duck','小鸭','I| see| a duck.','我看见一只小鸭。','黄黄的，嘴巴扁扁的。',3]
    ],explain:['先说 I，就是“我”。','接下来用 see 表示“看见”。','说出看到的那只动物。']},
  {id:'basket',zh:'水果篮子',en:'Fruit Basket',scene:'甜甜果园岛',label:'水果',build:[0,3],
    entries:[
      ['pear','梨','I| want| a pear.','我想要一个梨。','绿绿的，上面细，下面圆。',2],
      ['peach','桃子','I| want| a peach.','我想要一个桃子。','粉红色，有一条浅浅的沟。',3],
      ['lemon','柠檬','I| want| a lemon.','我想要一个柠檬。','又酸又黄，两头尖尖的。',1],
      ['plum','李子','I| want| a plum.','我想要一个李子。','紫色的圆果子。',0]
    ],explain:['先说 I。','想要一样东西用 want。','最后是 a 加上你想要的水果。']},
  {id:'colors',zh:'缤纷颜色',en:'Color Party',scene:'七彩画笔岛',label:'颜色',build:[1,0],
    entries:[
      ['red','红色','It| is| red.','它是红色的。','和红苹果的颜色一样。',3],
      ['blue','蓝色','It| is| blue.','它是蓝色的。','像晴天的天空。',1],
      ['green','绿色','It| is| green.','它是绿色的。','像春天长出来的小草。',2],
      ['yellow','黄色','It| is| yellow.','它是黄色的。','找找柠檬的颜色。',0]
    ],explain:['说一样东西，先说 It（它）。','用 is 表示“是”。','最后选表示颜色的词。']}
];
const sky=[
  {id:'coast',zh:'海边奇遇',en:'By the Sea',scene:'海边贝壳岛',label:'海边',build:[1,0],pair:[0,1],focus:'听听 ship 的 /ɪ/ 和 sheep 的 /iː/，后一个音更长，嘴角向两边展开。',
    entries:[
      ['ship','大船','I| can see| a ship.','我能看见一艘大船。','有船身和船帆，在海面上航行。',1],
      ['sheep','绵羊','I| can see| a sheep.','我能看见一只绵羊。','毛茸茸的，像朵小白云。',2],
      ['beach','沙滩','I| can see| a beach.','我能看见一片沙滩。','铺着细沙，还立着一把遮阳伞。',0],
      ['shell','贝壳','I| can see| a shell.','我能看见一枚贝壳。','它像一把粉红色的小扇子。',3]
    ],explain:['从“我”开始，选 I。','用 can see 表示“能看见”。','看清是船还是绵羊。船中间只有一个 i。']},
  {id:'desk',zh:'失物招领',en:'Lost and Found',scene:'彩笔书房岛',label:'文具',build:[1,3],pair:[0,1],focus:'pen 的 /e/ 嘴张得更开，pin 的 /ɪ/ 短而轻。',
    entries:[
      ['pen','钢笔','This| is| my pen.','这是我的钢笔。','有笔帽，能写字。',1],
      ['pin','图钉','This| is| my pin.','这是我的图钉。','它能把纸固定在软木板上。',2],
      ['ruler','尺子','This| is| my ruler.','这是我的尺子。','它有一排刻度，能画直线。',0],
      ['bag','包','This| is| my bag.','这是我的包。','有提手，能装很多东西。',3]
    ],explain:['介绍近处的东西，先用 This。','单个物品用 is。','用 my 加物品表示“我的……”。']},
  {id:'shop',zh:'水果小店',en:'Fruit Shop',scene:'阳光果铺岛',label:'点单',build:[1,2],pair:[0,1],focus:'pear 和 peach 开头都是 /p/。注意后面分别是 /er/ 和 /iː/，末尾也不同。',
    entries:[
      ['pear','梨','I| would like| a pear.','我想要一个梨。','绿色的，顶端较细。',2],
      ['peach','桃子','I| would like| a peach.','我想要一个桃子。','粉红色，带一片绿叶。',3],
      ['lemon','柠檬','I| would like| a lemon.','我想要一个柠檬。','酸酸的黄色水果。',1],
      ['plum','李子','I| would like| a plum.','我想要一个李子。','圆圆的紫色水果。',0]
    ],explain:['先说 I。','用 would like 礼貌地点单。','最后选 a 加上想要的水果。']},
  {id:'farm',zh:'农场来信',en:'On the Farm',scene:'风车农场岛',label:'农场',build:[0,3],pair:[1,3],focus:'duck 的元音 /ʌ/ 比 pig 里的 /ɪ/ 更靠后。注意听结尾的 /k/ 和 /g/。',
    entries:[
      ['cat','猫','There| is| a cat.','这里有一只猫。','它会发出呼噜声。',0],
      ['duck','鸭子','There| is| a duck.','这里有一只鸭子。','它有扁嘴和蹼，爱游泳。',1],
      ['hen','母鸡','There| is| a hen.','这里有一只母鸡。','有红色的鸡冠。',2],
      ['pig','小猪','There| is| a pig.','这里有一只小猪。','粉色的圆鼻子。',3]
    ],explain:['介绍“这里有……”，从 There 开始。','这里只有一只，用 is。','选 a 和正确的动物。']},
  {id:'camp',zh:'星夜露营',en:'Camp at Night',scene:'星光帐篷岛',label:'露营',build:[1,2],pair:[0,3],focus:'同样写作 oo，moon 读 /uː/，book 读 /ʊ/。先圆唇长读，再放松短读。',
    entries:[
      ['moon','月亮','Look| at| the moon.','看看那轮月亮。','弯弯的月牙。',1],
      ['star','星星','Look| at| the star.','看看那颗星星。','有五个角，金灿灿的。',3],
      ['tent','帐篷','Look| at| the tent.','看看那顶帐篷。','在野外搭起来的小屋。',2],
      ['book','书','Look| at| the book.','看看那本书。','翻开它能读故事。',0]
    ],explain:['请别人看时，先说 Look。','看向某物，look 后面需要 at。','用 the 指眼前的那样东西。']},
  {id:'sports',zh:'运动会',en:'Sports Day',scene:'运动冠军岛',label:'运动',build:[3,2],pair:[2,3],focus:'cap 的 /æ/ 要把嘴张开，cup 的 /ʌ/ 舌头稍往后放。两边的辅音相同。',
    entries:[
      ['ball','球','Can| you find| the ball?','你能找到那个球吗？','在地上弹来弹去。',0],
      ['hat','遮阳帽','Can| you find| the hat?','你能找到那顶遮阳帽吗？','一圈宽宽的帽檐。',2],
      ['cap','棒球帽','Can| you find| the cap?','你能找到那顶棒球帽吗？','帽檐只在前面。',3],
      ['cup','杯子','Can| you find| the cup?','你能找到那个杯子吗？','有把手，能喝水。',1]
    ],explain:['询问“能不能”，把 Can 放在开头。','接着是 you find（你找到）。','最后选 the 和要找的东西。']}
];
// First a tiny read-along, then a response in context. Format is shared by the two editions.
const littleStories=[
  ['Mia has milk. A little cat wants an apple.','米娅有牛奶。小猫想要一个苹果。','小猫想要什么？','An apple.','Some milk.','听听 wants 后面的 apple。','Would you like some milk?','你想喝点牛奶吗？','Yes, please.','Good night.','想喝的时候可以说“好的，谢谢”。'],
  ['One book, one pencil. In my backpack they go!','一本书，一支铅笔。都放进我的书包！','书和铅笔放进了哪里？','A backpack.','A box.','backpack 是双肩书包。','Can I borrow your pencil?','可以借你的铅笔吗？','Here you are.','Good night.','把铅笔递过去时说“给你”。'],
  ['A ball rolls by. A kite flies up high.','球滚过去了。风筝飞得高高的。','什么飞上了天？','A kite.','A ball.','kite 会飞上天。','What do you like?','你喜欢什么？','I like this car.','I am fine.','用 I like 说出喜欢的东西。'],
  ['A cat says meow. A duck swims with a fish.','小猫喵喵叫。小鸭和小鱼一起游。','谁在跟小鱼一起游？','A duck.','A cat.','听一听 duck 后面的动作。','What do you see?','你看见了什么？','I see a dog.','I am six.','用 I see 说看到的动物。'],
  ['A pear is green. A lemon is yellow.','梨是绿色的，柠檬是黄色的。','哪个水果是黄色的？','A lemon.','A pear.','lemon 后面是 yellow。','What do you want?','你想要什么？','A peach, please.','I am happy.','说出想要的水果，加上 please。'],
  ['My ball is red. My car is blue.','我的球是红色的，小汽车是蓝色的。','小汽车是什么颜色？','Blue.','Red.','car 后面是 blue。','What color is the duck?','小鸭是什么颜色？','It is yellow.','It is a book.','用 It is 加上颜色。']
];
const bigStories=[
  ['A sheep is on the beach. A ship is on the sea. The sheep finds a shell.','一只绵羊在沙滩上。一艘船在海上。绵羊找到了一枚贝壳。','绵羊找到了什么？','A shell.','A ship.','看最后一句 finds 后面的词。','What can you see on the sea?','在海上你能看见什么？','I can see a ship.','I can see a sheep.','sea 是海，船在海上。'],
  ['Tom lost a red pen. Mia found a blue pin and a red pen in her bag. The pin is hers.','汤姆丢了一支红钢笔。米娅在包里找到一枚蓝图钉和一支红钢笔。图钉是她的。','谁丢了红钢笔？','Tom.','Mia.','第一句中的 lost 是“丢了”。','Tom, is this your red pen?','你扮演汤姆，回答捡到钢笔的同学。','Yes, it is. Thank you!','No, it is a pin.','汤姆认出了自己的钢笔。'],
  ['A pear costs two coins. A peach costs three. I have two coins, so I buy one fruit.','梨要两枚硬币，桃子要三枚。我有两枚，所以买了一样水果。','钱刚好够买什么？','A pear.','A peach.','two coins 刚好够买梨。','What would you like?','你是顾客，告诉店员想要什么。','I would like a lemon.','It is sunny today.','点单时可以用 would like。'],
  ['A hen lives near a pond. The duck likes the water, but the pig sleeps under a tree. A cat sits by the pig.','一只母鸡住在池塘附近。鸭子喜欢水，小猪却在树下睡觉，猫坐在小猪旁边。','猫坐在谁旁边？','The pig.','The hen.','最后一句里的 by 是“在……旁边”。','Is there a duck on the farm?','参观者问农场里有没有鸭子。','Yes, there is.','Yes, I do.','用 there is 回答 Is there。'],
  ['We put up a tent before dark. I take a book inside. Later, I go outside to look at the moon and a bright star.','天黑前我们搭起帐篷。我带了一本书进去。后来我走出去看月亮和一颗明亮的星星。','什么被带进帐篷里了？','A book.','A star.','inside 前面提到了 book。','Where is the book?','同伴在找书，你告诉他书在哪里。','In the tent.','At night.','Where 问的是地点。'],
  ['It is hot at the sports field. Ben puts on a cap and kicks a ball. He leaves his cup next to my hat. After the game he wants a drink.','运动场上很热。本戴上棒球帽踢球。他把杯子放在我的遮阳帽旁边，比赛结束后想喝水。','本现在最需要找什么？','His cup.','His ball.','他想喝水，要找杯子。','Can you find my cup?','本请你帮忙，你已经看见杯子了。','Yes. It is next to the hat.','I like playing ball.','告诉他杯子在遮阳帽旁边。']
];
const miniPhrases=[
  ['some bread','一些面包'],['some milk','一些牛奶'],['an egg','一个鸡蛋'],['an apple','一个苹果'],
  ['a book','一本书'],['a pencil','一支铅笔'],['my backpack','我的双肩书包'],['an eraser','一块橡皮'],
  ['a ball','一个球'],['my teddy bear','我的泰迪熊'],['a kite','一只风筝'],['a car','一辆小汽车'],
  ['a cat','一只小猫'],['a dog','一只小狗'],['a fish','一条小鱼'],['a duck','一只小鸭'],
  ['a pear','一个梨'],['a peach','一个桃子'],['a lemon','一个柠檬'],['a plum','一个李子'],
  ['a red ball','一个红球'],['a blue car','一辆蓝色小汽车'],['a green pear','一个绿色的梨'],['a yellow duck','一只黄色的小鸭']
];
const majorPhrases=[
  ['a big ship','一艘大船'],['a white sheep','一只白色的绵羊'],['on the beach','在沙滩上'],['a pink shell','一枚粉色的贝壳'],
  ['a red pen','一支红钢笔'],['a blue pin','一枚蓝色图钉'],['a long ruler','一把长尺子'],['my bag','我的包'],
  ['a green pear','一个绿色的梨'],['a sweet peach','一个甜桃子'],['a yellow lemon','一个黄色的柠檬'],['a purple plum','一个紫色的李子'],
  ['a little cat','一只小猫'],['a yellow duck','一只黄色的鸭子'],['a white hen','一只白色的母鸡'],['a pink pig','一只粉色的小猪'],
  ['the moon','那轮月亮'],['a bright star','一颗明亮的星星'],['in the tent','在帐篷里'],['a blue book','一本蓝色的书'],
  ['a big ball','一个大球'],['a sun hat','一顶遮阳帽'],['a red cap','一顶红色的棒球帽'],['a blue cup','一个蓝色的杯子']
];
const paths={little:nest,primary:sky};
const pathLabels={little:'幼儿启蒙',primary:'小学进阶'};
let route='little',course=nest,words={},starsOrdered=[];
function useCourse(id){
  route=id;course=paths[id];words={};
  course.forEach((l,u)=>{
    l.story=(id==='little'?littleStories:bigStories)[u];
    l.keys=l.entries.map(([key,zh,phrase,cn,hint,tone,en=key],n)=>{
      const [combo,comboZh]=(id==='little'?miniPhrases:majorPhrases)[4*u+n];
      const chunks=phrase.split('|').map(x=>x.trim()),sentence=phrase.replaceAll('|','');
      const audio=id==='little'&&u<3?key+'_s':'line_'+l.id+'_'+n;
      words[key]={key,zh,en,cn,hint,tone,u,chunks,sentence,combo,comboZh,audio,phraseAudio:'mix_'+l.id+'_'+n};
      return key
    })
  });
  starsOrdered=Object.keys(words);
}
function voiceKey(k){
  return k.endsWith('_s')&&words[k.slice(0,-2)]?words[k.slice(0,-2)].audio:k
}
function routeVoices(){
  const clips={};
  for(const id of Object.keys(paths)){
    useCourse(id);
    for(const l of course){
      clips[l.id]=l.en+'.';
      for(const k of l.keys){const w=words[k];clips[k]=w.en+'.';clips[w.audio]=w.sentence;clips[w.phraseAudio]=w.combo+'.'}
      for(const i of [0,3,4,6,8,9])clips['story_'+l.id+'_'+i]=l.story[i];
    }
  }
  return clips
}

