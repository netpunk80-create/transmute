// Coordinates follow the game grid. Positive Z points toward the player.
function workshop(T,host,levels,field){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:false});
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=T.PCFSoftShadowMap;
 const loader=new T.TextureLoader();
 function texture(url){
   const t=loader.load(url);t.colorSpace=T.SRGBColorSpace;t.minFilter=T.LinearFilter;return t
 }
 const oak=texture('oak.webp'),walnut=texture('walnut.webp'),studio=texture('studio.webp');
 studio.mapping=T.EquirectangularReflectionMapping;
 const shared=new Set([oak,walnut,studio]);
 const cam=new T.OrthographicCamera(0,12,16,0,.1,50);
 cam.position.z=22;
 let board,index=-1;
 host.prepend(renderer.domElement);
 function assemble(level,L){
 const forge=level>=10,map=levels[level].map;
 const scene=new T.Scene();
 scene.environment=studio;
 const sun=new T.DirectionalLight(forge?0xffdab3:0xfff0db,2.05);
 sun.position.set(-2,18,14);sun.target.position.set(6,8,0);
 sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
 Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:36});
 sun.shadow.bias=-.0003;sun.shadow.normalBias=.008;
 scene.add(sun,sun.target,new T.HemisphereLight(0xfff8ef,0xe5b496,1.1));
 function metal(color,roughness=.29,metalness=.65){
   return new T.MeshStandardMaterial({color,roughness,metalness})
 }
 const brass=metal(forge?0xf29462:0xffc466),dark=metal(0x512812),gold=metal(0xffc138,.22,.52),iron=metal(0x8a898c),black=metal(0x151111);
 const wood=new T.MeshStandardMaterial({map:walnut,color:forge?0x946f76:0xffffff,roughness:.62});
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
       uv.setXY(i,w<h?v/16:u/12,w<h?u/12:v/16)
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
 const floor=mesh(new T.PlaneGeometry(12,16),new T.MeshLambertMaterial({map:oak,color:forge?0xd6ada6:0xffffff}),6,8,0);
 floor.castShadow=false;
 const gates=[],coins=[],switches=[],magnets=[],timed=[],rotors=[];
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
   if(forge)for(const side of w+h>2?[-1,1]:[0]){
     const X=x+w/2+side*(w-1)*.5,Y=y+h/2+side*(h-1)*.5;
     disc(X,Y,.092,.425,brass);disc(X,Y,.044,.432,dark)
   }
 }
 const red=metal(0xdd3825,.32,.28),mint=metal(0x69ebdb);
 const emberLight=new T.MeshBasicMaterial({color:0xffbb50});
 for(let j=0;j<16;j++)for(let i=0;i<12;i++){
   const ch=map[j][i],x=i+.5,y=j+.5;
   if(ch==='O'||ch==='G'){
     const end=ch==='G';
     ring(x,y,.403,.063,.025,dark);ring(x,y,.404,.041,.076,end?gold:brass);
     art(x,y,1,1,.072,g=>{
       g.translate(.5,.5);
       radial(g,.38,end?['#fffacd','#f9af19','#c1720c','#452008']:['#020100','#020101','#090503','#35190e']);
       if(end){
         g.globalAlpha=.52;
         for(let k=0;k<64;k++){
           g.rotate(Math.PI/32);
           stroke(g,[[0,.07],[0,.33]],k%2?'#ffde64':'#552100',.012)
         }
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
     ring(x,y,.416,.052,.076,dark);ring(x,y,.407,.03,.13,brass);
     art(x,y,1,1,.125,g=>{
       g.translate(.5,.5);
       if(ch==='c'){
         radial(g,.39,['#ffeaac','#d4924e','#87401a']);
         g.fillStyle='#51260f';g.textAlign='center';g.font='bold .49px Georgia';g.fillText('C',0,.16)
       }else if(ch==='s'){
         const q=g.createConicGradient(0,0,0);
         ['#555','#fff','#777','#bbb','#444','#fff','#555'].forEach((c,k)=>q.addColorStop(k/6,c));
         g.fillStyle=q;g.beginPath();g.arc(0,0,.39,0,7);g.fill();
         for(let k=1;k<40;k++){g.beginPath();g.arc(0,0,k*.009,0,7);g.strokeStyle='#36271c55';g.lineWidth=.002;g.stroke()}
       }else if(ch==='g'){
         radial(g,.39,['#f5ffff','#258ace','#0a2942']);
         for(let k=0;k<8;k++){g.rotate(Math.PI/4);stroke(g,[[0,0],[.012,.32],[.09,.13],[0,0]],'#c2faff',.018)}
       }else{
         radial(g,.395,['#ffc700','#ec4300','#521103','#250600']);
         g.shadowBlur=10;g.shadowColor='#ffff30';
         stroke(g,[[-.285,.17],[0,-.3],[.285,.17],[-.285,.17]],'#ffed80',.025);
         g.beginPath();g.arc(0,0,.12,0,7);g.stroke()
       }
     })
   }
   if(ch==='*'){
     const group=new T.Group();scene.add(group);coins.push(group);
     disc(x,y,.34,.10,gold,group);ring(x,y,.325,.033,.117,brass,group);
     art(x,y,1,1,.125,g=>{
       g.translate(.5,.5);
       radial(g,.294,['#ffcb43','#ae5a09']);
       for(let k=0;k<10;k++){
         const point=n=>[Math.sin(n*Math.PI/5)*(n%2?.12:.266),-Math.cos(n*Math.PI/5)*(n%2?.12:.266)];
         g.beginPath();g.moveTo(0,0);g.lineTo(...point(k));g.lineTo(...point(k+1));g.fillStyle=k%2?'#fff0a2':'#ca7710';g.fill()
       }
     },group)
   }
   if(ch==='W'||ch==='D'){
     const group=new T.Group();scene.add(group);gates.push({i,j,group});
     const door=ch==='D',vertical=[-1,1].some(d=>map[j+d]?.[i]===ch)||(![ -1,1 ].some(d=>map[j][i+d]===ch)&&map[j-1]?.[i]==="#");
     const rail=(a,b,w,h,z,d,m)=>vertical?block(x+b,y+a,h,w,z,d,m,group):block(x+a,y+b,w,h,z,d,m,group);
     for(let n=-2;n<=2;n++)rail(n*.19,0,.145,.96,.01,.24,door?iron:wood);
     for(const n of [-.35,.35]){
       rail(0,n,.99,.15,.25,.08,door?black:dark);
       for(const k of [-.37,.37])disc(x+(vertical?n:k),y+(vertical?k:n),.045,.345,brass,group)
     }
   }
 }
 for(const {x,y} of L.plates){
   block(x,y,.83,.83,0,.11,brass);
   switches.push(block(x,y,.57,.57,.13,.16,gold));
   for(const dx of [-.33,.33])for(const dy of [-.33,.33])disc(x+dx,y+dy,.039,.12,dark)
 }
 map.forEach((row,y)=>{
   for(const match of row.matchAll(/x+/g)){
     const length=match[0].length;
     art(match.index+length/2,y+.5,length,1,.014,g=>{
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
   gl_FragColor=vec4((vec3(.015,.51,.51)+.053*b+f*vec3(.53,.41,.38)),1.);}`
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
 const steel=metal(0xf3faff,.085,.98),glass=metal(0x67dafa,.11,.35),ember=metal(0xfb5205,.45,.15);
 const speck=document.createElement('canvas');speck.width=speck.height=128;
 const brush=speck.getContext('2d');brush.fillStyle='#e9b777';brush.fillRect(0,0,128,128);
 for(let n=0;n<1700;n++){
   brush.fillStyle=n%3?'#86482599':'#fff2bd88';
   brush.fillRect(Math.random()*128,Math.random()*128,Math.random()*5,1+Math.random()*2)
 }
 const corkMap=new T.CanvasTexture(speck);corkMap.colorSpace=T.SRGBColorSpace;
 const cork=new T.MeshStandardMaterial({map:corkMap,bumpMap:corkMap,bumpScale:.022,roughness:.92});
 glass.transparent=true;glass.opacity=.65;glass.envMapIntensity=1.65;ember.emissive.setHex(0xff3600);
 const marble=mesh(new T.SphereGeometry(.3,40,24),steel,.5,.5,.31);
 const glow=new T.PointLight(0xff6109,0,2);scene.add(glow);
 const contact=art(0,0,1,1,.04,g=>{g.translate(.5,.5);radial(g,.48,['#1b0801ef','#25120997','#270e0000'])});
 const materials={steel,cork,glass,ember};
 const halo=mesh(new T.SphereGeometry(.32,24,16),new T.MeshBasicMaterial({color:0xff9c28,wireframe:true,transparent:true,opacity:.3}),0,0,0);
 halo.castShadow=false;
 function dispose(){
   const all=new Set([...Object.values(materials),water,emberLight,mint]);
   scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();all.add(o.material)}});
   for(const m of all){if(m.map&&!shared.has(m.map))m.map.dispose();m.dispose()}
   sun.shadow.dispose()
 }
 function draw(t,L,b,cv){
   if(renderer.domElement.width!==cv.width)renderer.setSize(cv.width,cv.height,false);
   for(const {i,j,group} of gates)group.visible=L.t[j][i]==='W'||(L.t[j][i]==='D'&&!L.open);
   coins.forEach((c,i)=>{c.visible=!L.coins[i].got;c.position.z=.032*Math.sin(3*t+i)});
   switches.forEach(o=>o.position.z=L.open?.065:.16);
   timed.forEach((o,i)=>o.visible=L.gates[i].closed);
   rotors.forEach(o=>o.rotation.z=-L.age*.72);
   magnets.forEach((o,i)=>o.material=field(L.mags[i])?emberLight:mint);
   water.uniforms.t.value=t*.54;
   marble.position.set(b.x,16-b.y,.31);

   marble.scale.setScalar(b.s*b.a);marble.visible=!b.hide;
   marble.material=materials[b.mat];
   marble.rotation.set(b.rot,b.rot*.4,0);
   halo.visible=b.mat==='ember'&&!b.hide;halo.position.copy(marble.position);halo.scale.copy(marble.scale);halo.rotation.copy(marble.rotation);
   if(b.mat==='cork'&&b.onWater)marble.position.z+=.035*Math.sin(t*6);
   glow.position.copy(marble.position);glow.position.z=.53;glow.intensity=b.mat==='ember'?.9:0;
   contact.position.set(b.x,16-b.y,.04);contact.visible=!b.hide;contact.scale.copy(marble.scale);
   renderer.render(scene,cam)
 }
 return {draw,dispose}
 }
 return function(t,L,b,cv,level){
   if(index!==level){
     if(board)board.dispose();
     board=assemble(level,L);index=level
   }
   board.draw(t,L,b,cv)
 }
}
