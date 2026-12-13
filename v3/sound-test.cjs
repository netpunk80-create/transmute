// Run from v3 with Playwright. Inspect rendered Web Audio signals on both buses.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
  const p=await browser.newPage({viewport:{width:375,height:667}});
  const errors=[];p.on('pageerror',e=>{console.error(e);errors.push(e.message)});
  p.setDefaultTimeout(10000);
  await p.route('https://game.test/**',r=>{
    const path=new URL(r.request().url()).pathname.slice(1);
    if(path==='three.min.js')return r.abort();
    return r.fulfill({path:path||'index.html'})
  });
  await p.addInitScript(()=>{
    window.loops=[];
    const start=AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start=function(...args){
      if(this.loop&&this.loopEnd)loops.push([this.loopEnd,this.buffer.duration]);
      return start.apply(this,args)
    };
    const connect=AudioNode.prototype.connect;
    AudioNode.prototype.connect=function(dest,...args){
      if(dest===this.context.destination){
        window.analyser=this.context.createAnalyser();
        connect.call(this,analyser)
      }
      return connect.call(this,dest,...args)
    };
    window.peak=()=>{
      if(!window.analyser)return 0;
      const data=new Float32Array(analyser.fftSize);analyser.getFloatTimeDomainData(data);
      return Math.max(...data.map(Math.abs))
    }
  });
  await p.goto('https://game.test/?debug');
  const click=id=>p.click('#'+id);
  const track=seconds=>p.waitForFunction(s=>loops.some(([end,duration])=>Math.abs(end-s)<.01&&Math.abs(duration-s)<.08),seconds);
  const slider=(id,val)=>p.locator('#'+id).evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input'))},val);
  await click('prefs');await track(30);await p.waitForFunction(()=>peak()>.002);
  await slider('music',0);await p.waitForTimeout(500);assert(await p.evaluate(()=>peak()<.0001));
  await slider('effects',64);await p.dispatchEvent('#effects','change');await p.waitForFunction(()=>peak()>.004);
  await slider('music',42);await click('bSnd');await p.waitForTimeout(500);
  assert(await p.evaluate(()=>peak()<.0001));await p.reload();await click('prefs');
  assert.equal(await p.inputValue('#music'),'42');assert.equal(await p.inputValue('#effects'),'64');
  assert.equal(await p.innerText('#bSnd'),'Unmute');
  await click('bSnd');await track(30);await click('back');await click('play');await track(24);
  await p.evaluate(()=>__tm.startLevel(11));await track(80/3);
  await click('bMenu');await click('quit');await click('homeBtn');await click('dailyButton');await track(38.4);
  await click('startDaily');await p.evaluate(()=>Object.assign(__tm.ball,__tm.L.goal));
  await p.waitForSelector('#win.on');assert.equal(await p.locator('#awards span').count(),3);
  assert.deepEqual(errors,[]);console.log('Loop lengths, mixer, mute, reload and daily victory passed',await p.evaluate(()=>loops))
 }finally{await browser.close()}
})()
