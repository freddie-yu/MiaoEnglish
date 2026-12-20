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
 const data=fs.readFileSync(target);res.writeHead(200,{...headers,'Content-Type':types[path.extname(target)]||'text/plain','Content-Length':data.length});res.end(data)
}
async function start(){
 const executablePath=process.env.CHROME_PATH||(process.platform==='win32'?'C:/Program Files/Google/Chrome/Application/chrome.exe':process.platform==='darwin'?'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome':cp.execFileSync('which',['google-chrome'],{encoding:'utf8'}).trim());
 const s=http.createServer(server);await new Promise(resolve=>s.listen(0,'127.0.0.1',resolve));
 const url=process.env.BASE_URL||'http://127.0.0.1:'+s.address().port+'/';
 let b;
 try{
   b=await chromium.launch({executablePath,headless:true,args:['--disable-webgl'],...(process.env.TEST_PROXY?{proxy:{server:process.env.TEST_PROXY}}:{})});
   const errors=[];
   for(const [width,height] of [[390,844],[1366,768]]){
    const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'});
    p.setDefaultTimeout(process.env.BASE_URL?45000:20000);p.on('pageerror',e=>errors.push(e.message));
    p.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url().slice(0,100)}`)});
    p.on('console',m=>{if(m.type()==='error'&&m.text().includes('Security Policy'))errors.push(m.text().slice(0,120))});
    const click=(act,k='')=>p.locator(`[data-act="${act}"]${k?`[data-key="${k}"]`:''}:visible`).first().click();
    await p.goto(url,{waitUntil:'load'});
    await p.waitForSelector('.term-home');
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&[...document.images].every(x=>x.naturalWidth>0)));
    await click('t-begin');await click('t-next');await click('t-pause');await click('t-leave');await p.reload();
    await click('t-begin');assert(await p.evaluate(()=>Journey.data().runs[0].pos===1));
    await click('t-pause');await click('t-leave');await click('route','primary');await click('t-begin');await click('t-next');await click('t-next');
    await p.waitForFunction(()=>document.querySelector('#album')?.duration>0);
    assert(await p.evaluate(()=>document.querySelector('#album').src.includes('tb1.mp3')));
    await click('t-choose','1');await click('t-next');await click('t-pause');await click('t-leave');
    await click('t-adult');await click('t-panel','teach');await p.selectOption('#pick-week','20');await p.selectOption('#pick-day','4');
    assert(await p.evaluate(()=>Journey.current()===0&&document.body.innerText.includes('学期英语直播')));
    await click('t-previewNow');
    await p.waitForFunction(()=>document.querySelector('.prepare-audio audio')?.src.includes('tb'));
    await click('t-pages');await p.waitForFunction(()=>document.querySelector('.reader-pane img')?.naturalWidth>0);
    await p.keyboard.press('Escape');
    await click('st-map','0');await click('st-day','0');
    assert(await p.locator('[data-act="st-say"]').isDisabled());
    await click('st-hear');await p.waitForFunction(()=>!document.querySelector('[data-act="st-say"]').disabled)
    await p.locator('.st-sentence .st-hit').first().click();await p.locator('#dialog-title').waitFor();
    await click('st-close');await click('st-say');await p.waitForTimeout(2500);await click('st-confirm')
    await p.locator('[data-act="st-chunk"]').first().waitFor();
    assert(await p.evaluate(()=>Object.keys(state.studio.lines).length===0));
    for(const word of ['Miss Li asked','the class to','work on a','project in groups']){
      await p.locator('[data-act="st-chunk"]').filter({hasText:word}).click()
    }
    assert(await p.evaluate(()=>Object.keys(state.studio.lines).length===1));
    await click('st-map');await click('st-single','0');await p.keyboard.type('xclassroom')
    assert(await p.evaluate(()=>!state.studio.mem[0].spell&&state.studio.mem[0].assisted));
    await click('st-nextSpell');await p.keyboard.type('classroom');
    assert(await p.evaluate(()=>!!state.studio.mem[0].spell&&state.studio.mem[0].recovered));
    await click('st-map');await click('st-use');await click('st-choice','0');
    assert(await p.evaluate(()=>!!state.studio.mem[0].use));
    await click('t-shelf');await p.selectOption('#term-select','10');await click('t-word');await click('t-single');await p.keyboard.type('neighbourhood');
    await p.locator('[data-act=typed-next]').waitFor();await click('typed-next');await p.locator('.term-reward').waitFor();
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));await p.close();
    console.log('Browser OK',width,height)
   }
   assert.deepEqual(errors,[])
 }finally{await b?.close();s.closeAllConnections();s.close()}
}
start().catch(e=>{console.error(e);process.exitCode=1})

