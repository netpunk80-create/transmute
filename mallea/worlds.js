// Board artwork uses a private seed and never changes the simulation grid.
const Worlds=(()=>{
 const palettes=[
  ['#d39756','#8a4726','#f3be62'],['#606674','#362e31','#dd8953'],
  ['#97b3ac','#37585d','#a6d1ae'],['#a05536','#482127','#e9b357'],
  ['#514769','#201831','#fed16f']
 ];
 // Cached chapter textures for both Canvas and WebGL. Each surface is 48px per tile.
function finishSurface(g,id,wall,layout,rand){
 const stone=id===2,wood=id===3;
 const [floor,face,lip,edge,shade]=stone
   ?['#adc6bd','#244851','#87bbaf','#102e39','#0e2732']
   :wood?['#bb7750','#462128','#c08650','#2c141d','#200f18']
   :['#9486b0','#251c39','#b79c79','#130f22','#100d23'];
 const field=g.createLinearGradient(3,0,9,16);
 field.addColorStop(0,wall?face:floor);
 field.addColorStop(.53,wall?(stone?'#335b60':wood?'#522829':'#352850'):(stone?'#bdd0c1':wood?'#cc8758':'#ab9ac2'));
 field.addColorStop(1,wall?face:floor);
 g.fillStyle=field;g.fillRect(0,0,12,16);
 function line(x,y,u,v,color,width){
   g.beginPath();g.moveTo(x,y);g.lineTo(u,v);
   g.strokeStyle=color;g.lineWidth=width;g.stroke()
 }
 if(stone){
   // Staggered limestone courses, finer and paler on the walking surface.
   const h=wall?1:2,w=wall?2:3;
   for(let y=0;y<16;y+=h)for(let x=y/h%2?-w/2:0;x<12;x+=w){
     g.fillStyle='rgba(6,44,53,'+rand()*.068+')';g.fillRect(x,y,w,h);
     g.strokeStyle=wall?'#07152067':'#24443f4d';g.lineWidth=wall?.038:.024;g.strokeRect(x,y,w,h);
     line(x+.035,y+.045,x+w-.035,y+.045,'#ecffe540',.021);
     for(let n=0;n<36;n++){
       const px=x+rand()*w,py=y+rand()*h;
       line(px,py,px+rand()*.085,py-.009,rand()<.5?'#f0fff231':'#28404221',rand()*.033)
     }
   }
 }else if(wood){
   // Warm long grain. The fixed walls carry narrow rubbed bronze edges.
   for(let n=0;n<1700;n++){
     const x=rand()*15-3,y=rand()*16,d=rand()*.18;
     g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+1,y+d,x+2,y-d,x+3.8,y+.07);
     g.lineWidth=.011+rand()*.029;g.strokeStyle=rand()<.5?'#2c0c141a':'#ffe18b19';g.stroke()
   }
   for(let y=0;y<16;y+=wall?1:2){
     line(0,y,12,y,'#320c1650',.038);line(0,y+.04,12,y+.04,'#f6bf8126',.02)
   }
 }else{
   // Amethyst stone with broad facets. No gold grid or gem-shaped markings.
   for(let n=0;n<86;n++){
     const x=rand()*14-1,y=rand()*19-1;
     g.fillStyle=rand()<.48?'#e9dafa13':'#221d4510';
     g.beginPath();g.moveTo(x,y);g.lineTo(x+rand()*3,y-2);g.lineTo(x+rand(),y+1.4);g.fill()
   }
   for(let n=0;n<18;n++){
     const x=rand()*14-1,y=rand()*16;
     line(x,y,x+2.4,y-2.8,'#f3d9ff15',.022)
   }
 }
 if(!wall)return;
 // Trace only exposed sides. Adjacent wall tiles read as one solid obstacle.
 const solid=(x,y)=>layout[y]?.[x]==='#';
 for(let y=0;y<16;y++)for(let x=0;x<12;x++)if(solid(x,y)){
   for(const [dx,dy] of [[0,-1],[1,0],[0,1],[-1,0]]){
     if(solid(x+dx,y+dy))continue;
     g.save();g.translate(x+.5,y+.5);g.rotate(Math.atan2(dy,dx)+Math.PI/2);
     g.fillStyle=edge;g.fillRect(-.5,-.5,1,.105);
     g.fillStyle=(dy===1||dx===1)?shade:lip;g.fillRect(-.5,-.46,1,.067);
     g.fillStyle=lip+(dy===1||dx===1?'85':'51');g.fillRect(-.48,-.38,.96,.026);
     g.restore()
   }
 }
}
 let cached;
 function surfaces(id,L){
  const layout=L.t,outline=id<2?'':layout.map(row=>row.map(k=>k==='#'?1:0).join('')).join('');
  if(cached?.id===id&&cached.outline===outline)return cached;
  let state=923+id;
  const rand=()=>((state=state*16807%2147483647)/2147483647);
  function make(wall){
   const c=document.createElement('canvas');c.width=576;c.height=768;
   const g=c.getContext('2d'),metal=palettes[id][2];
   g.fillStyle=palettes[id][+wall];g.fillRect(0,0,c.width,c.height);
   g.scale(48,48);
   function line(x,y,u,v,col,w){
    g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=col;g.lineWidth=w;g.stroke()
   }
   function dot(x,y,r,col){
    g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()
   }
   function bolt(x,y){
    dot(x,y,.073,'#120f13');dot(x,y-.011,.056,metal);dot(x-.018,y-.028,.018,'#ffedc4')
   }
   if(id>=2)finishSurface(g,id,wall,layout,rand);
   if(id===0){
    for(let i=0;i<1750;i++){
     const y=rand()*16,x=rand()*14-2;
     g.beginPath();g.moveTo(x,y);
     g.bezierCurveTo(x+1,y+.12*rand(),x+2,y-.14*rand(),x+4,y+.055*rand());
     g.lineWidth=.009+rand()*.035;g.strokeStyle=rand()<.5?'#17090426':'#ffc48021';g.stroke()
    }
    for(let y=0;y<16;y+=2)line(0,y,12,y,'#220f0d44',.027)
   }
   if(id===1){
    const stone=id===2,h=wall?1:stone?1.5:2,w=wall?2:3;
    for(let y=0;y<16;y+=h)for(let x=stone&&y/h%2?-w/2:0;x<12;x+=w){
     g.fillStyle='rgba(0,12,18,'+rand()*.14+')';g.fillRect(x,y,w,h);
     g.strokeStyle='#11141aba';g.lineWidth=wall?.055:.025;g.strokeRect(x,y,w,h);
     line(x+.03,y+.04,x+w-.03,y+.04,'#fff7da65',.026);
     line(x+.04,y+.04,x+.04,y+h-.03,'#fff7da44',.023);
     if(stone){
      for(let i=0;i<(wall?95:24);i++){
       const a=x+rand()*w,b=y+rand()**4*.24;
       dot(a,b,rand()*.048,rand()<.55?'#29462d66':'#94ae5455')
      }
     }else{
      for(const a of [x+.15,x+w-.15])for(const b of [y+.15,y+h-.15])bolt(a,b);
      if(wall)line(x+.3,y+.15,x+w-.3,y+.15,metal,.045)
     }
    }
    if(!stone)for(let i=0;i<1900;i++){
     const x=rand()*12,y=rand()*16;
     line(x,y,x+rand(),y-.014,'#fff8f210',.012)
    }
   }
   if(wall&&id<2){
    for(let y=0;y<16;y++)for(let x=0;x<12;x++){
     g.strokeStyle=metal+(id===4?'bc':'63');g.lineWidth=.026;
     g.strokeRect(x+.055,y+.055,.89,.89)
    }
   }
   const pixels=g.getImageData(0,0,c.width,c.height),a=pixels.data;
   for(let i=0;i<a.length;i+=4){
    const k=(rand()-.5)*(id===2?23:id===4?11:17);
    a[i]+=k;a[i+1]+=k;a[i+2]+=k
   }
   g.putImageData(pixels,0,0);return c
  }
  cached={id,outline,floor:make(false),wall:make(true)};
  return cached
 }
 function trim(g,L,id,size){
   if(id!==1)return;
   g.save();g.scale(size,size);
   L.t.forEach((row,y)=>row.forEach((k,x)=>{
     if(k!=='#'||(x*13+y*7+3)%11||L.elements?.fan&&L.elements.fan.x===x+.5&&L.elements.fan.y===y+.5)return;
     g.fillStyle='#160f14';g.fillRect(x+.15,y+.27,.7,.46);
     g.fillStyle='#b26740';
     for(let i=-2;i<=2;i++)g.fillRect(x+.47+i*.125,y+.34,.058,.32)
   }));
   g.restore()
 }
 // A broken plank reads as a hazard even against pale Vault stone.
function fracture(g,x,y){
 g.save();
 g.beginPath();g.rect(0,0,1,1);g.clip();
 g.fillStyle='#61382046';g.fillRect(0,0,1,1);
 for(const h of [.02,.51]){
   g.fillStyle='#35213159';g.fillRect(0,h,1,.037);
   g.fillStyle='#ffdead7d';g.fillRect(0,h+.037,1,.027)
 }
 if((x+y)%2){g.translate(1,0);g.scale(-1,1)}
 const d=((3*x+5*y)%5-2)*.037;
 g.translate(d,0);
 g.lineJoin='miter';
 function crack(){
   g.beginPath();g.moveTo(.31,-.03);g.lineTo(.63,.29);g.lineTo(.37,.56);
   g.lineTo(.52,.75);g.lineTo(.32,1.05);
   g.moveTo(.47,.48);g.lineTo(.72,.48);g.lineTo(.89,.36);
   g.stroke()
 }
 g.translate(.023,.017);g.lineWidth=.095;g.strokeStyle='#ffe2a9';crack();
 g.translate(-.036,-.017);g.lineWidth=.066;g.strokeStyle='#271627';crack();
 g.restore()
}
 return {surfaces,trim,fracture}
})();
