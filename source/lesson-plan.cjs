const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const tracks=JSON.parse(read('textbook.json'));
const units=['Starter','My school','My classmates','Animals and their homes','Our birthday','Visiting places','It’s autumn!','My healthy breakfast','Be honest','What time is it?','Weather'];
const modules=['term-content','term-reader','term-talk','term-engine'];
const daily=vm.runInNewContext(['studio-data','studio-plan'].map(n=>read('scripts/'+n+'.js')).join('\n')+';({studioPlan,StudioData})')
const suite=vm.runInNewContext(modules.map(n=>read('scripts/'+n+'.js')).join('\n')+`
let route='little',state={};function use(x){route=x;state={}}
function shuffled(a){return a.slice()}function dueTokens(){return []}
;({J:Journey,use,firstSounds,blueBook,listenPairs})`,{});
const {J,use,firstSounds,blueBook,listenPairs}=suite;
const lines=[['路线','学习周','第几天','课程类型','建议总时长（分钟）','教材主题','印刷页码','配套音轨','原声时长（秒）','主题','本周核心表达','任务','听前问题或听力指令','字母和例词或周阅读','本次生活实践','口语示范','周作品','跨周复用建议','四上逐句跟读（原声版）','Words to use · 先用再拼','篇后理解']];
const links={
 little:['把早餐摆出来，听到请求再递给对方。','把早餐店的牛奶送给动物。','给小狗找球，给小猫找玩具车。','给苹果和风筝重新配色。','把水果摊的货送给喜欢它的动物。','分一分书包里的文具和水果。','把早饭分给农场动物，用纸片假装喂食。','从早餐店选饮料，装进野餐包。','带着小鸭或水杯去海边找贝壳。','把海边捡的贝壳放进帐篷。','把颜色和水果连起来报给摊主。','从一种物品变到多件，画完再交换。','给动物安排动作，带着球比赛。','把文具和玩具放到四个不同位置。','从递牛奶过渡到完整点单，试一次纠错。','用旧颜色说喜好，再问另一位顾客。','把去公园和露营的装备配给不同天气。','让动物遇到问题，拿旧食物和玩具帮它。','把书包、杯子和球还给正确的人。','带着帽子坐车或乘船，讲讲途中找到什么。','演小鸭回家，穿插食物、物品、地点和星星。'],
 primary:['借物和求助后，听同伴的答复再做动作。','把课堂用语带进校园地图，改一次集合地点。','换到电脑房或美术室，说明原因。','举一件在校园里帮人的事来夸同学。','听频率和地点猜人物，追问证据。','用同学介绍里的形容词描述动物的一家。','把校园竹子与熊猫的食物联系起来。','翻出校园地图，在邀请函中写集合地。','把邀请函和家庭习俗合在一起。','用校园地图的画法，换成家门口的街区。','拿两个街区比较，指出能买到面包的地方。','把公园、农场和动物连成秋日观察单。','把刚才的观察写成四行诗。','用生日吃过的面条和蛋改写早餐菜单。','拿猜人时的频率词统计采访结果。','借书遇到问题，结合朋友的性格提出建议。','用故事中的选择解释什么是诚实。','把图书馆约见改成读钟任务。','假设两个城市时间不同，用钟面重排会面。','根据天气修订邀请函，保留时间，换地点。','整合天气、温度、时间、场所与早餐，听众临时改一个条件。']
};
for(const route of ['little','primary']){
 use(route);
 for(let i=0;i<147;i++){
  const {w,j,d,hrs}=J.dateInfo(i),p=J.primary(),r=J.stagePlan(i),t=r.tasks.find(a=>a.kind==='letter'),s=r.tasks.find(a=>a.kind==='sequence'),a=t&&firstSounds[t.number];
  const text=a?a[0].toUpperCase()+' · '+a[1]:p&&j===4?blueBook[w.index][0]:'';
  const target=p&&w.unit&&j<5?daily.studioPlan(w.unit-1,(w.index%2?0:5)+j):null
  const linesForDay=target?daily.StudioData.books[target.b].title+' · 第 '+(target.start+1)+'–'+target.end+' 句':''
  const wordsForDay=target?target.ids.map(id=>daily.StudioData.terms[id].en).join(' / '):''
  lines.push([p?'小学进阶':'幼儿启蒙',w.index+1,j+1,j<5?'主课':'可选实践',hrs,p?(w.unit?'Unit '+w.unit+' · ':'')+units[w.unit]:'',d.pp?.join('、'),d.clip?tracks[d.clip].source.split('/').at(-1):'',d.clip?tracks[d.clip].seconds:'',w.title,w.items.map(v=>v.en).join(' / '),d.name,d.quiz?.[0]||(s?.part!=null?listenPairs[s.part][2]:''),text,d.doit,d.model,w.work,links[route][w.index],linesForDay,wordsForDay,target?.quiz?'4 道原声理解 + 1 道课本精读':''])
 }
}
assert.equal(lines.length,295);assert(lines.every(r=>r.length===21));
const csv=lines.map(r=>r.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n');
fs.writeFileSync(path.join(__dirname,'..','两条路线逐日课表.csv'),'\ufeff'+csv,'utf8');
console.log('Lesson plan exported',lines.length-1);

