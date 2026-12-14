const assert=require('assert/strict'),C=require('../runner-core');
function isolated(kind,variant='log',lane=0){const s=C.create(1);s.nextZ=10000;s.rows=[{id:0,z:10,kinds:lane===0?[kind,'none']:['none',kind],variants:[variant,variant]}];s.coins=[];return s;}
let s=isolated('block');for(let i=0;i<130;i++)C.step(s,1/120);assert(s.dead);
s=isolated('block');C.command(s,'right');for(let i=0;i<130;i++)C.step(s,1/120);assert(!s.dead);assert.equal(s.lane,1);assert.equal(s.x,1.3);
for(const variant of C.variants.jump){s=isolated('jump',variant);for(let i=0;i<120;i++){if(s.distance>=5&&s.vy===0)C.command(s,'jump');C.step(s,1/120);}assert(!s.dead,variant);}
for(const variant of C.variants.slide){s=isolated('slide',variant);for(let i=0;i<120;i++){if(s.distance>=6&&s.slide===0)C.command(s,'slide');C.step(s,1/120);}assert(!s.dead,variant);}
s=C.create();C.command(s,'jump');C.command(s,'right');for(let i=0;i<30;i++)C.step(s,1/120);assert(s.y>0&&s.x===1.3);s=C.create();C.command(s,'slide');C.command(s,'right');for(let i=0;i<30;i++)C.step(s,1/120);assert(s.slide>0&&s.x===1.3);
// An input-driven agent proves a route exists, using only the visible next row.
for(let seed=1;seed<=100;seed++){
 const s=C.create(seed);let lastRow=-1;
 for(let tick=0;tick<120*380&&!s.dead;tick++){
  const row=s.rows.find(r=>r.z>s.distance-1);if(row){const seconds=(row.z-s.distance)/s.speed;
   if(seconds<1.1&&row.id!==lastRow){const free=row.kinds.indexOf('none');const lane=free>=0?free:row.kinds.indexOf('jump')>=0?row.kinds.indexOf('jump'):row.kinds.indexOf('slide');C.command(s,lane===0?'left':'right');lastRow=row.id;}
   if(seconds<.45&&seconds>.3){if(row.kinds[s.lane]==='jump'&&s.y===0)C.command(s,'jump');if(row.kinds[s.lane]==='slide'&&s.slide===0)C.command(s,'slide');}
  }C.step(s,1/120);
 }
 assert(!s.dead,`seed ${seed} died ${s.elapsed.toFixed(2)}s ${JSON.stringify(s.hit)}`);assert(s.speed>22);assert(s.rows.length<10&&s.coins.length<70);
 for(let i=1;i<s.rows.length;i++)assert(s.rows[i].z-s.rows[i-1].z>=22*1.6);
}
s=C.create();const initial=s.speed;for(let i=0;i<120;i++){s.rows=[];s.nextZ=10000;C.step(s,1/120);}assert(Math.abs(s.speed-initial-.0539)<.00001);
console.log('PASS all obstacle types, two lanes, lane changes in jump/slide, 100 seeds beyond the former speed limit, bounded memory, continuous acceleration.');

s=C.create();s.elapsed=100000;s.speed=10+C.ACCEL*s.elapsed;s.nextZ=40;C.generate(s);assert(s.speed>5000);assert(s.rows.length<10);for(let i=1;i<s.rows.length;i++)assert((s.rows[i].z-s.rows[i-1].z)/s.speed>=1.6);
