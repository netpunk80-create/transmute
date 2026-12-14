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
// Run the Workshop in the default campaign, then test the Foundry pilot.
for(let i=5;i<10;i++){
  assert.equal(revision(i),puzzles[i]);
  assert.equal(targets[i],puzzles[i].target);
}
for(let i=10;i<13;i++)assert(!parse(i).puzzle);
const turns=route=>{const p=route.split(' ').map(h=>[...h].map(v=>parseInt(v,16)));
  return p.filter((q,k)=>k===0||k===p.length-1||(p[k-1][0]-q[0])!==(q[0]-p[k+1][0])||(p[k-1][1]-q[1])!==(q[1]-p[k+1][1]))};
function run(i,points){
  save.puzzle=i>=10;syncBoardTargets();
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
// Workshop finale: removing any transformation must eliminate every grid clear,
// even without coins. Check the steel plate separately from the starting material.
const finale=puzzles[9].map;
for(const ch of '1234P'){
  const without=finale.map(row=>row.replaceAll(ch,'.'));
  assert.equal(analyze(without).solvable,false,'Unexpected clear without '+ch);
}
const full=turns(analyze(finale).route);
for(const dx of [-.2,0,.2])for(const dy of [-.2,0,.2]){
  const res=run(9,full.map(([x,y])=>[x+dx,y+dy]));
  assert(res.mode==='win'&&res.got===3&&res.elapsed<targets[9]);
  assert.deepEqual(res.mats.sort(),['cork','ember','glass','steel']);
  assert(L.open&&!L.finaleLoss&&L.pads.every(p=>p.spent));
}
// Return via the glass pad, clear the steel pad and use the same ember for both fires.
const glassTrip=[[5,1],[5,4],[10,4],[10,1],[10,4],[11,4],[9,4],[9,14],[7,14],[7,15],[7,14],[1,14],[1,15]];
const toHub=[...glassTrip,[1,12],[2,12],[2,14],[9,14],[9,5]];
const prepare=[...toHub,[3,5],[5,5],[5,3],[6,3]];
const westFire=[[6,5],[2,5],[2,3],[2,5]];
const eastFire=[[10,5],[10,6],[10,5]];
const westFirst=run(9,[...prepare,...westFire,...eastFire,[2,5],[2,2],[1,2],[1,1],[1,5],[9,5],[9,9],[1,9]]);
assert(westFirst.mode==='win'&&westFirst.got===3&&westFirst.elapsed<targets[9]&&!L.finaleLoss);
run(9,[...glassTrip,[1,14],[6,14]]);
assert.match(L.finaleLoss,/plate/);
run(9,[...toHub,[6,5],[6,3],...westFire]);
assert.match(L.finaleLoss,/ember/);
run(9,[...prepare,...westFire,[1,5],[1,1]]);
assert.match(L.finaleLoss,/ember/);
run(9,[[5,1],[5,3],[6,3],[6,5],...eastFire]);
for(let k=0;k<180;k++)machinery(1/120);
assert.match(L.finaleLoss,/bridge/);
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
// Tinder: the cracked crossing doubles as the only fire path to the remote gate.
const tinderMap=puzzles[10].map;
const tinderAnalysis=analyze(tinderMap);
const tinder=turns(tinderAnalysis.route);
const tinderClear=turns(tinderAnalysis.clearRoute);
const checkTinder=r=>{
  assert.equal(r.mode,'win');
  assert(L.open&&!L.tinderLoss&&L.pitSeen);
  assert.deepEqual([...r.mats].sort(),['cork','ember','glass','steel']);
};
checkTinder(run(10,tinderClear));
// Simplifying a path is fine. Bypassing a puzzle requirement is not.
for(const path of [tinderClear,tinder]){
  for(let i=1;i<path.length-1;i++)for(let j=i+1;j<path.length;j++){
    const shortcut=run(10,path.slice(0,i).concat(path.slice(j)));
    if(shortcut.mode==='win')checkTinder(shortcut);
  }
}
// Remove interactions from the grid model, leaving their floor traversable.
for(const tile of ['P','g','e','3']){
  assert.equal(analyze(tinderMap.map(row=>row.replaceAll(tile,'.'))).solvable,false);
}
// Independent aim errors at each turn, reproducible across runs.
let aimSeed=20261213;
function aimError(){
  aimSeed=(Math.imul(aimSeed,1664525)+1013904223)>>>0;
  return .2*(aimSeed/2147483648-1)
}
for(let n=0;n<128;n++){
  const r=run(10,tinder.map(([x,y])=>[x+aimError(),y+aimError()]));
  checkTinder(r);
  assert(r.got===3&&r.elapsed<targets[10]);
}
for(const dx of [-.2,0,.2])for(const dy of [-.2,0,.2]){
  const clear=run(10,tinder.map(([x,y])=>[x+dx,y+dy]));
  checkTinder(clear);
  assert(clear.got===3&&clear.elapsed<targets[10]);
  assert.equal(L.t[1][8],'.');
  assert.equal(L.t[10][6],'_');
}
const press=[[3,8],[2,8],[2,1],[1,1],[2,1],[2,7],[5,7]];
run(10,[[3,8],[6,8]]);
assert.match(L.tinderLoss,/steel/i);
const early=run(10,[...press,[6,7],[6,8],[8,8]]);
assert.equal(early.mode,'play');
for(let k=0;k<240;k++)machinery(1/120);
assert.match(L.tinderLoss,/crossing/);
assert.equal(L.t[11][5],'_');
// A lower-bank ignition must spread gradually, leave real pits and open the far gate.
save.puzzle=true;syncBoardTargets();li=10;L=parse(li);L.open=true;
ball={x:6.5,y:13.5,mat:'ember',vx:-5,vy:0,rot:0,cool:0};mode='play';tilt.x=tilt.y=0;
for(let k=0;k<30&&L.t[13][5]==='W';k++)step(1/120);
assert.equal(L.t[13][5],'.');assert.equal(L.t[11][5],'x');
for(let k=0;k<55;k++)machinery(1/120);
assert.equal(L.t[11][5],'_');assert.equal(L.t[1][8],'W');
for(let k=0;k<185;k++)machinery(1/120);
assert.equal(L.t[10][8],'_');assert.equal(L.t[1][8],'.');assert(!L.tinderLoss);
ball={x:6.5,y:12.4,mat:'cork',vx:0,vy:-3,rot:0,cool:0};mode='play';
for(let k=0;k<60&&mode==='play';k++)step(1/120);
assert.equal(mode,'hole');
// Contact ignites the planks and deflects the marble using normal restitution.
// Coasting without further tilt should leave it on the bank.
for(const speed of [1,3,5,7,9]){
  run(10,[]);tilt.x=tilt.y=0;
  Object.assign(ball,{x:7.5,y:9.68,mat:'ember',vy:speed});
  for(let j=0;j<70&&mode==='play';j++)step(1/120);
  assert.equal(L.t[10][7],'_');
  assert.equal(mode,'play','Tinder contact at speed '+speed);
  assert(ball.vy<0&&ball.y<=10-BR);
}
for(const speed of [6.5,6.51]){
  run(10,[]);
  Object.assign(ball,{x:BR-.01,y:1.5,mat:'glass',vx:-speed});
  collide();
  assert.equal(mode,speed>6.5?'shatter':'play');
}
console.log('Brittle pads, spreading fire and burning bridges and pits behave as checked');
`)
