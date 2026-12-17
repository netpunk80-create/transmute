// Puzzle checker for Transmute boards. Run: node puzzle-check.cjs
// Grid model: four-way steps between tile centers, no momentum. It answers the
// puzzle questions a route length cannot: can the board be lost by doing
// things in the wrong order, and which actions cause that?
//
// Tiles: # wall  M magnet  W wooden gate  = wooden bridge over water  ~ water
//        x cracked boards  O hole  D iron door  P plate  p flood plate  u lift plate
//        b balance plate  = starts raised  + starts submerged
//        * coin  S start  G goal  < > ^ v currents (water)
//        s g c e  reusable pads (steel glass cork ember)
//        1 2 3 4  brittle pads that crumble after one use (same order)
// Fire: an ember that rolls into a gate or onto a bridge ignites every connected
// W and = tile. An ember on a bridge falls into the water below.
// Burned gates become floor and burned bridges become water.
// Cracked boards are wood too: an ember that touches them burns the group and
// bounces off; the burned boards leave pits nothing can cross.
const PAD={s:'steel',g:'glass',c:'cork',e:'ember','1':'steel','2':'glass','3':'cork','4':'ember'};
const DIRS=[[1,0],[-1,0],[0,1],[0,-1]];

function analyze(map){
  const H=map.length,W=map[0].length,at=(r,c)=>map[r][c];
  // Split wood at moving spans. Only the spans above water conduct fire.
  const floods=map.some(row=>row.includes('p'));
  const lifts=map.some(row=>row.includes('u'));
  const swaps=map.some(row=>row.includes('b'));
  const moving=floods||lifts||swaps;
  const kind=k=>k==='='||k==='+'?k:'wood';
  let downBefore=0,downAfter=0;
  const group=map.map(row=>[...row].map(()=>-1));let groups=0;
  for(let r=0;r<H;r++)for(let c=0;c<W;c++){
    if(!'W=+x'.includes(at(r,c))||group[r][c]>=0)continue;
    if(at(r,c)==='+'||(lifts&&at(r,c)==='='))downBefore|=1<<groups;
    if((floods||swaps)&&at(r,c)==='=')downAfter|=1<<groups;
    const q=[[r,c]];group[r][c]=groups;
    while(q.length){const [y,x]=q.pop();for(const [dy,dx] of DIRS){const ny=y+dy,nx=x+dx;
      if(ny<0||nx<0||ny>=H||nx>=W||group[ny][nx]>=0||!'W=+x'.includes(at(ny,nx)))continue;
      if(moving&&kind(at(y,x))!==kind(at(ny,nx)))continue;
      group[ny][nx]=groups;q.push([ny,nx])}}
    groups++}
  if(groups>32)throw Error('Wood groups exceed checker mask size');
  const linked=Array.from({length:groups},(_,g)=>1<<g);
  if(moving)for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const g=group[y][x];if(g<0)continue;
    for(const h of [group[y+1]?.[x],group[y][x+1]]){
      if(!(h>=0)||g===h)continue;
      linked[g]|=1<<h;linked[h]|=1<<g;
    }
  }
  // A bridge can join two pieces only while both are still intact.
  function connected(g,burned){
    let mask=1<<g,pending=mask;
    while(pending){
      const i=31-Math.clz32(pending);
      const more=linked[i]&~mask&~burned;
      pending=(pending&~(1<<i))|more;mask|=more;
    }
    return mask
  }
  const brittle=[],coins=[];let start,goal;
  for(let r=0;r<H;r++)for(let c=0;c<W;c++){const k=at(r,c);
    if('1234'.includes(k))brittle.push(r*W+c);if(k==='*')coins.push(r*W+c);
    if(k==='S')start=[r,c];if(k==='G')goal=[r,c]}
  // State: r,c,material,open,burnedMask,spentMask,coinMask
  const key=s=>s.join(',');
  function moves([r,c,m,open,burned,spent,got]){
    const out=[];
    for(const [dy,dx] of DIRS){
      const y=r+dy,x=c+dx;if(y<0||x<0||y>=H||x>=W)continue;
      let k=at(y,x),nm=m,no=open,nb=burned,ns=spent,ng=got,event=null;
      const g=group[y][x],isBurned=g>=0&&(burned>>g&1);
      if(k==='#'||k==='M'||k==='O')continue;
      const submerged=open?downAfter:downBefore;
      const fireMask=g<0?0:connected(g,burned|submerged);
      if(k==='W'&&!isBurned){if(m!=='ember')continue;nb|=fireMask;event='burn'}
      if(k==='='||k==='+'){if(isBurned||((submerged>>g)&1)){k='~'}else if(m==='ember')continue}
      // Shift Change, Last Call and Full Circle allow waiting for T until the plate locks it shut.
      if(k==='T'&&open)continue;
      if(k==='D'&&!open)continue;
      if('~<>^v'.includes(k)&&m!=='cork')continue;
      if(k==='x'){
        if(isBurned||m==='steel')continue;
        if(m==='ember'){out.push([[r,c,m,open,burned|fireMask,spent,got],'burn']);continue}}
      const bi=brittle.indexOf(y*W+x);
      if(PAD[k]&&!(bi>=0&&(spent>>bi&1))&&PAD[k]!==m){nm=PAD[k];event=(bi>=0?'brittle ':'')+nm;if(bi>=0)ns|=1<<bi}
      if('Ppub'.includes(k)&&nm==='steel'&&!open){no=1;event='plate'}
      const ci=coins.indexOf(y*W+x);if(ci>=0)ng|=1<<ci;
      out.push([[y,x,nm,no,nb,ns,ng],event])}
    return out}
  function explore(from,withCoins){
    const seen=new Map([[key(from),from]]),q=[from],parent=new Map();
    while(q.length){const s=q.shift();for(const [n,ev] of moves(s)){if(!withCoins)n[6]=0;const k=key(n);
      if(!seen.has(k)){seen.set(k,n);parent.set(k,[key(s),ev]);q.push(n)}}}
    return {seen,parent}}
  const s0=[start[0],start[1],'steel',0,0,0,0];
  const plain=explore(s0,false);
  const won=s=>s[0]===goal[0]&&s[1]===goal[1];
  // Reverse reachability: which states can still reach the goal?
  const alive=new Set();const rev=new Map();
  for(const [k,s] of plain.seen)for(const [n] of moves(s)){n[6]=0;const nk=key(n);if(!rev.has(nk))rev.set(nk,[]);rev.get(nk).push(k)}
  const q=[];for(const [k,s] of plain.seen)if(won(s)){alive.add(k);q.push(k)}
  while(q.length){const k=q.pop();for(const p of rev.get(k)||[])if(!alive.has(p)){alive.add(p);q.push(p)}}
  const solvable=alive.has(key(s0));
  // Traps: an action from a live state that leads to a dead one.
  const traps=new Map();
  for(const [k,s] of plain.seen){if(!alive.has(k))continue;
    for(const [n,ev] of moves(s)){n[6]=0;const nk=key(n);if(ev&&!alive.has(nk)){const t=ev+' at '+n[1]+','+n[0];traps.set(t,(traps.get(t)||0)+1)}}}
  const dead=[...plain.seen.keys()].filter(k=>!alive.has(k)).length;
  // Shortest clear and shortest three-coin clear.
  // Returns the step count and the cell route as 'xy' hex waypoints.
  let route=null,clearRoute=null;
  const shortest=withCoins=>{const all=(1<<coins.length)-1;const from=new Map([[key(s0),null]]);let frontier=[s0],d=0;
    while(frontier.length){const next=[];for(const s of frontier){if(won(s)){
        if(withCoins&&s[6]!==all)continue; // Reaching the goal ends an Adventure run.
        const cells=[];for(let k=key(s);k;k=from.get(k))cells.unshift(k.split(',').slice(0,2).map(Number));
        const path=cells.map(([r,c])=>c.toString(16)+r.toString(16)).join(' ');
        if(withCoins)route=path;else clearRoute=path;
        return d}
      for(const [n] of moves(s)){if(!withCoins)n[6]=0;const k=key(n);if(!from.has(k)){from.set(k,key(s));next.push(n)}}}frontier=next;d++}
    return null};
  // Irreversible actions on the shortest clear: how many decisions matter.
  const path=[];{const k0=key(s0);let end=null;for(const [k,s] of plain.seen)if(won(s)&&alive.has(k)){end=k;break}
    // reconstruct a BFS path to the first goal state found
    let k=end;while(k&&k!==k0){const [p,ev]=plain.parent.get(k);if(ev)path.unshift(ev+' at '+k.split(',').slice(0,2).reverse().join(','));k=p}}
  const clear=shortest(false),coinSteps=shortest(true);
  return {solvable,clear,coins:coinSteps,clearRoute,route,states:plain.seen.size,dead,traps:[...traps.keys()],actions:path}
}

module.exports={analyze};
if(require.main===module){
  const src=require('fs').readFileSync(require('path').join(__dirname,'index.html'),'utf8');
  const block=src.slice(src.indexOf('const puzzles='),src.indexOf('// end puzzles'));
  const puzzles=eval('('+block.slice(block.indexOf('{'),block.lastIndexOf('}')+1)+')');
  let ok=true;
  for(const [i,b] of Object.entries(puzzles)){
    if(b.preview||+i>=20)continue; // The public checker covers the Workshop and Foundry.
    const r=analyze(b.map);
    const good=r.solvable&&r.coins!==null&&r.traps.length>0;
    ok=ok&&good;
    console.log(`${+i+1} ${b.name}: ${good?'puzzle':'CHECK'} · clear ${r.clear} · 3 coins ${r.coins} · ${r.dead}/${r.states} states lost`);
    console.log('   order: '+r.actions.join(' → '));
    console.log('   traps: '+r.traps.join('; '));
  }
  if(!ok)process.exit(1);
}
