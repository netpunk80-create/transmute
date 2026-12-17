// Exercise the default campaign and cross-layout saves via the mobile UI.
const { chromium }=require('playwright'),assert=require('node:assert/strict');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try{
    const p=await browser.newPage({viewport:{width:375,height:720}});
    p.setDefaultTimeout(8000);
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await p.route('https://game.test/**',r=>{
      const name=new URL(r.request().url()).pathname.slice(1);
      return name==='three.min.js'?r.abort():r.fulfill({path:name||'index.html'});
    });
    await p.goto('https://game.test/?debug');
    const firstNine=Object.fromEntries(Array.from({length:9},(_,i)=>[i,{t:10,c:3}]));
    const seed=async v=>{
      await p.evaluate(v=>localStorage['transmute.v1']=JSON.stringify(v),v);
      await p.reload();
    };
    const select=async name=>{
      await p.click('#prefs');await p.selectOption('#layout',name);
      await p.click('#back');await p.reload();await p.click('#levels');
    };
    const button=i=>p.locator('[data-i="'+i+'"]');
    const clickLevel=async i=>{
      await button(i).click();
      await p.waitForFunction(()=>__tm.mode==='play');
    };
    const leave=async()=>{
      await p.click('#bMenu');await p.click('#quit');await p.click('#homeBtn');
    };
    const puzzle=()=>p.evaluate(()=>!!__tm.L.puzzle);
    await seed({b:firstNine,u:10,path:0});
    await p.click('#prefs');assert.equal(await p.inputValue('#layout'),'new');
    await p.click('#back');await p.click('#levels');
    assert.match(await p.innerText('#chapterInfo'),/9\/10 levels cleared.*27 stars.*18 required/s);
    if(process.env.SHOTS)await p.screenshot({path:'/tmp/workshop50.png'});
    const names=['Brittle','Cork Steps','Kindling','Firebreak','Transmute'];
    for(let i=5;i<10;i++)assert((await button(i).innerText()).includes(names[i-5]));
    assert.deepEqual(await p.evaluate(()=>Array.from({length:13},(_,i)=>{
      __tm.startLevel(i);return !!__tm.L.puzzle
    })),Array.from({length:13},(_,i)=>i>=5&&i<20));
    await p.reload();await p.click('#play');
    assert(await puzzle());
    await p.evaluate(()=>Object.assign(__tm.ball,__tm.L.goal));
    await p.waitForSelector('#win.on');
    assert.match(await p.innerText('#gateResult'),/Foundry unlocked/);
    await p.click('#bNext');assert.equal(await puzzle(),true);
    assert.match(await p.innerText('#hLvl'),/11/);
    await leave();await select('workshop');
    await clickLevel(10);assert.equal(await puzzle(),false);
    await leave();
    // Old times remain credited on their actual layouts. A slow puzzle
    // record must not win an extra star by selecting a slower archive target.
    await seed({u:10,path:0,puzzle:true,legacySpeed:[],
      b:{5:{t:41,c:0},6:{t:34,c:0,variant:true},7:{t:40,c:0,variant:true}},
      puzzleBest:{6:{t:34,c:0},7:{t:40,c:0}}});
    await p.evaluate(()=>localStorage['transmute.ghost.puzzle.6']=JSON.stringify({
      time:34,day:null,revision:2,points:[0,1,1,34,2,2]
    }));
    for(const set of ['refined','old','archive','workshop','new']){
      await select(set);
      assert.match(await p.innerText('#chapterInfo'),/3\/10 levels cleared.*4 stars/);
      await clickLevel(6);
      const shared=['new','workshop'].includes(set);
      assert.equal(await puzzle(),shared);
      assert.equal((await p.locator('#ghostNote').textContent()).includes('available'),shared);
      await leave();
    }
    const foundry=['Tinder','Pass Through','Defuse','High Water','Glassworks',
      'Shift Change','Drawbridge','Double Cross','Last Call','Full Circle'];
    for(const oldPilot of [false,true]){
      await seed({u:20,path:1,puzzle:oldPilot,b:{18:{t:40,c:3}}});
      await p.click('#prefs');
      assert.equal(await p.inputValue('#layout'),'new');
      await p.click('#back');await p.click('#levels');await p.selectOption('#book','1');
      assert.deepEqual(await p.locator('#lvls button span:first-of-type').allTextContents(),foundry);
      assert.match(await button(18).innerText(),/★★★/);
      await p.click('#homeBtn');
    }
    assert.deepEqual(errors,[]);
    console.log('Main 5.0, Workshop 4.9, Foundry gate, archives, stars and ghosts passed');
  } finally {await browser.close()}
})()
