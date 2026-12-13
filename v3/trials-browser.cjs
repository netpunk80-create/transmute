// Run with Node and Playwright from the v3 directory.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    args: ['--enable-unsafe-swiftshader']
  });
  try {
    for (const fallback of [true, false]) {
      const page = await browser.newPage({viewport:{width:375,height:720}});
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.route('https://game.test/**', route => {
        const name = new URL(route.request().url()).pathname.slice(1);
        if (fallback && name === 'three.min.js') return route.abort();
        return route.fulfill({path:name || 'index.html'});
      });
      await page.goto('https://game.test/?debug');
      page.setDefaultTimeout(8500);

      const click=id=>page.click('#'+id);
      const read=()=>page.evaluate(()=>JSON.parse(localStorage['transmute.v1']));
      const shot=name=>process.env.SHOTS?page.screenshot({path:'../../'+name+'48-'+fallback+'.png'}):null;
      await shot('cover');await click('journalBtn');
      assert.equal(await page.locator('#trialList button:disabled').count(),5);
      await click('journalHome');
      await page.evaluate(()=>localStorage.setItem('transmute.v1',JSON.stringify({
        u:20,path:4,challenge:2,m:true,hardcore:true,b:Object.fromEntries(Array.from({length:50},(_,i)=>[i,{t:10,c:3}]))
      })));
      await page.reload();
      await click('journalBtn');
      for(let n=0;n<5;n++){
        await page.locator('#trialList button').nth(n).click();
        await page.evaluate(()=>Object.assign(__tm.ball,{x:__tm.L.seal.x,y:__tm.L.seal.y}));
        await page.waitForFunction(()=>__tm.L.seal===null);
        await click('bMenu');await click('quit');await click('homeBtn');await click('journalBtn')
      }
      assert.equal((await read()).trials.found,31);
      await shot('journal');await click('fieldTab');await shot('notes');await click('trialTab');
      for(let n=0;n<5;n++){
        await page.locator('#trialList button').nth(n).click();
        await page.waitForFunction(n=>__tm.L.trial?.n===n,n);
        if(n===4){await page.waitForTimeout(500);await shot('engine')}
        await page.evaluate(()=>Object.assign(__tm.ball,__tm.L.goal));
        await page.waitForTimeout(150);
        assert.equal(await page.evaluate(()=>__tm.mode),'play');
        const keys=await page.evaluate(()=>__tm.L.trial.devices.map(d=>d.k).filter(k=>'QAHJ'.includes(k)));
        for(const k of keys){
          await page.evaluate(k=>{
            const p=__tm.L.trial.devices.find(p=>p.k===k);
            Object.assign(__tm.ball,{x:p.x,y:p.y,mat:({Q:'glass',A:'steel',H:'ember',J:'steel'})[k],vx:0,vy:0})
          },k);
          await page.waitForFunction(k=>__tm.L.trial.active[k],k)
        }
        await page.evaluate(()=>{__tm.L.coins.forEach(c=>Object.assign(c,__tm.L.goal));Object.assign(__tm.ball,__tm.L.goal,{vx:0,vy:0})});
        await page.waitForSelector('#win.on');
        assert.equal(await page.innerText('#bLv'),'Journal');
        await click('bLv')
      }
      const v=await read();
      assert.equal(v.path,4);assert.equal(v.challenge,2);assert.equal(Object.keys(v.extended).length,30);
      assert.equal(Object.keys(v.b).length,20);assert.equal(Object.keys(v.hardStars).length,0);
      assert.equal(Object.values(v.trials.results).reduce((a,b)=>a+b.c,0),15);
      await click('journalHome');await click('trophies');
      assert.equal(await page.locator('#medals li').count(),30);
      assert.equal(await page.locator('#medals li.earned:nth-last-child(-n+7)').count(),7);
      await click('closeCabinet');await click('prefs');await page.selectOption('#finish','10');
      const dl=page.waitForEvent('download');await click('backup');
      const path=await (await dl).path();
      await click('back');await click('levels');await click('bReset');await click('bReset');assert.equal((await read()).trials.found,0);
      await click('homeBtn');await click('prefs');
      page.on('dialog',d=>d.accept());
      await Promise.all([page.waitForEvent('load'),page.setInputFiles('#file',{name:'test.json',mimeType:'application/json',buffer:require('fs').readFileSync(path)})]);
      assert.deepEqual((await read()).trials,v.trials);assert.equal((await read()).finish,10);
      await click('journalBtn');await page.locator('#trialList button').first().click();
      await click('bMenu');await click('quit');await page.waitForSelector('#journal.on');
      assert.deepEqual(errors,[]);
      console.log('Discoveries, rewards, medals, save isolation, reset and restore passed',fallback?'2D':'3D');
      await page.close()
    }
  }finally{await browser.close()}
})()
