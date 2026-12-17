const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
  const p=await browser.newPage({viewport:{width:375,height:667}});
  const errors=[];p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)});
  p.setDefaultTimeout(4500);
  await p.route('https://game.test/**',r=>{
    const path=new URL(r.request().url()).pathname.slice(1);
    if(path==='three.min.js')return r.abort();
    return r.fulfill({path:path||'index.html'})
  });
  await p.addInitScript(()=>{
    const dash=CanvasRenderingContext2D.prototype.setLineDash;
    window.traces=0;
    CanvasRenderingContext2D.prototype.setLineDash=function(v){
      if(v[0]===.12&&v[1]===.075)traces++;
      return dash.call(this,v)
    }
  });
  const click=id=>p.click('#'+id);
  const read=key=>p.evaluate(k=>JSON.parse(localStorage[k]),'transmute.'+key);
  const shot=name=>process.env.SHOTS?p.screenshot({path:'/tmp/'+name+'35.png'}):null;
  await p.goto('https://game.test/?debug');
  await p.evaluate(()=>{
    localStorage['transmute.v1']=JSON.stringify({m:true,u:20,b:Object.fromEntries(Array.from({length:19},(_,i)=>[i,{t:i===9?70:15,c:3}]))});
    localStorage['transmute.daily.v1']=JSON.stringify(Object.fromEntries(Array.from({length:7},(_,i)=>[20100+i,{t:12,c:3}])))
  });
  await p.reload();await shot('home');await click('trophies');await shot('cabinet');
  assert.equal(await p.locator('.earned').count(),5);
  assert.match(await p.innerText('#runs'),/0\s+attempts/i);
  await click('closeCabinet');await click('prefs');assert.equal(await p.isChecked('#ghost'),false);
  await click('ghost');await click('back');await click('play');
  const clear=async()=>{
    await p.evaluate(()=>{Object.assign(__tm.ball,__tm.L.goal,{vx:0,vy:0})});
    await p.waitForSelector('#win.on')
  };
  await p.keyboard.down('ArrowRight');await p.waitForTimeout(480);await p.keyboard.up('ArrowRight');
  await p.evaluate(()=>__tm.L.coins.forEach(c=>Object.assign(c,__tm.ball)));
  await p.waitForFunction(()=>document.querySelector('#hCoin').textContent==='3/3');
  await clear();await shot('perfect');assert.match(await p.innerText('#wSub'),/60\/150 stars/);
  const record=await read('ghost.puzzle.19');assert(record.points.length>9);
  await p.reload();assert.match(await p.innerText('#play'),/21/);await click('levels');await p.selectOption('#book','1');await p.click('[data-i="19"]');await p.keyboard.down('ArrowDown');
  await p.waitForFunction(()=>window.traces>0);await p.keyboard.up('ArrowDown');
  await p.evaluate(()=>{
    const {L,ball}=__tm;
    // The water list includes raised bridges. Choose an exposed water tile.
    const water=L.water.find(({x,y})=>L.t[Math.floor(y)][Math.floor(x)]==='~');
    if(!water)throw Error('No open water for the retry test');
    Object.assign(ball,water,{vx:0,vy:0});
  });
  await p.waitForFunction(()=>__tm.mode==='fail');await p.waitForFunction(()=>__tm.mode==='play');
  const stats=await read('mastery.v1');assert.equal(stats.wins,1);assert.equal(stats.attempts,2);assert.equal(stats.coins,3);
  assert.equal(stats.clean.length,0);assert(stats.distance.steel>0);assert(stats.seconds>0);
  for(let i=0;i<5;i++){
    await p.evaluate(i=>__tm.startLevel(i),i);await clear()
  }
  await click('bLv');await click('homeBtn');await click('trophies');
  assert.equal(await p.locator('.earned').count(),12);
  assert.deepEqual(errors,[]);
  console.log('Legacy results, all eight medals, award, counters, retries and persistent ghost passed')
 }finally{await browser.close()}
})()
