const document={querySelector:()=>({getContext:()=>{}})}
const src=require('fs').readFileSync(require('path').join(__dirname,'index.html'),'utf8')
eval(src.slice(src.indexOf('const LEVELS'),src.indexOf('/* ---------- sound'))+src.slice(src.indexOf('function burn'),src.indexOf('function fail('))+src.slice(src.indexOf('const targets='),src.indexOf('const total=()'))+`
function writeRecord(){}
function fail(k){mode=k}
const documentDummy=0,sfx=new Proxy({},{get:()=>()=>{}}),toast=()=>{},burst=()=>{},buildBg=()=>{};
const assert=require('node:assert/strict');

const paths=[
  "13 23 25 15 17 47 45 55 45 47 97 a7 a1 91 a1 a7 87 89 69 6b 4b 49 19 1b 2b 2d 8d 8e 9e",
  "41 31 33 13 15 85 81 61 91 a1 a9 89 87 67 69 19 17 37 17 19 29 2b 3b 3f",
  "13 33 53 51 a1 a5 95 a5 a3 73 75 45 35 37 17 18 17 37 87 a7 ab 7b 7d 9d",
  "13 23 13 11 41 43 63 61 a1 a3 83 85 65 69 39 59 5d 1d 1e",
  "31 33 13 33 31 51 53 73 71 a1 a7 87 85 55 57 37 35 37 17 19 69 a9 79 7b 8b 8d 4d 4b 1b 1d 2d 2f"
];
for(let i=0;i<5;i++){
 li=DAILY+1+i; LEVELS[li]=trials[i];L=parse(li);
 assert.equal(trials[i].map.length,16);
 assert(trials[i].map.every(row=>row.length===12));
 assert.equal(L.coins.length,3);
 assert(!L.trial.ready);
 for(const p of L.trial.devices){
   if('VBK'.includes(p.k))assert(solid(Math.floor(p.y),Math.floor(p.x)));
   if(trialTiles[p.k]){
     ball={x:p.x,y:p.y,mat:'cork'};trialStep(.01);assert(!L.trial.active[p.k])
   }
 }
 ball={...L.s,mat:'steel',vx:0,vy:0,rot:0,cool:0};mode='play';got=0;let elapsed=0,mats=new Set();
 let prev='';
 for(let pt of paths[i].split(' ')){let [x,y]=[...pt].map(v=>parseInt(v,16)+.5)
 for(let j=0;j<360&&mode=='play';j++){let dx=x-ball.x,dy=y-ball.y;if(Math.hypot(dx,dy)<.055)break
 tilt.x=clamp((95*dx-16*ball.vx)/MAT[ball.mat].acc);tilt.y=clamp((95*dy-16*ball.vy)/MAT[ball.mat].acc);elapsed+=1/120;step(1/120);mats.add(ball.mat)}

 if(mode!=='play'){prev=pt;break}
 if(Math.hypot(ball.x-x,ball.y-y)>.15)console.log('Miss',i,pt,ball.x.toFixed(1),ball.y.toFixed(1))
 }
 console.log(i,mode,got,elapsed.toFixed(1),ball.x.toFixed(1),ball.y.toFixed(1),prev,L.trial.active)
 if(mode!=='win'||got!==3||!L.trial.ready)process.exitCode=1
}
`)
