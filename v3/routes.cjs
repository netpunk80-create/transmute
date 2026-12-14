const document={querySelector:()=>({getContext:()=>{}})}
const src=require('fs').readFileSync(require('path').join(__dirname,'index.html'),'utf8')
eval(src.slice(src.indexOf('const LEVELS'),src.indexOf('/* ---------- sound'))+src.slice(src.indexOf('function burn'),src.indexOf('function fail('))+src.slice(src.indexOf('const targets='),src.indexOf('const total=()'))+`
function fail(k){mode=k}
function writeRecord(){}
const documentDummy=0,sfx=new Proxy({},{get:()=>()=>{}}),toast=()=>{},burst=()=>{},buildBg=()=>{};
const assert=require('node:assert/strict');
for(const [k,t] of Object.entries(adjustedTargets)){
 const i=+k;
 assert(!hasTimeStar(i,{t}));
 assert(hasTimeStar(i,{t:t-.01}));
}
assert.equal(LEVELS.length,50);
save.archive=true;li=49;L=parse(li);
const device=L.elements;
const fan=device.fan;
for(const mat of ['glass','steel','ember','cork']){
 ball={...fan.zone,mat,vx:0,vy:0};L.age=0;machinery(.1);
 assert.equal(Math.hypot(ball.vx,ball.vy)>0,mat==='cork')
}
ball={...fan.zone,mat:'cork',vx:0,vy:0};L.age=3;machinery(.1);
assert.equal(Math.hypot(ball.vx,ball.vy),0);
ball={...device.buoy,mat:'steel'};machinery(.01);assert(!device.pressed);
ball={...device.torches[0],mat:'cork'};machinery(.01);assert.equal(device.lit.size,0);
ball.mat='ember';machinery(.01);assert.equal(device.lit.size,1);assert(!device.open);
ball={...device.torches[1],mat:'ember'};machinery(.01);assert(!device.open);
machinery(10);assert(!device.open);
ball={...device.buoy,mat:'cork'};machinery(.01);assert(device.open);
assert(!parse(li).elements.open);

LEVELS.forEach(({map},i)=>{
 assert.equal(map.length,ROWS);
 assert(map.every(row=>row.length===COLS));
 assert.equal(COINS[i],3);
});
li=15;L=parse(li);ball={x:0,y:0,mat:'steel'};
machinery(2.1);assert(!solid(3,3));
ball.x=ball.y=3.5;machinery(3);assert(!solid(3,3));
ball.y=5;machinery(.01);assert(solid(3,3));
li=11;L=parse(li);ball={x:5.5,y:2.5,vx:0,vy:0,mat:'steel'};
machinery(.01);assert(Math.abs(ball.y-2.5)>.4);
li=12;L=parse(li);const active=field(L.mags[0]);machinery(3);assert.notEqual(field(L.mags[0]),active);
li=13;L=parse(li);ball={...L.flows[0],vx:0,vy:0,mat:'cork'};machinery(.01);assert(ball.vx>0);
for(const [i,path,variant,seek] of [
[1,'80 84 b4 bf'],[2,'22 25 2a 9a 9f bf'],[3,'22 26 16 1a 5a 58'],[4,'22 62 67 37 39 09 0f 0f'],[5,'b0 b8 88 58 5b 5c bc bf'],[6,'05 a5 a0 a5 aa 2a 2f 0f'],[7,'12 14 44 41 61 a1 a6 b6 bf 0f'],[8,'20 21 a1 a4 a1 21 20 24 21 a1 a4 a1 21 24 54 59 29 2b 5b 5f 5e be bf'],[8,'04 24 24 21 a1 a4 a1 21 24 54 59 29 2b 5b 5f 5e be bf'],[9,'11 13 33 34 54 74 77 79 59 5b 1b 5b 59 79 7d bd bf'],[10,'20 90 80 87 b7 b5 b6 86 87 47 46 47 27 2a 2d 2e 3e 4e 4d 8d 8f bf'],
[5,'b0 b6 a6 86 88 18 17 18 68 6a 8a 9a aa ad ae af 4f 4d 4f bf',false,true],
[15,'11 14 74 71 70 a0 70 74 77 79 99 9b bb 9b 99 19 17 19 39 3d 9d 9f',false,true],
[11, '21 24 14 16 19 29 2d 5d 5f'],
[12, '10 15 95 96 86 89 99 9f bf'],
[13, '30 34 64 94 92 94 54 58 18 1b 1f 5f'],
[14, '21 25 95 99 69 6d 1d 1f'],
[15, '11 14 44 74 79 39 3d 9d 9f'],
[16, '31 34 94 99 29 2d 9d 9f'],
[17, '20 24 74 78 38 3c 9c 9f'],
[18, '20 60 62 92 95 55 57 59 19 1b 1d 9d 9f'],
[19, '20 24 64 84 81 84 64 69 99 9d 2d 2f 3f'],
[20, '20 24 64 94 74 77 78 7a 2a 2d 6d 6e 6f 8f'],
[19, '20 24 14 16 19 1d 1f 3f'],...require('./expansion-routes.json'),...require('./element-routes.json').map(a=>[...a,true]),...require('./refined-routes.json')]){
 const checkSeal=seek||[25,35,45].includes(i);
 if(checkSeal)save.trials.found=0;
 save.archive=variant===true;save.original=!variant;save.refinedArchive=!!variant&&!save.archive;syncBoardTargets();li=i-1; L=parse(li);ball={...L.s,mat:'steel',vx:0,vy:0,rot:0,cool:0};mode='play';got=0;let elapsed=0;let mats=new Set(['steel'])
 for(let pt of path.split(' ')){let [x,y]=[...pt].map(v=>parseInt(v,16)+.5)
 for(let j=0;j<360&&mode=='play';j++){let dx=x-ball.x,dy=y-ball.y;if(Math.hypot(dx,dy)<.055)break
 tilt.x=clamp((95*dx-16*ball.vx)/MAT[ball.mat].acc);tilt.y=clamp((95*dy-16*ball.vy)/MAT[ball.mat].acc);elapsed+=1/120;step(1/120);mats.add(ball.mat)}
 if(mode!='play')break}
 if(checkSeal)assert(got===3&&!L.seal&&(save.trials.found&(1<<chapterOf(li))));
 if(variant==='ice')assert(L.open);
 if(i===19)assert.equal(L.open,!mats.has('glass'));
 if(variant!=='direct'&&(i>20||variant==='coins')&&got!==3)process.exitCode=1;
 if(mode!=='win')process.exitCode=1
 if((L.elements&&(!L.elements.open||L.elements.ice&&(i!==48||variant===true||variant==="ice"))||elapsed>=targets[li]))process.exitCode=1;
 console.log(i,mode,elapsed.toFixed(1),targets[li],L.elements?.open,got,...mats,ball.x.toFixed(1),ball.y.toFixed(1))}
`)
