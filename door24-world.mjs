import * as T from './three-160.mjs';

export const checkpoints = [[0,7],[-7,1],[0,-10],[8,-22],[0,-32],[0,-66]];
export const targets = {
  letter:[0,1.05,3], bakery:[-7,1.15,-3], ball0:[-5,.64,-15.5],
  ball1:[5.6,.65,-20], ball2:[-1,.55,-26.2], box:[8,1.13,-27],
  sign0:[-1.6,1.2,-37], sign1:[1.6,1.2,-44], sign2:[-1.6,1.2,-50],
  forest:[0,1,-62], noah:[0,1.5,-73], gift:[2,1,-73]
};

export function createWorld(host, onLost) {
  const renderer = new T.WebGLRenderer({antialias:false, powerPreference:'high-performance'});
  renderer.domElement.setAttribute('aria-label','Begehbare dreidimensionale Winterwelt');
  host.append(renderer.domElement);
  const scene = new T.Scene();
  scene.background = new T.Color('#15243d');
  scene.fog = new T.FogExp2('#314359',.026);
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.28;
  const camera = new T.PerspectiveCamera(67,1,.08,165);
  const collisions = [];
  let seed = 924, quality = 1;
  const rnd = () => {seed = (Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const geometry = {
    square:new T.BoxGeometry(1,1,1), round:new T.SphereGeometry(.5,14,10),
    post:new T.CylinderGeometry(.5,.5,1,10), fir:new T.ConeGeometry(.5,1,10),
    bough:new T.OctahedronGeometry(.5,0)
  };
  const sky=new T.Mesh(new T.SphereGeometry(130,24,16),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 direction;
      void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 direction;
      void main(){
        float height=max(0.,normalize(direction).y);
        vec3 horizon=vec3(.22,.29,.39);
        vec3 zenith=vec3(.031,.055,.116);
        gl_FragColor=vec4(mix(horizon,zenith,smoothstep(0.,.61,height)),1.);
      }`
  }));
  sky.renderOrder=-2;scene.add(sky);
  function texture(kind) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 256;
    const c = canvas.getContext('2d');
    const stone = kind==='stone', wood = kind==='wood', paved=kind==='path';
    c.fillStyle = stone?'#737982':wood?'#9c7d67':'#e5e9f1';
    c.fillRect(0,0,256,256);
    if(stone) for(let y=0;y<256;y+=16) for(let x=-32;x<256;x+=32){
      const v=110+Math.floor(rnd()*72), left=x+y%32;
      c.fillStyle=`rgb(${v},${v-2},${v-5})`;
      c.beginPath();c.roundRect(left+1,y+1,30,14,3);c.fill();
      c.fillStyle='#ffffff22';c.fillRect(left+3,y+2,25,2);
    }
    if(paved) for(let row=0;row<11;row++)for(let col=-1;col<9;col++){
      const v=163+Math.floor(rnd()*53),x=col*32+row%2*16,y=row*24;
      c.fillStyle='#80909f38';c.fillRect(x,y+20,32,4);
      c.fillStyle=`rgba(${v},${v+9},${v+18},.6)`;
      c.beginPath();c.roundRect(x+1,y+1,30,21,6);c.fill();
    }
    if(wood) for(let i=0;i<460;i++){
      c.strokeStyle=rnd()>.5?'#40271925':'#ffce9c33';
      const x=rnd()*256,y=rnd()*256;
      c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+20,y+2,x+45,y-2,x+100,y);c.stroke();
    }
    for(let i=0;i<3800;i++){
      c.fillStyle=rnd()>.5?'#ffffff30':'#2639511b';
      c.fillRect(rnd()*256,rnd()*256,1+rnd()*3,1+rnd()*2);
    }
    const map=new T.CanvasTexture(canvas);
    map.colorSpace=T.SRGBColorSpace;
    map.wrapS=map.wrapT=T.RepeatWrapping;
    if(kind==='snow')map.repeat.set(28,48);
    if(kind==='path')map.repeat.set(3,30);
    return map;
  }
  const mats = {};
  function material(name,color,kind,glow) {
    mats[name]=new T.MeshStandardMaterial({color,map:kind?texture(kind):null,roughness:.88,
      emissive:glow?color:0,emissiveIntensity:glow||0});
  }
  material('snow','#e7efff','snow'); material('roofSnow','#eef5fa');
  material('path','#c0c6d3','path'); material('stone','#aa9a89','stone');
  material('wood','#8c5838','wood'); material('beam','#5c392a','wood');
  material('plaster','#c4a688'); material('tiles','#703b35','stone');
  material('fir','#214b3c'); material('firLight','#315b4c');
  material('red','#91374a'); material('navy','#263745');
  material('gold','#d9a14d',null,.18);material('cream','#f3e7d0');
  material('light','#ffd286',null,2);material('rose','#ac233f',null,.2);
  material('ice','#7396b5','path'); mats.ice.roughness=.28;
  material('face','#d8bcab');material('black','#252730');
  const batches=new Map(), dummy=new T.Object3D();
  function place(shape,mat,x,y,z,w,h,depth,rx=0,ry=0,rz=0,parent=null) {
    if(parent){
      const mesh=new T.Mesh(geometry[shape],mats[mat]);
      mesh.position.set(x,y,z);mesh.scale.set(w,h,depth);mesh.rotation.set(rx,ry,rz);
      mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;
    }
    dummy.position.set(x,y,z);dummy.scale.set(w,h,depth);dummy.rotation.set(rx,ry,rz);
    dummy.updateMatrix();
    const key=shape+':'+mat;
    if(!batches.has(key))batches.set(key,[]);
    batches.get(key).push(dummy.matrix.clone());
  }
  const box=(...args)=>place('square',...args);
  const group=(x,y,z,parent=scene)=>{
    const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;
  };
  const solid=(x,z,w,d)=>collisions.push([x-w/2,x+w/2,z-d/2,z+d/2]);
  const wall=(mat,x,y,z,w,h,d)=>{box(mat,x,y,z,w,h,d);solid(x,z,w,d);};
  function point(x,y,z,power,color=0xffc484,radius=10){
    const l=new T.PointLight(color,power,radius,2);l.position.set(x,y,z);scene.add(l);
  }
  scene.add(new T.HemisphereLight('#a9c7ff','#685255',1.68));
  const moonlight=new T.DirectionalLight('#c2d7ff',1.25);
  moonlight.position.set(-14,28,12);moonlight.castShadow=true;
  Object.assign(moonlight.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:65});
  moonlight.shadow.mapSize.set(1024,1024);moonlight.shadow.normalBias=.035;
  scene.add(moonlight,moonlight.target);
  box('snow',0,-.25,-35,80,.5,111);
  box('path',0,.014,-31,3.8,.028,88);
  box('path',0,.016,-.3,18,.029,3.6);
  box('path',0,.016,-23,18,.029,2.7);
  box('ice',0,.026,-57,80,.036,6);
  solid(-22,-57,40,6);solid(22,-57,40,6);
  box('ice',0,-.76,-102,106,.45,35);
  for(let i=0;i<18;i++){
    const x=(i-8.5)*15,z=-115-rnd()*29,h=7+rnd()*21;
    place('fir','ice',x,h*.22-4,z,27,h,29,0,rnd()*Math.PI);
    place('fir','roofSnow',x,h*.48-3.98,z,15,h*.48,17);
  }
  const glowPositions=[];
  function lights(x,z,y,w){
    for(let i=0;i<=12;i++){
      const t=i/12;
      const xx=x+(t-.5)*w,yy=y-.24*Math.sin(t*Math.PI);
      place('round',i%5===0?'rose':'light',xx,yy,z,.095,.105,.095);
      if(i%2)glowPositions.push([xx,yy,z]);
      if(i){
        const previousY=y-.24*Math.sin((i-1)/12*Math.PI);
        box('beam',xx-w/24,(previousY+yy)/2,z,Math.hypot(w/12,yy-previousY),.025,.022,0,0,Math.atan2(yy-previousY,w/12));
      }
    }
  }
  function tree(x,z,s=1,festive=false){
    place('post','beam',x,.76*s,z,.34*s,1.5*s,.34*s);
    for(let k=0;k<6;k++){
      const y=(1.34+k*.53)*s, w=(2.65-k*.34)*s;
      place('fir',k%2?'firLight':'fir',x,y,z,w,1.63*s,w,0,k*.73);
      place('fir','roofSnow',x,y+.3*s,z,w*.67,1.24*s,w*.67,0,k*.73);
      for(let j=0;j<10;j++){
        const a=j*Math.PI/5+k*1.14,scale=.84+.16*Math.sin(j*2.7+k);
        const dx=Math.cos(a)*w*.41,dz=Math.sin(a)*w*.41;
        place('bough',j%3?'fir':'firLight',x+dx,y-.53*s,z+dz,w*.66*scale,.30*s,w*.28,0,-a,.24);
        if(j%3!==0)place('bough','roofSnow',x+dx*.92,y-.40*s,z+dz*.92,w*.43*scale,.17*s,w*.22,0,-a,.28);
      }
      if(festive)for(let i=0;i<10;i++){
        const angle=i*2*Math.PI/10+k;
        const xx=x+Math.sin(angle)*w*.51,yy=y-.52*s,zz=z+Math.cos(angle)*w*.51;
        place('round',i%3?'light':'rose',xx,yy,zz,.14,.15,.14);
        if(i%3)glowPositions.push([xx,yy,zz]);
      }
    }
    if(festive)place('round','light',x,4.96*s,z,.28,.46,.28);
    solid(x,z,.65*s,.65*s);
  }
  function lantern(x,z){
    place('post','beam',x,1.12,z,.13,2.24,.13);
    box('beam',x,2.28,z,.37,.09,.37);box('light',x,2.46,z,.23,.31,.23);
    place('fir','beam',x,2.7,z,.49,.21,.49);
    box('beam',x,.09,z,.35,.18,.35);glowPositions.push([x,2.44,z]);
  }
  function label(value,x,y,z,width=3) {
    const c=document.createElement('canvas');c.width=512;c.height=100;
    const g=c.getContext('2d');g.fillStyle='#382522';g.fillRect(0,0,512,100);
    g.strokeStyle='#c69a62';g.lineWidth=4;g.strokeRect(5,5,502,90);
    g.fillStyle='#ffdeb0';g.font='34px Georgia';g.textAlign='center';g.textBaseline='middle';
    g.fillText(value,256,51,470);
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
    const mesh=new T.Mesh(new T.PlaneGeometry(width,width*.195),new T.MeshBasicMaterial({map}));
    mesh.position.set(x,y,z);scene.add(mesh);
  }
  function gable(x,z,width,depth,base,rise,material){
    const shape=new T.Shape();
    shape.moveTo(-width/2,0);shape.lineTo(width/2,0);shape.lineTo(0,rise);shape.closePath();
    const geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false});
    const mesh=new T.Mesh(geo,mats[material]);mesh.position.set(x,base,z-depth/2);
    mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh);
  }
  function cottage(x,z,name,walk=false,workshop=false){
    const front=z+3,back=z-3;
    wall('stone',x,1.55,back,7,3.1,.24);
    for(const side of [-1,1]){
      const sx=x+side*3.5,wallX=sx+side*.19;
      wall('plaster',sx,1.55,z,.25,3.1,6);
      box('stone',wallX,.28,z,.18,.56,6.2);
      for(const row of [.59,2.91])box('beam',wallX,row,z,.12,.17,6.1);
      for(const offset of [-2.68,-.34,2.66])box('beam',wallX,1.7,z+offset,.12,2.25,.12);
      for(const offset of [-1.34,1.38]){
        box('wood',wallX,1.67,z+offset,.155,1.21,1.12);
        box('light',wallX+side*.09,1.67,z+offset,.03,.91,.85);
        box('beam',wallX+side*.12,1.67,z+offset,.04,.96,.057);
        box('beam',wallX+side*.12,1.67,z+offset,.04,.06,.91);
        box('roofSnow',wallX+side*.15,1.06,z+offset,.36,.10,1.22);
      }
      if(walk)wall('plaster',x+side*2.35,1.55,front,2.3,3.1,.24);
      box('beam',x+side*3.3,1.65,front+.16,.17,3.3,.14);
      box('beam',x+side*2.34,2.15,front+.16,.16,2.04,.13,0,0,side*.77);
      box('beam',x+side*2.3,1.64,front+.17,1.36,1.32,.2);
      box('light',x+side*2.3,1.65,front+.29,1.07,.99,.06);
      box('wood',x+side*2.3,1.65,front+.34,.06,1.02,.08);
      box('wood',x+side*2.3,1.65,front+.34,1.09,.06,.08);
      box('roofSnow',x+side*2.3,1.04,front+.34,1.33,.12,.43);
    }
    if(!walk) wall('stone',x,1.55,front,7,3.1,.23);
    box('beam',x,2.82,front,7,.28,.4);
    box('beam',x,2.68,front,2.5,.24,.31);
    gable(x,z,7.65,6.65,3,2.1,'tiles');
    for(const side of [-1,1]){
      box('roofSnow',x+side*1.95,4.16,z,4.42,.12,6.95,0,0,-side*.5);
    }
    box('stone',x+2.3,4.51,z-1.6,.55,1.28,.6);
    box('roofSnow',x+2.3,5.19,z-1.6,.71,.12,.75);
    box('beam',x,.026,z,7,.06,6);
    lights(x,front+.36,2.96,6.9);
    if(!walk)return;
    label(name,x,2.41,front+.24,2.7);
    point(x,2.55,z,43);
    wall('wood',x,.52,z-1.35,4.8,1.04,.75);
    box('wood',x,1.06,z-1.35,5,.12,.94);
    for(const level of [1,1.53,2.06]){
      box('wood',x,level,back+.44,6.5,.075,.68);
      for(let j=0;j<12;j++){
        const xx=x-2.95+j*.53;
        if(workshop){
          box(j%2?'red':'fir',xx,level+.13,back+.53,.34,.23,.29);
          box('gold',xx,level+.14,back+.69,.05,.25,.02);
        }else{
          place('post','gold',xx,level+.075,back+.51,.22,.11,.22);
          if(j%3===0)gable(xx,back+.54,.31,.32,level+.16,.2,'tiles');
        }
      }
    }
  }
  tree(0,0,1.45,true);point(0,3.4,1,30);
  function table(x,z){
    box('wood',x,.89,z,1.5,.14,.78);
    for(const a of [-1,1])for(const b of [-1,1])box('beam',x+a*.6,.43,z+b*.29,.12,.87,.12);
    solid(x,z,1.5,.8);
  }
  function envelope(x,y,z){
    box('cream',x,y,z,.42,.045,.27,0,.2);
    box('rose',x,y+.028,z,.085,.025,.085,0,.2);
  }
  table(0,3);envelope(...targets.letter);
  cottage(-7,-2,'Weihnachtsbäckerei',true);
  cottage(8,-26,'Spielzeugwerkstatt',true,true);
  for(const [x,z] of [[8,-2],[-16,-3],[17,-7],[-13,-11],[13,-16],[-13,-24]])cottage(x,z,'');
  for(const [x,z] of [[-2.7,5],[2.7,4],[-3,-7],[3,-12],[-3,-21],[3,-29]])lantern(x,z);
  function stall(x,z,i){
    wall('wood',x,.55,z,3.6,1.1,1.3);
    for(const a of [-1,1])for(const b of [-1,1])box('beam',x+a*1.72,1.43,z+b*.59,.12,2.86,.13);
    box('tiles',x,2.68,z,4,.13,1.8,.22);
    box('roofSnow',x,2.76,z,4.03,.095,1.85,.22);
    lights(x,z+.86,2.55,3.7);
    label(['Weihnachtsgebäck','Geschenke','Heiße Schokolade','Weihnachtsschmuck'][i],x,2.13,z+.72,2.14);
    for(let j=0;j<7;j++){
      const xx=x-1.44+j*.46;
      if(i===1)box(j%2?'red':'fir',xx,1.23,z,.34,.26,.33);
      else place(i===3?'round':'post',i===2?'cream':i===3?'rose':'gold',xx,1.16+j%2*.055,z,.24,i===0?.08:.22,.24);
    }
  }
  stall(-5,-17,0);stall(5,-16,1);stall(-6,-23,2);stall(5,-25,3);
  point(0,3,-20,42);tree(0,-25,1.05,true);
  for(let i=0;i<3;i++)place('round','roofSnow',6,.35+i*.43,-20,.83-i*.17,.74-i*.16,.83-i*.17);
  box('red',6,1,-20,.59,.12,.61);place('post','navy',6,1.6,-20,.48,.29,.48);
  solid(6,-20,.8,.8);
  const balls=[0,1,2].map(i=>{
    const [x,y,z]=targets['ball'+i];
    return place('round','light',x,y,z,.22,.22,.22,0,0,0,scene);
  });
  const heartShape=new T.Shape();
  heartShape.moveTo(0,-.45);heartShape.bezierCurveTo(-.95,.16,-.46,.75,0,.34);
  heartShape.bezierCurveTo(.46,.75,.95,.16,0,-.45);
  const heartGeo=new T.ExtrudeGeometry(heartShape,{depth:.13,bevelSize:.045,bevelThickness:.045,bevelSegments:2});
  const hearts=[];
  for(let i=0;i<6;i++){
    const m=new T.Mesh(heartGeo,mats.gold);
    m.position.set(-8.8+i*.72,1.2,-3.15);m.scale.setScalar(.32);scene.add(m);hearts.push(m);
  }
  const [bx,by,bz]=targets.box;
  const lid=group(bx,by+.15,bz-.25);
  box('red',bx,by-.015,bz,.78,.31,.55);
  box('gold',bx,by,bz+.28,.62,.06,.026);
  box('red',0,0,.25,.84,.105,.59,0,0,0,lid);
  box('gold',0,.066,.25,.12,.045,.6,0,0,0,lid);
  const dialMaterials=['♥','★','♛','❄','◆'].map(symbol=>{
    const art=document.createElement('canvas');art.width=art.height=96;
    const c=art.getContext('2d');const fill=c.createRadialGradient(35,30,3,48,48,47);
    fill.addColorStop(0,'#e5bf7d');fill.addColorStop(1,'#886035');
    c.beginPath();c.arc(48,48,46,0,Math.PI*2);c.fillStyle=fill;c.fill();
    c.font='55px Georgia';c.textAlign='center';c.textBaseline='middle';
    c.fillStyle='#452730';c.fillText(symbol,48,52);
    const map=new T.CanvasTexture(art);map.colorSpace=T.SRGBColorSpace;
    return new T.MeshBasicMaterial({map,transparent:true});
  });
  const dialGeo=new T.PlaneGeometry(.17,.17);
  const dials=Array.from({length:3},(_,i)=>{
    place('post','gold',bx+(i-1)*.21,by+.075,bz+.29,.18,.06,.18,Math.PI/2);
    const dial=new T.Mesh(dialGeo,dialMaterials[0]);
    dial.position.set(bx+(i-1)*.21,by+.075,bz+.323);scene.add(dial);return dial;
  });
  place('post','fir',bx,by+.145,bz,.027,.24,.027,0,0,.4);
  for(let i=0;i<6;i++)place('round','gold',bx+Math.cos(i)*.055,by+.26,bz+Math.sin(i)*.055,.083,.086,.084);

  for(let i=0;i<70;i++){
    const z=-32-rnd()*52,x=(3.6+rnd()*17)*(i%2?-1:1);
    if(z>-53||z<-61)tree(x,z,.75+rnd()*.8);
  }
  for(let z=-33;z>-72;z-=4)lantern(z%8===-1?-2.25:2.25,z);
  for(let i=0;i<3;i++){
    const [x,y,z]=targets['sign'+i];
    box('beam',x,.64,z,.14,1.28,.14);
    box('wood',x,y,z,.9,.42,.12);label('Briefzeichen '+(i+1),x,y,z+.065,.82);
  }
  for(let i=0;i<18;i++)box('wood',0,.1,-54.1-i*.34,3.55,.17,.32);
  for(const x of [-1.76,1.76]){
    box('beam',x,.89,-57,.095,.11,6.4);solid(x,-57,.13,6.4);
    for(let i=0;i<5;i++)box('wood',x,.5,-54.1-i*1.48,.13,.98,.14);
  }
  table(0,-62);envelope(0,1,-62);
  for(const x of [-3.6,3.6])for(const z of [-71,-76]){
    box('wood',x,1.7,z,.29,3.4,.29);
    box('stone',x,.17,z,.49,.34,.49);
    solid(x,z,.46,.46);
  }
  box('wood',0,.061,-73.5,8,.12,5.8);
  gable(0,-73.5,8.4,6.3,3.25,1.75,'tiles');
  for(const side of [-1,1])box('roofSnow',side*2.16,4.19,-73.5,4.61,.12,6.43,0,0,-side*.39);
  lights(0,-70.54,3.11,7.2);
  for(const x of [-3,-2.5,-2,2,2.5,3]){
    place('post','fir',x,.38,-71.8,.055,.73,.055);
    place('round','rose',x,.75,-71.8,.25,.24,.25);
    box('light',x,.28,-74.7,.1,.2,.1);
  }
  tree(-4.9,-74,.77,true);point(0,2.7,-73,49);
  function present(parent){
    box('red',0,.34,0,.83,.68,.74,0,0,0,parent);
    box('gold',0,.34,.377,.13,.69,.018,0,0,0,parent);
    box('gold',0,.345,0,.852,.13,.752,0,0,0,parent);
    const cap=group(0,.71,-.37,parent);
    box('red',0,0,.37,.9,.15,.81,0,0,0,cap);
    box('gold',0,.082,.37,.14,.024,.81,0,0,0,cap);
    for(const s of [-1,1])place('round','gold',s*.14,.16,.38,.31,.17,.15,0,0,s*.55,cap);
    return cap;
  }
  const parcel=group(2,0,-73), parcelLid=present(parcel);
  const actor=group(0,.12,-73.5);
  place('round','navy',0,1.22,0,.55,.69,.29,0,0,0,actor);
  place('round','navy',0,.99,0,.48,.51,.28,0,0,0,actor);
  place('round','face',0,1.68,.014,.235,.31,.23,0,0,0,actor);
  place('round','navy',0,1.79,-.014,.29,.18,.28,0,0,0,actor);
  place('post','red',0,1.49,0,.28,.12,.29,0,0,0,actor);
  for(const yy of [1.01,1.13,1.25])place('round','gold',.015,yy,.144,.03,.03,.022,0,0,0,actor);
  box('beam',-.15,1.24,.137,.025,.31,.024,0,0,.24,actor);
  box('beam',.15,1.24,.137,.025,.31,.024,0,0,-.24,actor);

  box('red',.08,1.32,.15,.10,.34,.04,0,0,.13,actor);
  const arms=[],legs=[];
  for(const s of [-1,1]){
    const a=group(s*.25,1.44,0,actor);arms.push(a);
    place('round','navy',0,-.24,0,.18,.56,.18,0,0,0,a);
    place('round','black',0,-.51,0,.135,.18,.136,0,0,0,a);
    const leg=group(s*.13,.8,0,actor);legs.push(leg);
    place('round','black',0,-.34,0,.215,.78,.23,0,0,0,leg);
    place('round','black',0,-.694,.06,.225,.17,.36,0,0,0,leg);
  }
  const flowers=group(0,0,0,actor);
  for(let i=0;i<7;i++){
    const x=(i%3-1)*.1,z=(Math.floor(i/3)-1)*.1;
    place('post','fir',x*.5,.12,z*.5,.024,.38,.025,z*2,0,-x*2,flowers);
    place('round','rose',x,.32+rnd()*.12,z,.15,.14,.14,0,0,0,flowers);
  }
  const handGift=group(0,0,0,actor);present(handGift);handGift.scale.setScalar(.68);
  const gate=place('square','wood',0,.58,-65,4,1.14,.2,0,0,0,scene);
  label('Aussichtspunkt',2.4,1.75,-65,2.1);
  const guide=place('post','light',0,.04,0,.17,.07,.17,0,0,0,scene);
  const trail=Array.from({length:11},()=>place('round','light',0,0,0,.12,.12,.12,0,0,0,scene));
  for(const [id,matrices] of batches){
    const [shape,mat]=id.split(':');
    const mesh=new T.InstancedMesh(geometry[shape],mats[mat],matrices.length);
    matrices.forEach((value,i)=>mesh.setMatrixAt(i,value));
    mesh.castShadow=!['snow','path','ice','light'].includes(mat);
    mesh.receiveShadow=true;scene.add(mesh);
  }
  function points(count,color,size){
    const geo=new T.BufferGeometry();
    const array=new Float32Array(count*3);
    geo.setAttribute('position',new T.BufferAttribute(array,3));
    const cloud=new T.Points(geo,new T.PointsMaterial({color,size,transparent:true,depthWrite:false}));
    cloud.frustumCulled=false;scene.add(cloud);
    return {cloud,array,geo,update(){geo.attributes.position.needsUpdate=true;}};
  }
  const stars=points(280,'#f8e6bf',.22);
  for(let i=0;i<280;i++){
    const angle=rnd()*6.283,e=.1+rnd()*1.25;
    stars.array.set([Math.cos(angle)*120*Math.cos(e),Math.sin(e)*120,Math.sin(angle)*120-33],i*3);
  }
  stars.cloud.material.fog=false;stars.update();
  const moon=place('round','light',-42,31,-115,4.7,4.7,4.7,0,0,0,scene);
  moon.material=new T.MeshBasicMaterial({color:'#fff4d6',fog:false});
  const halos=points(glowPositions.length,'#ffd397',.57);
  const haloCanvas=document.createElement('canvas');haloCanvas.width=haloCanvas.height=64;
  const haloContext=haloCanvas.getContext('2d');
  const haloGradient=haloContext.createRadialGradient(32,32,0,32,32,31);
  haloGradient.addColorStop(0,'#fff');haloGradient.addColorStop(.24,'#ffffff81');haloGradient.addColorStop(1,'#ffffff00');
  haloContext.fillStyle=haloGradient;haloContext.fillRect(0,0,64,64);
  halos.cloud.material.map=new T.CanvasTexture(haloCanvas);
  halos.cloud.material.blending=T.AdditiveBlending;halos.cloud.material.opacity=.48;
  glowPositions.forEach((v,i)=>halos.array.set(v,i*3));halos.update();
  const snow=points(380,'#ffffff',.047);
  const snowSeeds=Array.from({length:380},()=>[rnd()*29,rnd()*9,rnd()*29,.45+rnd()*.75]);
  const lanterns=new T.InstancedMesh(geometry.post,mats.light,24);lanterns.frustumCulled=false;scene.add(lanterns);
  const fireworks=['#ffd27d','#ff8a94','#fff4dc'].map(color=>points(85,color,.19));
  const bursts=Array.from({length:255},()=>[rnd(),rnd(),rnd()]);
  const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  function setQuality(q){
    quality=q;
    renderer.shadowMap.enabled=q===2;halos.cloud.visible=q>0;
    renderer.shadowMap.type=T.PCFSoftShadowMap;
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,[.65,1,1.5][q]));
    resize();
  }
  function resize(){
    const {clientWidth:w,clientHeight:h}=host;
    if(!w||!h)return;
    camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);
  }
  function blocked(x,z,stage){
    if(Math.abs(x)>19||z>12||z<-82)return true;
    if(stage<5&&z<-64.65)return true;
    return collisions.some(([l,r,t,b])=>x+.24>l&&x-.24<r&&z+.24>t&&z-.24<b);
  }
  // A reverse path search is cached for each active clue. The markers follow the
  // same walkable grid as the player, including the bridge and building entrances.
  const columns=77,rows=189,cell=.5;
  const tile=(x,z)=>Math.round((z+82)/cell)*columns+Math.round((x+19)/cell);
  const coords=id=>[(id%columns)*cell-19,Math.floor(id/columns)*cell-82];
  let routeTarget,routeStage,route;
  function routeTo(goal,stage){
    const size=columns*rows;
    const steps=new Int32Array(size).fill(-1),queue=new Int32Array(size);
    let read=0,end=0;
    const start=tile(goal[0],goal[2]),gx=start%columns,gz=Math.floor(start/columns);
    for(let dz=-4;dz<=4;dz++)for(let dx=-4;dx<=4;dx++){
      const x=gx+dx,z=gz+dz,id=z*columns+x;
      if(x<0||x>=columns||z<0||z>=rows)continue;
      const [wx,wz]=coords(id);
      if(Math.hypot(wx-goal[0],wz-goal[2])>1.7||blocked(wx,wz,stage))continue;
      steps[id]=id;queue[end++]=id;
    }
    while(read<end){
      const id=queue[read++],col=id%columns;
      for(const next of [col? id-1:-1,col<columns-1?id+1:-1,id-columns,id+columns]){
        if(next<0||next>=size||steps[next]!==-1)continue;
        if(blocked(...coords(next),stage))continue;
        steps[next]=id;queue[end++]=next;
      }
    }
    return steps;
  }
  function markRoute(p,goal,stage,now){
    if(goal!==routeTarget||stage!==routeStage){
      routeTarget=goal;routeStage=stage;route=routeTo(goal,stage);
    }
    let id=tile(p.x,p.z);
    if(route[id]===-1){
      id=[id-1,id+1,id-columns,id+columns].find(i=>route[i]>=0)??id;
    }
    for(const [i,dot] of trail.entries()){
      const next=route[id];
      dot.visible=next>=0&&next!==id;
      if(dot.visible){
        const [x,z]=coords(next);dot.position.set(x,.12+.04*Math.sin(now*3+i),z);
        id=next;
      }
    }
  }
  let previousDraw=0;
  function draw(p,state,now,film,hintTarget){
    const frameTime=Math.min(.09,Math.max(0,now-previousDraw));previousDraw=now;
    camera.position.set(p.x,1.67+p.y,p.z);
    camera.rotation.set(p.pitch,p.yaw,0,'YXZ');
    if(quality===2){
      moonlight.target.position.set(p.x,0,p.z);
      moonlight.position.set(p.x-14,28,p.z+12);
    }
    const {stage}=state;
    gate.visible=stage<5;
    const blend=motion?1-Math.exp(-7*frameTime):1;
    lid.rotation.x=T.MathUtils.lerp(lid.rotation.x,state.boxOpen||stage>3?-1.35:0,blend);
    parcelLid.rotation.x=T.MathUtils.lerp(parcelLid.rotation.x,state.giftOpen?-1.25:0,blend);
    dials.forEach((dial,i)=>{
      const desired=dialMaterials[state.symbols[i]];
      if(dial.material!==desired){dial.material=desired;dial.rotation.z=motion?-Math.PI/2:0;}
      dial.rotation.z=T.MathUtils.lerp(dial.rotation.z,0,blend);
    });
    for(let i=0;i<3;i++){
      balls[i].visible=stage>=2&&!state.balls.includes(i);
      balls[i].position.y=targets['ball'+i][1]+Math.sin(now*2+i)*.075;
      const near=Math.hypot(p.x-balls[i].position.x,p.z-balls[i].position.z)<3;
      balls[i].scale.setScalar(near?.22+.045*Math.sin(now*5):.18);
    }
    const heart=hearts[3];
    heart.rotation.y=state.heartAt&&motion?Math.min(1,(now-state.heartAt)*2)*Math.PI*2:0;
    guide.visible=Boolean(hintTarget);
    if(hintTarget&&!film)markRoute(p,hintTarget,stage,now);
    else trail.forEach(dot=>dot.visible=false);
    if(hintTarget){guide.position.set(hintTarget[0],.08,hintTarget[2]);guide.scale.y=.25+.12*Math.sin(now*4);}
    actor.position.z=-73.5;arms[0].rotation.set(0,0,0);arms[1].rotation.set(0,0,0);
    legs.forEach(leg=>leg.rotation.x=0);
    flowers.visible=false;handGift.visible=false;
    const t=film?.time||0;
    const kind=film?.kind;
    if(kind==='reunion'){
      const ease=(a,b)=>T.MathUtils.smoothstep(t,a,b);
      camera.position.set(0,1.76,-66.8-3.05*ease(0,5)-1.30*ease(8,10));
      actor.position.z+=1.25*ease(2.5,5);
      if(t<5)legs.forEach((leg,i)=>leg.rotation.x=Math.sin(t*11+i*Math.PI)*.28*(ease(2.5,3)-ease(4.7,5)));
      arms[1].rotation.z=(ease(.8,1.3)-ease(2.4,2.9))*(2.45+.22*Math.sin(t*11));
      arms[1].rotation.x=-1.05*(ease(5,5.7)-ease(7.5,8));
      flowers.position.set(.35,1.01,.44);flowers.visible=t>=5&&t<8;
      const hug=ease(7.4,8.3)-ease(10,10.8);
      arms[0].rotation.z=-.9*hug;arms[1].rotation.z+=.9*hug;
      arms[0].rotation.x=-.8*hug;arms[1].rotation.x-=.8*hug;
      if(t>=10.8){handGift.visible=true;handGift.position.set(0,.83,.54);arms.forEach((a,i)=>{a.rotation.x=-1.2;a.rotation.z=(i?-1:1)*.26;});}
      camera.lookAt(0,1.48,actor.position.z);
    }
    if(kind==='unwrap'){
      camera.position.set(2.42-.27*T.MathUtils.smoothstep(t,0,1.8),1.55,-71.14-.35*T.MathUtils.smoothstep(t,0,1.8));
      camera.lookAt(2,.62,-73);
    }
    if(kind==='lanterns'||kind==='fireworks'){
      camera.position.set(kind==='lanterns'?0:.6,1.85,-76.3);
      camera.lookAt(0,2+Math.min(t,4)*2,-102);
    }
    lanterns.visible=kind==='lanterns';
    if(lanterns.visible)for(let i=0;i<24;i++){
      const age=t-Math.floor(i/4)*.82, active=age>=0;
      dummy.position.set((i%8-3.5)*1.3+Math.max(0,age)*Math.sin(i)*.27,1.4+age*(.94+(i%3)*.14),-82-Math.floor(i/8)*4-age*.51);
      dummy.rotation.set(0,0,Math.sin(i+t)*.12);dummy.scale.setScalar(active?.28:0);
      dummy.updateMatrix();lanterns.setMatrixAt(i,dummy.matrix);
    }
    if(lanterns.visible)lanterns.instanceMatrix.needsUpdate=true;
    for(const [j,fx] of fireworks.entries()){
      const age=(t-j*1.34+8)%4;
      fx.cloud.visible=kind==='fireworks'&&t>=j*1.34;
      if(!fx.cloud.visible)continue;
      fx.cloud.material.opacity=Math.max(0,1-age/3.5);
      for(let i=0;i<85;i++){
        const [u,v,w]=bursts[j*85+i],a=u*6.283,scale=Math.min(1,age*.8);
        const x=j===1?16*Math.sin(a)**3*.37:Math.cos(a)*(2+v*5);
        const y=j===1?(13*Math.cos(a)-5*Math.cos(a*2)-2*Math.cos(a*3)-Math.cos(a*4))*.37:Math.sin(a)*(2+v*5);
        fx.array.set([(j-1)*9+x*scale,9+j*2+y*scale-age*age*.24,-103+w*5],i*3);
      }
      fx.update();
    }
    const count=motion?[80,190,380][quality]:0;
    for(let i=0;i<count;i++){
      const [x,y,z,s]=snowSeeds[i],cx=camera.position.x,cz=camera.position.z;
      const wrap=(v,center)=>((v-center)%29+43.5)%29+center-14.5;
      snow.array.set([wrap(x+now*.36,cx),((y-now*s)%9+9)%9,wrap(z,cz)],i*3);
    }
    snow.geo.setDrawRange(0,count);snow.update();
    sky.position.copy(camera.position);
    renderer.render(scene,camera);
  }
  const lost=e=>{e.preventDefault();onLost();};
  renderer.domElement.addEventListener('webglcontextlost',lost);
  function dispose(){
    renderer.domElement.removeEventListener('webglcontextlost',lost);
    const resources=new Set();
    scene.traverse(o=>{if(o.geometry)resources.add(o.geometry);if(o.material){resources.add(o.material);if(o.material.map)resources.add(o.material.map);}if(o.isInstancedMesh)o.dispose();});
    for(const material of dialMaterials){resources.add(material);resources.add(material.map);}
    Object.values(geometry).forEach(o=>resources.add(o));
    Object.values(mats).forEach(o=>{resources.add(o);if(o.map)resources.add(o.map);});
    resources.forEach(o=>o.dispose());
    moonlight.shadow.dispose();
    renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();
  }
  return {draw,blocked,resize,setQuality,dispose,canvas:renderer.domElement};
}
