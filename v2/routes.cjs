const document={querySelector:()=>({getContext:()=>{}})}
const src=require('fs').readFileSync(require('path').join(__dirname,'index.html'),'utf8')
eval(src.slice(src.indexOf('const LEVELS'),src.indexOf('/* ---------- sound'))+src.slice(src.indexOf('function burn'),src.indexOf('function fail('))+`
function fail(k){mode=k}
const documentDummy=0,sfx=new Proxy({},{get:()=>()=>{}}),toast=()=>{},burst=()=>{},buildBg=()=>{};
for(const [i,path] of [
[1,'80 84 b4 bf'],[2,'22 25 2a 9a 9f bf'],[3,'22 26 16 1a 5a 58'],[4,'22 62 67 37 39 09 0f 0f'],[5,'b0 b8 88 58 5b 5c bc bf'],[6,'05 a5 a0 a5 aa 2a 2f 0f'],[7,'12 14 44 41 61 a1 a6 b6 bf 0f'],[8,'20 21 a1 a4 a1 21 20 24 21 a1 a4 a1 21 24 54 59 29 2b 5b 5f 5e be bf'],[8,'04 24 24 21 a1 a4 a1 21 24 54 59 29 2b 5b 5f 5e be bf'],[9,'11 13 33 34 54 74 77 79 59 5b 1b 5b 59 79 7d bd bf'],[10,'20 90 80 87 b7 b5 b6 86 87 47 46 47 27 2a 2d 2e 3e 4e 4d 8d 8f bf']]){
 L=parse(i-1);ball={...L.s,mat:'steel',vx:0,vy:0,rot:0,cool:0};mode='play';got=0;let mats=new Set(['steel'])
 for(let pt of path.split(' ')){let [x,y]=[...pt].map(v=>parseInt(v,16)+.5)
 for(let j=0;j<360&&mode=='play';j++){let dx=x-ball.x,dy=y-ball.y;if(Math.hypot(dx,dy)<.055)break
 tilt.x=clamp((95*dx-16*ball.vx)/MAT[ball.mat].acc);tilt.y=clamp((95*dy-16*ball.vy)/MAT[ball.mat].acc);step(1/120);mats.add(ball.mat)}
 if(mode!='play')break}
 if(mode!=='win')throw Error('No win on '+i)
 console.log(i,mode,...mats,ball.x.toFixed(1),ball.y.toFixed(1))}
`)
