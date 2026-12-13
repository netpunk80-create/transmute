const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
 const p=await b.newPage({viewport:{width:375,height:667}});
 p.setDefaultTimeout(5000);
 p.on('pageerror',e=>console.error(e.message));
 await p.route('https://game.test/**',r=>r.request().url().endsWith('three.min.js')?r.abort():r.fulfill({path:new URL(r.request().url()).pathname.slice(1)||'index.html'}));
 await p.addInitScript(()=>{
   const frame=requestAnimationFrame.bind(window);
   window.requestAnimationFrame=f=>frame(t=>f(t+(window.jump||0)))
 });
 await p.goto('https://game.test/?debug');
 await p.evaluate(()=>localStorage['transmute.v1']=JSON.stringify({u:20,original:true,b:Object.fromEntries(Array.from({length:20},(_,i)=>[i,{c:3,t:10}]))}));
 await p.reload();
 for(const mode of ['2','1']){
  await p.click('#prefs');await p.selectOption('#challenge',mode);await p.click('#back');
  await p.click('#play');
  assert.match(await p.innerText('#hTime'),/⌛/);
  await p.evaluate(()=>Object.assign(__tm.ball,__tm.L.goal));
  if(mode==='2'){
   await p.waitForFunction(()=>document.querySelector('#toast').textContent.includes('three coins'));
   await p.evaluate(()=>__tm.L.coins.forEach(c=>Object.assign(c,__tm.ball)))
  }
  await p.waitForSelector('#win.on');
  const save=await p.evaluate(()=>JSON.parse(localStorage['transmute.v1']));
  assert(save.extended[20]);assert.equal(save.u,20);assert(Object.keys(save.times[mode]).length);
  await p.reload()
 }
 assert.match(await p.innerText('#play'),/23/);
 await p.click('#play');
 await p.evaluate(()=>__tm.ball.vx=1);
 await p.waitForFunction(()=>document.querySelector('#hTime').textContent.endsWith('.8'));
 await p.click('#bMenu');
 const paused=await p.innerText('#hTime');
 await p.evaluate(()=>window.jump=120000);
 await p.waitForTimeout(150);
 assert.equal(await p.innerText('#hTime'),paused);
 await p.evaluate(()=>window.jump=0);
 await p.click('#resume');
 await p.evaluate(()=>window.jump=120000);
 await p.waitForFunction(()=>__tm.mode==='fail');
 assert.match(await p.innerText('#toast'),/Time.s up/);
 await p.waitForFunction(()=>__tm.mode==='play');
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage['transmute.v1']).extended[22]),undefined);
 console.log('Timed and Master records, coin gate, legacy saves and expanded progression passed')
 }finally{await b.close()}
})()
