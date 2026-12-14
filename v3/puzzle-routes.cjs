// Replays each puzzle pilot board in the real game physics.
// The route is the checker's shortest three-coin solution, reduced to its turns.
// Run: node puzzle-routes.cjs
const document={querySelector:()=>({getContext:()=>{}})}
const {analyze}=require('./puzzle-check.cjs');
const src=require('fs').readFileSync(require('path').join(__dirname,'index.html'),'utf8')
eval(src.slice(src.indexOf('const LEVELS'),src.indexOf('/* ---------- sound'))+src.slice(src.indexOf('function burn'),src.indexOf('function fail('))+src.slice(src.indexOf('const targets='),src.indexOf('const total=()'))+`
function fail(k){mode=k}
function writeRecord(){}
const sfx=new Proxy({},{get:()=>()=>{}}),toast=()=>{},burst=()=>{},buildBg=()=>{};
const assert=require('node:assert/strict');
save.puzzle=true;pilotTargets();
const turns=route=>{const p=route.split(' ').map(h=>[...h].map(v=>parseInt(v,16)));
  return p.filter((q,k)=>k===0||k===p.length-1||(p[k-1][0]-q[0])!==(q[0]-p[k+1][0])||(p[k-1][1]-q[1])!==(q[1]-p[k+1][1]))};
function run(i,points){
  li=i;L=parse(li);assert(L.puzzle);
  ball={...L.s,mat:'steel',vx:0,vy:0,rot:0,cool:0,s:1,a:1};mode='play';got=0;let elapsed=0;const mats=new Set(['steel']);
  for(const [cx,cy] of points){const x=cx+.5,y=cy+.5;
    for(let j=0;j<480&&mode=='play';j++){const dx=x-ball.x,dy=y-ball.y;if(Math.hypot(dx,dy)<.055)break;
      tilt.x=clamp((95*dx-16*ball.vx)/MAT[ball.mat].acc);tilt.y=clamp((95*dy-16*ball.vy)/MAT[ball.mat].acc);
      elapsed+=1/120;step(1/120);mats.add(ball.mat)}
    if(mode!='play')break}
  return {mode,elapsed,got,mats:[...mats],at:ball.x.toFixed(1)+','+ball.y.toFixed(1)}
}
for(const [k,b] of Object.entries(puzzles)){
  const i=+k,r=analyze(b.map),res=run(i,turns(r.route));
  const ok=res.mode==='win'&&res.got===3&&res.elapsed<targets[i];
  if(!ok)process.exitCode=1;
  console.log((i+1)+' '+b.name+': '+(ok?'pass':'FAIL')+' · '+res.mode+' · '+res.elapsed.toFixed(1)+'s / target '+targets[i]+' · coins '+res.got+' · '+res.mats.join(' ')+(ok?'':' · ended at '+res.at));
}
// Brittle: taking the central lane outbound should explain the lost run.
// The other approach must work, with a little room for steering error.
const wrong=run(5,[[5,8],[5,1],[5,12]]);
assert.deepEqual(wrong.mats,['steel','glass']);
assert(L.open&&L.outOfGlass);
assert.equal(wrong.mode,'crack');
const brittleTurns=turns(analyze(puzzles[5].map).route);
for(const dx of [-.2,0,.2])for(const dy of [-.2,0,.2]){
  const clear=run(5,brittleTurns.map(([x,y])=>[x+dx,y+dy]));
  assert(clear.mode==='win'&&clear.got===3&&clear.elapsed<targets[5]);
  assert(L.open&&!L.outOfGlass);
}
// Cork Steps: the straight lane must spend cork before the final swim.
// A coin beyond that lane must still be reachable with ordinary steering.
const straight=run(6,[[1,1],[3,1],[3,14]]);
assert.deepEqual(straight.mats,['steel','cork','glass']);
assert.equal(straight.mode,'sink');
assert(L.outOfCork);
const steps=turns(analyze(puzzles[6].map).route);
for(const dx of [-.2,0,.2])for(const dy of [-.2,0,.2]){
  const clear=run(6,steps.map(([x,y])=>[x+dx,y+dy]));
  assert(clear.mode==='win'&&clear.got===3&&clear.elapsed<targets[6]);
  assert.deepEqual(clear.mats,['steel','cork']);
  assert(!L.outOfCork);
}
// Kindling: both an early fire and losing the only steel charge can end a run.
const light=[[5,3],[6,3],[6,1],[6,2]];
const west=[[2,2],[1,2],[1,1],[1,3],[5,3]];
const east=[[10,2],[10,1],[10,3],[9,3]];
const plate=[[5,9],[1,9],[1,10],[1,9],[5,9],[5,3]];
const rush=run(7,[...light,...east]);
assert.equal(rush.mode,'play');
assert.match(L.kindlingLoss,/bridge/);
assert.equal(L.t[2][3],'W');
for(const y of [7,8])assert.equal(L.t[y].slice(4,7).join(''),'~~~');
const earlySteel=run(7,[...light,...west,[5,6]]);
assert.equal(earlySteel.mode,'play');
assert.equal(ball.mat,'glass');
assert.match(L.kindlingLoss,/steel/);
assert.equal(L.t[7][5],'=');
// Opening the west wall first is recoverable. The pad inside can wait.
const alternate=[...light,[2,2],[5,2],[5,6],[5,3],...west,...plate,...light,...east];
const lostCork=run(7,[...alternate,[6,3],[6,1]]);
assert.equal(lostCork.mode,'play');
assert(L.open);
assert.match(L.kindlingLoss,/cork/);
const recovered=run(7,[...alternate,[9,10],[10,10],[6,10],[6,15],[9,15]]);
assert(recovered.mode==='win'&&recovered.got===3&&!L.kindlingLoss);
const kindling=turns(analyze(puzzles[7].map).route);
for(const dx of [-.2,0,.2])for(const dy of [-.2,0,.2]){
  const clear=run(7,kindling.map(([x,y])=>[x+dx,y+dy]));
  assert(clear.mode==='win'&&clear.got===3&&clear.elapsed<targets[7]);
  assert(L.open&&!L.kindlingLoss);
  assert.deepEqual(clear.mats.sort(),['cork','ember','glass','steel']);
}
// Firebreak: compare the solver route with discharging the island pad first.
const earlyVisit=[[5,1],[7,1],[7,5],[7,7],[8,7],[9,7],[9,9],[10,9],[10,10],
  [10,9],[9,9],[9,7],[8,7],[8,5],[8,4],[5,4],[5,3]];
const rightGate=[[5,2],[10,2],[10,1],[10,2],[6,2],[6,4],[4,4]];
const visitPlate=[[4,7],[3,7],[3,10],[1,10],[6,10],[6,11],[6,10],[3,10],[3,7],[4,7],[4,5],[5,5],[5,3]];
const leftGate=[[5,2],[1,2],[1,1],[1,2],[4,2],[4,5],[3,5],[3,9]];
const exitLane=[[10,9],[10,15],[1,15]];
const backtrack=run(8,[...earlyVisit,...rightGate,...visitPlate,...leftGate,...exitLane]);
assert(backtrack.mode==='win'&&backtrack.got===3&&backtrack.elapsed<targets[8]);
assert(!L.firebreakLoss);
const direct=run(8,[[5,1],[5,3],...rightGate,...visitPlate,...leftGate,...exitLane]);
assert.equal(direct.mode,'sink');
assert(L.open);assert.match(L.firebreakLoss,/cork/i);
const wrongFire=run(8,[[5,1],[5,3],[5,2],[1,2]]);
for(let k=0;k<180;k++)machinery(1/120);
assert.equal(wrongFire.mode,'play');
assert.match(L.firebreakLoss,/bridge/i);
assert.equal(L.t[6][4],'~');assert.equal(L.t[6][7],'=');
const firebreak=turns(analyze(puzzles[8].map).route);
for(const dx of [-.2,0,.2])for(const dy of [-.2,0,.2]){
  const clear=run(8,firebreak.map(([x,y])=>[x+dx,y+dy]));
  assert(clear.mode==='win'&&clear.got===3&&clear.elapsed<targets[8]);
  assert(L.open&&!L.firebreakLoss);
  assert.deepEqual(clear.mats.sort(),['cork','ember','glass','steel']);
}
// Rule checks (fire spreads one tile every 0.08 s, so the tests let it run): a brittle pad works once, fire spreads, an ember on a bridge fizzles.
li=5;L=parse(li);const pad=L.pads.find(p=>p.brittle);
ball={...pad,mat:'steel',vx:0,vy:0,rot:0,cool:0};mode='play';step(1/120);
assert.equal(ball.mat,pad.m);assert(pad.spent);
ball.mat='steel';step(1/120);assert.equal(ball.mat,'steel');
li=8;L=parse(li);burn(2,8);assert.equal(L.t[2][8],'.');assert.equal(L.t[6][9],'=');
for(let k=0;k<240;k++)machinery(1/120);
assert.equal(L.t[6][9],'~');assert.equal(L.t[9][4],'.');assert.equal(L.t[6][4],'=');
li=7;L=parse(li);ball={x:5.5,y:7.5,mat:'ember',vx:0,vy:0,rot:0,cool:0};mode='play';step(1/120);
for(let k=0;k<240;k++)machinery(1/120);assert.equal(mode,'fizzle');assert.equal(L.t[12][6],'.');
// An ember touching the fence on Tinder burns the fence and every connected cracked board.
li=10;L=parse(li);ball={x:3.5,y:3.5,mat:'ember',vx:6,vy:0,rot:0,cool:0};mode='play';
for(let k=0;k<30&&L.t[3][4]==='W';k++){ball.vx=6;step(1/120)}
assert.equal(L.t[3][4],'.');assert.equal(L.t[7][0],'x');for(let k=0;k<240;k++)machinery(1/120);assert.equal(L.t[7][0],'_');assert.equal(L.t[8][11],'_');
ball={x:5.5,y:9.6,mat:'cork',vx:0,vy:-3,rot:0,cool:0};mode='play';tilt.x=tilt.y=0;for(let k=0;k<60&&mode==='play';k++)step(1/120);
assert.equal(mode,'hole');
console.log('Brittle pads, spreading fire and burning bridges and pits behave as checked');
`)
