// Board artwork uses a private seed and never changes the simulation grid.
const Worlds=(()=>{
 const palettes=[
  ['#d39756','#8a4726','#f3be62'],['#606674','#362e31','#dd8953'],
  ['#97b3ac','#37585d','#a6d1ae'],['#a05536','#482127','#e9b357'],
  ['#514769','#201831','#fed16f']
 ];
 let cached;
 function surfaces(id){
  if(cached?.id===id)return cached;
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
   if(id===0||id===3){
    for(let i=0;i<1750;i++){
     const y=rand()*16,x=rand()*14-2;
     g.beginPath();g.moveTo(x,y);
     g.bezierCurveTo(x+1,y+.12*rand(),x+2,y-.14*rand(),x+4,y+.055*rand());
     g.lineWidth=.009+rand()*.035;g.strokeStyle=rand()<.5?'#17090426':'#ffc48021';g.stroke()
    }
    for(let y=0;y<16;y+=2)line(0,y,12,y,'#220f0d44',.027)
   }
   if(id===1||id===2){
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
   if(id===4){
    for(let i=0;i<125;i++){
     const x=rand()*12,y=rand()*16;
     g.fillStyle=rand()<.5?'#937dc221':'#0c06172e';g.beginPath();g.moveTo(x,y);
     g.lineTo(x+rand()*2,y-2);g.lineTo(x+rand()*2,y+1);g.fill()
    }
    for(let i=-16;i<16;i+=3){
     line(i,0,i+16,16,'#eab65240',.023);line(i+16,0,i,16,'#efc26930',.02)
    }
   }
   if(wall&&id!==2){
    for(let y=0;y<16;y++)for(let x=0;x<12;x++){
     g.strokeStyle=metal+(id===4?'bc':'63');g.lineWidth=.026;
     g.strokeRect(x+.055,y+.055,.89,.89)
    }
   }
   const pixels=g.getImageData(0,0,c.width,c.height),a=pixels.data;
   for(let i=0;i<a.length;i+=4){
    const k=(rand()-.5)*(id===2?37:17);
    a[i]+=k;a[i+1]+=k;a[i+2]+=k
   }
   g.putImageData(pixels,0,0);return c
  }
  cached={id,floor:make(false),wall:make(true)};
  return cached
 }
 function trim(g,L,id,size,still){
  if(id<1)return;
  if(!L.ornaments){
   L.ornaments=[];
   L.t.forEach((row,y)=>row.forEach((ch,x)=>{
    if(ch!=='#'||(x*13+y*7+3)%11>0||L.elements?.fan&&L.elements.fan.x===x+.5&&L.elements.fan.y===y+.5)return;
    L.ornaments.push([x+.5,y+.5])
   }))
  }
  const t=still?0:L.age;
  g.save();g.scale(size,size);
  for(const [x,y] of L.ornaments){
   g.save();g.translate(x,y);
   const circle=(r,color)=>{g.beginPath();g.arc(0,0,r,0,7);g.fillStyle=color;g.fill()};
   if(id===1){
    g.fillStyle='#150f13';g.fillRect(-.35,-.23,.7,.46);
    g.fillStyle='#ff9044';g.globalAlpha=.7+.23*Math.sin(t*3+x);
    for(let i=-2;i<=2;i++)g.fillRect(i*.125-.029,-.16,.058,.32)
   }else if(id===2){
    g.rotate(x*y);g.scale(.8,.8);
    for(let i=0;i<6;i++){
     g.rotate(1.05);g.fillStyle=i%2?'#798f49':'#abc16b';
     g.beginPath();g.ellipse(.17,0,.16,.057,.27,0,7);g.fill()
    }
   }else if(id===3){
    g.scale(.87,.87);g.rotate(t*.24*(x%2>1?1:-1));circle(.42,'#261721');
    g.fillStyle='#c78536';
    for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.fillRect(-.055,.28,.11,.125)}
    circle(.34,'#ffdc84');circle(.28,'#543025');
    g.fillStyle='#ebad57';
    for(let i=0;i<6;i++){g.rotate(Math.PI/3);g.fillRect(-.029,0,.058,.305)}
    circle(.115,'#f4cc7a');circle(.065,'#613721')
   }else{
    const glow=g.createRadialGradient(0,0,0,0,0,.52);
    glow.addColorStop(0,'#dfacff');glow.addColorStop(1,'#9642ff00');circle(.52,glow);
    g.globalAlpha=.78+.11*Math.sin(t*2+x);
    for(const sign of [-1,1]){
     g.fillStyle=sign<0?'#e8d6ff':'#9565ee';g.beginPath();g.moveTo(0,-.34);g.lineTo(sign*.18,0);g.lineTo(0,.34);g.fill()
    }
   }
   g.restore()
  }
  g.restore()
 }
 return {surfaces,trim}
})();
