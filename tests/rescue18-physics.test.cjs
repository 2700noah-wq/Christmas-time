const assert=require('assert/strict'),E=require('../rescue-engine.js');
for(let n=1;n<=5;n++){
 const s=E.create(n);assert.equal(s.world.hearts.length,[10,12,15,18,20][n-1]);let deaths=0,steps=0;
 for(;steps<120*240&&!s.done;steps++){
  const p=s.p,plat=s.world.platforms.find(q=>q.id===p.ground);let jump=false;
  if(plat){const hazard=s.world.hazards.find(h=>E.hazardX(h,s.time)>p.x-10&&E.hazardX(h,s.time)<p.x+85);jump=plat.x+plat.w-(p.x+E.W)<58||!!hazard;}
  E.step(s,{right:true,jump},1/120);if(s.events.includes('respawn'))deaths++;
 }
 assert(s.done,`Level ${n} unreachable at x ${s.p.x} cp ${s.checkpoint.id}, deaths ${deaths}`);console.log(`Level ${n}: completed by physics-driven input in ${s.elapsed.toFixed(1)}s, ${deaths} respawns`);
 const restored=E.create(n,E.snapshot(s));assert.equal(restored.collected.length,s.collected.length);assert.equal(restored.checkpoint.id,s.checkpoint.id);
}
const s=E.create(1);E.step(s,{jump:true},1/120);assert(s.p.vy<0);for(let i=0;i<130;i++)E.step(s,{},1/120);assert.equal(s.p.ground,0);s.p.y=700;E.step(s,{},1/120);assert.equal(s.p.x,s.checkpoint.x);
console.log('PASS gifts, traversability, checkpoints, restore, jump, landing and respawn');
