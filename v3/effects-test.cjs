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
      await page.evaluate(()=>localStorage.setItem('transmute.v1',JSON.stringify({
        u:10,b:Object.fromEntries(Array.from({length:9},(_,i)=>[i,{t:10,c:3}]))
      })));
      await page.reload();
      await page.click('#play');
      for(const width of [320,360,390]){
        await page.setViewportSize({width,height:700});
        const fits=await page.evaluate(()=>{
          const cal=document.querySelector('#bCal');
          cal.hidden=false;
          const r=cal.getBoundingClientRect();
          cal.hidden=true;
          return r.right<=innerWidth&&r.height>=44
        });
        assert(fits,'Controls at '+width)
      }
      for(const mat of ['glass','cork','ember','steel']){
        await page.evaluate(mat=>{
          __tm.startLevel(49);
          const pad=__tm.L.pads.find(p=>p.m===mat);
          Object.assign(__tm.ball,{x:pad.x,y:pad.y,mat:mat==='steel'?'glass':'steel'})
        },mat);
        await page.waitForFunction(m=>__tm.L.shift?.mat===m,mat);
        await page.waitForTimeout(180);
      }
      await page.evaluate(()=>{
        __tm.startLevel(9);
        __tm.L.coins.forEach(c=>Object.assign(c,__tm.ball))
      });
      await page.waitForFunction(()=>document.querySelector('#hCoin').textContent==='3/3');
      await page.evaluate(()=>Object.assign(__tm.ball,__tm.L.goal));
      await page.waitForSelector('#chapterRecap:not([hidden])');
      assert.match(await page.innerText('#chapterRecap'),/30 \/ 30 stars.*30\/30 coins.*10\/10 time stars/s);
      assert.match(await page.innerText('#chapterRecap'),/timber/);
      assert.match(await page.innerText('#gateResult'),/Foundry unlocked/);
      await page.waitForTimeout(1100);
      if(process.env.SHOTS)await page.screenshot({path:'../../recap47-'+fallback+'.png'});
      await page.reload();
      await page.click('#prefs');await page.check('#lowFX');await page.click('#back');
      await page.reload();await page.click('#prefs');assert(await page.isChecked('#lowFX'));
      await page.click('#back');await page.click('#play');
      await page.evaluate(()=>__tm.startLevel(49));
      await page.waitForTimeout(500);
      assert(await page.evaluate(()=>document.querySelector('#cv').width<=Math.ceil(document.querySelector('#cv').getBoundingClientRect().width*1.25)+1));
      if(process.env.SHOTS)await page.screenshot({path:'../../board47-'+fallback+'.png'});
      assert.deepEqual(errors,[]);
      console.log('Chapter mastery, narrow HUD and reduced effects passed',fallback?'2D':'3D');
      await page.close()
    }
  }finally{await browser.close()}
})()
