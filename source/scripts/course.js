'use strict';
// 每课共用同一批词。每个例句拆成三块，最后一次用不同的词来迁移。
const starterUnits = [
  {
    id:'breakfast', zh:'早餐时间', en:'Breakfast Time', scene:'早餐野餐岛', label:'早餐', build:[1,3],
    entries:[
      ['bread','面包','Can I have |some bread|, please?', '请给我一些面包，好吗？','烤得金黄的一片，上面有黄油。',0],
      ['milk','牛奶','Can I have |some milk|, please?', '请给我一些牛奶，好吗？','装在蓝白色的盒子里，可以倒进杯子喝。',1],
      ['egg','鸡蛋','Can I have |an egg|, please?', '请给我一个鸡蛋，好吗？','白白的蛋白中间，有个圆圆的黄心。',2],
      ['apple','苹果','Can I have |an apple|, please?', '请给我一个苹果，好吗？','红红的水果，顶上有一片绿叶。',3]
    ],
    explain:['先说 Can I have，表示“我可以要……吗”。','说出想要的东西。牛奶用 some milk，一个苹果用 an apple。','最后加上 please，语气更有礼貌。'],
  },
  {
    id:'school', zh:'收拾书包', en:'Pack My Bag', scene:'蓝天书屋岛', label:'文具', build:[0,3],
    entries:[
      ['book','书','I| have| a book.', '我有一本书。','蓝色封面里藏着好多页纸，能翻开读故事。',1],
      ['pencil','铅笔','I| have| a pencil.', '我有一支铅笔。','细长的黄色笔杆，可以写字画画。',0],
      ['backpack','双肩书包','I| have| a backpack.', '我有一个双肩书包。','两条肩带，可以背在背上。',2],
      ['eraser','橡皮','I| have| an eraser.', '我有一块橡皮。','粉色的小方块，能擦掉铅笔字。',3]
    ],
    explain:['说自己有一样东西，先说 I（我）。','接下来是 have，表示“有”。','最后说出物品。eraser 前面要用 an。']
  },
  {
    id:'toys', zh:'玩具时光', en:'Toy Time', scene:'彩虹乐园岛', label:'玩具', build:[0,2],
    entries:[
      ['ball','球','I| like| this ball.', '我喜欢这个球。','圆滚滚的，能在地上滚来滚去。',0],
      ['bear','泰迪熊','I| like| this teddy bear.', '我喜欢这只泰迪熊。','毛茸茸的，抱起来很舒服。',2,'teddy bear'],
      ['kite','风筝','I| like| this kite.', '我喜欢这只风筝。','有一条彩色尾巴，牵着线就能飞起来。',1],
      ['car','小汽车','I| like| this car.', '我喜欢这辆小汽车。','红色的车身，下面有四个轮子。',3]
    ],
    explain:['先说 I，表示“我”。','说“喜欢”用 like。','最后用 this 加上你喜欢的玩具。']
  }
];
const baseWords = {};
starterUnits.forEach((unit,u)=>{
  unit.keys = unit.entries.map(([key,zh,phrase,cn,hint,tone,en=key])=>{
    const chunks=phrase.split('|').map(s=>s.trim());
    const sentence=phrase.replaceAll('|','');
    baseWords[key]={key,zh,en,cn,hint,tone,u,chunks,sentence};
    return key;
  })
});
const icons={
  little:'<path d="M12 21v-6C4 16 3 11 3 7c6 0 9 3 9 8M12 12c0-6 3-9 10-9 0 5-3 9-10 9ZM6 21h12"/>',
  primary:'<path d="m2 9 10-5 10 5-10 5ZM6 12v5q6 5 12 0v-5m3-2v7"/>',
  spell:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M9 15.5h6"/>',
  erase:'<path d="M3 12 9 5h12v14H9zm9-3 6 6m0-6-6 6"/>',

  home:'<path d="M3 10.7 10.5 4a2.3 2.3 0 0 1 3 0L21 10.7v8A2.3 2.3 0 0 1 18.7 21h-13A2.5 2.5 0 0 1 3 18.5Z"/><path d="M9.8 21v-6a1 1 0 0 1 1-1h2.4a1 1 0 0 1 1 1v6"/>',
  open:'<path d="M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14"/>',
  book:'<rect x="4" y="3" width="16" height="18" rx="2.6"/><path d="M15 3v9l-3-2-3 2V3M4 17h16"/>',
  chart:'<rect x="3" y="12" width="4" height="9" rx="1.4"/><rect x="10" y="4" width="4" height="17" rx="1.4"/><rect x="17" y="8" width="4" height="13" rx="1.4"/>',
  trophy:'<path d="M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2c0 5 2 6 4 6M18 5h4c0 5-2 6-4 6M12 16v4m-5 1h10"/>',
  focus:'<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3m13 5h3a2 2 0 0 0 2-2v-3"/><circle cx="12" cy="12" r="3.6"/>',
  settings:'<path d="m9.3 4 .6-1.7h4.2l.6 1.8 2.1 1.2 2-.4L21 8.6l-1.4 1.6v3.3l1.4 1.8-2.1 3.7-2.2-.4-2.1 1.2-.6 1.9H10l-.6-1.9-2.2-1.2-2.1.4L3 15.3l1.4-1.8v-3.3L3 8.6l2.2-3.7 2 .4Z"/><circle cx="12" cy="12" r="3.25"/>',
  clock:'<circle cx="12" cy="12" r="9.3"/><path d="M12 7v5l3 1.8"/>',
  play:'<path fill="currentColor" stroke="none" d="M5 4.7c0-2 1.7-3.1 3.5-2.1l12 7.2c1.8 1 1.8 3.2.1 4.2L8.5 21.2C6.7 22.3 5 21 5 19.1Z"/>',
  pause:'<rect x="5" y="4" width="5" height="16" rx="1" stroke="none" fill="currentColor"/><rect x="14" y="4" width="5" height="16" rx="1" stroke="none" fill="currentColor"/>',
  playall:'<circle cx="12" cy="12" r="9.3"/><path d="m10 8.5 5.6 3.5-5.6 3.5Z" stroke-width="1.5" fill="currentColor"/>',
  headphones:'<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="3" y="12" width="5" height="9" rx="2"/><rect x="16" y="12" width="5" height="9" rx="2"/>',
  speaker:'<path d="M3.7 9H6l4.6-3.7c.8-.6 1.4-.2 1.4.7v12c0 .9-.7 1.3-1.4.7L6 15H3.7C2.6 15 2 14.4 2 13.3v-2.6C2 9.6 2.6 9 3.7 9Z" fill="currentColor" stroke-width="1.5"/><path d="M16 8.6a5.1 5.1 0 0 1 0 6.8M19.2 5.5a9.4 9.4 0 0 1 0 13" stroke-width="2.1"/>',
  mute:'<path d="M3 9h3l6-5v16l-6-5H3ZM16 10l5 5m0-5-5 5"/>',
  star:'<path d="M10.6 3.6c.6-1.3 2.2-1.3 2.8 0l2.1 4.2 4.7.7c1.4.2 1.8 1.8.9 2.8l-3.4 3.3.8 4.7c.2 1.4-1.1 2.3-2.3 1.7L12 18.8 7.8 21c-1.2.6-2.5-.3-2.3-1.7l.8-4.7-3.4-3.3c-.9-1-.5-2.6.9-2.8l4.7-.7Z"/>',
  down:'<path d="m6 9 6 6 6-6"/>', close:'<path d="m6 6 12 12M6 18 18 6"/>',
  check:'<path d="m4 12 5 5L20 6" stroke-width="2.7"/>',
  bulb:'<path d="M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9Zm1 3h4"/>',
  repeat:'<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>',
  cube:'<path d="m12 2 9 5v10l-9 5-9-5V7Zm-9 5 9 5 9-5m-9 5v10"/>',
  drag:'<path d="M3 13c-2-3 3-5 6-5m6 0c3 0 7 2 7 4s-5 5-11 5-9-2-9-5m7 2-3 3 3 3M12 3v11" />',
  save:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.7"/><rect x="14" y="3" width="7" height="7" rx="1.7"/><rect x="3" y="14" width="7" height="7" rx="1.7"/><rect x="14" y="14" width="7" height="7" rx="1.7"/>',
  list:'<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',
  chat:'<path d="M21 11c0 4.5-4 8-9 8-1.3 0-2.6-.1-3.8-.5L3 21l1.3-5.5A7.6 7.6 0 0 1 3 11c0-4.5 4-8 9-8s9 3.5 9 8Z"/><path d="M8 11h.1m3.9 0h.1m3.9 0h.1"/>',
  spark:'<path d="m10 3 2.7 6.5L19 12l-6.3 2.4L10 21l-2.3-6.6L1 12l6.7-2.5zM19 2v5m-2.5-2.5h5"/>',
  pencil:'<path d="M3 21l5-1L21 7l-4-4L4 16Zm11-15 4 4"/>',
  undo:'<path d="M10 7h8a4 4 0 0 1 0 8h-4M8 3 4 7l4 4"/>',
};
function icon(id,size=22){
  return '<svg aria-hidden="true" viewBox="0 0 24 24" width="'+size+'" height="'+size+'" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round">'+icons[id]+'</svg>';
}
