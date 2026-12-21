'use strict';
const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),cp=require('node:child_process');
const root=path.resolve(__dirname,'../dist');
const headers=Object.fromEntries(require('../vercel.json').headers[0].headers.map(h=>[h.key,h.value]));
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.svg':'image/svg+xml','.wav':'audio/wav','.mp3':'audio/mpeg','.woff2':'font/woff2'};
function server(req,res){
 const name=new URL(req.url,'http://localhost/').pathname;
 const target=path.resolve(root,name==='/'?'index.html':'.'+name);
 if(!target.startsWith(root+path.sep)||!fs.existsSync(target)||!fs.statSync(target).isFile()){res.writeHead(404);return res.end()}
 const data=fs.readFileSync(target),range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
 const begin=range?Number(range[1]):0,end=range&&range[2]?Math.min(Number(range[2]),data.length-1):data.length-1;
 if(begin>end||begin>=data.length){res.writeHead(416,{'Content-Range':'bytes */'+data.length});res.end();return}
 res.writeHead(range?206:200,{...headers,'Accept-Ranges':'bytes',...(range?{'Content-Range':'bytes '+begin+'-'+end+'/'+data.length}:{}),'Content-Type':types[path.extname(target)]||'text/plain','Content-Length':end-begin+1});
 res.end(req.method==='HEAD'?undefined:data.subarray(begin,end+1))
}
async function start(){
 const executablePath=process.env.CHROME_PATH||(process.platform==='win32'?'C:/Program Files/Google/Chrome/Application/chrome.exe':process.platform==='darwin'?'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome':cp.execFileSync('which',['google-chrome'],{encoding:'utf8'}).trim());
 const s=http.createServer(server);await new Promise(resolve=>s.listen(0,'127.0.0.1',resolve));
 const url=process.env.BASE_URL||'http://127.0.0.1:'+s.address().port+'/';
 let b;
 try{
   b=await chromium.launch({executablePath,headless:true,args:['--disable-webgl','--mute-audio'],...(process.env.TEST_PROXY?{proxy:{server:process.env.TEST_PROXY}}:{})});
   const errors=[];
   for(const [width,height] of [[390,844],[1366,768]]){
    const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'});
    p.setDefaultTimeout(process.env.BASE_URL?45000:20000);p.on('pageerror',e=>errors.push(e.message));
    p.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url().slice(0,100)}`)});
    p.on('console',m=>{if(m.type()==='error'&&m.text().includes('Security Policy'))errors.push(m.text().slice(0,120))});
    const button=(act,k)=>p.locator(`[data-act="${act}"]${k==null?'':`[data-key="${k}"]`}:visible`).first()
    const click=(act,k)=>button(act,k).click()
    const fits=async label=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label+' overflows '+width)
    const readNext=async()=>{
      await p.waitForFunction(()=>document.querySelector('[data-act="t-next"]')?.getAttribute('aria-disabled')==='false')
      await click('t-next')
    }
    await p.goto(url,{waitUntil:'load'})
    await p.waitForSelector('.term-home')
    await fits('home')
    assert(await p.evaluate(()=>[...document.images].every(x=>x.naturalWidth>0)))
    await click('settings');await click('toggle','auto');await click('close')
    await click('t-begin')
    assert(await button('t-next').isDisabled())
    await button('t-next').click({force:true})
    assert.equal(await p.evaluate(()=>Lesson.session().pos),0)
    await readNext();await click('t-previous');assert.equal(await p.evaluate(()=>Lesson.session().pos),0)
    await click('t-next');await p.goBack();assert.equal(await p.evaluate(()=>Lesson.session().pos),0)
    await click('t-next');await click('t-pause');await click('t-leave');await p.reload()
    await click('t-begin');assert.equal(await p.evaluate(()=>Journey.data().runs[0].pos),1)
    await click('t-pause');await click('t-leave');await click('profiles');await click('route','primary')
    await click('t-begin');await readNext();await readNext()
    await p.waitForFunction(()=>document.querySelector('#album')?.duration>0)
    assert(await p.evaluate(()=>document.querySelector('#album').src.includes('tb1.mp3')))
    await fits('track')
    await p.evaluate(()=>{const a=document.querySelector('#album');a.pause();a.currentTime=a.duration-.4})
    await button('t-gapListen').waitFor()
    assert.equal(await p.evaluate(()=>!!Lesson.session().tasks[2].heard),false)
    assert.equal(await p.locator('[data-act="t-choose"]').count(),3)
    assert.equal(await p.locator('.word-options button').filter({hasText:'red crayon'}).count(),3)
    // Accelerate the test media clock, but still require the entire played range.
    await p.evaluate(()=>document.querySelector('#album').playbackRate=8)
    await click('t-gapListen')
    await p.waitForFunction(()=>Lesson.session().tasks[2].heard,null,{timeout:45000})
    await click('t-choose',3);assert.equal(await p.locator('.answer-bar.guided').count(),1)
    await click('t-choose',1);await click('t-next');await click('t-previous')
    assert(await p.evaluate(()=>Lesson.session().tasks[2].help&&!Lesson.session().track.ok))
    await click('t-next');await click('t-pause');await click('t-leave')
    await click('t-adult');await fits('home practice')
    assert((await p.locator('.adult-script').innerText()).includes('forgot your book'))
    await click('t-panel','teach');await p.selectOption('#pick-week','20');await p.selectOption('#pick-day','4')
    assert(await p.evaluate(()=>Journey.current()===0&&document.body.innerText.includes('学期英语直播')))
    await click('t-previewNow')
    await p.waitForFunction(()=>document.querySelector('.prepare-audio audio')?.src.includes('tb'))
    await click('t-pages');await p.waitForFunction(()=>document.querySelector('.reader-pane img')?.naturalWidth>0)
    await p.keyboard.press('Escape');await click('home')
    await click('st-map',0);await click('st-day',0)
    await fits('read')
    assert(await button('st-say').isDisabled())
    await click('st-hear');await p.waitForFunction(()=>!document.querySelector('[data-act="st-say"]').disabled)
    await click('st-card',142);await p.locator('#dialog-title').waitFor()
    await click('st-testCard');await click('st-guess',142);await click('st-turnCard');await click('close')
    assert.equal(await p.evaluate(()=>document.activeElement.textContent),'in groups')
    await click('st-say');await p.waitForTimeout(2630);await click('st-confirm')
    await button('st-chunk').waitFor()
    assert.equal(await p.locator('[data-act="st-chunk"]').count(),5)
    const chunk=word=>p.getByRole('button',{name:word,exact:true}).click()
    await chunk('work on an');assert.equal(await p.locator('.st-assembly b').count(),0)
    await chunk('Miss Li asked');await click('st-returnDay');await p.reload();await click('st-resume')
    assert.equal(await p.locator('.st-assembly b').count(),1)
    for(const word of ['the class to','work on a','project in groups'])await chunk(word)
    assert.equal(await p.evaluate(()=>Object.keys(state.studio.lines).length),1)
    await click('st-nextCue');await click('st-back')
    assert(await p.locator('.st-rewind').isVisible())
    await click('st-forward');await click('st-returnDay')
    await click('st-words');await click('st-single',0);await p.keyboard.type('cla')
    await fits('typing');assert.equal(await p.locator('#st-phonemes .bit').count(),3)
    assert.equal(await p.locator('.st-keys>div').count(),3)
    await click('settings');await click('toggle','wideKeys');await click('close')
    assert.deepEqual(await p.locator('.st-key').allTextContents(),[...'abcdefghijklmnopqrstuvwxyz'])
    assert.equal(await p.locator('.st-cell.full').count(),3)
    if(width===390){
      await p.setViewportSize({width:320,height:700});await fits('alphabet keyboard')
      assert((await button('st-key','c').boundingBox()).width>=44)
      await p.setViewportSize({width,height})
    }
    await click('st-returnDay');await p.reload();await click('st-resume')
    assert.equal(await p.locator('.st-cell.full').count(),3)
    assert.equal(await p.locator('.st-keys>div').count(),5)
    await click('st-key','x');await p.keyboard.type('ssroom')
    assert(await p.evaluate(()=>!state.studio.mem[0].spell&&state.studio.mem[0].assisted))
    await click('st-nextSpell');await click('st-back');await click('st-forward')
    await p.keyboard.type('classroom')
    assert(await p.evaluate(()=>!!state.studio.mem[0].spell&&state.studio.mem[0].recovered))
    assert((await p.locator('#st-good-count').innerText()).includes('1 / 1'))
    await click('st-nextSpell')
    assert.equal(await p.locator('[data-act="st-postcard"]').count(),1)
    assert((await p.locator('#st-postcard').innerText()).includes('classrooms'))
    await click('st-back');assert(await p.locator('.st-rewind').isVisible());await click('st-forward')
    await click('st-returnDay');await click('st-map',0);await click('st-use');await click('st-choice',0)
    assert(await p.evaluate(()=>!!state.studio.mem[0].use))
    await click('st-nextQ');await click('st-choice',2)
    assert(await p.locator('.st-coach').isVisible())
    assert.equal(await p.locator('.st-choice.right').count(),0)
    await click('st-clue');await click('st-choice',0)
    assert(await p.evaluate(()=>state.studio.mem[1].usageMiss&&!state.studio.mem[1].use))
    await click('st-nextQ');await click('st-choice',0);await click('st-nextQ')
    await click('st-choice',0)
    assert(await p.evaluate(()=>!state.studio.mem[1].usageMiss&&!!state.studio.mem[1].use))
    assert.match(await p.locator('.st-quiz h2').innerText(),/Books on the shelf/)
    await click('play','shoreLine1');await fits('usage retest')
    await click('st-returnDay');await click('sh-open')
    await fits('island');await click('sh-begin',0)
    await p.waitForFunction(()=>Shore.db().trips[0].tasks[0].heard)
    await p.locator('#sh-body [data-act="sh-pick"][data-key="0"]').click()
    await click('sh-next')
    await click('sh-pick',2)
    assert.match(await p.locator('.sh-hint').innerText(),/几间教室/)
    await click('sh-hint')
    assert.match(await p.locator('.sh-hint').innerText(),/are/)
    await click('sh-pick',0);await click('sh-next');await click('sh-back')
    assert(await p.evaluate(()=>Shore.db().mem[0].weak&&Shore.db().mem[0].attempts===1&&!Shore.db().seals[0]))
    await click('sh-pause');await click('sh-home');await click('chart');await fits('growth')
    await click('t-shelf');await p.selectOption('#term-select','10');await click('t-word');await click('t-single')
    assert.equal(await p.locator('.keyboard .type-key').count(),26)
    await click('type','n');await p.keyboard.type('eighbourhood')
    await button('typed-next').waitFor();await click('typed-next');await p.locator('.term-reward').waitFor()
    await fits('result');await click('return')
    const logged=await p.evaluate(()=>Journey.data().log.length)
    await click('typed-next')
    assert.equal(await p.evaluate(()=>Journey.data().log.length),logged)
    await click('t-leave');await click('t-adult')
    const download=p.waitForEvent('download')
    await click('t-export')
    const csv=fs.readFileSync(await (await download).path(),'utf8')
    assert(csv.includes('小岛应用')&&csv.includes('classrooms')&&csv.includes('neighbourhood'))
    await click('home')
    if(width===390){
      // Time is isolated to this Playwright tab. Same-day repetition cannot
      // establish delayed recall, and hearing a hint invalidates only its skill.
      const day=86400000,start=Date.now()
      const at=n=>p.clock.setFixedTime(new Date(start+n*day))
      const stateOfWord=()=>p.evaluate(()=>state.studio.mem[3])
      const use=async()=>{
        await click('st-singleUse',3)
        const question=await p.locator('.st-quiz h2').innerText()
        await click('st-choice',0);await click('st-nextQ');await click('st-map',0)
        return question
      }
      const spell=async()=>{
        await click('st-single',3);await p.keyboard.type('hall')
        await click('st-nextSpell');await click('st-map',0)
      }
      await at(0);await click('st-map',0)
      const first=await use();await spell()
      await at(.1);assert.notEqual(await use(),first);await spell()
      const repeat=await stateOfWord()
      assert(!repeat.retained&&!repeat.useRetained)
      assert.equal(repeat.level,1);assert.equal(repeat.useLevel,1)
      for(const n of [1.1,4.1,11.1]){
        await at(n);await use();await spell()
        const m=await stateOfWord()
        assert.equal(!!m.retained,n===11.1);assert.equal(!!m.useRetained,n===11.1)
      }
      const proof=await p.evaluate(()=>Studio.report(1))
      assert(proof.includes('隔了 7 天')&&proof.includes('the school show')&&proof.includes('shoreUse3'))
      await click('home');await click('t-adult')
      await button('play','shoreUse3').waitFor()
      const proofExport=p.waitForEvent('download')
      await click('t-export')
      const evidence=fs.readFileSync(await (await proofExport).path(),'utf8')
      assert(evidence.includes('单元用法隔周换句答对","7","","是"')&&evidence.includes('隔周独立拼对","7"'))
      await click('home');await click('st-map',0)
      await click('st-singleUse',3);await click('st-clue')
      const guided=await stateOfWord()
      assert(guided.usageMiss&&!guided.useRetained&&guided.retained)
      await click('st-returnDay');await click('st-map',0);await click('st-weak')
      assert(await p.locator('.st-quiz').isVisible())
      await click('st-returnDay');await p.clock.setFixedTime(new Date())
    }
    await click('profiles');await click('route','little')
    await click('spell');await button('freeMenu').waitFor()
    await fits('free')
    await click('freeMenu');await click('spellMode','phrase')
    const letters=await p.evaluate(()=>toPrompt(activePuzzle().token).letters)
    await p.keyboard.type(letters.slice(0,2))
    await click('spellPause');await click('home')
    await click('spell');assert.equal(await p.evaluate(()=>activePuzzle().pos),2)
    await p.close()
    console.log('Browser OK',width,height)
   }
   assert.deepEqual(errors,[])
 }finally{await b?.close();s.closeAllConnections();s.close()}
}
start().catch(e=>{console.error(e);process.exitCode=1})

