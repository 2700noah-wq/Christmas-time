const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const KEY='christmas-time-live-progress-2026-v1';
const values=new Map(),sent=[],elements=new Map(),locks=new Map();
const el=()=>({textContent:'',disabled:false,hidden:false,style:{},addEventListener(){}});
const ctx={location:{pathname:"/Christmas-time/"},console,JSON,Date,Math,Number,Array,Object,Error,String,Set,Uint32Array,crypto:require('crypto').webcrypto,AbortController,
 localStorage:{getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)},
 document:{hidden:false,querySelector:s=>{if(!elements.has(s))elements.set(s,el());return elements.get(s)},dispatchEvent(){},addEventListener(){}},
 navigator:{onLine:true,locks:{request:(name,fn)=>{const prev=locks.get(name)||Promise.resolve();const next=prev.then(fn);locks.set(name,next.catch(()=>{}));return next;}}},
 fetch:async(url,options)=>{sent.push(JSON.parse(options.body));return {ok:true,json:async()=>({ok:true})}},
 setTimeout,clearTimeout,Event:class{},addEventListener(){},matchMedia:()=>({matches:true})};ctx.window=ctx;
vm.createContext(ctx);
for(const f of ['puzzle-core.js','calendar-casino.js'])vm.runInContext(fs.readFileSync(__dirname+'/../'+f,'utf8'),ctx);
const wait=async()=>{for(let i=0;i<8;i++){await new Promise(r=>setTimeout(r,5));await Promise.all([...locks.values()]);}};
(async()=>{
const api=ctx.ChristmasCalendar,core=ctx.LovePuzzleCore;
assert.deepEqual(Array.from({length:5},(_,i)=>core.config(i).count),[16,25,35,50,55]);
for(let i=0;i<5;i++){const c=core.config(i);for(let id=0;id<c.count;id++){assert(core.path(i,id).endsWith(' Z'));assert(core.target(i,id,(id%c.cols+.5)/c.cols,(Math.floor(id/c.cols)+.5)/c.rows));assert(!core.target(i,id,-1,-1));}}
// Physical placement: shape compatibility, not the photograph, controls placement.
for(let index=0;index<5;index++){
 const c=core.config(index);
 for(let id=0;id<c.count;id++){
  const edges=core.edges(index,id);
  if(id%c.cols<c.cols-1)assert.equal(edges[1]+core.edges(index,id+1)[3],0);
  if(id+c.cols<c.count)assert.equal(edges[2]+core.edges(index,id+c.cols)[0],0);
 }
}
let physical=await api.puzzleAction(0,{type:'open'});
// A corner can be parked in an interior empty space, then removed.
physical=await api.puzzleAction(0,{type:'place',id:0,slot:5,run:physical.run});
assert.equal(physical.board[0],5);assert.equal(physical.placed.length,0);
assert.equal(api.puzzleState()[0].board[0],5);
await assert.rejects(api.puzzleAction(0,{type:'place',id:1,slot:5,run:physical.run}));
await api.puzzleAction(0,{type:'remove',id:0,run:physical.run});
assert.equal(Object.keys(api.puzzleState()[0].board).length,0);
// Exhaustively compare proposed neighbors with their rendered edge polarity.
for(let a=0;a<16;a++)for(let b=0;b<16;b++)if(a!==b){
 const ea=core.edges(0,a)[1],eb=core.edges(0,b)[3];
 assert.equal(core.fit(0,{[a]:5},b,6)==='',ea!==0&&eb!==0&&ea+eb===0);
}
// Migrate the previous version's already-correct pieces without losing time or events.
let legacy=JSON.parse(values.get(KEY));legacy.puzzles[0].placed=[5];delete legacy.puzzles[0].board;legacy.puzzles[0].elapsed=17;values.set(KEY,JSON.stringify(legacy));
physical=await api.puzzleAction(0,{type:'open'});assert.equal(physical.board[5],5);assert.equal(physical.elapsed,17);
physical=await api.puzzleAction(0,{type:'place',id:5,slot:6,run:physical.run});assert.equal(physical.board[5],6);assert.equal(physical.placed.length,0);
await api.puzzleAction(0,{type:'remove',id:5,run:physical.run});
legacy=JSON.parse(values.get(KEY));legacy.puzzles[0].elapsed=0;values.set(KEY,JSON.stringify(legacy));

await assert.rejects(api.puzzleAction(1,{type:'open'}));
await api.openDoor(7);await api.openDoor(7);await wait();assert.equal(sent.length,1);
let p=await api.puzzleAction(0,{type:'open'});const order=p.order.join(',');
p=await api.puzzleAction(0,{type:'place',id:0,run:p.run,seconds:4});
assert.equal(api.puzzleState()[0].placed[0],0);assert.equal(api.puzzleState()[0].elapsed,4);assert.equal(api.puzzleState()[0].order.join(','),order);
for(let i=0;i<5;i++){
 p=await api.puzzleAction(i,{type:'open'});const count=core.config(i).count;
 for(let id=0;id<count;id++)p=await api.puzzleAction(i,{type:'place',run:p.run,id,seconds:1});
 assert(p.completedAt);assert.equal(p.placed.length,count);
 await wait();assert.equal(sent.filter(m=>m.Puzzle===`${i+1} von 5`).length,1);
}
assert.equal(sent.length,6);assert(sent.every(m=>m.subject.startsWith('[Weihnachtswebsite]')));assert(sent.slice(1).every(m=>m.Zeitzone==='Europe/Vienna'&&m['Benötigte Zeit']));
// Reload reads the same state and outbox, with no reset.
vm.runInContext(fs.readFileSync(__dirname+'/../calendar-casino.js','utf8'),ctx);await wait();assert.equal(ctx.ChristmasCalendar.puzzleState().filter(p=>p.completedAt).length,5);assert.equal(sent.length,6);
const completed=ctx.ChristmasCalendar.puzzleState()[0].completedAt;
p=await ctx.ChristmasCalendar.puzzleAction(0,{type:'restart'});assert.equal(p.placed.length,0);assert.equal(p.completedAt,completed);
for(let id=0;id<16;id++)await ctx.ChristmasCalendar.puzzleAction(0,{type:'place',run:p.run,id});await wait();assert.equal(sent.length,6);
// Concurrent repeated placement is idempotent and keeps unknown stored fields.
let s=JSON.parse(values.get(KEY));s.customExisting={keep:true};values.set(KEY,JSON.stringify(s));
await Promise.all([ctx.ChristmasCalendar.openDoor(8),ctx.ChristmasCalendar.openDoor(8)]);await wait();assert.equal(sent.length,7);assert.equal(JSON.parse(values.get(KEY)).customExisting.keep,true);
await ctx.ChristmasCalendar.setAdmin(true);await ctx.ChristmasCalendar.openDoor(9);await wait();assert.equal(sent.length,7);assert.equal(JSON.parse(values.get(KEY)).events['open-9'].status,'suppressed');
// Fresh browser: all five completions and every door are suppressed in admin mode.
values.delete(KEY);
for(let d=1;d<=24;d++)await ctx.ChristmasCalendar.openDoor(d);
for(let i=0;i<5;i++){p=await ctx.ChristmasCalendar.puzzleAction(i,{type:'open'});for(let id=0;id<core.config(i).count;id++)await ctx.ChristmasCalendar.puzzleAction(i,{type:'place',run:p.run,id});}
await wait();assert.equal(sent.length,7);assert(Object.values(JSON.parse(values.get(KEY)).events).every(e=>e.status==='suppressed'));
await ctx.ChristmasCalendar.setAdmin(false);await wait();assert.equal(sent.length,7);
console.log('PASS: wrong-position placement, four-edge compatibility, occupied-slot rejection, movable correct pieces, removal, legacy migration, counts, geometry targets, sequential unlock, persistence, time, six first notifications, replay deduplication, concurrent opening, existing state preservation, admin suppression across 24 doors and 5 puzzles.');
})().catch(e=>{console.error(e);process.exitCode=1;});
