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
for(const f of ['calendar-casino.js'])vm.runInContext(fs.readFileSync(__dirname+'/../'+f,'utf8'),ctx);
const wait=async()=>{for(let i=0;i<8;i++){await new Promise(r=>setTimeout(r,5));await Promise.all([...locks.values()]);}};
(async()=>{
const api=ctx.ChristmasCalendar,w=['Ein Ausflug','Ein Date','Zusammen kochen','Sterne anschauen','Ein gemeinsames Abenteuer'];
await api.openDoor(9);await api.openDoor(9);await wait();assert.equal(sent.length,1);
await api.saveWishDraft(['a','','','','']);assert.equal(api.wishState().wishes[0],'a');
await assert.rejects(api.confirmWishes(['a','b','c','d',' ']));await assert.rejects(api.confirmWishes(['a']));await assert.rejects(api.saveWishDraft(['a'.repeat(601),'','','','']));
await api.saveWishDraft(w);vm.runInContext(fs.readFileSync(__dirname+'/../calendar-casino.js','utf8'),ctx);assert.deepEqual(Array.from(ctx.ChristmasCalendar.wishState().wishes),w);
await Promise.all([ctx.ChristmasCalendar.confirmWishes(w),ctx.ChristmasCalendar.confirmWishes(w)]);await wait();assert.equal(sent.length,2);assert.equal(sent[1]['Wunsch 5'],w[4]);assert.equal(sent[1].Wunschjahr,'2027');assert.equal(sent[1].Türchennummer,'9');assert(sent[1].Datum&&sent[1].Uhrzeit);assert(!sent[1].subject.includes('[TEST]'));
await ctx.ChristmasCalendar.saveWishDraft(['x','x','x','x','x']);assert.equal(ctx.ChristmasCalendar.wishState().wishes[0],w[0]);
vm.runInContext(fs.readFileSync(__dirname+'/../calendar-casino.js','utf8'),ctx);await ctx.ChristmasCalendar.confirmWishes(w);await wait();assert.equal(sent.length,2);assert.equal(ctx.ChristmasCalendar.wishMailStatus(),'accepted');
values.delete(KEY);await ctx.ChristmasCalendar.setAdmin(true);await ctx.ChristmasCalendar.openDoor(9);await ctx.ChristmasCalendar.confirmWishes(w);await wait();assert.equal(sent.length,2);assert.equal(ctx.ChristmasCalendar.wishMailStatus(),'suppressed');await ctx.ChristmasCalendar.setAdmin(false);await wait();assert.equal(sent.length,2);
console.log('PASS: five fields, draft reload, blank/length validation, atomic duplicate protection, saved receipt, five wishes in mail, admin suppression without catch-up.');
})().catch(e=>{console.error(e);process.exitCode=1;});