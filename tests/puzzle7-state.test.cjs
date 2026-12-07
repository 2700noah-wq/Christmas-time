const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const KEY='christmas-time-test-progress-2026-v1';
const values=new Map(),sent=[],elements=new Map(),locks=new Map();
const el=()=>({textContent:'',disabled:false,hidden:false,style:{},addEventListener(){}});
const ctx={console,JSON,Date,Math,Number,Array,Object,Error,String,Set,Uint32Array,crypto:require('crypto').webcrypto,AbortController,
 localStorage:{getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)},
 document:{hidden:false,querySelector:s=>{if(!elements.has(s))elements.set(s,el());return elements.get(s)},dispatchEvent(){},addEventListener(){}},
 navigator:{onLine:true,locks:{request:(name,fn)=>{const prev=locks.get(name)||Promise.resolve();const next=prev.then(fn);locks.set(name,next.catch(()=>{}));return next;}}},
 fetch:async(url,options)=>{sent.push(JSON.parse(options.body));return {ok:true,json:async()=>({ok:true})}},
 setTimeout,clearTimeout,Event:class{},addEventListener(){},matchMedia:()=>({matches:true})};ctx.window=ctx;
vm.createContext(ctx);
for(const f of ['puzzle-core.js','test-casino.js'])vm.runInContext(fs.readFileSync(__dirname+'/../'+f,'utf8'),ctx);
const wait=async()=>{for(let i=0;i<8;i++){await new Promise(r=>setTimeout(r,5));await Promise.all([...locks.values()]);}};
(async()=>{
const api=ctx.ChristmasTest,core=ctx.LovePuzzleCore;
assert.deepEqual(Array.from({length:5},(_,i)=>core.config(i).count),[16,25,35,50,55]);
for(let i=0;i<5;i++){const c=core.config(i);for(let id=0;id<c.count;id++){assert(core.path(i,id).endsWith(' Z'));assert(core.target(i,id,(id%c.cols+.5)/c.cols,(Math.floor(id/c.cols)+.5)/c.rows));assert(!core.target(i,id,-1,-1));}}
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
assert.equal(sent.length,6);assert(sent.every(m=>m.subject.startsWith('[TEST]')));assert(sent.slice(1).every(m=>m.Zeitzone==='Europe/Vienna'&&m['Benötigte Zeit']));
// Reload reads the same state and outbox, with no reset.
vm.runInContext(fs.readFileSync(__dirname+'/../test-casino.js','utf8'),ctx);await wait();assert.equal(ctx.ChristmasTest.puzzleState().filter(p=>p.completedAt).length,5);assert.equal(sent.length,6);
const completed=ctx.ChristmasTest.puzzleState()[0].completedAt;
p=await ctx.ChristmasTest.puzzleAction(0,{type:'restart'});assert.equal(p.placed.length,0);assert.equal(p.completedAt,completed);
for(let id=0;id<16;id++)await ctx.ChristmasTest.puzzleAction(0,{type:'place',run:p.run,id});await wait();assert.equal(sent.length,6);
// Concurrent repeated placement is idempotent and keeps unknown stored fields.
let s=JSON.parse(values.get(KEY));s.customExisting={keep:true};values.set(KEY,JSON.stringify(s));
await Promise.all([ctx.ChristmasTest.openDoor(8),ctx.ChristmasTest.openDoor(8)]);await wait();assert.equal(sent.length,7);assert.equal(JSON.parse(values.get(KEY)).customExisting.keep,true);
await ctx.ChristmasTest.setAdmin(true);await ctx.ChristmasTest.openDoor(9);await wait();assert.equal(sent.length,7);assert.equal(JSON.parse(values.get(KEY)).events['open-9'].status,'suppressed');
// Fresh browser: all five completions and every door are suppressed in admin mode.
values.delete(KEY);
for(let d=1;d<=24;d++)await ctx.ChristmasTest.openDoor(d);
for(let i=0;i<5;i++){p=await ctx.ChristmasTest.puzzleAction(i,{type:'open'});for(let id=0;id<core.config(i).count;id++)await ctx.ChristmasTest.puzzleAction(i,{type:'place',run:p.run,id});}
await wait();assert.equal(sent.length,7);assert(Object.values(JSON.parse(values.get(KEY)).events).every(e=>e.status==='suppressed'));
await ctx.ChristmasTest.setAdmin(false);await wait();assert.equal(sent.length,7);
console.log('PASS: counts, geometry targets, sequential unlock, persistence, time, six first notifications, replay deduplication, concurrent opening, existing state preservation, admin suppression across 24 doors and 5 puzzles.');
})().catch(e=>{console.error(e);process.exitCode=1;});
