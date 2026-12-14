const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
  const p=await browser.newPage({viewport:{width:375,height:667}});
  p.setDefaultTimeout(5000);
  const errors=[];
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
  await p.route('https://game.test/**',r=>r.request().url().endsWith('three.min.js')?r.abort():r.fulfill({path:new URL(r.request().url()).pathname.slice(1)||'index.html'}));
  await p.goto('https://game.test/?debug');
  async function seed(n,count,hardcore=false,legacy=false){
    const b={},extended={};
    for(let i=0;i<(n+1)*10;i++){
      const bonus=i<n*10?2:Math.min(2,Math.max(0,count-10-2*(i%10)));
      (i<20?b:extended)[i]={t:bonus?5:500,c:bonus===2?3:0};
    }
    await p.evaluate(v=>localStorage['transmute.v1']=JSON.stringify(v),{u:Math.min(20,(n+1)*10),b,extended,hardcore,original:true,...(legacy?{}:{path:n})});
    await p.reload();
  }
  for(const [n,limit] of [18,21,24,27].entries()){
    // 27 stars meet every standard threshold. One missing clear must still block all gates.
    await seed(n,30);
    await p.evaluate(n=>{
      const v=JSON.parse(localStorage['transmute.v1']);
      const missing=n*10+8;
      delete (missing<20?v.b:v.extended)[missing];
      v.original=false;
      localStorage['transmute.v1']=JSON.stringify(v)
    },n);
    await p.reload();
    assert.match(await p.innerText('#play'),/Finish levels/);
    await p.click('#play');
    assert.match(await p.innerText('#chapterInfo'),/9\/10 levels cleared.*27 stars.*clear 1 more level/s);
    await p.selectOption('#book',String(n+1));
    assert.equal(await p.locator('.lv:enabled').count(),0);
    await seed(n,limit-1);
    await p.click('#play');
    assert.match(await p.innerText('#chapterInfo'),/1 more star[.]/);
    await p.selectOption('#book',String(n+1));
    assert.equal(await p.locator('.lv:enabled').count(),0);
    await seed(n,limit);
    assert.match(await p.innerText('#play'),new RegExp(String(11+n*10)));
  }
  await seed(3,10,false,true);
  assert.match(await p.innerText('#play'),/41/);
  await p.click('#prefs');await p.check('#hardcore');await p.reload();
  assert.match(await p.innerText('#play'),/41/);
  await seed(0,29,true);
  await p.click('#play');await p.click('[data-i="9"]');
  const clear=async()=>{
   await p.evaluate(()=>Object.assign(__tm.ball,__tm.L.goal));
   await p.waitForSelector('#win.on')
  };
  await clear();
  assert.equal(await p.isVisible('#bNext'),false);
  await p.reload();await p.click('#play');await p.click('[data-i="9"]');
  await p.evaluate(()=>__tm.L.coins.forEach(c=>Object.assign(c,__tm.ball)));
  await p.waitForFunction(()=>document.querySelector('#hCoin').textContent==='3/3');
  await clear();
  assert.match(await p.innerText('#gateResult'),/Foundry unlocked/);
  assert(await p.isVisible('#reveal'));
  assert.equal(await p.innerText('#rewardName'),'Sunstone');
  if(process.env.PREVIEW){
    await p.waitForTimeout(1150);
    await p.screenshot({path:'../../reward.png'})
  }
  await p.click('#bNext');assert.equal(await p.evaluate(()=>__tm.L.coins.length),3);
  await p.reload();await p.click('#prefs');await p.selectOption('#finish','1');
  await p.reload();await p.click('#prefs');assert.equal(await p.inputValue('#finish'),'1');
  await seed(0,17);
  await p.click('#play');await p.click('[data-i="7"]');await clear();
  assert.match(await p.innerText('#bNext'),/Foundry/);
  await p.click('#bNext');assert.match(await p.innerText('#hLvl'),/11/);
  await seed(4,30,true);
  await p.click('#trophies');
  assert.equal(await p.locator('#medals li.earned:has-text("Hardcore champion")').count(),0);
  await p.evaluate(()=>{
    const save=JSON.parse(localStorage['transmute.v1']);
    save.hardStars=Object.fromEntries(Array.from({length:50},(_,i)=>[i,7]));
    localStorage['transmute.v1']=JSON.stringify(save)
  });
  await p.reload();await p.click('#trophies');
  assert.equal(await p.locator('#medals li.earned:has-text("Hardcore champion")').count(),1);
  await p.click('#closeCabinet');await p.click('#levels');
  await p.click('#bReset');await p.click('#bReset');
  await p.reload();await p.click('#levels');
  assert.equal(await p.locator('.lv:enabled').count(),1);
  assert.deepEqual(errors,[]);
  console.log('All gates, grandfathering, Hardcore, finishes and replay unlock passed')
 }finally{await browser.close()}
})()
