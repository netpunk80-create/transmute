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
      await page.evaluate(() => localStorage.setItem('transmute.v1',
        JSON.stringify({u:10,b:{9:{t:28,c:3}}})));
      await page.reload();
      assert.match(await page.innerText('#play'),/11/);
      await page.click('#play');
      for (const i of fallback ? [10] : Array.from({length:20},(_,n)=>n)) {
        const result = await page.evaluate(async i => {
          __tm.startLevel(i);
          await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
          const canvas = document.querySelector('.frame canvas:not(#cv)');
          const gl = canvas?.getContext('webgl2') || canvas?.getContext('webgl');
          return [__tm.mode,gl?.getError() ?? -1,__tm.L.coins.length];
        },i);
        assert.deepEqual(result,['play',fallback?-1:0,3]);
      }
      // Render every material, including cork crossing the lake and a shatter/retry.
      for(const [mat,x,y] of [['ember',2,1],['glass',2,1],['cork',4.5,5.5]]){
        const result=await page.evaluate(async ([mat,x,y])=>{
          __tm.startLevel(2);
          Object.assign(__tm.ball,{mat,x,y,vx:1});
          await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
          return [__tm.ball.mat,__tm.ball.onWater,__tm.mode]
        },[mat,x,y]);
        assert.deepEqual(result,[mat,mat==='cork','play']);
      }
      await page.evaluate(()=>Object.assign(__tm.ball,{mat:'glass',x:.31,y:1,vx:-8}));
      await page.waitForFunction(()=>__tm.mode==='fail');
      await page.waitForFunction(()=>__tm.mode==='play'&&__tm.ball.mat==='steel');
      assert.equal(await page.locator('.frame canvas').count(),fallback?1:2);
      await page.evaluate(i=>{
        __tm.startLevel(i);
        Object.assign(__tm.ball,__tm.L.goal)
      },fallback?10:19);
      await page.waitForSelector('#win.on');
      assert.deepEqual(errors,[]);
      console.log(await page.innerText('#viewMode'),await page.innerText('#wT'));
      await page.close();
    }
  } finally {await browser.close()}
})()
