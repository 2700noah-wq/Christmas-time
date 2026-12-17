/* Deterministic physics and level generation; no DOM, storage or network. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.RescueEngine=api;})(typeof window!=='undefined'?window:globalThis,()=>{
'use strict';
const titles=['Das Weihnachtsdorf','Der verschneite Wald','Der gefrorene See','Die Höhle des Grinchs','Das finale Duell'];
const counts=[10,12,15,18,20],W=28,H=49,SPEED=265,JUMP=650,GRAVITY=1500;
function random(seed){return()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296;};}
function level(n){
 const r=random(1800+n),platforms=[],hearts=[],hazards=[],checkpoints=[];let x=0;
 for(let i=0;i<counts[n-1];i++){
  const width=i===0?340:n>=2&&i%3===2?500:220+(i%3)*25,y=360-(n===1?0:(i%4)*17);
  const p={id:i,x,y,w:width,h:32,move:n>=3&&i%4===2?14:0,phase:i};platforms.push(p);
  hearts.push({id:i,x:x+width*.62,y:y-66});
  if(n>=2&&i%3===2)hazards.push({x:x+width*.55,y:y-23,w:24,h:23,move:n>=4?14:0,phase:i,platform:i});
  if(i%3===0)checkpoints.push({id:i,x:x+24,y:y-H});
  x+=width+(n===1?42:60+n*8)+(i%2)*8;
 }
 const last=platforms.at(-1);last.w+=300;x+=300;return {n,title:titles[n-1],platforms,hearts,hazards,checkpoints,end:last.x+last.w-110,length:x};
}
function platformY(p,t){return p.y+(p.move?Math.sin(t*1.35+p.phase)*p.move:0);}
function hazardX(h,t){return h.x+(h.move?Math.sin(t*1.5+h.phase)*h.move:0);}
function create(n=1,snapshot=null,mode='level',seed=12345){
 const world=mode==='level'?level(n):{n:1,title:'Endlose Winterreise',platforms:[{id:0,x:0,y:360,w:600,h:32}],hearts:[],hazards:[],checkpoints:[],end:Infinity};
 const s={mode,n,world,p:{x:50,y:311,vx:0,vy:0,ground:0,face:1},checkpoint:{id:0,x:50,y:311},collected:[],totalHearts:0,elapsed:0,time:0,distance:0,done:false,dead:false,coyote:.12,buffer:0,jumpWas:false,invulnerable:0,land:0,events:[],seed,nextId:1};
 if(snapshot&&mode==='level'&&snapshot.n===n&&Array.isArray(snapshot.collected)&&snapshot.p&&Number.isFinite(snapshot.p.x)&&Number.isFinite(snapshot.p.y)&&Number.isFinite(snapshot.elapsed)){
  s.p={...s.p,...snapshot.p};s.checkpoint={...s.checkpoint,...snapshot.checkpoint};s.collected=[...new Set(snapshot.collected.filter(i=>Number.isInteger(i)&&i>=0&&i<counts[n-1]))];s.totalHearts=s.collected.length;s.elapsed=Math.max(0,snapshot.elapsed);s.time=snapshot.time||0;
  if(s.p.y>650||s.p.x<0||s.p.x>world.length){s.p={...s.p,x:s.checkpoint.x,y:s.checkpoint.y,vx:0,vy:0};}
 }
 return s;
}
function snapshot(s){return {n:s.n,p:{...s.p},checkpoint:{...s.checkpoint},collected:[...s.collected],elapsed:s.elapsed,time:s.time};}
function generate(s){
 let last=s.world.platforms.at(-1);const r=random(s.seed+s.nextId*8191);
 while(last.x+last.w<s.p.x+1800){
  const id=s.nextId++,difficulty=Math.min(1,s.distance/1200),gap=55+r()*45+20*difficulty,w=660+r()*120,y=340+r()*35;
  const p={id,x:last.x+last.w+gap,y,w,h:32};s.world.platforms.push(p);
  if(r()>.3)s.world.hazards.push({x:p.x+w*.5,y:y-22,w:22,h:22,move:0,phase:0});
  s.world.hearts.push({id,x:p.x+w*.3,y:y-70});last=p;
 }
 s.collected=s.collected.filter(id=>s.world.hearts.some(h=>h.id===id&&h.x>s.p.x-700));
 s.world.platforms=s.world.platforms.filter(p=>p.x+p.w>s.p.x-700);s.world.hearts=s.world.hearts.filter(h=>h.x>s.p.x-700);s.world.hazards=s.world.hazards.filter(h=>h.x>s.p.x-700);
}
function overlap(a,b){return a.x<b.x+b.w&&a.x+W>b.x&&a.y<b.y+b.h&&a.y+H>b.y;}
function die(s){if(s.mode==='endless'){s.dead=true;s.events.push('end');return;}s.p={...s.p,x:s.checkpoint.x,y:s.checkpoint.y,vx:0,vy:0,ground:s.checkpoint.id};s.invulnerable=1;s.events.push('respawn');}
function step(s,input,dt){
 dt=Math.max(0,Math.min(dt,1/30));
 s.events=[];if(s.done||s.dead)return;s.time+=dt;s.elapsed+=dt;s.invulnerable=Math.max(0,s.invulnerable-dt);s.land=Math.max(0,s.land-dt);
 if(s.mode==='endless')generate(s);
 const p=s.p,previousTime=s.time-dt,standing=s.world.platforms.find(q=>q.id===p.ground);
 if(standing&&p.vy>=0)p.y+=platformY(standing,s.time)-platformY(standing,previousTime);
 if(input.jump&&!s.jumpWas)s.buffer=.13;else s.buffer=Math.max(0,s.buffer-dt);s.jumpWas=!!input.jump;
 s.coyote=p.ground!==null?.11:Math.max(0,s.coyote-dt);
 const direction=(input.right?1:0)-(input.left?1:0),speed=s.mode==='endless'?Math.min(345,225+s.distance*.07):SPEED;
 p.vx=s.mode==='endless'?speed:s.n===3?p.vx+(direction*speed-p.vx)*Math.min(1,dt*(direction?8:4)):direction*speed;if(p.vx)p.face=Math.sign(p.vx);
 if(s.buffer>0&&s.coyote>0){p.vy=-JUMP;p.ground=null;s.buffer=0;s.coyote=0;s.events.push('jump');}
 const oldBottom=p.y+H;p.x=Math.max(0,p.x+p.vx*dt);p.vy=Math.min(900,p.vy+GRAVITY*dt);p.y+=p.vy*dt;p.ground=null;
 if(p.vy>=0)for(const plat of s.world.platforms){const y=platformY(plat,s.time);if(p.x+W>plat.x&&p.x<plat.x+plat.w&&oldBottom<=y+3&&p.y+H>=y){if(p.vy>80){s.land=.12;s.events.push('land');}p.y=y-H;p.vy=0;p.ground=plat.id;break;}}
 for(const h of s.world.hearts)if(!s.collected.includes(h.id)&&Math.abs(p.x+W/2-h.x)<30&&Math.abs(p.y+H/2-h.y)<38){s.collected.push(h.id);s.totalHearts++;s.events.push('heart');}
 for(const c of s.world.checkpoints)if(c.id>s.checkpoint.id&&p.ground===c.id){s.checkpoint={...c};s.events.push('checkpoint');}
 if(s.invulnerable<=0&&s.world.hazards.some(h=>overlap(p,{...h,x:hazardX(h,s.time),y:platformY(s.world.platforms[h.platform],s.time)-h.h})))die(s);
 if(p.y>630)die(s);
 s.distance=Math.max(s.distance,(p.x-50)/10);
 if(s.mode==='level'&&p.x>=s.world.end&&p.ground!==null){s.done=true;s.events.push('complete');}
}
return {titles,counts,W,H,SPEED,JUMP,GRAVITY,level,create,snapshot,step,platformY,hazardX,random};
});
