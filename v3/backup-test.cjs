const {chromium}=require('playwright'), assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
 const p=await b.newPage({viewport:{width:375,height:667}});
 p.setDefaultTimeout(5000);
 await p.route('https://game.test/**',r=>r.fulfill({path:new URL(r.request().url()).pathname.slice(1)||'index.html'}));
 await p.goto('https://game.test/');
 await p.click('#prefs');
 await p.evaluate(()=>{
   const set=Storage.prototype.setItem;
   Storage.prototype.setItem=function(k,v){
     if(k===window.fail)throw Error();
     set.call(this,k,v)
   };
   window.fail='transmute.v1'
 });
 await p.click('#ghost');
 await p.waitForSelector('#settings .saveNotice');
 const download=p.waitForEvent('download');
 await p.click('#backup');
 const data=JSON.parse(require('fs').readFileSync(await (await download).path(),'utf8'));
 const upload=d=>p.setInputFiles('#file',{name:'test.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(d))});
 await upload({});assert.match(await p.innerText('#report'),/Invalid/);
 p.on('dialog',d=>d.accept());
 await p.evaluate(()=>window.fail='transmute.daily.v1');
 await upload(data);
 assert.match(await p.innerText('#report'),/retained/);
 assert.equal(await p.evaluate(()=>localStorage.getItem('transmute.v1')),null);
 await p.evaluate(()=>window.fail=null);
 await Promise.all([p.waitForEvent('load'),upload(data)]);
 await p.click('#prefs');assert(await p.isChecked('#ghost'));
 console.log('Save warning, export, invalid input, rollback and recovery passed');
 }finally{await b.close()}
})()
