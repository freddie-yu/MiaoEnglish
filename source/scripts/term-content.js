'use strict';
// The index of each week and day is part of the persistent learner record.
const termContent={
 "little": [
  {
   "title": "早餐小帮手",
   "en": "Breakfast Time",
   "cover": "breakfast",
   "work": "摆一桌早餐",
   "items": [
    {
     "id": "L0",
     "im": "milk",
     "en": "milk",
     "zh": "牛奶",
     "lines": [
      "Milk, please.",
      "The cat wants milk."
     ]
    },
    {
     "id": "L1",
     "im": "bread",
     "en": "bread",
     "zh": "面包",
     "lines": [
      "I like bread.",
      "Put the bread on my plate."
     ]
    },
    {
     "id": "L2",
     "im": "egg",
     "en": "egg",
     "zh": "鸡蛋",
     "lines": [
      "An egg, please.",
      "My duck has an egg."
     ]
    },
    {
     "id": "L3",
     "im": "apple",
     "en": "apple",
     "zh": "苹果",
     "lines": [
      "A red apple!",
      "Give the apple to Dad."
     ]
    }
   ],
   "days": [
    {
     "name": "给小喵倒牛奶",
     "doit": "拿一个空杯，听到 milk 就做倒牛奶的动作。请家人换个顺序说两遍。",
     "model": "Milk, please."
    },
    {
     "name": "面包在哪儿",
     "doit": "把杯子和小盘放在桌上，假装把面包放进盘子。换你用英语请家人递面包。",
     "model": "Bread, please."
    },
    {
     "name": "鸡蛋躲猫猫",
     "doit": "画一个鸡蛋藏在背后。听到 egg 再拿出来，交换角色玩三回。",
     "model": "An egg, please."
    },
    {
     "name": "苹果交给谁",
     "doit": "用纸团当苹果。先递给家人，再换你说想要什么。",
     "model": "An apple, please."
    },
    {
     "name": "小喵早餐店",
     "doit": "你来当店员，家人用英语点两样早餐。换你当客人，再点一次不同的。",
     "model": "Milk and bread, please."
    }
   ]
  },
  {
   "title": "谁在敲门",
   "en": "Animal Friends",
   "cover": "pals",
   "work": "办动物见面会",
   "items": [
    {
     "id": "L4",
     "im": "cat",
     "en": "cat",
     "zh": "小猫",
     "lines": [
      "Hello, cat!",
      "Can you find my cat?"
     ]
    },
    {
     "id": "L5",
     "im": "dog",
     "en": "dog",
     "zh": "小狗",
     "lines": [
      "Hi, dog!",
      "The dog wants to play."
     ]
    },
    {
     "id": "L6",
     "im": "duck",
     "en": "duck",
     "zh": "小鸭",
     "lines": [
      "A yellow duck!",
      "Look! A duck is swimming."
     ]
    },
    {
     "id": "L7",
     "im": "fish",
     "en": "fish",
     "zh": "小鱼",
     "lines": [
      "I see a fish.",
      "The fish is in the water."
     ]
    }
   ],
   "days": [
    {
     "name": "听谁在叫",
     "doit": "把手指放在脸边做胡须，听到 cat 就打招呼。轮流演小猫和客人。",
     "model": "Hello, cat!"
    },
    {
     "name": "今天谁来玩",
     "doit": "一个人学猫叫，一个人学狗叫。闭上眼，听叫声用英语认出小狗。",
     "model": "Hi, dog!"
    },
    {
     "name": "摇摇摆摆",
     "doit": "小鸭来吃早餐了。先学小鸭走两步，再请家人说出它和鸡蛋的名字。",
     "model": "A duck and an egg!"
    },
    {
     "name": "小鱼游来了",
     "doit": "双手合拢当小鱼。请家人说两个动物名，说到鱼时才游。再换你发指令。",
     "model": "I see a fish."
    },
    {
     "name": "动物见面会",
     "doit": "画两只喜欢的动物，先不让家人看。说英语让家人猜，再一起跟它们打招呼。",
     "model": "Hello, cat! Hello, dog!"
    }
   ]
  },
  {
   "title": "客厅玩具城",
   "en": "Toy Time",
   "cover": "toys",
   "work": "开玩具小店",
   "items": [
    {
     "id": "L8",
     "im": "ball",
     "en": "ball",
     "zh": "球",
     "lines": [
      "Get the ball.",
      "Can you roll the ball?"
     ]
    },
    {
     "id": "L9",
     "im": "car",
     "en": "car",
     "zh": "小汽车",
     "lines": [
      "My car goes fast.",
      "Park the car here."
     ]
    },
    {
     "id": "L10",
     "im": "bear",
     "en": "teddy bear",
     "zh": "泰迪熊",
     "lines": [
      "Hug the teddy bear.",
      "My teddy bear is sleepy."
     ]
    },
    {
     "id": "L11",
     "im": "kite",
     "en": "kite",
     "zh": "风筝",
     "lines": [
      "Up goes my kite!",
      "Can you fly a kite?"
     ]
    }
   ],
   "days": [
    {
     "name": "滚过来吧",
     "doit": "把纸揉成球。说出球的名字，再和家人面对面滚过去，轮流三回。",
     "model": "A ball, please."
    },
    {
     "name": "小汽车进站",
     "doit": "用手掌当小汽车，把书当车库。说 car 时出发，听 ball 时停下。",
     "model": "My car goes fast."
    },
    {
     "name": "抱抱小熊",
     "doit": "挑一个玩偶当泰迪熊，先介绍它，再抱抱它，哄它睡觉。",
     "model": "My teddy bear."
    },
    {
     "name": "风筝飞高了",
     "doit": "用一只手当风筝，另一只手当小汽车。听到谁的名字，谁就动起来。",
     "model": "Up goes my kite!"
    },
    {
     "name": "玩具交换站",
     "doit": "摆两样玩具，先用英语请家人递一样，再换你听。最后闭眼摸一摸说名字。",
     "model": "A ball and a car."
    }
   ]
  },
  {
   "title": "给世界上色",
   "en": "Colour Hunt",
   "cover": "colors",
   "work": "做彩色寻宝图",
   "items": [
    {
     "id": "L12",
     "im": "red",
     "en": "red",
     "zh": "红色",
     "lines": [
      "Find red.",
      "An apple can be red."
     ]
    },
    {
     "id": "L13",
     "im": "blue",
     "en": "blue",
     "zh": "蓝色",
     "lines": [
      "Point to blue.",
      "The sky is blue."
     ]
    },
    {
     "id": "L14",
     "im": "green",
     "en": "green",
     "zh": "绿色",
     "lines": [
      "Show me green.",
      "The leaves are green."
     ]
    },
    {
     "id": "L15",
     "im": "yellow",
     "en": "yellow",
     "zh": "黄色",
     "lines": [
      "I like yellow.",
      "A lemon is yellow."
     ]
    }
   ],
   "days": [
    {
     "name": "找找苹果红",
     "doit": "在房间里找两件红色物品。说出颜色，再用手比一个圆苹果。",
     "model": "Red. A red apple."
    },
    {
     "name": "天空是什么色",
     "doit": "指一指蓝色的东西。家人故意指错一次，换你用英语纠正。",
     "model": "Blue, please."
    },
    {
     "name": "树叶侦探",
     "doit": "用手画一片叶子，给它选绿色。再找一件和它同色的物品。",
     "model": "I see green."
    },
    {
     "name": "小鸭的颜色",
     "doit": "把小鸭画在纸上，听到 yellow 就给它涂色。再说一遍小鸭的名字。",
     "model": "A yellow duck."
    },
    {
     "name": "彩色寻宝图",
     "doit": "在纸上涂四种颜色。请家人说一种，你去找一件同色物品，再换你发令。",
     "model": "Red and blue."
    }
   ]
  },
  {
   "title": "水果小摊",
   "en": "Fruit Basket",
   "cover": "basket",
   "work": "开一家水果摊",
   "items": [
    {
     "id": "L16",
     "im": "pear",
     "en": "pear",
     "zh": "梨",
     "lines": [
      "I want a pear.",
      "Put a pear in the bag."
     ]
    },
    {
     "id": "L17",
     "im": "peach",
     "en": "peach",
     "zh": "桃子",
     "lines": [
      "A pink peach!",
      "Please wash the peach."
     ]
    },
    {
     "id": "L18",
     "im": "plum",
     "en": "plum",
     "zh": "李子",
     "lines": [
      "I see a plum.",
      "The plum is purple."
     ]
    },
    {
     "id": "L19",
     "im": "lemon",
     "en": "lemon",
     "zh": "柠檬",
     "lines": [
      "Smell the lemon.",
      "The lemon is sour!"
     ]
    }
   ],
   "days": [
    {
     "name": "梨子大肚子",
     "doit": "在空中画一个上窄下宽的梨。先慢慢说，再请家人跟你画。",
     "model": "A pear, please."
    },
    {
     "name": "桃子脸红了",
     "doit": "拿两团纸当梨和桃子，给桃子涂粉色。听到英语名就把它装进篮子。",
     "model": "I want a peach."
    },
    {
     "name": "紫色藏起来",
     "doit": "画一个紫色李子和一个红苹果。家人盖住一个，你说说少了谁。",
     "model": "I see a plum."
    },
    {
     "name": "柠檬有点酸",
     "doit": "假装闻一闻柠檬，再做一个酸酸的表情。让家人猜，你说答案。",
     "model": "A lemon!"
    },
    {
     "name": "水果小老板",
     "doit": "用画好的水果开店。客人先买一种，再买两种。换角色后你也点两样。",
     "model": "A pear and a peach, please."
    }
   ]
  },
  {
   "title": "我的小书包",
   "en": "Pack My Bag",
   "cover": "school",
   "work": "自己收书包",
   "items": [
    {
     "id": "L20",
     "im": "book",
     "en": "book",
     "zh": "书",
     "lines": [
      "Open the book.",
      "I read a book with Mum."
     ]
    },
    {
     "id": "L21",
     "im": "pencil",
     "en": "pencil",
     "zh": "铅笔",
     "lines": [
      "Take a pencil.",
      "Draw a cat with a pencil."
     ]
    },
    {
     "id": "L22",
     "im": "eraser",
     "en": "eraser",
     "zh": "橡皮",
     "lines": [
      "Here is an eraser.",
      "Can I use your eraser?"
     ]
    },
    {
     "id": "L23",
     "im": "backpack",
     "en": "backpack",
     "zh": "双肩书包",
     "lines": [
      "Pack your backpack.",
      "Put the book in your backpack."
     ]
    }
   ],
   "days": [
    {
     "name": "翻开故事书",
     "doit": "拿一本书，合上再打开。听到 book 就翻一页，找找认识的动物。",
     "model": "Open the book."
    },
    {
     "name": "画一只猫",
     "doit": "拿铅笔假装画一只猫。先说工具，再说动物，让家人猜画了什么。",
     "model": "A pencil, please."
    },
    {
     "name": "小小魔术师",
     "doit": "画一条线再擦掉。家人拿起铅笔或橡皮，你用英语说出来。",
     "model": "An eraser, please."
    },
    {
     "name": "装进书包",
     "doit": "一边把书和铅笔放进书包，一边说出它们的名字。合上后再回想。",
     "model": "My backpack."
    },
    {
     "name": "出门检查员",
     "doit": "请家人故意拿走一样文具。看一看，再闭上眼睛用英语说少了什么。",
     "model": "A book and a pencil."
    }
   ]
  },
  {
   "title": "农场的早晨",
   "en": "On the Farm",
   "cover": "farm",
   "work": "办一场动物音乐会",
   "items": [
    {
     "id": "L24",
     "im": "pig",
     "en": "pig",
     "zh": "小猪",
     "lines": [
      "The pig is pink.",
      "Can a pig swim?"
     ]
    },
    {
     "id": "L25",
     "im": "hen",
     "en": "hen",
     "zh": "母鸡",
     "lines": [
      "I hear a hen.",
      "The hen has an egg."
     ]
    },
    {
     "id": "L26",
     "im": "sheep",
     "en": "sheep",
     "zh": "绵羊",
     "lines": [
      "Look at the sheep.",
      "The sheep has soft wool."
     ]
    },
    {
     "id": "L27",
     "im": "duck",
     "en": "a little duck",
     "zh": "一只小鸭",
     "lines": [
      "I see a little duck.",
      "A little duck follows me."
     ]
    }
   ],
   "days": [
    {
     "name": "小猪找早餐",
     "doit": "扮一只粉色小猪。说 pig，再告诉家人它想吃哪个水果。",
     "model": "A pig and an apple."
    },
    {
     "name": "谁下了蛋",
     "doit": "用手做鸡冠，另一只手握拳当鸡蛋。先说 hen，再说 egg。",
     "model": "The hen has an egg."
    },
    {
     "name": "软绵绵的云",
     "doit": "找一件软软的白色物品当绵羊。听到 sheep 才摸一摸，和小猪轮换。",
     "model": "I see a sheep."
    },
    {
     "name": "小鸭跟我走",
     "doit": "家人当大鸭，你当小鸭。叫对英语名字，再一起摇摆走三步。",
     "model": "A little duck."
    },
    {
     "name": "农场音乐会",
     "doit": "一个人指挥，另一个人学三种动物叫。换你做指挥时，用英语点名。",
     "model": "A hen and a pig."
    }
   ]
  },
  {
   "title": "去公园啦",
   "en": "A Picnic Bag",
   "cover": "sports",
   "work": "打包野餐用品",
   "items": [
    {
     "id": "L28",
     "im": "hat",
     "en": "hat",
     "zh": "遮阳帽",
     "lines": [
      "Put on your hat.",
      "Take a hat to the beach."
     ]
    },
    {
     "id": "L29",
     "im": "cup",
     "en": "cup",
     "zh": "杯子",
     "lines": [
      "Here is a cup.",
      "Put some milk in the cup."
     ]
    },
    {
     "id": "L30",
     "im": "bag",
     "en": "bag",
     "zh": "提包",
     "lines": [
      "Get my bag.",
      "There is a pear in the bag."
     ]
    },
    {
     "id": "L31",
     "im": "cap",
     "en": "cap",
     "zh": "棒球帽",
     "lines": [
      "I have a cap.",
      "The cap is on my head."
     ]
    }
   ],
   "days": [
    {
     "name": "帽檐大大的",
     "doit": "用双手比出一圈大帽檐，听到 hat 时戴上，听到 bag 时放下。",
     "model": "Put on your hat."
    },
    {
     "name": "口渴了",
     "doit": "找一个空杯，假装倒牛奶。说一遍杯子，再说想喝什么。",
     "model": "A cup of milk."
    },
    {
     "name": "收进提包",
     "doit": "把空杯和纸苹果放到一个袋子里。每放一样，就说给家人听。",
     "model": "Here is my bag."
    },
    {
     "name": "帽檐在前面",
     "doit": "双手分开演两顶帽子。棒球帽只在前面有帽檐，听一听再做动作。",
     "model": "I have a cap."
    },
    {
     "name": "出发前点名",
     "doit": "选三样野餐用品摆好。请家人拿走一样，用英语问回那件东西。",
     "model": "My hat, please."
    }
   ]
  },
  {
   "title": "海边的声音",
   "en": "By the Sea",
   "cover": "coast",
   "work": "讲海边小故事",
   "items": [
    {
     "id": "L32",
     "im": "ship",
     "en": "ship",
     "zh": "船",
     "lines": [
      "Look at the ship.",
      "A ship is on the sea."
     ]
    },
    {
     "id": "L33",
     "im": "beach",
     "en": "beach",
     "zh": "沙滩",
     "lines": [
      "Run to the beach.",
      "We play on the beach."
     ]
    },
    {
     "id": "L34",
     "im": "shell",
     "en": "shell",
     "zh": "贝壳",
     "lines": [
      "Pick up a shell.",
      "I found a shell in the sand."
     ]
    },
    {
     "id": "L35",
     "im": "fish",
     "en": "a little fish",
     "zh": "一条小鱼",
     "lines": [
      "A little fish swims by.",
      "Can you see a little fish?"
     ]
    }
   ],
   "days": [
    {
     "name": "船开来了",
     "doit": "用纸折一条简单的小船，推着它前进。大声说 ship，再轻轻说 sheep。",
     "model": "A ship!"
    },
    {
     "name": "脚印排排队",
     "doit": "用手指在纸上走到沙滩，画两串脚印。说说想带什么玩具去沙滩。",
     "model": "On the beach."
    },
    {
     "name": "贝壳送给你",
     "doit": "画一枚贝壳，把它送给家人。等对方说完谢谢，再换你收礼物。",
     "model": "A shell for you."
    },
    {
     "name": "浪花里的鱼",
     "doit": "一只手作波浪，一只手作小鱼。听到船就慢行，听到鱼就快游。",
     "model": "A little fish."
    },
    {
     "name": "海边明信片",
     "doit": "在一张纸上画船、沙滩和贝壳。用英语带家人沿着画面走一遍。",
     "model": "I see a ship and a shell."
    }
   ]
  },
  {
   "title": "帐篷里的晚安",
   "en": "Camp at Night",
   "cover": "camp",
   "work": "讲晚安故事",
   "items": [
    {
     "id": "L36",
     "im": "moon",
     "en": "moon",
     "zh": "月亮",
     "lines": [
      "Look at the moon.",
      "The moon is bright tonight."
     ]
    },
    {
     "id": "L37",
     "im": "star",
     "en": "star",
     "zh": "星星",
     "lines": [
      "A star in the sky!",
      "Make a wish on a star."
     ]
    },
    {
     "id": "L38",
     "im": "tent",
     "en": "tent",
     "zh": "帐篷",
     "lines": [
      "This is our tent.",
      "We sleep in a tent."
     ]
    },
    {
     "id": "L39",
     "im": "bear",
     "en": "my teddy bear",
     "zh": "我的泰迪熊",
     "lines": [
      "I hug my teddy bear.",
      "Good night, my teddy bear."
     ]
    }
   ],
   "days": [
    {
     "name": "月亮弯弯",
     "doit": "两只手比一弯月亮。用轻轻的声音和它打招呼，再跟它说晚安。",
     "model": "Good night, moon."
    },
    {
     "name": "星星眨眨眼",
     "doit": "张开五指做星星。听到 star 就眨眼，听到 moon 就抱圆。",
     "model": "I see a star."
    },
    {
     "name": "谁住帐篷里",
     "doit": "双手搭出帐篷，藏一只玩偶。说 tent 后让家人猜里面是谁。",
     "model": "A tent for my cat."
    },
    {
     "name": "小熊睡着了",
     "doit": "把玩偶抱在怀里，看一看月亮和星星。用轻声英语哄小熊睡觉。",
     "model": "Good night, my teddy bear."
    },
    {
     "name": "睡前小剧场",
     "doit": "挑出月亮、星星和玩偶，按自己的顺序演一场晚安故事，说给家人听。",
     "model": "I see a star. Good night, bear."
    }
   ]
  },
  {
   "title": "水果穿新衣",
   "en": "Colours and Fruit",
   "cover": "basket",
   "work": "会说颜色和水果",
   "items": [
    {
     "id": "L40",
     "im": "apple",
     "en": "a red apple",
     "zh": "一个红苹果",
     "lines": [
      "I see a red apple.",
      "Please bring me a red apple."
     ]
    },
    {
     "id": "L41",
     "im": "pear",
     "en": "a green pear",
     "zh": "一个绿梨",
     "lines": [
      "I like a green pear.",
      "A green pear is in my bag."
     ]
    },
    {
     "id": "L42",
     "im": "lemon",
     "en": "a yellow lemon",
     "zh": "一个黄柠檬",
     "lines": [
      "I can smell a yellow lemon.",
      "Put a yellow lemon in the basket."
     ]
    },
    {
     "id": "L43",
     "im": "peach",
     "en": "a pink peach",
     "zh": "一个粉红色的桃子",
     "lines": [
      "I want a pink peach.",
      "Can you draw a pink peach?"
     ]
    }
   ],
   "days": [
    {
     "name": "苹果穿红衣",
     "doit": "在纸上画一个苹果，先说颜色再说水果。请家人照你的话涂色。",
     "model": "A red apple."
    },
    {
     "name": "梨子换绿衣",
     "doit": "画一只绿梨和一个红苹果。听清两个词再交给客人，交换角色。",
     "model": "A green pear."
    },
    {
     "name": "酸酸的黄色",
     "doit": "让家人从水果图里选柠檬，你补上颜色。换你当顾客试一次。",
     "model": "A yellow lemon."
    },
    {
     "name": "粉色的小礼物",
     "doit": "把粉红色桃子画在卡片上。送出去时，先说颜色再说名字。",
     "model": "A pink peach."
    },
    {
     "name": "听清楚再装袋",
     "doit": "假装接电话买水果。客人每次说一种颜色和一种水果，听完再装。",
     "model": "A green pear and a red apple."
    }
   ]
  },
  {
   "title": "小小数数家",
   "en": "Count With Me",
   "cover": "toys",
   "work": "用数量发指令",
   "items": [
    {
     "id": "L44",
     "im": "ball",
     "en": "one ball",
     "zh": "一个球",
     "lines": [
      "One ball rolls away.",
      "Bring me one ball."
     ]
    },
    {
     "id": "L45",
     "im": "duck",
     "en": "two ducks",
     "zh": "两只鸭子",
     "lines": [
      "Two ducks swim by.",
      "I hear two ducks."
     ]
    },
    {
     "id": "L46",
     "im": "star",
     "en": "three stars",
     "zh": "三颗星星",
     "lines": [
      "Look at three stars.",
      "Can you count three stars?"
     ]
    },
    {
     "id": "L47",
     "im": "egg",
     "en": "four eggs",
     "zh": "四个鸡蛋",
     "lines": [
      "We have four eggs.",
      "I found four eggs on the farm."
     ]
    }
   ],
   "days": [
    {
     "name": "一个球",
     "doit": "只举一根手指，说完再滚一次纸球。试着让家人也做一遍。",
     "model": "One ball."
    },
    {
     "name": "两只鸭",
     "doit": "两只手当小鸭。先请一只出场，再请两只一起出场。",
     "model": "Two ducks."
    },
    {
     "name": "三颗星",
     "doit": "画一颗星，说 one。再添两颗，数完说给家人听。",
     "model": "Three stars."
    },
    {
     "name": "四个蛋",
     "doit": "用纸画四个鸡蛋，遮住两个，打开再数全部。留心 eggs 结尾的声音。",
     "model": "Four eggs."
    },
    {
     "name": "数数小画家",
     "doit": "你说数量和东西，家人照着画。交换角色，再一起检查多了还是少了。",
     "model": "Two ducks and three stars."
    }
   ]
  },
  {
   "title": "动物运动会",
   "en": "Ready to Move",
   "cover": "pals",
   "work": "用动作指挥比赛",
   "items": [
    {
     "id": "L48",
     "im": "cat",
     "en": "jump",
     "zh": "跳",
     "lines": [
      "The cat can jump.",
      "Watch the cat jump."
     ]
    },
    {
     "id": "L49",
     "im": "fish",
     "en": "swim",
     "zh": "游泳",
     "lines": [
      "The fish can swim.",
      "Look! Fish swim in the river."
     ]
    },
    {
     "id": "L50",
     "im": "dog",
     "en": "run",
     "zh": "跑",
     "lines": [
      "The dog can run.",
      "Can you run like a dog?"
     ]
    },
    {
     "id": "L51",
     "im": "duck",
     "en": "walk",
     "zh": "走",
     "lines": [
      "The duck can walk.",
      "Walk like a duck."
     ]
    }
   ],
   "days": [
    {
     "name": "小猫轻轻跳",
     "doit": "让两根手指变成小猫的脚。听到 jump 就跳一下，再换你指挥。",
     "model": "I can jump."
    },
    {
     "name": "小鱼怎么游",
     "doit": "手掌合起来学小鱼游，听到 swim 才出发。和跳的动作交替做。",
     "model": "I can swim."
    },
    {
     "name": "小狗跑得快",
     "doit": "用手指在桌上跑一跑。你说 run 或 swim，家人跟着做。",
     "model": "Run like a dog."
    },
    {
     "name": "小鸭慢慢走",
     "doit": "说 walk 时手指慢走，说 run 时手指快跑。换个顺序再玩一次。",
     "model": "Walk like a duck."
    },
    {
     "name": "我是小教练",
     "doit": "挑三只动物给它们安排动作。先自己示范，再说英语请家人表演。",
     "model": "I can run. I can jump."
    }
   ]
  },
  {
   "title": "家里的捉迷藏",
   "en": "Where Is It",
   "cover": "toys",
   "work": "指路找东西",
   "items": [
    {
     "id": "L52",
     "im": "ball",
     "en": "under",
     "zh": "在下面",
     "lines": [
      "The ball is under the chair.",
      "Look under the bed for the ball."
     ]
    },
    {
     "id": "L53",
     "im": "book",
     "en": "on",
     "zh": "在上面",
     "lines": [
      "The book is on the table.",
      "Pass me the book on the desk."
     ]
    },
    {
     "id": "L54",
     "im": "pencil",
     "en": "in",
     "zh": "在里面",
     "lines": [
      "The pencil is in the bag.",
      "Find the pencil in the box."
     ]
    },
    {
     "id": "L55",
     "im": "car",
     "en": "by",
     "zh": "在旁边",
     "lines": [
      "The car is by the tree.",
      "Park the car by the house."
     ]
    }
   ],
   "days": [
    {
     "name": "椅子下面",
     "doit": "把纸球放在椅子下面。请家人先别看，听到 under 再去找。",
     "model": "Under the chair."
    },
    {
     "name": "桌子上面",
     "doit": "把书放在桌面，把球放在桌下。听到 on 就指上面，听到 under 就指下面。",
     "model": "On the table."
    },
    {
     "name": "包包里面",
     "doit": "铅笔放进包里再拿出来。让家人按你的话把铅笔放回去。",
     "model": "In the bag."
    },
    {
     "name": "玩具旁边",
     "doit": "放好一本书，把玩具车停在它旁边。用英语告诉家人停在哪儿。",
     "model": "By the book."
    },
    {
     "name": "寻宝小队",
     "doit": "把三件物品放到不同位置。你说线索，让家人找到它们，再换回合。",
     "model": "The book is on the table."
    }
   ]
  },
  {
   "title": "有礼貌的小客人",
   "en": "At the Café",
   "cover": "breakfast",
   "work": "用完整的话点单",
   "items": [
    {
     "id": "L56",
     "im": "bread",
     "en": "some bread",
     "zh": "一些面包",
     "lines": [
      "Can I have some bread?",
      "We can share some bread."
     ]
    },
    {
     "id": "L57",
     "im": "milk",
     "en": "some milk",
     "zh": "一些牛奶",
     "lines": [
      "I would like some milk.",
      "Pour some milk into my cup."
     ]
    },
    {
     "id": "L58",
     "im": "egg",
     "en": "an egg",
     "zh": "一个鸡蛋",
     "lines": [
      "Can I have an egg?",
      "Dad has an egg for breakfast."
     ]
    },
    {
     "id": "L59",
     "im": "apple",
     "en": "an apple",
     "zh": "一个苹果",
     "lines": [
      "I would like an apple.",
      "Share an apple with me."
     ]
    }
   ],
   "days": [
    {
     "name": "面包给我一点",
     "doit": "你当客人，向家人要一些面包。等听完再拿，记得道谢。",
     "model": "Can I have some bread?"
    },
    {
     "name": "我想喝牛奶",
     "doit": "挑一个杯子，假装点牛奶。换成面包再试一次，留意 some。",
     "model": "Can I have some milk?"
    },
    {
     "name": "还想要鸡蛋",
     "doit": "把鸡蛋和牛奶画在单子上。换你向店员要一个鸡蛋，连起来说 an egg。",
     "model": "Can I have an egg?"
    },
    {
     "name": "分一个苹果",
     "doit": "把纸苹果分成两份。先礼貌地要一个，再告诉家人一起分享。",
     "model": "Can I have an apple?"
    },
    {
     "name": "今天我请客",
     "doit": "请家人选两样早餐，你去点单。店员故意拿错一样，你再说一遍。",
     "model": "Can I have some milk and an egg?"
    }
   ]
  },
  {
   "title": "你喜欢什么",
   "en": "My Colours",
   "cover": "colors",
   "work": "询问朋友的喜好",
   "items": [
    {
     "id": "L60",
     "im": "blue",
     "en": "I like blue",
     "zh": "我喜欢蓝色",
     "lines": [
      "I like blue. How about you?",
      "I like blue for the sea."
     ]
    },
    {
     "id": "L61",
     "im": "green",
     "en": "I like green",
     "zh": "我喜欢绿色",
     "lines": [
      "I like green. Do you?",
      "I like green for the grass."
     ]
    },
    {
     "id": "L62",
     "im": "red",
     "en": "I like red",
     "zh": "我喜欢红色",
     "lines": [
      "I like red. What about you?",
      "I like red for the car."
     ]
    },
    {
     "id": "L63",
     "im": "yellow",
     "en": "I like yellow",
     "zh": "我喜欢黄色",
     "lines": [
      "I like yellow. And you?",
      "I like yellow for the sun."
     ]
    }
   ],
   "days": [
    {
     "name": "大海要蓝色",
     "doit": "为大海选颜色。先说自己喜欢蓝色，再问问家人喜欢什么。",
     "model": "I like blue. And you?"
    },
    {
     "name": "小草要绿色",
     "doit": "在纸上画一片小草。交换喜欢的颜色，找找家人的选择。",
     "model": "I like green. And you?"
    },
    {
     "name": "小汽车换颜色",
     "doit": "为汽车涂上红色。家人换一种颜色，你分别说说两种选择。",
     "model": "I like red. What about you?"
    },
    {
     "name": "太阳笑了",
     "doit": "挑一个太阳的颜色。用英语问家人，他们喜欢的颜色一样吗？",
     "model": "I like yellow. How about you?"
    },
    {
     "name": "家庭颜色票选",
     "doit": "给每人一颗纸星星。请他们选颜色，轮流用英语说喜好，把星星放到相应颜色旁。",
     "model": "I like blue. What about you?"
    }
   ]
  },
  {
   "title": "天气小管家",
   "en": "Ready for Today",
   "cover": "camp",
   "work": "看天气选装备",
   "items": [
    {
     "id": "L64",
     "im": "kite",
     "en": "a kite",
     "zh": "一只风筝",
     "lines": [
      "It is windy. Fly a kite!",
      "Bring a kite to the park."
     ]
    },
    {
     "id": "L65",
     "im": "hat",
     "en": "a sun hat",
     "zh": "一顶遮阳帽",
     "lines": [
      "It is sunny. Get a sun hat.",
      "I need a sun hat at the beach."
     ]
    },
    {
     "id": "L66",
     "im": "tent",
     "en": "a tent",
     "zh": "一顶帐篷",
     "lines": [
      "It is rainy. Get in a tent.",
      "Let us put up a tent."
     ]
    },
    {
     "id": "L67",
     "im": "cup",
     "en": "a cup",
     "zh": "一个杯子",
     "lines": [
      "It is hot. Get a cup of water.",
      "May I have a cup of water?"
     ]
    }
   ],
   "days": [
    {
     "name": "起风了",
     "doit": "用嘴轻吹一张纸。想一想什么能飞起来，邀请家人一起放风筝。",
     "model": "It is windy. Fly a kite!"
    },
    {
     "name": "太阳出来了",
     "doit": "张开手臂比太阳。请家人帮你找一件能遮阳的东西，说出名字。",
     "model": "It is sunny. I need a sun hat."
    },
    {
     "name": "小雨滴答",
     "doit": "手指轻敲桌面当雨声。搭起手指帐篷，邀请玩偶进来躲雨。",
     "model": "It is rainy. Get in the tent."
    },
    {
     "name": "热得口渴了",
     "doit": "假装用手扇风，再拿空杯。用英语向家人要一杯水。",
     "model": "It is hot. Water, please."
    },
    {
     "name": "小喵去哪儿",
     "doit": "请家人演风、太阳或雨。你先说天气，再挑一样合适的东西。",
     "model": "It is sunny. Get a hat."
    }
   ]
  },
  {
   "title": "小动物的心情",
   "en": "How Are You",
   "cover": "farm",
   "work": "学会关心朋友",
   "items": [
    {
     "id": "L68",
     "im": "cat",
     "en": "a sleepy cat",
     "zh": "困了的小猫",
     "lines": [
      "Here is a sleepy cat.",
      "Let the sleepy cat rest."
     ]
    },
    {
     "id": "L69",
     "im": "dog",
     "en": "a happy dog",
     "zh": "开心的小狗",
     "lines": [
      "I see a happy dog.",
      "A happy dog is wagging its tail."
     ]
    },
    {
     "id": "L70",
     "im": "pig",
     "en": "a hungry pig",
     "zh": "肚子饿的小猪",
     "lines": [
      "Look at the hungry pig.",
      "The hungry pig wants an apple."
     ]
    },
    {
     "id": "L71",
     "im": "bear",
     "en": "a sad bear",
     "zh": "难过的小熊",
     "lines": [
      "I found a sad bear.",
      "Give the sad bear a hug."
     ]
    }
   ],
   "days": [
    {
     "name": "小猫困了",
     "doit": "伸个懒腰做困了的样子。替小猫告诉家人你想睡觉。",
     "model": "I am sleepy."
    },
    {
     "name": "小狗摇尾巴",
     "doit": "笑一笑，扮演开心的小狗。家人问你好不好，用英语回答。",
     "model": "I am happy."
    },
    {
     "name": "小猪饿了",
     "doit": "摸摸肚子，替小猪说想吃东西。挑一种上周的食物，再礼貌点单。",
     "model": "I am hungry. An apple, please."
    },
    {
     "name": "给小熊拥抱",
     "doit": "抱一抱玩偶，问它怎么了。你扮演难过的小熊回答。",
     "model": "I am sad."
    },
    {
     "name": "心情小诊所",
     "doit": "家人做两种表情，猜你看到了什么。再扮演一个需要安慰的小动物。",
     "model": "How are you? I am sleepy."
    }
   ]
  },
  {
   "title": "失物招领处",
   "en": "Yours and Mine",
   "cover": "school",
   "work": "分清你的和我的",
   "items": [
    {
     "id": "L72",
     "im": "book",
     "en": "my book",
     "zh": "我的书",
     "lines": [
      "This is my book.",
      "May I have my book back?"
     ]
    },
    {
     "id": "L73",
     "im": "bag",
     "en": "your bag",
     "zh": "你的包",
     "lines": [
      "Here is your bag.",
      "Is this your bag?"
     ]
    },
    {
     "id": "L74",
     "im": "ball",
     "en": "our ball",
     "zh": "我们的球",
     "lines": [
      "This is our ball.",
      "Can we share our ball?"
     ]
    },
    {
     "id": "L75",
     "im": "cup",
     "en": "my cup",
     "zh": "我的杯子",
     "lines": [
      "That is my cup.",
      "Can you find my cup?"
     ]
    }
   ],
   "days": [
    {
     "name": "我的书在这里",
     "doit": "举起自己的书，说它是谁的。请家人借走，再向他们要回来。",
     "model": "This is my book."
    },
    {
     "name": "把包还给你",
     "doit": "把包交给家人，先问是你的吗，听到回答后再递过去。",
     "model": "Is this your bag?"
    },
    {
     "name": "一起玩的球",
     "doit": "两个人轮流滚纸球。说说谁可以玩，再用英语邀请对方。",
     "model": "This is our ball."
    },
    {
     "name": "哪个是我的杯子",
     "doit": "并排放两个空杯。选一个做自己的，指给家人看。",
     "model": "This is my cup."
    },
    {
     "name": "失物招领台",
     "doit": "准备三样东西，一个人认领，一个人归还。每次都问清楚是谁的。",
     "model": "Is this your bag? Here you are."
    }
   ]
  },
  {
   "title": "远行的一天",
   "en": "A Day Out",
   "cover": "coast",
   "work": "讲清一段旅程",
   "items": [
    {
     "id": "L76",
     "im": "ship",
     "en": "by ship",
     "zh": "坐船",
     "lines": [
      "We go by ship.",
      "Would you like to travel by ship?"
     ]
    },
    {
     "id": "L77",
     "im": "car",
     "en": "by car",
     "zh": "坐小汽车",
     "lines": [
      "Let us go by car.",
      "We go to the farm by car."
     ]
    },
    {
     "id": "L78",
     "im": "shell",
     "en": "a small shell",
     "zh": "一枚小贝壳",
     "lines": [
      "I found a small shell.",
      "Take a small shell home."
     ]
    },
    {
     "id": "L79",
     "im": "moon",
     "en": "the moon",
     "zh": "月亮",
     "lines": [
      "Look up at the moon.",
      "We go home under the moon."
     ]
    }
   ],
   "days": [
    {
     "name": "小船出发",
     "doit": "手掌在桌上慢慢划。先说去哪儿，再用英语说坐船出发。",
     "model": "We go by ship."
    },
    {
     "name": "开车去农场",
     "doit": "用手转方向盘，说出乘车的办法。再和坐船的动作交替练。",
     "model": "We go by car."
    },
    {
     "name": "带走一枚小贝壳",
     "doit": "画一大一小两枚贝壳。先描述小的，再让家人选出你说的那一枚。",
     "model": "I found a small shell."
    },
    {
     "name": "月光下回家",
     "doit": "用手比月亮，画出回家的路。先说看见了什么，再和月亮道别。",
     "model": "I see the moon. Good night!"
    },
    {
     "name": "小小旅行家",
     "doit": "画出出发、找到宝贝和回家三幅图。把三幅图按顺序讲给家人听。",
     "model": "We go by ship. I see a shell."
    }
   ]
  },
  {
   "title": "我的第一场英语戏",
   "en": "My First Show",
   "cover": "pals",
   "work": "演出小鸭回家",
   "items": [
    {
     "id": "L80",
     "im": "duck",
     "en": "a yellow duck",
     "zh": "一只黄鸭子",
     "lines": [
      "Once there was a yellow duck.",
      "A yellow duck wants to play."
     ]
    },
    {
     "id": "L81",
     "im": "backpack",
     "en": "a backpack",
     "zh": "一个书包",
     "lines": [
      "She packs a backpack.",
      "What is in the backpack?"
     ]
    },
    {
     "id": "L82",
     "im": "apple",
     "en": "a big apple",
     "zh": "一个大苹果",
     "lines": [
      "She takes a big apple.",
      "She shares a big apple with a friend."
     ]
    },
    {
     "id": "L83",
     "im": "star",
     "en": "a bright star",
     "zh": "一颗亮星星",
     "lines": [
      "She follows a bright star.",
      "A bright star shows her the way home."
     ]
    }
   ],
   "days": [
    {
     "name": "主角是谁",
     "doit": "挑一只玩偶做小鸭。说出它的颜色和名字，再让它给观众打招呼。",
     "model": "Hello! I am a yellow duck."
    },
    {
     "name": "背包有什么",
     "doit": "给小鸭画一个背包，放进两样你认识的东西。替它介绍带了什么。",
     "model": "I have a backpack."
    },
    {
     "name": "路上遇见朋友",
     "doit": "替小鸭送一个大苹果给朋友。先说带了什么，再让对方道谢。",
     "model": "A big apple for you!"
    },
    {
     "name": "亮星星带路",
     "doit": "天黑了，画一颗星星。小鸭抬头看见它，沿着你画的路回家。",
     "model": "I see a bright star."
    },
    {
     "name": "小鸭回家了",
     "doit": "摆好四张图，给家人表演。先介绍小鸭，再拿出背包，分享苹果，最后跟星星回家。",
     "model": "I am a duck. I have an apple. I see a star."
    }
   ]
  }
 ],
 "primary": [
  {
   "title": "开学求助包",
   "en": "Ready for School",
   "cover": "school",
   "work": "我的课堂求助卡",
   "items": [
    {
     "id": "P0",
     "im": "",
     "en": "book",
     "zh": "书",
     "lines": [
      "Open your ~ at page six.",
      "I left my ~ in the library."
     ]
    },
    {
     "id": "P1",
     "im": "",
     "en": "quiet",
     "zh": "安静的",
     "lines": [
      "Please be ~ in class.",
      "The baby is asleep. Keep ~."
     ]
    },
    {
     "id": "P2",
     "im": "",
     "en": "twenty",
     "zh": "二十",
     "lines": [
      "Ten and ten make ~.",
      "We need ~ cups for twenty guests."
     ]
    },
    {
     "id": "P3",
     "im": "",
     "en": "Monday",
     "zh": "星期一",
     "lines": [
      "School starts on ~.",
      "The party is on ~ after lunch."
     ]
    }
   ],
   "days": [
    {
     "name": "借一本书",
     "doit": "和同桌演两轮借物，先借书，再把书换成红蜡笔。把请求与回答写成卡片两面。",
     "model": "May I use your book? Of course. Here you are.",
     "clip": 1,
     "pp": [
      4
     ],
     "quiz": [
      "借红蜡笔时应该怎么说？",
      "May I use your red crayon?",
      "Please be quiet."
     ]
    },
    {
     "name": "没听清怎么办",
     "doit": "请家人小声说一个词。先用英语请求重复，再慢慢拼出 book，换人出题。",
     "model": "Could you repeat it, please? How do you spell book?",
     "clip": 2,
     "pp": [
      5
     ],
     "quiz": [
      "没听清对方的拼写，用哪句话请求重复？",
      "Could you repeat it, please?",
      "How do you spell it?"
     ]
    },
    {
     "name": "清点教室",
     "doit": "先估算再数一组物品，用英语报数。接着画两组各十个点，请同伴说总数。",
     "model": "I have twenty pencils. Ten and ten make twenty.",
     "clip": 3,
     "pp": [
      6
     ],
     "quiz": [
      "二十再加一，用英语怎么说？",
      "twenty-one",
      "thirty-one"
     ]
    },
    {
     "name": "星期接龙",
     "doit": "从星期一开始轮流说下一天。画出本周最喜欢的一天，说说那天的活动。",
     "model": "Today is Monday. I read a book on Friday.",
     "clip": 4,
     "pp": [
      6
     ],
     "quiz": [
      "星期二后面是哪一天？",
      "Wednesday",
      "Thursday"
     ]
    },
    {
     "name": "给新同学支招",
     "doit": "画两格漫画，一格听不清，一格要借书。把求助和回答写进去，盖住对白再演。",
     "model": "Could you repeat it, please? Sure. Open your book.",
     "clip": 1,
     "pp": [
      4
     ],
     "quiz": [
      "老师请 James 把什么贴到板上？",
      "a poster",
      "a book"
     ]
    }
   ]
  },
  {
   "title": "校园探路员",
   "en": "My School",
   "cover": "school",
   "work": "校园见面地图",
   "items": [
    {
     "id": "P4",
     "im": "",
     "en": "classroom",
     "zh": "教室",
     "lines": [
      "We have English in our ~.",
      "Keep your ~ tidy after the party."
     ]
    },
    {
     "id": "P5",
     "im": "",
     "en": "sports field",
     "zh": "运动场",
     "lines": [
      "We run on the ~.",
      "The football match is on the ~."
     ]
    },
    {
     "id": "P6",
     "im": "",
     "en": "library",
     "zh": "图书馆",
     "lines": [
      "I borrow books from the ~.",
      "Meet me at the ~ to read about pandas."
     ]
    },
    {
     "id": "P7",
     "im": "",
     "en": "hall",
     "zh": "礼堂",
     "lines": [
      "We sing together in the ~.",
      "The birthday show is in the ~."
     ]
    }
   ],
   "days": [
    {
     "name": "说出集合地点",
     "doit": "画出教室和一处活动场地。给新同学介绍两处地方，最后说说喜欢哪一处。",
     "model": "This is our classroom. I like our sports field.",
     "clip": 6,
     "pp": [
      8
     ],
     "quiz": [
      "找到可以借书的地点。",
      "library",
      "sports field"
     ]
    },
    {
     "name": "运动场的约定",
     "doit": "同伴想跑步，你来安排场地和星期。再换成读书，改地点，保留原时间。",
     "model": "Let us meet on the sports field on Monday.",
     "clip": 7,
     "pp": [
      9
     ],
     "quiz": [
      "歌谣里在哪儿唱歌？",
      "in the hall",
      "in the library"
     ]
    },
    {
     "name": "谁在找书",
     "doit": "同学周一借了一本书，想安静地看完。给他两个可选去处，说明哪里更合适。",
     "model": "Try the library. It is quiet there.",
     "clip": 8,
     "pp": [
      10,
      11
     ],
     "quiz": [
      "他们为什么改去计算机教室？",
      "The classroom has no computers.",
      "The classroom is closed."
     ]
    },
    {
     "name": "礼堂传声筒",
     "doit": "在家里指定两处代表礼堂和教室。读出集合通知，让家人站到正确位置，再换地点。",
     "model": "Please meet in the hall. Bring a book.",
     "clip": 10,
     "pp": [
      13
     ],
     "quiz": [
      "听 wall 和 we，哪个词的开头也一样？",
      "work",
      "very"
     ]
    },
    {
     "name": "我的校园地图",
     "doit": "画四个地标，给同伴两条集合消息。请他听后指图，你再解释最喜欢的地点。",
     "model": "This is the library. I like it because I can read here.",
     "clip": 5,
     "pp": [
      7
     ],
     "quiz": [
      "这次校园介绍要突出什么？",
      "my favourite place",
      "my favourite food"
     ]
    }
   ]
  },
  {
   "title": "换一个集合点",
   "en": "Meet Me There",
   "cover": "desk",
   "work": "场所介绍卡",
   "items": [
    {
     "id": "P8",
     "im": "",
     "en": "computer room",
     "zh": "计算机教室",
     "lines": [
      "We can type in the ~.",
      "Look up the weather in the ~."
     ]
    },
    {
     "id": "P9",
     "im": "",
     "en": "art room",
     "zh": "美术教室",
     "lines": [
      "We paint in the ~.",
      "Draw a map of our town in the ~."
     ]
    },
    {
     "id": "P10",
     "im": "",
     "en": "school building",
     "zh": "教学楼",
     "lines": [
      "Our ~ has three floors.",
      "The trees behind the ~ are yellow."
     ]
    },
    {
     "id": "P11",
     "im": "",
     "en": "bamboo",
     "zh": "竹子",
     "lines": [
      "The desks are made of ~.",
      "A panda is eating ~."
     ]
    }
   ],
   "days": [
    {
     "name": "找电脑",
     "doit": "小组要查校史，阅览室没有电脑。告诉同伴原因，再提出一个集合建议。",
     "model": "The reading room has no computers. Let us meet in the computer room.",
     "clip": 65,
     "pp": [
      87
     ],
     "quiz": [
      "找到校园里用来画画的地方。",
      "art room",
      "reading room"
     ]
    },
    {
     "name": "海报在哪里画",
     "doit": "把上周地图加上美术教室。用两句英语对比哪里画海报，哪里读书。",
     "model": "We draw in the art room. We read in the library.",
     "clip": 9,
     "pp": [
      12,
      13
     ],
     "quiz": [
      "巴厘岛的学校用什么材料造房子？",
      "bamboo",
      "ice"
     ]
    },
    {
     "name": "没有也能说清楚",
     "doit": "假设一栋教学楼没有礼堂。先用 has no 说一遍，再用另一种形式告诉家人。",
     "model": "Our school building has no hall. It does not have a hall.",
     "clip": 8,
     "pp": [
      10,
      11
     ],
     "quiz": [
      "原声里 James 最初在哪里？", "in the library",
      "on the sports field"
     ]
    },
    {
     "name": "竹子学校侦探",
     "doit": "找两条和自己学校不同的细节。合上课本，告诉同伴竹子学校特别在哪里。",
     "model": "Its desks are made of bamboo. Its buildings have no walls.",
     "clip": 9,
     "pp": [
      12,
      13
     ],
     "quiz": [
      "教学楼外形像什么？",
      "big umbrellas",
      "big flowers"
     ]
    },
    {
     "name": "带你参观校园",
     "doit": "用地图讲三句，包含地点、用途和喜欢的理由。请同伴追问一个不在图上的场所。",
     "model": "This is our art room. We paint here. I love its big windows.",
     "clip": 5,
     "pp": [
      14
     ],
     "quiz": [
      "展示中，哪句话补上了喜欢这里的理由？",
      "I can read my favourite books here.",
      "This is our library."
     ]
    }
   ]
  },
  {
   "title": "看见同学的优点",
   "en": "My Classmates",
   "cover": "school",
   "work": "一句话夸夸卡",
   "items": [
    {
     "id": "P12",
     "im": "",
     "en": "lovely",
     "zh": "可爱的",
     "lines": [
      "She has a ~ smile.",
      "Look at the ~ baby elephant!"
     ]
    },
    {
     "id": "P13",
     "im": "",
     "en": "polite",
     "zh": "有礼貌的",
     "lines": [
      "Ben says please. He is ~.",
      "It is ~ to say thank you."
     ]
    },
    {
     "id": "P14",
     "im": "",
     "en": "helpful",
     "zh": "乐于助人的",
     "lines": [
      "She carries my bag. She is ~.",
      "A ~ classmate shows me the way."
     ]
    },
    {
     "id": "P15",
     "im": "",
     "en": "interesting",
     "zh": "有趣的",
     "lines": [
      "He tells ~ stories.",
      "What an ~ museum!"
     ]
    }
   ],
   "days": [
    {
     "name": "从微笑开始",
     "doit": "画一个虚构的同学。先描述笑容，再说你们常在校园哪里见面。",
     "model": "She has a lovely smile. We meet in the library.",
     "clip": 12,
     "pp": [
      16
     ],
     "quiz": [
      "哪个词能形容主动帮忙的同学？",
      "helpful",
      "different"
     ]
    },
    {
     "name": "礼貌藏在细节里",
     "doit": "演一遍直接拿书，再演一遍先询问。请同伴选出更有礼貌的一种，用英语给出依据。",
     "model": "Ben is polite. He asks before he takes my book.",
     "clip": 13,
     "pp": [
      17
     ],
     "quiz": [
      "歌谣里谁总是说 please？",
      "Yaoyao",
      "Minmin"
     ]
    },
    {
     "name": "猜猜他是谁",
     "doit": "想一个同学帮助别人的场面。只说地点和做过的事，先不说名字，让同伴猜。",
     "model": "He is helpful. He helps me carry books to the classroom.",
     "clip": 14,
     "pp": [
      18,
      19
     ],
     "quiz": [
      "谁经常帮同学学英语，是最后的谜底？",
      "James",
      "Xiaopu"
     ]
    },
    {
     "name": "会讲故事的朋友",
     "doit": "用两种语调说一件有趣的事。把 interesting 和一个实际例子写在卡片两边。",
     "model": "She is interesting. She tells us stories in the hall.",
     "clip": 16,
     "pp": [
      21
     ],
     "quiz": [
      "six 里的 x 和哪个词里的 x 发音相同？",
      "fox",
      "zero"
     ]
    },
    {
     "name": "写给新同学",
     "doit": "从本周四个特点中选两个。每个特点都用一件发生在学校的具体小事说明。",
     "model": "She is polite and helpful. She helps me find the art room.",
     "clip": 11,
     "pp": [
      15
     ],
     "quiz": [
      "这次用什么方式介绍同学？",
      "a guessing game",
      "a food survey"
     ]
    }
   ]
  },
  {
   "title": "一根长绳的故事",
   "en": "You Can Do It",
   "cover": "sports",
   "work": "猜同学游戏",
   "items": [
    {
     "id": "P16",
     "im": "",
     "en": "different",
     "zh": "不同的",
     "lines": [
      "Our bags are ~ colours.",
      "The two cities have ~ weather."
     ]
    },
    {
     "id": "P17",
     "im": "",
     "en": "great",
     "zh": "很棒的",
     "lines": [
      "You did a ~ job!",
      "She is a ~ swimmer."
     ]
    },
    {
     "id": "P18",
     "im": "",
     "en": "often",
     "zh": "经常",
     "lines": [
      "We ~ read together.",
      "How ~ do you eat eggs?"
     ]
    },
    {
     "id": "P19",
     "im": "",
     "en": "always",
     "zh": "总是",
     "lines": [
      "He ~ keeps his word.",
      "I ~ wash my hands before breakfast."
     ]
    }
   ],
   "days": [
    {
     "name": "不同也能一起玩",
     "doit": "画两个爱好不同的朋友。说出各自爱去的校园地点，再想一个可以一起做的活动。",
     "model": "We like different games. We can both play on the sports field.",
     "clip": 66,
     "pp": [
      87
     ],
     "quiz": [
      "哪一个词表示每次都这样？",
      "always",
      "often"
     ]
    },
    {
     "name": "遇到困难怎么做",
     "doit": "把跳绳故事画成三格，标出困难、帮助和结果。盖上书，用自己的话讲一遍。",
     "model": "James is afraid. His friends slow down. He does a great job.",
     "clip": 15,
     "pp": [
      20,
      21
     ],
     "quiz": [
      "大家做了什么帮助 James？",
      "They slow down the rope.",
      "They take the rope away."
     ]
    },
    {
     "name": "他经常帮谁",
     "doit": "给猜人卡加第二条线索。用 often 和 helps 说一个经常发生的动作，让同伴猜。",
     "model": "He often helps me learn English in the library.",
     "clip": 14,
     "pp": [
      18,
      19
     ],
     "quiz": [
      "谜底中的同学经常帮助老师做什么？",
      "clean the blackboard",
      "read a letter"
     ]
    },
    {
     "name": "总是和经常",
     "doit": "画五个上学日，在三天和五天的记录里分别选 often 和 always，口头比较两人。",
     "model": "He often cleans the board. She always helps the teacher.",
     "clip": 15,
     "pp": [
      20,
      21
     ],
     "quiz": [
      "故事最后 James 怎么了？",
      "He can skip now.",
      "He goes home alone."
     ]
    },
    {
     "name": "两条证据猜一人",
     "doit": "给虚构同学写三条逐步明确的线索。让家人每听一句猜一次，最后公布答案。",
     "model": "She often reads in the library. She always helps me. She is helpful.",
     "clip": 11,
     "pp": [
      22
     ],
     "quiz": [
      "猜人游戏中哪句更适合先当线索？",
      "She often helps me read.",
      "Her name is May."
     ]
    }
   ]
  },
  {
   "title": "动物观察日记",
   "en": "Animal Homes",
   "cover": "farm",
   "work": "河边观察卡",
   "items": [
    {
     "id": "P20",
     "im": "",
     "en": "panda",
     "zh": "大熊猫",
     "lines": [
      "A ~ eats bamboo.",
      "The ~ is sleeping under a tree."
     ]
    },
    {
     "id": "P21",
     "im": "",
     "en": "monkey",
     "zh": "猴子",
     "lines": [
      "The ~ has a long tail.",
      "A ~ is eating a banana."
     ]
    },
    {
     "id": "P22",
     "im": "",
     "en": "elephant",
     "zh": "大象",
     "lines": [
      "An ~ has a long trunk.",
      "The ~ is playing in the river."
     ]
    },
    {
     "id": "P23",
     "im": "",
     "en": "family",
     "zh": "家庭",
     "lines": [
      "I love my ~.",
      "Our ~ has noodles on birthdays."
     ]
    }
   ],
   "days": [
    {
     "name": "竹子的新朋友",
     "doit": "回忆竹子学校的材料，再为吃竹子的动物写一条线索。不要先说动物名字。",
     "model": "It is black and white. It eats bamboo. It is a panda.",
     "clip": 18,
     "pp": [
      24
     ],
     "quiz": [
      "找到有长鼻子的动物。",
      "elephant",
      "panda"
     ]
    },
    {
     "name": "树上的动作",
     "doit": "画一只猴子和两只猴子。给两幅图配上动作，留意 is 和 are。",
     "model": "A monkey is climbing. Two monkeys are playing.",
     "clip": 19,
     "pp": [
      25
     ],
     "quiz": [
      "歌谣说熊猫来自哪里？",
      "Sichuan",
      "Yunnan"
     ]
    },
    {
     "name": "河里发生了什么",
     "doit": "扮演电视解说员，介绍云南的大象。给出地点和两个正在发生的动作。",
     "model": "The elephants are playing. A baby elephant is swimming.",
     "clip": 20,
     "pp": [
      26,
      27
     ],
     "quiz": [
      "小象正在河里做什么？",
      "swimming",
      "sleeping"
     ]
    },
    {
     "name": "大象一家",
     "doit": "把大象一家画在一起。解释谁在帮助谁，再用上周的一个品质词说说你的看法。",
     "model": "The mother is helping her baby. She is very kind.",
     "clip": 21,
     "pp": [
      26
     ],
     "quiz": [
      "听 very，哪个词开头的音一样？",
      "Victor",
      "wall"
     ]
    },
    {
     "name": "我的观察日记",
     "doit": "画一张观察卡，写地点、动物和正在做的事。让同伴根据描述补画少掉的一只动物。",
     "model": "I see an elephant family. The baby is swimming in the river.",
     "clip": 17,
     "pp": [
      23
     ],
     "quiz": [
      "本单元最后要做什么？",
      "an animal profile",
      "a birthday card"
     ]
    }
   ]
  },
  {
   "title": "给动物做档案",
   "en": "An Animal Profile",
   "cover": "pals",
   "work": "动物档案展",
   "items": [
    {
     "id": "P24",
     "im": "",
     "en": "polar bear",
     "zh": "北极熊",
     "lines": [
      "A ~ has thick fur.",
      "The ~ is swimming in cold water."
     ]
    },
    {
     "id": "P25",
     "im": "",
     "en": "hometown",
     "zh": "家乡",
     "lines": [
      "My ~ is in China.",
      "There is a river in my ~."
     ]
    },
    {
     "id": "P26",
     "im": "",
     "en": "tail",
     "zh": "尾巴",
     "lines": [
      "The dog is wagging its ~.",
      "The mother holds the baby by its ~."
     ]
    },
    {
     "id": "P27",
     "im": "",
     "en": "warm",
     "zh": "暖和的",
     "lines": [
      "Thick fur keeps it ~.",
      "The soup is still ~."
     ]
    }
   ],
   "days": [
    {
     "name": "冰雪里住着谁",
     "doit": "把熊猫和北极熊分别放进两种环境。对比它们的颜色和食物，找出一处相同点。",
     "model": "A polar bear eats fish. A panda eats bamboo.",
     "clip": 67,
     "pp": [
      87
     ],
     "quiz": [
      "找到生活在寒冷北极附近的动物。",
      "polar bear",
      "monkey"
     ]
    },
    {
     "name": "家乡在哪里",
     "doit": "在纸上画水和树。给大象挑个合适的家，再用一句话介绍自己的家乡。",
     "model": "My hometown has a river. Elephants need water too.",
     "clip": 22,
     "pp": [
      28,
      29
     ],
     "quiz": [
      "北极熊依靠什么保暖？",
      "thick fur",
      "a long tail"
     ]
    },
    {
     "name": "尾巴有什么用",
     "doit": "回听小象过河的一段，解释妈妈是怎么帮忙的。用手势重现这个动作。",
     "model": "The mother holds the baby by its tail.",
     "clip": 20,
     "pp": [
      26,
      27
     ],
     "quiz": [
      "大象喜欢住在怎样的地方？",
      "near trees and water",
      "far from water"
     ]
    },
    {
     "name": "怎样保暖",
     "doit": "先说北极熊住在哪里，再解释厚毛有什么用。把原因和结果用 because 连起来。",
     "model": "A polar bear can stay warm because it has thick fur.",
     "clip": 22,
     "pp": [
      28,
      29
     ],
     "quiz": [
      "北极熊的生活为什么变难了？",
      "The ice is melting.",
      "There is too much bamboo."
     ]
    },
    {
     "name": "小小讲解员",
     "doit": "自选一种动物，写栖息地、食物、外形和本领四格档案。盖住文字，只看图介绍。",
     "model": "It lives near the North Pole. It eats fish. It is a great swimmer.",
     "clip": 17,
     "pp": [
      30
     ],
     "quiz": [
      "档案的本领一栏该写哪句？",
      "It can swim.",
      "It is white."
     ]
    }
   ]
  },
  {
   "title": "请你来过生日",
   "en": "Our Birthday",
   "cover": "toys",
   "work": "一张英文邀请函",
   "items": [
    {
     "id": "P28",
     "im": "",
     "en": "invitation",
     "zh": "邀请函",
     "lines": [
      "Here is an ~ to our party.",
      "Please write the time on the ~."
     ]
    },
    {
     "id": "P29",
     "im": "",
     "en": "party",
     "zh": "聚会",
     "lines": [
      "Come to my birthday ~.",
      "Our class will have a ~ in the hall."
     ]
    },
    {
     "id": "P30",
     "im": "",
     "en": "activity",
     "zh": "活动",
     "lines": [
      "Choose an ~ for the party.",
      "Painting is my favourite weekend ~."
     ]
    },
    {
     "id": "P31",
     "im": "",
     "en": "share a cake",
     "zh": "分享蛋糕",
     "lines": [
      "Let us ~ together.",
      "After the show we can ~."
     ]
    }
   ],
   "days": [
    {
     "name": "发给谁的信",
     "doit": "画一张邀请函框架，写清对象和活动。请同伴指出他还需要知道什么。",
     "model": "Dear friends, here is an invitation to our birthday party.",
     "clip": 24,
     "pp": [
      32
     ],
     "quiz": [
      "什么用来请人参加生日会？",
      "an invitation",
      "an egg"
     ]
    },
    {
     "name": "礼堂的约定",
     "doit": "找出邀请卡的日期、时间和地点。把地点换成自己学校的礼堂，重新邀请同伴。",
     "model": "Come to our party in the hall at nine on Monday.",
     "clip": 25,
     "pp": [
      33
     ],
     "quiz": [
      "家长需要带什么来？",
      "a letter",
      "a school bag"
     ]
    },
    {
     "name": "活动二选一",
     "doit": "为生日会选两个活动，先问同伴想做什么，再把其中一个写进邀请函。",
     "model": "Our first activity is a guessing game. We can play together.",
     "clip": 26,
     "pp": [
      34,
      35
     ],
     "quiz": [
      "有一封信没有字，里面是什么？",
      "some pictures",
      "a birthday menu"
     ]
    },
    {
     "name": "分蛋糕的计划",
     "doit": "请一位同学帮忙分蛋糕，再安排另一位同学收卡片，用英语分工。",
     "model": "We can share a cake. Can you help me with the cards?",
     "clip": 27,
     "pp": [
      34
     ],
     "quiz": [
      "哪个词中的 e 和 she 中的 e 一样？",
      "he",
      "egg"
     ]
    },
    {
     "name": "让邀请函说话",
     "doit": "完成邀请函，带上时间、地点、活动和需要带的东西。请同伴只看邀请函复述。",
     "model": "Meet us in the hall at nine. Bring a letter. We can share a cake.",
     "clip": 23,
     "pp": [
      31
     ],
     "quiz": [
      "听单元任务，这次要为谁做计划？",
      "our birthday group",
      "our sports team"
     ]
    }
   ]
  },
  {
   "title": "碗里的祝福",
   "en": "Birthday Wishes",
   "cover": "breakfast",
   "work": "家庭生日计划",
   "items": [
    {
     "id": "P32",
     "im": "",
     "en": "letter",
     "zh": "信",
     "lines": [
      "Dad writes a ~ to me.",
      "I will send my friend a ~."
     ]
    },
    {
     "id": "P33",
     "im": "",
     "en": "noodles",
     "zh": "面条",
     "lines": [
      "Grandma makes a bowl of ~.",
      "I have ~ for breakfast on Fridays."
     ]
    },
    {
     "id": "P34",
     "im": "",
     "en": "egg",
     "zh": "鸡蛋",
     "lines": [
      "Put an ~ in the soup.",
      "I would like an ~ and some milk."
     ]
    },
    {
     "id": "P35",
     "im": "",
     "en": "tradition",
     "zh": "传统",
     "lines": [
      "It is a ~ to eat noodles.",
      "Taking a family photo is our ~."
     ]
    }
   ],
   "days": [
    {
     "name": "一封没有字的信",
     "doit": "用一幅画代替生日信。先描述画中的两件事，再补写一句感谢。",
     "model": "Dear Mum, thank you for reading with me. I love your letter.",
     "clip": 68,
     "pp": [
      87,
      88
     ],
     "quiz": [
      "找一找可以放进汤面的食物。",
      "egg",
      "letter"
     ]
    },
    {
     "name": "两碗面有什么不同",
     "doit": "把两代人的生日面画成两只碗。根据故事说一种不同，再说共同的心意。",
     "model": "Minmin has an egg in his noodles. Grandma had only soup noodles.",
     "clip": 28,
     "pp": [
      36,
      37
     ],
     "quiz": [
      "过生日吃面条的祝愿是什么？",
      "a long and happy life",
      "a new toy"
     ]
    },
    {
     "name": "给家人加点什么",
     "doit": "选两样食物放进家人的生日面，说说想给谁，为什么选它们。",
     "model": "I want to put an egg in Dad's noodles. He likes eggs.",
     "clip": 26,
     "pp": [
      34,
      35
     ],
     "quiz": [
      "信里提到 Minmin 能成为什么？",
      "a football player",
      "a doctor"
     ]
    },
    {
     "name": "我们家的传统",
     "doit": "选一个家里的固定习惯，用英语介绍。也可以设计一个你希望开始的传统。",
     "model": "It is a tradition to take a family photo on birthdays.",
     "clip": 28,
     "pp": [
      36,
      37
     ],
     "quiz": [
      "奶奶十岁时吃的是什么？",
      "soup noodles",
      "a big cake"
     ]
    },
    {
     "name": "生日小策划",
     "doit": "把邀请函、活动和心愿合成一张计划卡。邀请家人参加，再回答一个追问。",
     "model": "Our party is in the hall. We can read letters and share a cake.",
     "clip": 23,
     "pp": [
      38
     ],
     "quiz": [
      "计划里哪一句交代了地点？",
      "We will meet in the hall.",
      "We will share a cake."
     ]
    }
   ]
  },
  {
   "title": "家门口的地图",
   "en": "Visiting Places",
   "cover": "desk",
   "work": "街区小地图",
   "items": [
    {
     "id": "P36",
     "im": "",
     "en": "park",
     "zh": "公园",
     "lines": [
      "We fly kites in the ~.",
      "Look for yellow leaves in the ~."
     ]
    },
    {
     "id": "P37",
     "im": "",
     "en": "bakery",
     "zh": "面包店",
     "lines": [
      "I buy bread at the ~.",
      "Is there a ~ near your school?"
     ]
    },
    {
     "id": "P38",
     "im": "",
     "en": "museum",
     "zh": "博物馆",
     "lines": [
      "We see old boats in the ~.",
      "The ~ is closed on Monday."
     ]
    },
    {
     "id": "P39",
     "im": "",
     "en": "bridge",
     "zh": "桥",
     "lines": [
      "There is a ~ over the river.",
      "Walk across the ~ to the cinema."
     ]
    }
   ],
   "days": [
    {
     "name": "公园旁边有什么",
     "doit": "画学校和公园，告诉同伴在这里能做什么。加上一个本学期初学过的地点。",
     "model": "There is a park near our school. We can fly kites there.",
     "clip": 30,
     "pp": [
      40
     ],
     "quiz": [
      "买新鲜面包应该去哪儿？",
      "bakery",
      "museum"
     ]
    },
    {
     "name": "去哪里买面包",
     "doit": "给要办生日会的同学指路。先找面包店，再问附近有没有可以集合的公园。",
     "model": "Is there a bakery near the park? Yes, there is.",
     "clip": 31,
     "pp": [
      41
     ],
     "quiz": [
      "歌谣里哪一个地方是新开的？",
      "cinema",
      "park"
     ]
    },
    {
     "name": "老街寻访",
     "doit": "听一遍水乡对话，找出博物馆讲的是什么。把介绍改成一问一答。",
     "model": "Is there a museum here? Yes, it tells the story of the town.",
     "clip": 32,
     "pp": [
      42,
      43
     ],
     "quiz": [
      "水乡的两座老桥有多久历史？",
      "over 400 years",
      "about 40 years"
     ]
    },
    {
     "name": "一座还是两座",
     "doit": "画一张一座桥的图和一张两座桥的图，交换提问，留意 is 和 are。",
     "model": "Is there a bridge? Are there two bridges?",
     "clip": 33,
     "pp": [
      42
     ],
     "quiz": [
      "哪个词的 z 与 amazing 里的 z 相同？",
      "zoo",
      "bus"
     ]
    },
    {
     "name": "我是街区向导",
     "doit": "用四个地标画一段虚构路线。请家人问一个单数和一个复数问题，你看图回答。",
     "model": "There is a museum. There are two bridges near the park.",
     "clip": 29,
     "pp": [
      39
     ],
     "quiz": [
      "介绍最喜欢的地方，会用到什么？",
      "a photo",
      "a seed"
     ]
    }
   ]
  },
  {
   "title": "水城与我家",
   "en": "A Water Town",
   "cover": "coast",
   "work": "两地对比明信片",
   "items": [
    {
     "id": "P40",
     "im": "",
     "en": "neighbourhood",
     "zh": "街区",
     "lines": [
      "The people in our ~ are kind.",
      "Take a photo of your ~ in autumn."
     ]
    },
    {
     "id": "P41",
     "im": "",
     "en": "cinema",
     "zh": "电影院",
     "lines": [
      "We watch a film at the ~.",
      "Meet me outside the ~ at seven."
     ]
    },
    {
     "id": "P42",
     "im": "",
     "en": "supermarket",
     "zh": "超市",
     "lines": [
      "I buy milk at the ~.",
      "There is a ~ near the bridge."
     ]
    },
    {
     "id": "P43",
     "im": "",
     "en": "shop",
     "zh": "商店",
     "lines": [
      "That ~ sells toys.",
      "I left my bag in the ~."
     ]
    }
   ],
   "days": [
    {
     "name": "街区寻访",
     "doit": "选社区里喜欢的两处地方，写一处功能和一个理由。不写真实住址。",
     "model": "I like my neighbourhood. There is a library near the park.",
     "clip": 69,
     "pp": [
      88
     ],
     "quiz": [
      "到哪儿看电影？",
      "cinema",
      "supermarket"
     ]
    },
    {
     "name": "水城的交通",
     "doit": "读完威尼斯短文，说人们怎样出行。再把去电影院的方式换成自己熟悉的。",
     "model": "People go by boat in Venice. I walk to the cinema.",
     "clip": 34,
     "pp": [
      44,
      45
     ],
     "quiz": [
      "游客常乘什么游览威尼斯？",
      "a boat",
      "a bus"
     ]
    },
    {
     "name": "换个地点再问",
     "doit": "你在超市门口，朋友想找旧桥。用复数形式提问，再用完整的短答回应。",
     "model": "Are there any old bridges near the supermarket? No, there are not.",
     "clip": 32,
     "pp": [
      42,
      43
     ],
     "quiz": [
      "最后为什么没能拍照？",
      "The camera is out of battery.",
      "It is too dark."
     ]
    },
    {
     "name": "一张店铺照片",
     "doit": "假装给老街拍照。描述颜色和位置，最后说出你对这家店感兴趣的原因。",
     "model": "I like this shop by the river. It has colourful toys.",
     "clip": 34,
     "pp": [
      44,
      45
     ],
     "quiz": [
      "原声中的餐馆大多靠近哪里？",
      "the water",
      "the sports field"
     ]
    },
    {
     "name": "给朋友寄张卡",
     "doit": "左边画水城，右边画自己的街区。介绍一个相同点和一个不同点，再推荐一处地方。",
     "model": "Both places have shops. There are many boats in Venice.",
     "clip": 29,
     "pp": [
      46
     ],
     "quiz": [
      "向同学介绍照片时，哪句给出了理由？",
      "I like it because the bridges are colourful.",
      "There is a bridge."
     ]
    }
   ]
  },
  {
   "title": "秋天的线索",
   "en": "Autumn Clues",
   "cover": "camp",
   "work": "秋日观察单",
   "items": [
    {
     "id": "P44",
     "im": "",
     "en": "autumn",
     "zh": "秋天",
     "lines": [
      "The leaves turn yellow in ~.",
      "I like to visit the farm in ~."
     ]
    },
    {
     "id": "P45",
     "im": "",
     "en": "farm",
     "zh": "农场",
     "lines": [
      "There are hens on the ~.",
      "We pick apples on a ~."
     ]
    },
    {
     "id": "P46",
     "im": "",
     "en": "leaf",
     "zh": "叶子",
     "lines": [
      "A red ~ falls from a tree.",
      "Look at the shape of this ~."
     ]
    },
    {
     "id": "P47",
     "im": "",
     "en": "fly south",
     "zh": "向南飞",
     "lines": [
      "Some birds ~ in autumn.",
      "Look up and watch the birds ~."
     ]
    }
   ],
   "days": [
    {
     "name": "哪儿有秋天",
     "doit": "从窗外或想象中找两种秋天的颜色。告诉同伴在学校的哪个角落能找到。",
     "model": "It is autumn. The trees near our classroom are yellow.",
     "clip": 36,
     "pp": [
      48
     ],
     "quiz": [
      "哪个动作和秋鸟有关？",
      "fly south",
      "open a book"
     ]
    },
    {
     "name": "农场出发",
     "doit": "在街区地图外加一个农场。约定见面地点，再说去那里打算做什么。",
     "model": "Meet me at the bridge. We can pick fruit on the farm.",
     "clip": 37,
     "pp": [
      49
     ],
     "quiz": [
      "农场男孩和朋友们做了什么？",
      "pick fruit",
      "build a house"
     ]
    },
    {
     "name": "一片梧桐叶",
     "doit": "画一片叶子和一棵树。说叶子正在做什么，再用 How 开头赞叹它的颜色。",
     "model": "A leaf is falling. How beautiful it is!",
     "clip": 38,
     "pp": [
      50,
      51
     ],
     "quiz": [
      "什么落下来告诉大家秋天到了？",
      "a Wutong leaf",
      "a kite"
     ]
    },
    {
     "name": "小鸟飞去哪儿",
     "doit": "用箭头画迁徙方向。先讲鸟正在做什么，再说一种你记得的动物怎样过冬。",
     "model": "Some birds fly south. Polar bears have thick fur.",
     "clip": 40,
     "pp": [
      53
     ],
     "quiz": [
      "哪个词和 year 的第一个音相同？",
      "young",
      "egg"
     ]
    },
    {
     "name": "秋天小记者",
     "doit": "用三条线索播一段秋游新闻，包含地点、一个动作和一句赞叹。",
     "model": "We are on a farm. The leaves are falling. How lovely they are!",
     "clip": 35,
     "pp": [
      47
     ],
     "quiz": [
      "这次要写一份什么作品？",
      "a poem",
      "a menu"
     ]
    }
   ]
  },
  {
   "title": "把秋天写成诗",
   "en": "A Poem for Autumn",
   "cover": "basket",
   "work": "四行秋日小诗",
   "items": [
    {
     "id": "P48",
     "im": "",
     "en": "apple",
     "zh": "苹果",
     "lines": [
      "Pick a red ~.",
      "May I have an ~ for breakfast?"
     ]
    },
    {
     "id": "P49",
     "im": "",
     "en": "fruit",
     "zh": "水果",
     "lines": [
      "We pick ~ in autumn.",
      "What is your favourite ~?"
     ]
    },
    {
     "id": "P50",
     "im": "",
     "en": "tree",
     "zh": "树",
     "lines": [
      "A bird sits in the ~.",
      "There is a tall ~ outside the library."
     ]
    },
    {
     "id": "P51",
     "im": "",
     "en": "sky",
     "zh": "天空",
     "lines": [
      "How blue the ~ is!",
      "Grey clouds cover the ~."
     ]
    }
   ],
   "days": [
    {
     "name": "红苹果的旅行",
     "doit": "让一个苹果从农场来到街区的店铺。用两句英语描述它经过的地方。",
     "model": "Here is an apple from the farm. It is in our shop now.",
     "clip": 70,
     "pp": [
      88
     ],
     "quiz": [
      "哪个词指一种能在果园里采摘的水果？",
      "apple",
      "farm"
     ]
    },
    {
     "name": "森林里的收获",
     "doit": "听故事后，列出能在塞罕坝做的两件事。再说自己更想做哪件。",
     "model": "I can pick fruit and watch birds. I like picking apples.",
     "clip": 39,
     "pp": [
      52,
      53
     ],
     "quiz": [
      "Minmin 在森林公园喜欢做什么？",
      "watch birds",
      "watch a film"
     ]
    },
    {
     "name": "以前和现在",
     "doit": "画出爷爷讲的过去和今天的森林。说出数量对比，再向劳动者说一句感谢。",
     "model": "There was one tree. Now there are many trees. Thank you!",
     "clip": 39,
     "pp": [
      52,
      53
     ],
     "quiz": [
      "爷爷说很多年前那里有多少棵树？",
      "one",
      "one hundred"
     ]
    },
    {
     "name": "天空的颜色",
     "doit": "把普通的描述换成一句赞叹。换一种颜色或事物，再独立说一次。",
     "model": "The sky is blue. How blue the sky is!",
     "clip": 38,
     "pp": [
      50,
      51
     ],
     "quiz": [
      "对话中，大家赞叹风筝怎么样？",
      "high",
      "small"
     ]
    },
    {
     "name": "诗歌朗读会",
     "doit": "写四行，分别写季节、颜色、动作和感叹。用手打节拍，合上本子再朗读。",
     "model": "It is autumn. The sky is blue. Birds fly south. How beautiful!",
     "clip": 35,
     "pp": [
      54
     ],
     "quiz": [
      "秋天的诗里哪句写出了感叹？",
      "How blue the sky is!",
      "Is the sky blue?"
     ]
    }
   ]
  },
  {
   "title": "早饭吃什么",
   "en": "My Breakfast",
   "cover": "breakfast",
   "work": "一份早餐菜单",
   "items": [
    {
     "id": "P52",
     "im": "",
     "en": "breakfast",
     "zh": "早餐",
     "lines": [
      "What do you have for ~?",
      "We have ~ at half past seven."
     ]
    },
    {
     "id": "P53",
     "im": "",
     "en": "bread",
     "zh": "面包",
     "lines": [
      "Some ~ is on the table.",
      "Can you buy ~ at the bakery?"
     ]
    },
    {
     "id": "P54",
     "im": "",
     "en": "porridge",
     "zh": "粥",
     "lines": [
      "I like hot ~.",
      "Grandma has a bowl of ~."
     ]
    },
    {
     "id": "P55",
     "im": "",
     "en": "milk",
     "zh": "牛奶",
     "lines": [
      "Please pass me the ~.",
      "How often do you drink ~?"
     ]
    }
   ],
   "days": [
    {
     "name": "早餐大调查",
     "doit": "画出今天或想象中的早餐。用英语说出食物，请同伴找一处相同点。",
     "model": "I have an egg for breakfast. What about you?",
     "clip": 42,
     "pp": [
      56
     ],
     "quiz": [
      "哪一个是要用勺子吃的早餐？",
      "porridge",
      "juice"
     ]
    },
    {
     "name": "菜单找面包",
     "doit": "给面包店写一张三样食物的菜单，客人点一样没有的东西时，给出替代选项。",
     "model": "We have bread and milk. Would you like some bread?",
     "clip": 43,
     "pp": [
      57
     ],
     "quiz": [
      "菜单里哪项属于饮品？",
      "soya milk",
      "noodles"
     ]
    },
    {
     "name": "粥和三明治",
     "doit": "听 James 的选择，记录他一周吃几次。换成自己的食物，重新回答。",
     "model": "James likes sandwiches. I like porridge for breakfast.",
     "clip": 44,
     "pp": [
      58,
      59
     ],
     "quiz": [
      "James 一周吃几次三明治？",
      "two or three times",
      "every day"
     ]
    },
    {
     "name": "牛奶配什么",
     "doit": "用 sh 的声音读出两个词。再为一杯牛奶搭配一样食物，说明选择。",
     "model": "I have milk and bread. I like them together.",
     "clip": 46,
     "pp": [
      61
     ],
     "quiz": [
      "哪个词末尾和 shout 的开头发相同的音？",
      "fish",
      "hat"
     ]
    },
    {
     "name": "早饭铺开门",
     "doit": "写一份三行菜单。家人当顾客，你介绍两种搭配，并听清他最终要哪一种。",
     "model": "We have bread, porridge and milk. What would you like?",
     "clip": 41,
     "pp": [
      55
     ],
     "quiz": [
      "这次要做关于什么的调查？",
      "breakfast",
      "the weather"
     ]
    }
   ]
  },
  {
   "title": "一周早餐采访",
   "en": "A Breakfast Survey",
   "cover": "basket",
   "work": "早餐频率调查",
   "items": [
    {
     "id": "P56",
     "im": "",
     "en": "banana",
     "zh": "香蕉",
     "lines": [
      "I have a ~ for breakfast.",
      "Give the monkey a ~."
     ]
    },
    {
     "id": "P57",
     "im": "",
     "en": "juice",
     "zh": "果汁",
     "lines": [
      "Would you like some ~?",
      "We make ~ with fresh oranges."
     ]
    },
    {
     "id": "P58",
     "im": "",
     "en": "menu",
     "zh": "菜单",
     "lines": [
      "Here is our breakfast ~.",
      "What is on the party ~?"
     ]
    },
    {
     "id": "P59",
     "im": "",
     "en": "twice a week",
     "zh": "每周两次",
     "lines": [
      "I eat eggs ~.",
      "We visit the library ~."
     ]
    }
   ],
   "days": [
    {
     "name": "香蕉出现几次",
     "doit": "画七个小格，自选两天画香蕉。用英语提问，再根据记录回答次数。",
     "model": "How often do you eat a banana? Twice a week.",
     "clip": 71,
     "pp": [
      88
     ],
     "quiz": [
      "哪个单词可以用来列出餐点？",
      "menu",
      "week"
     ]
    },
    {
     "name": "果汁的理由",
     "doit": "听食物们的发言，找出水果给的理由。假装自己是一杯果汁介绍自己。",
     "model": "I am orange juice. I come from oranges.",
     "clip": 45,
     "pp": [
      60,
      61
     ],
     "quiz": [
      "故事里，豆浆说自己能提供什么？",
      "vegetable protein",
      "a toy"
     ]
    },
    {
     "name": "今天换菜单",
     "doit": "做采访者，问同伴喜欢吃什么和原因。如果只有一个人在家，扮演第二个角色。",
     "model": "What is on your menu? I like eggs because they taste good.",
     "clip": 44,
     "pp": [
      58,
      59
     ],
     "quiz": [
      "Shenshen 最喜欢的早餐是什么？",
      "baozi",
      "a sandwich"
     ]
    },
    {
     "name": "别把次数听反了",
     "doit": "给两个人编一张频次表，一人一次、一人两次。看表用英语口头比较。",
     "model": "I eat eggs twice a week. Ben eats them once a week.",
     "clip": 45,
     "pp": [
      60,
      61
     ],
     "quiz": [
      "水果们提到了哪种营养？",
      "vitamins",
      "salt"
     ]
    },
    {
     "name": "我的调查报告",
     "doit": "完成两份真实或模拟采访。汇报同一种食物的两种频率，再说一处相似点。",
     "model": "We both like bread. I eat it twice a week. Mia eats it every day.",
     "clip": 41,
     "pp": [
      62
     ],
     "quiz": [
      "记录每周次数，需要问哪一个问题？",
      "How often do you eat eggs?",
      "What time is it?"
     ]
    }
   ]
  },
  {
   "title": "一句话的勇气",
   "en": "Be Honest",
   "cover": "toys",
   "work": "给朋友的建议",
   "items": [
    {
     "id": "P60",
     "im": "",
     "en": "honest",
     "zh": "诚实的",
     "lines": [
      "She is an ~ child.",
      "Be ~ about what happened."
     ]
    },
    {
     "id": "P61",
     "im": "",
     "en": "tell the truth",
     "zh": "说实话",
     "lines": [
      "I should ~.",
      "When I make a mistake, I ~."
     ]
    },
    {
     "id": "P62",
     "im": "",
     "en": "keep my word",
     "zh": "遵守我的承诺",
     "lines": [
      "I must ~.",
      "I will ~ and arrive on time."
     ]
    },
    {
     "id": "P63",
     "im": "",
     "en": "give it back",
     "zh": "把它归还",
     "lines": [
      "I should ~ to Tom.",
      "Please ~ after the game."
     ]
    }
   ],
   "days": [
    {
     "name": "诚实的小事",
     "doit": "画一个不小心弄坏玩具的场景。先用英语描述发生的事，再说出你希望怎么处理。",
     "model": "I broke the toy. I should be honest.",
     "clip": 48,
     "pp": [
      64
     ],
     "quiz": [
      "哪一句表示说实话？",
      "tell the truth",
      "tell a lie"
     ]
    },
    {
     "name": "把真相说出来",
     "doit": "请家人扮朋友。你先说发生了什么，再道歉，最后提出一个补救办法。",
     "model": "I should tell the truth. I am sorry. I can help you fix it.",
     "clip": 49,
     "pp": [
      65
     ],
     "quiz": [
      "歌里的朋友怎么处理借来的东西？",
      "She gives things back on time.",
      "She keeps them."
     ]
    },
    {
     "name": "承诺什么时候兑现",
     "doit": "你答应周一在图书馆还书。说清日期和地点，再用一句英语提醒自己。",
     "model": "I should keep my word. I will meet you in the library on Monday.",
     "clip": 51,
     "pp": [
      66,
      67
     ],
     "quiz": [
      "Xiaopu 弄坏了什么？",
      "a doll's arm",
      "a toy car"
     ]
    },
    {
     "name": "把东西还回去",
     "doit": "回忆借书的请求，补上归还那一幕。请对方更换借出的物品，再演一次。",
     "model": "May I use your pencil? I will give it back after class.",
     "clip": 50,
     "pp": [
      66
     ],
     "quiz": [
      "lie、right 和 time 的元音相同。选同音词。",
      "kite",
      "fish"
     ]
    },
    {
     "name": "同伴信箱",
     "doit": "给虚构的同学写两条建议，各用一句 should。最后加一句你愿意提供的帮助。",
     "model": "You should tell the truth. I can go with you.",
     "clip": 47,
     "pp": [
      63
     ],
     "quiz": [
      "本单元要为诚实做人写什么？",
      "tips",
      "a weather report"
     ]
    }
   ]
  },
  {
   "title": "空花盆的秘密",
   "en": "The Empty Pot",
   "cover": "farm",
   "work": "故事因果图",
   "items": [
    {
     "id": "P64",
     "im": "",
     "en": "trust",
     "zh": "信任",
     "lines": [
      "We ~ each other.",
      "My friends ~ me because I am honest."
     ]
    },
    {
     "id": "P65",
     "im": "",
     "en": "empty",
     "zh": "空的",
     "lines": [
      "My pot is ~.",
      "The juice bottle is ~."
     ]
    },
    {
     "id": "P66",
     "im": "",
     "en": "seed",
     "zh": "种子",
     "lines": [
      "Plant the ~ in a pot.",
      "Will this ~ grow in the cold?"
     ]
    },
    {
     "id": "P67",
     "im": "",
     "en": "pot",
     "zh": "花盆",
     "lines": [
      "Put a seed in the ~.",
      "We made a flower ~ in the art room."
     ]
    }
   ],
   "days": [
    {
     "name": "信任从哪儿来",
     "doit": "把一周前的采访记录拿出来。假如忘记了答案，怎样做才能让别人信任结果？",
     "model": "I should ask again. We can trust each other.",
     "clip": 72,
     "pp": [
      88,
      89
     ],
     "quiz": [
      "哪一个词形容里面什么都没有？",
      "empty",
      "honest"
     ]
    },
    {
     "name": "没有花也能赢",
     "doit": "把故事画成起因、问题、结果三格。用英语说出花盆里的情况和结局。",
     "model": "His pot is empty. The king chooses the boy.",
     "clip": 52,
     "pp": [
      68,
      69
     ],
     "quiz": [
      "小男孩带给国王的是什么？",
      "an empty pot",
      "a beautiful flower"
     ]
    },
    {
     "name": "种子为什么没长",
     "doit": "找出国王最后说明的原因。先用 because 连接原因，再讲讲男孩做对了什么。",
     "model": "The seed cannot grow because it was boiled. The boy is honest.",
     "clip": 52,
     "pp": [
      68,
      69
     ],
     "quiz": [
      "种子为什么不能长出花？",
      "The seeds were boiled.",
      "The boy never watered them."
     ]
    },
    {
     "name": "假如你是男孩",
     "doit": "面对国王先解释自己做过的努力，再交出花盆。请同伴扮国王追问原因。",
     "model": "I water my pot every day. Nothing grows.",
     "clip": 51,
     "pp": [
      66,
      67
     ],
     "quiz": [
      "妈妈认为什么时候才是合适的时机？",
      "right now",
      "next month"
     ]
    },
    {
     "name": "给故事另写结尾",
     "doit": "用三句英语复述，最后增加一条给自己的诚信提醒。请听众指出最重要的线索。",
     "model": "The boy brings an empty pot. He tells the truth. We should be honest.",
     "clip": 47,
     "pp": [
      70
     ],
     "quiz": [
      "哪句话符合本单元的建议？",
      "We should keep our word.",
      "We should hide the truth."
     ]
    }
   ]
  },
  {
   "title": "时钟实验室",
   "en": "What Time Is It",
   "cover": "desk",
   "work": "我的纸钟",
   "items": [
    {
     "id": "P68",
     "im": "",
     "en": "time",
     "zh": "时间",
     "lines": [
      "What ~ is it?",
      "It is ~ for breakfast."
     ]
    },
    {
     "id": "P69",
     "im": "",
     "en": "hour hand",
     "zh": "时针",
     "lines": [
      "The short hand is the ~.",
      "At three the ~ points to three."
     ]
    },
    {
     "id": "P70",
     "im": "",
     "en": "minute hand",
     "zh": "分针",
     "lines": [
      "The long hand is the ~.",
      "At noon the ~ points to twelve."
     ]
    },
    {
     "id": "P71",
     "im": "",
     "en": "seven o'clock",
     "zh": "七点整",
     "lines": [
      "We have breakfast at ~.",
      "The party starts at ~."
     ]
    }
   ],
   "days": [
    {
     "name": "几点集合",
     "doit": "画一张集合通知，写两个不同的时间。用英语问答，判断谁会先到礼堂。",
     "model": "What time is it? It is seven.",
     "clip": 54,
     "pp": [
      72
     ],
     "quiz": [
      "什么是钟面上的长针？",
      "minute hand",
      "hour hand"
     ]
    },
    {
     "name": "短针的秘密",
     "doit": "画一个整点钟面。请家人只看短针猜几点，换一个整点再试。",
     "model": "The hour hand points to seven.",
     "clip": 55,
     "pp": [
      73
     ],
     "quiz": [
      "歌谣中几点吃午饭？",
      "half past eleven",
      "seven o'clock"
     ]
    },
    {
     "name": "长针走一圈",
     "doit": "把长针从十二拨到六，观察短针的位置。请同伴说这是整点还是半点。",
     "model": "The minute hand points to six. It is half past seven.",
     "clip": 56,
     "pp": [
      74,
      75
     ],
     "quiz": [
      "原声里上海晚上七点时，英国是几点？",
      "eleven in the morning",
      "eight in the morning"
     ]
    },
    {
     "name": "七点钟做什么",
     "doit": "回想早餐调查，把频率和每天的时间放进两句话里，注意问题不同。",
     "model": "I have breakfast at seven o'clock. I drink milk twice a week.",
     "clip": 58,
     "pp": [
      77
     ],
     "quiz": [
      "哪个词和 question 的开头发音相同？",
      "queen",
      "she"
     ]
    },
    {
     "name": "纸钟出题人",
     "doit": "出三道读钟题。你拨针，同伴说时间，再把其中一题变成图书馆的见面通知。",
     "model": "Let us meet in the library at seven o'clock.",
     "clip": 53,
     "pp": [
      71
     ],
     "quiz": [
      "本单元会设计什么？",
      "a board game",
      "a poem"
     ]
    }
   ]
  },
  {
   "title": "跨城打电话",
   "en": "A Call Across Cities",
   "cover": "coast",
   "work": "跨城时间游戏",
   "items": [
    {
     "id": "P72",
     "im": "",
     "en": "half past eleven",
     "zh": "十一点半",
     "lines": [
      "It is ~ now.",
      "Meet me at the bridge at ~."
     ]
    },
    {
     "id": "P73",
     "im": "",
     "en": "ten to four",
     "zh": "三点五十分",
     "lines": [
      "School ends at ~.",
      "The bus leaves at ~."
     ]
    },
    {
     "id": "P74",
     "im": "",
     "en": "evening",
     "zh": "傍晚",
     "lines": [
      "We read in the ~.",
      "Is it morning or ~ there?"
     ]
    },
    {
     "id": "P75",
     "im": "",
     "en": "night",
     "zh": "夜晚",
     "lines": [
      "The moon shines at ~.",
      "It may rain at ~."
     ]
    }
   ],
   "days": [
    {
     "name": "十一点半",
     "doit": "画出十一点半，再把时间向后推三十分钟。用英语说出前后两个时间。",
     "model": "It is half past eleven. Thirty minutes later it is twelve.",
     "clip": 73,
     "pp": [
      89
     ],
     "quiz": [
      "哪个说法表示三点五十分？",
      "ten to four",
      "ten past four"
     ]
    },
    {
     "name": "还差十分钟",
     "doit": "把分针放到十，时针放在接近四的位置。先说离四点还有多久，再说现在几点。",
     "model": "It is ten to four. We have ten minutes.",
     "clip": 57,
     "pp": [
      76,
      77
     ],
     "quiz": [
      "独白里反复说的 I 是谁？",
      "time",
      "the moon"
     ]
    },
    {
     "name": "同一刻的两座城",
     "doit": "依据课文跨年通话，画上海和英国的两个钟。说清两个人此时分别在做什么。",
     "model": "It is evening in Shanghai. Lily is getting ready for a party.",
     "clip": 56,
     "pp": [
      74,
      75
     ],
     "quiz": [
      "录音中的 Lily 在等什么？",
      "a New Year party",
      "a school project"
     ]
    },
    {
     "name": "夜晚也会不同",
     "doit": "假装时间在说话。用日夜或四季举一个对比例子，再说现在你最想做什么。",
     "model": "It can be night here and day there. I want to read now.",
     "clip": 57,
     "pp": [
      76,
      77
     ],
     "quiz": [
      "原声说 I am then and ...，最后一个词是什么？",
      "now",
      "yesterday"
     ]
    },
    {
     "name": "我来设计棋盘",
     "doit": "画四格棋盘，每格一个时间和任务。请家人任选一格，你说时间并约定一件事。",
     "model": "It is ten to four. Let us meet on the sports field.",
     "clip": 53,
     "pp": [
      78
     ],
     "quiz": [
      "读钟游戏最常问哪一句？",
      "What time is it?",
      "How often do you play?"
     ]
    }
   ]
  },
  {
   "title": "今天适合出门吗",
   "en": "Weather Watch",
   "cover": "sports",
   "work": "天气与活动配对",
   "items": [
    {
     "id": "P76",
     "im": "",
     "en": "sunny",
     "zh": "晴朗的",
     "lines": [
      "It is ~ in Shanghai.",
      "Let us go to the park on a ~ day."
     ]
    },
    {
     "id": "P77",
     "im": "",
     "en": "rainy",
     "zh": "下雨的",
     "lines": [
      "Take an umbrella. It is ~.",
      "The sports field is wet on ~ days."
     ]
    },
    {
     "id": "P78",
     "im": "",
     "en": "cloudy",
     "zh": "多云的",
     "lines": [
      "It is ~ this morning.",
      "The sky looks ~ over the river."
     ]
    },
    {
     "id": "P79",
     "im": "",
     "en": "windy",
     "zh": "有风的",
     "lines": [
      "It is ~ outside.",
      "It is too ~ for our boat trip."
     ]
    }
   ],
   "days": [
    {
     "name": "晴天的计划",
     "doit": "为假想的晴天选一个校园活动。写下时间、地点，录播式口头通知家人。",
     "model": "It is sunny. Let us play on the sports field at three.",
     "clip": 60,
     "pp": [
      80
     ],
     "quiz": [
      "哪一个词表示有风？",
      "windy",
      "cloudy"
     ]
    },
    {
     "name": "下雨临时改约",
     "doit": "用下雨的理由把室外活动改到室内。请同伴重复新的时间和地点。",
     "model": "It is rainy. Let us meet in the hall at four.",
     "clip": 61,
     "pp": [
      81
     ],
     "quiz": [
      "歌中的弟弟或哥哥喜欢做什么？",
      "fly a kite",
      "paint clouds"
     ]
    },
    {
     "name": "云后面的城市",
     "doit": "听两座城市的天气，写下各自温度。另编一个多云的城市，明确说它是想象的。",
     "model": "It is cloudy in my town. It is twelve degrees.",
     "clip": 62,
     "pp": [
      82,
      83
     ],
     "quiz": [
      "课文里的上海当天天气如何？",
      "cold and rainy",
      "hot and sunny"
     ]
    },
    {
     "name": "风大怎么办",
     "doit": "从放风筝和读书中挑一项，说说理由。再找出 weather 和 today 哪个音节读得重。",
     "model": "It is windy. I can fly a kite in the park.",
     "clip": 63,
     "pp": [
      82
     ],
     "quiz": [
      "听重音，哪一个词的重音在后面？",
      "today",
      "weather"
     ]
    },
    {
     "name": "出门小参谋",
     "doit": "给同伴两个不同天气的活动方案。必须带一个具体时刻和一个熟悉的地点。",
     "model": "On sunny days we play outside. On rainy days we meet in the library.",
     "clip": 59,
     "pp": [
      79
     ],
     "quiz": [
      "最后要完成什么？",
      "a weather report",
      "an animal profile"
     ]
    }
   ]
  },
  {
   "title": "两城天气直播",
   "en": "My Weather Report",
   "cover": "camp",
   "work": "学期英语直播",
   "items": [
    {
     "id": "P80",
     "im": "",
     "en": "snowy",
     "zh": "下雪的",
     "lines": [
      "It is cold and ~.",
      "We make a snowman on a ~ day."
     ]
    },
    {
     "id": "P81",
     "im": "",
     "en": "weather",
     "zh": "天气",
     "lines": [
      "How is the ~ today?",
      "The ~ is different in the two cities."
     ]
    },
    {
     "id": "P82",
     "im": "",
     "en": "weather report",
     "zh": "天气预报",
     "lines": [
      "Here is my ~.",
      "Listen to the ~ before the trip."
     ]
    },
    {
     "id": "P83",
     "im": "",
     "en": "degree",
     "zh": "度（温度单位）",
     "lines": [
      "It is one ~ today.",
      "It is one ~ warmer now."
     ]
    }
   ],
   "days": [
    {
     "name": "雪天穿什么",
     "doit": "给要去雪地的朋友提一条建议，联系北极熊保暖的本领，说出一个理由。",
     "model": "It is snowy. Take a warm coat.",
     "clip": 74,
     "pp": [
      89
     ],
     "quiz": [
      "哪个词用在温度数字后？",
      "degree",
      "cloudy"
     ]
    },
    {
     "name": "动物预报员",
     "doit": "按课文故事找出下雨前的两条线索，解释小羊最后为什么加快脚步。",
     "model": "The weather is changing. The lamb goes home before the rain.",
     "clip": 64,
     "pp": [
      84,
      85
     ],
     "quiz": [
      "乌龟让小羊带上什么？",
      "an umbrella",
      "a notebook"
     ]
    },
    {
     "name": "核对两地播报",
     "doit": "按地点、天气、温度写两行记录。只看记录重播上海和奥克兰的课文天气。",
     "model": "Here is my weather report. It is cold and rainy in Shanghai.",
     "clip": 62,
     "pp": [
      82,
      83
     ],
     "quiz": [
      "原声里的奥克兰气温是多少？",
      "23 degrees",
      "5 degrees"
     ]
    },
    {
     "name": "一度和多度",
     "doit": "给两座虚构城市分别标 1 度和 15 度，练习单复数。再补上适合的一种活动。",
     "model": "It is one degree here. It is fifteen degrees there.",
     "clip": 64,
     "pp": [
      84,
      85
     ],
     "quiz": [
      "故事里，蜻蜓在下雨前怎样飞？",
      "They fly low.",
      "They fly high."
     ]
    },
    {
     "name": "学期英语直播",
     "doit": "做一段两城播报，带天气和温度，再用过去学过的时间、地点与食物约朋友见面。请家人临时改一次天气，马上换方案。",
     "model": "It is rainy in Shanghai. It is five degrees. It is sunny in Auckland. It is thirty-four degrees. Meet me in the hall at four. I will bring some bread.",
     "clip": 59,
     "pp": [
      86
     ],
     "quiz": [
      "双城播报要让听众知道什么？",
      "the weather in both cities",
      "the price of a ticket"
     ]
    }
   ]
  }
 ]
};

