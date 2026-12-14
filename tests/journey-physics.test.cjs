const assert=require('assert/strict'),E=require('../journey-engine.js');
for(let n=1;n<=5;n++){
 const s=E.create(n);assert.equal(s.world.hearts.length,[10,15,20,25,30][n-1]);let deaths=0,steps=0;
 for(;steps<120*240&&!s.done;steps++){
  const p=s.p,plat=s.world.platforms.find(q=>q.id===p.ground);let jump=false;
  if(plat){const hazard=s.world.hazards.find(h=>E.hazardX(h,s.time)>p.x-10&&E.hazardX(h,s.time)<p.x+85);jump=plat.x+plat.w-(p.x+E.W)<58||!!hazard;}
  E.step(s,{right:true,jump},1/120);if(s.events.includes('respawn'))deaths++;
 }
 assert(s.done,`Level ${n} unreachable at x ${s.p.x} cp ${s.checkpoint.id}, deaths ${deaths}`);console.log(`Level ${n}: completed by physics-driven input in ${s.elapsed.toFixed(1)}s, ${deaths} respawns`);
 const restored=E.create(n,E.snapshot(s));assert.equal(restored.collected.length,s.collected.length);assert.equal(restored.checkpoint.id,s.checkpoint.id);
}
const s=E.create(1);E.step(s,{jump:true},1/120);assert(s.p.vy<0);for(let i=0;i<130;i++)E.step(s,{},1/120);assert.equal(s.p.ground,0);s.p.y=700;E.step(s,{},1/120);assert.equal(s.p.x,s.checkpoint.x);
for(let seed=1;seed<=50;seed++){
 const s=E.create(1,null,'endless',seed);for(let i=0;i<120*60&&!s.dead;i++){const p=s.p,plat=s.world.platforms.find(q=>q.id===p.ground),h=s.world.hazards.find(h=>h.x>p.x-10&&h.x<p.x+85);E.step(s,{jump:!!plat&&(plat.x+plat.w-p.x-E.W<60||!!h)},1/120);}
 assert(s.distance>300,`Endless seed ${seed} died early at ${s.distance}`);
 for(let i=1;i<s.world.platforms.length;i++){const a=s.world.platforms[i-1],b=s.world.platforms[i];assert(b.x-a.x-a.w<=120);assert(Math.abs(a.y-b.y)<=35);}
 assert(s.world.platforms.length<20);
}
console.log('PASS: physics landing, respawn, 50 endless layouts, bounded gaps and height changes.');
