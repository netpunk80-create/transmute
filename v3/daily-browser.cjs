const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:375,height:667}});
  const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
  p.setDefaultTimeout(12000);
  await p.route('https://game.test/**',r=>r.fulfill({path:new URL(r.request().url()).pathname.slice(1)||'index.html'}));
  await p.addInitScript(()=>{
    Date.now=()=>Number(localStorage.day||20800)*86400000+10000;
    Object.defineProperty(navigator,'share',{value:async ({text})=>window.shared=text});
  });
  await p.goto('https://game.test/?debug');
  const click=id=>p.click('#'+id);
  const shot=name=>process.env.SHOTS?p.screenshot({path:'/tmp/'+name+'33.png'}):null;
  await shot('home');await click('dailyButton');await shot('daily');
  const clear=async()=>{
    await p.evaluate(()=>Object.assign(__tm.ball,__tm.L.goal));
    await p.waitForSelector('#win.on');
    await click('bLv')
  };
  await click('startDaily');await p.waitForTimeout(600);await shot('play');await clear();
  await click('share');assert((await p.evaluate(()=>window.shared)).includes('1-day streak'));
  await click('startDaily');await clear();
  assert.match(await p.innerText('#dailyStreak'),/^1-day/);
  await p.goto('https://game.test/?debug#daily');await p.reload();
  assert.match(await p.innerText('#dailyStreak'),/^1-day/);
  for(const [day,n] of [[20801,2],[20803,1]]){
    await p.evaluate(d=>localStorage.day=d,day);
    await p.waitForFunction(d=>document.querySelector('#dailyDate').textContent.includes(new Date(d*86400000).toISOString().slice(0,10)),day);
    await click('startDaily');await clear();
    assert.match(await p.innerText('#dailyStreak'),new RegExp('^'+n+'-day'))
  }
  await click('dailyHome');await click('levels');
  assert.equal(await p.locator('.lv:enabled').count(),1);
  assert.equal(await p.locator('.lv').count(),10);
  assert.deepEqual(errors,[]);
  console.log('Daily sharing, retries, reloads, date rollover, streaks and campaign isolation passed')
 }finally{await browser.close()}
})()
