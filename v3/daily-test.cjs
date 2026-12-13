const Daily=require('./daily.js'),assert=require('node:assert/strict');
const document={querySelector:()=>({getContext:()=>{}})};
const src=require('fs').readFileSync(require('path').join(__dirname,'index.html'),'utf8');
const upper=[
 '21 a1 a0 a4 84 64 65 15 55 56',
 '81 80 10 11 14 24 25 75 74 a4 74 75 55 56',
 '11 14 24 23 53 50 90 50 53 56',
 '92 93 33 31 11 10 30 35 55 56',
 '91 81 83 63 65 55 54 14 54 56',
 '20 80 a0 a1 a5 65 66 46 45 15 45 46 56',
 '20 90 a0 a1 91 94 74 75 55 15 55 56',
 'a1 a4 64 60 40 60 64 54 55 35 55 56'
];
const lower=[
 '58 28 29 2d 4d 4f bf',
 '58 88 89 99 9d 8d 1d',
 '58 98 99 29 3a 3c 5c 9c 9f 0f',
 '58 18 19 1b ab aa ab 9b 9f bf',
 '58 48 4b ab aa ab 2b 2d 4d 4f 9f 9e',
 '58 98 99 aa ab 4b 4f 1f 1d 1f bf',
 '58 38 39 19 1c 4c 9c 9f bf',
 '58 68 69 6c 8c 2c 2f af'
];
const maps=new Set();
const history={};
Daily.record(history,30,41,3);Daily.record(history,30,30,1);
assert.deepEqual(history[30],{c:3,t:30});
Daily.record(history,31,90,2);
assert.equal(Daily.streak(history,32),2);assert.equal(Daily.streak(history,33),0);
Daily.record(history,33,50,2);assert.equal(Daily.streak(history,33),1);
eval(src.slice(src.indexOf('const LEVELS'),src.indexOf('/* ---------- sound'))+src.slice(src.indexOf('function burn'),src.indexOf('function fail('))+`
function fail(k){mode=k}
const sfx=new Proxy({},{get:()=>()=>{}}),toast=()=>{},burst=()=>{},buildBg=()=>{};
let fails=0;
for(let d=0;d<512;d++){
 const board=Daily.puzzle(d),{a,b,bits,map}=board;
 maps.add(map.join(''));
 assert.equal(map.length,16);assert(map.every(row=>row.length===12));
 li=DAILY; LEVELS[li]=board;L=parse(li);assert.equal(L.coins.length,3);
 ball={...L.s,mat:'steel',vx:0,vy:0,rot:0,cool:0};mode='play';got=0;
 const route=(s,flip)=>s.split(' ').map(pt=>{
   let [x,y]=[...pt].map(v=>parseInt(v,16));return [flip?11-x:x,bits&4?15-y:y]
 });
 let path=[...route(upper[a],bits&1),...route('58',bits&1),...route(lower[b],bits&2)];
 for(let [x,y] of path){
   for(let j=0;j<520&&mode==='play';j++){
     const dx=x+.5-ball.x,dy=y+.5-ball.y;
     if(Math.hypot(dx,dy)<.055)break;
     tilt.x=clamp((95*dx-16*ball.vx)/MAT[ball.mat].acc);
     tilt.y=clamp((95*dy-16*ball.vy)/MAT[ball.mat].acc);
     step(1/120)
   }
   if(mode!=='play')break
 }
 if(mode!=='win'||got!==3){
   fails++;
   console.log(a,b,mode,got,ball.mat,(bits&1?12-ball.x:ball.x).toFixed(1),(bits&4?16-ball.y:ball.y).toFixed(1))
 }
}
assert.equal(fails,0)
`);
assert.equal(maps.size,512);console.log('512 unique daily puzzles cleared with all coins');
