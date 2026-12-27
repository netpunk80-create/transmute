// Coordinates follow the game grid. Positive Z points toward the player.
function workshop(T,host,levels,field,paintPad,visualScale){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:false});
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=T.PCFSoftShadowMap;
 const loader=new T.TextureLoader();
 function texture(url){
   const t=loader.load(url);t.colorSpace=T.SRGBColorSpace;t.minFilter=T.LinearFilter;return t
 }
 const oak=texture('oak.webp'),walnut=texture('walnut.webp'),studio=texture('studio.webp');
 studio.mapping=T.EquirectangularReflectionMapping;
 const corkMap=texture('cork.webp'),lava=texture('ember.webp');
 const shared=new Set([oak,walnut,studio,corkMap,lava]);
 const cam=new T.OrthographicCamera(0,12,16,0,.1,50);
 cam.position.z=22;
 let board,index=-1;
 host.prepend(renderer.domElement);
 function assemble(level,L){
 const night=levels[level].day!==undefined,forge=(L.trial?L.trial.n>0:level>=10)&&!night,map=L.map||levels[level].map;
 const chapter=night?0:(L.trial?.n??Math.floor(level/10));
 const artMaps=chapter&&typeof Worlds!=='undefined'?Worlds.surfaces(chapter,L):null;
 function painted(canvas){
   const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;return t
 }
 const scene=new T.Scene();
 scene.environment=studio;
 const sun=new T.DirectionalLight(night?0xd9ebff:[0xfff0db,0xffdab3,0xe6ffff,0xffdfb3,0xf4eaff][chapter],2.05);
 sun.position.set(-2,18,14);sun.target.position.set(6,8,0);
 sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
 Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:36});
 sun.shadow.bias=-.0003;sun.shadow.normalBias=.008;
 scene.add(sun,sun.target,new T.HemisphereLight(0xfff8ef,0xe5b496,1.1));
 function metal(color,roughness=.29,metalness=.65){
   return new T.MeshStandardMaterial({color,roughness,metalness})
 }
 const brass=metal(night?0xcbdfff:forge?0xf29462:0xffc466),dark=metal(0x512812),gold=metal(0xffc138,.22,.52),iron=metal(0x8a898c),black=metal(0x151111);
 const wood=new T.MeshStandardMaterial({map:artMaps?painted(artMaps.wall):walnut,color:night?0x867b99:chapter===3?0xc3b7bc:0xffffff,roughness:chapter===1?.42:.62,metalness:chapter===1?.28:.04});
 function mesh(geo,mat,x,y,z,parent=scene){
   const o=new T.Mesh(geo,mat);o.position.set(x,16-y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o
 }
 function block(x,y,w,h,z,d,mat,parent){
   const b=Math.min(.045,w*.2,h*.2,d*.3),s=new T.Shape();
   const a=w/2-b,c=h/2-b;
   s.moveTo(-a,-c);s.lineTo(a,-c);s.lineTo(a,c);s.lineTo(-a,c);s.closePath();
   const g=new T.ExtrudeGeometry(s,{depth:d-2*b,bevelSegments:2,bevelSize:b,bevelThickness:b});
   if(mat===wood){
     const {position:p,uv}=g.attributes;
     for(let i=0;i<p.count;i++){
       const u=x+p.getX(i),v=y-p.getY(i);
       if(artMaps)uv.setXY(i,u/12,1-(y-p.getY(i))/16);else uv.setXY(i,w<h?v/16:u/12,w<h?u/12:v/16)
     }
   }
   return mesh(g,mat,x,y,z+b,parent)
 }
 function ring(x,y,r,t,z,m,parent){
   return mesh(new T.TorusGeometry(r,t,10,56),m,x,y,z,parent)
 }
 function disc(x,y,r,z,m,parent){
   return mesh(new T.CircleGeometry(r,56),m,x,y,z,parent)
 }
 function art(x,y,w,h,z,draw,parent=scene){
   const c=document.createElement('canvas');c.width=192*w;c.height=192*h;
   const g=c.getContext('2d');g.scale(192,192);draw(g);
   const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
   const o=mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}),x,y,z,parent);
   o.castShadow=false;return o
 }
 function radial(g,r,colors){
   const q=g.createRadialGradient(0,0,0,0,0,r);
   colors.forEach((c,i)=>q.addColorStop(i/(colors.length-1),c));
   g.fillStyle=q;g.beginPath();g.arc(0,0,r,0,7);g.fill()
 }
 function stroke(g,p,color,width){
   g.strokeStyle=color;g.lineWidth=width;g.beginPath();
   for(const [x,y] of p)g.lineTo(x,y);g.stroke()
 }
 const floor=mesh(new T.PlaneGeometry(12,16),new T.MeshLambertMaterial({map:artMaps?painted(artMaps.floor):oak,color:night?0xb9d7ff:0xffffff}),6,8,0);
 floor.castShadow=false;
 const gates=[],coins=[],switches=[],magnets=[],timed=[],rotors=[],brittle=[],pits=[];
 // Coalesce adjacent wall cells without changing the playable footprint.
 const used=new Set();
 const wall=(x,y)=>map[y]?.[x]==='#'&&!used.has(y*12+x);
 for(let y=0;y<16;y++)for(let x=0;x<12;x++){
   if(!wall(x,y))continue;
   let w=1,h=1;
   while(wall(x+w,y))w++;
   while(wall(x,y+h))h++;
   if(w>=h)h=1;else w=1;
   for(let k=0;k<w*h;k++)used.add((y+Math.floor(k/w))*12+x+k%w);
   block(x+w/2,y+h/2,w-.025,h-.025,0,.42,wood);
   if(chapter===1)for(const side of w+h>2?[-1,1]:[0]){
     const X=x+w/2+side*(w-1)*.5,Y=y+h/2+side*(h-1)*.5;
     disc(X,Y,.092,.425,brass);disc(X,Y,.044,.432,dark)
   }
 }
 const red=metal(0xdd3825,.32,.28),mint=metal(0x69ebdb);
 // Keep timber and iron distinct from these chapters' wall textures.
 const vaultTimber=L.gold&&map.some(row=>row.includes('W'));
 const timber=L.well||L.rewind||vaultTimber?metal(0xdc893e,.76,.02):wood;
 const doorBars=L.well||L.rewind||vaultTimber?metal(0xd9efff,.38,.38):iron;
 const emberLight=new T.MeshBasicMaterial({color:0xffbb50});
 for(let j=0;j<16;j++)for(let i=0;i<12;i++){
   const ch=map[j][i],x=i+.5,y=j+.5;
   if(ch==='O'||ch==='G'){
     const end=ch==='G';
     ring(x,y,.403,.063,.025,dark);ring(x,y,.404,.041,.076,end?gold:brass);
     art(x,y,1,1,.072,g=>{
       g.translate(.5,.5);
       radial(g,.38,end?['#0c0809','#1e1111','#6b3913','#f3bc54']:['#020100','#020101','#090503','#35190e']);
       if(end){
         g.beginPath();g.arc(0,0,.344,.12,Math.PI-.12);
         g.lineWidth=.035;g.strokeStyle='#ffda90';g.stroke()
       }
     })
     if(end)ring(x,y,.475,.014,.08,new T.MeshBasicMaterial({color:0xffec86}))
   }
   if(ch==='M'){
     block(x,y,.97,.97,0,.24,black);
     block(x,y-.18,.72,.3,.24,.16,red);
     for(const sign of [-1,1]){
       block(x+sign*.23,y+.035,.25,.42,.24,.16,red);
       block(x+sign*.23,y+.30,.25,.15,.24,.16,iron)
     }
     magnets.push(disc(x,y-.18,.091,.41,emberLight))
   }
   if(ch==='T'){
     const bars=new T.Group();scene.add(bars);timed.push(bars);
     const vertical=map[j-1]?.[i]==='#'&&map[j+1]?.[i]==='#';
     for(const offset of [-.35,0,.35]){
       block(x+(vertical?0:offset),y+(vertical?offset:0),vertical?1:.15,vertical?.15:1,0,.27,brass,bars)
     }
     block(x,y,.96,.96,0,.023,mint)
   }
   if(ch==='R'){
     const arm=new T.Group();arm.position.set(x,16-y,0);scene.add(arm);rotors.push(arm);
     block(0,16,2.98,.30,.12,.2,black,arm);
     block(0,16,2.9,.18,.32,.06,brass,arm);
     for(const a of [-1.32,0,1.32])disc(a,16,a?.08:.215,.41,emberLight,arm);
     disc(0,16,.14,.42,dark,arm)
   }
   if('egsc'.includes(ch)){
     art(x,y,1,1,.07,g=>paintPad(g,ch))
   }
   if('1234'.includes(ch)){
     // One-shot pads look normal until used, then power off to gray.
     const group=new T.Group(),off=new T.Group();scene.add(group,off);brittle.push({x,y,group,off});
     art(x,y,1,1,.07,g=>paintPad(g,ch),group);
     art(x,y,1,1,.07,g=>paintPad(g,ch,true),off)
   }
   if(ch==='='){
     // Wooden bridge over water; it burns away with the wood it touches.
     const group=new T.Group();scene.add(group);gates.push({i,j,group});
     const vertical=map[j-1]?.[i]==='='||map[j+1]?.[i]==='=';
     for(let n=-1.5;n<=1.5;n++)block(x+(vertical?0:n*.245),y+(vertical?n*.245:0),vertical?.98:.22,vertical?.22:.98,.02,.07,L.exchangePlate||vaultTimber?timber:wood,group);
     for(const a of [-.38,.38])for(const b of [-.38,.38])disc(x+a,y+b,.035,.095,brass,group)
   }
   if(ch==='*'){
     const group=new T.Group();scene.add(group);coins.push(group);
     disc(x,y,.366,.10,dark,group);ring(x,y,.323,.024,.117,brass,group);
     art(x,y,1,1,.125,g=>{
       g.translate(.5,.5);
       radial(g,.307,['#fff5ad','#edaf32','#e9a629','#ffde69']);
       for(let k=0;k<10;k++){
         const point=n=>[Math.sin(n*Math.PI/5)*(n%2?.12:.266),-Math.cos(n*Math.PI/5)*(n%2?.12:.266)];
         g.beginPath();g.moveTo(0,0);g.lineTo(...point(k));g.lineTo(...point(k+1));g.fillStyle=k%2?'#904008':'#652807';g.fill()
       }
     },group)
   }
   if(ch==='W'||ch==='D'){
     const group=new T.Group();scene.add(group);gates.push({i,j,group});
     const door=ch==='D',vertical=[-1,1].some(d=>map[j+d]?.[i]===ch)||(![ -1,1 ].some(d=>map[j][i+d]===ch)&&map[j-1]?.[i]==="#");
     const rail=(a,b,w,h,z,d,m)=>vertical?block(x+b,y+a,h,w,z,d,m,group):block(x+a,y+b,w,h,z,d,m,group);
     for(let n=-2;n<=2;n++)rail(n*.19,0,.145,.96,.01,.24,door?doorBars:timber);
     for(const n of [-.35,.35]){
       rail(0,n,.99,.15,.25,.08,door?black:dark);
       for(const k of [-.37,.37])disc(x+(vertical?n:k),y+(vertical?k:n),.045,.345,brass,group)
     }
   }
 }
 for(const {x,y} of L.plates){
   block(x,y,.86,.86,0,.11,dark);
   block(x,y,.73,.73,.10,.025,brass);
   switches.push(block(x,y,.57,.57,.13,.16,new T.MeshStandardMaterial({color:0xffd671,metalness:.27,roughness:.42})));
   for(const dx of [-.33,.33])for(const dy of [-.33,.33])disc(x+dx,y+dy,.039,.12,dark)
 }
 // Pits left by burned cracked boards (pilot boards), hidden until they burn.
 map.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch!=='x')return;
   const group=new T.Group();scene.add(group);pits.push({i,j,group});group.visible=false;
   art(i+.5,j+.5,1,1,.03,g=>{const q=g.createRadialGradient(.5,.5,.05,.5,.5,.72);q.addColorStop(0,'#030100');q.addColorStop(1,'#2a1408');g.fillStyle=q;g.fillRect(0,0,1,1)},group)}));
 map.forEach((row,y)=>{
   for(const match of row.matchAll(/x+/g)){
     const length=match[0].length;
     art(match.index+length/2,y+.5,length,1,.014,g=>{
   if(chapter>=2){
     for(let k=0;k<length;k++){
       g.save();g.translate(k,0);Worlds.fracture(g,match.index+k,y);g.restore()
     }
     return
   }
   let seed=45;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
   for(let j=0;j<3;j++){
     let a=j*.38+.12,pts=[];
     for(let i=0;i<=length*10;i++){
       a+=(rand()-.5)*.095;pts.push([i/10,a]);
       if(rand()<.15)stroke(g,[[i/10,a],[i/10+.16,a-.13],[i/10+.32,a-.29]],'#37180b',.018)
     }
     stroke(g,pts,'#ffe399',.067);g.translate(0,-.032);stroke(g,pts,'#331406',.05)
   }
     })
   }
 });
 // Use grid-space UVs so waves continue across cell boundaries.
 const wet=new Set(L.water.map(p=>Math.floor(p.y)*12+Math.floor(p.x)));
 const water=new T.ShaderMaterial({
   uniforms:{t:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 v;uniform float t;
   void main(){vec2 p=v*2.;float b=0.;
   for(int i=0;i<5;i++){p+=.32*sin(p.yx*2.2+t+float(i));b+=sin(p.x*3.+p.y*2.+float(i)+t*.4);p=mat2(.8,-.6,.6,.8)*p;}
   float f=pow(max(0.,1.-abs(b)*.64),5.);
   vec2 d=min(v,1.-v)*vec2(2.,1.);
   gl_FragColor=vec4((vec3(.025,.405,.544)+.022*b+f*vec3(.16,.21,.19)),1.);}`
 });
 if(wet.size){
   const pos=[],uv=[];
   for(const {x,y} of L.water){
     for(const [a,b] of [[-1,-1],[-1,1],[1,1],[-1,-1],[1,1],[1,-1]]){
       const X=x+a*.5,Y=y+b*.5;
       pos.push(X,16-Y,.015);uv.push(X,Y)
     }
     for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){
       if(x+a>0&&x+a<12&&wet.has(Math.floor(y+b)*12+Math.floor(x+a)))continue;
       block(x+a*.46,y+b*.46,a?.08:1,b?.08:1,.02,.055,dark)
     }
   }
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
   mesh(geo,water,0,16,0).castShadow=false
 }
 // Batch nonmoving parts per material, keeping each destructible gate independent.
 function batch(group){
   const sets=new Map();
   for(const part of group.children){
     if(!part.isMesh||part.material.transparent||switches.includes(part)||magnets.includes(part)||part.material===water)continue;
     if(!sets.has(part.material))sets.set(part.material,[]);
     sets.get(part.material).push(part)
   }
   for(const [material,parts] of sets){
     if(parts.length<2)continue;
     const result=new T.BufferGeometry(),values={position:[],normal:[],uv:[]};
     for(const part of parts){
       const g=part.geometry.index?part.geometry.toNonIndexed():part.geometry;
       g.translate(...part.position.toArray());
       for(const key of Object.keys(values))values[key].push(...g.attributes[key].array);
       group.remove(part);g.dispose();part.geometry.dispose()
     }
     for(const [key,array] of Object.entries(values))result.setAttribute(key,new T.Float32BufferAttribute(array,key==='uv'?2:3));
     mesh(result,material,0,16,0,group)
   }
 }
 batch(scene);gates.forEach(g=>batch(g.group));
 const steel=metal(0xd7eaff,.245,.77);
 const glass=new T.MeshPhysicalMaterial({
   color:0x9deaff,transmission:.92,thickness:.62,ior:1.52,
   roughness:.045,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.9
 });
 const cork=new T.MeshStandardMaterial({
   map:corkMap,bumpMap:corkMap,bumpScale:.018,roughness:.94
 });
 const ember=new T.MeshStandardMaterial({
   map:lava,bumpMap:lava,bumpScale:-.014,roughness:.87,
   emissive:0xffcc78,emissiveMap:lava
 });
 const axis=new T.Vector3();
 let previous=null,lastX=0,lastY=0;
 const marble=mesh(new T.SphereGeometry(.3,40,24),steel,.5,.5,.31);
 const glow=new T.PointLight(0xff6109,0,2);scene.add(glow);
 const contact=art(0,0,1,1,.04,g=>{g.translate(.5,.5);radial(g,.48,['#1b0801ef','#25120997','#270e0000'])});
 const materials={steel,cork,glass,ember};
 function dispose(){
   const all=new Set([...Object.values(materials),water,emberLight,mint]);
   scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();all.add(o.material)}});
   for(const m of all){if(m.map&&!shared.has(m.map))m.map.dispose();m.dispose()}
   sun.shadow.dispose()
 }
 function draw(t,L,b,cv){
   if(renderer.domElement.width!==cv.width)renderer.setSize(cv.width,cv.height,false);
   for(const {i,j,group} of gates)group.visible=L.t[j][i]==='W'||L.t[j][i]==='='||(L.t[j][i]==='D'&&!L.open);
   for(const p of pits)p.group.visible=L.t[p.j][p.i]==='_';
   for(const p of brittle){const used=L.pads.some(q=>q.spent&&q.x===p.x&&q.y===p.y);p.group.visible=!used;p.off.visible=used}
   coins.forEach((c,i)=>{c.visible=!L.coins[i].got;c.position.z=.012*Math.sin(2*t+i)});
   const travelPlate=L.press&&!L.press.buoy?Math.min(1,(L.age-L.press.start)/.16):1;
   switches.forEach(o=>o.position.z=L.open?.16-.095*travelPlate:.16);
   timed.forEach((o,i)=>o.visible=L.gates[i].closed);
   rotors.forEach(o=>o.rotation.z=-L.age*.72);
   magnets.forEach((o,i)=>o.material=field(L.mags[i])?emberLight:mint);
   water.uniforms.t.value=t*.21;
   const floating=b.mat==='cork'&&b.onWater;
   const bob=floating ? .032*Math.sin(t*5):0;
   marble.position.set(b.x,16-b.y+bob+(b.lift||0),.31*visualScale+bob);
   marble.scale.setScalar(visualScale*b.s*b.a);
   marble.visible=!b.hide;
   marble.material=materials[b.mat];
   // Roll around the axis perpendicular to actual travel, including reversals.
   const dx=b.x-lastX,dy=b.y-lastY,travel=Math.hypot(dx,dy);
   if(previous!==b)marble.quaternion.identity();
   else if(travel>0)marble.rotateOnWorldAxis(axis.set(dy,dx,0).normalize(),travel/(.3*visualScale));
   previous=b;lastX=b.x;lastY=b.y;
   if(b.mat==='steel')marble.rotation.set(b.rot,b.rot*.4,0);
   const pulse=1+.13*Math.sin(13*t)+.09*Math.sin(23*t);
   ember.emissiveIntensity=1.4*pulse;
   glow.position.copy(marble.position);glow.position.z=.53;
   glow.intensity=b.mat==='ember'?1.15*pulse*b.a:0;
   contact.position.set(b.x,16-b.y,.04);contact.visible=!b.hide;contact.scale.copy(marble.scale);
   renderer.render(scene,cam)
 }
 return {draw,dispose}
 }
 return function(t,L,b,cv,level){
   const key=levels[level].day===undefined?level+(L.puzzle?'puzzle':L.refined?'refined':L.elements?'elements':'original'):"daily-"+levels[level].day;
   if(index!==key){
     if(board)board.dispose();
     board=assemble(level,L);index=key
   }
   board.draw(t,L,b,cv)
 }
}
