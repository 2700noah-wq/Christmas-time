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
const api=ctx.ChristmasCalendar;
await api.openDoor(8);await api.openDoor(8);await wait();assert.equal(sent.length,1);
for(const choice of api.dinnerTimes){await api.saveDinnerDraft({choice});assert.equal(api.dinnerState().choice,choice);}
await api.saveDinnerDraft({choice:'other',custom:'18:15 Uhr'});assert.equal(api.dinnerState().custom,'18:15 Uhr');
await assert.rejects(api.confirmDinner({choice:'other',custom:'  '}));await assert.rejects(api.confirmDinner({choice:'12:00'}));
await Promise.all([api.confirmDinner({choice:'other',custom:'18:15 Uhr'}),api.confirmDinner({choice:'19:00'})]);await wait();
assert.equal(sent.length,2);assert.equal(api.dinnerState().voucher.time,'18:15 Uhr');assert.equal(sent[1]['Ausgewählte Uhrzeit'],'18:15 Uhr');assert.equal(sent[1]['Anderer Uhrzeitvorschlag'],'18:15 Uhr');assert.equal(sent[1].Restaurant,'BURGERISTA Donau Zentrum');assert.equal(sent[1].Date,'30.12.2026');
assert(sent[1].Datum&&sent[1].Uhrzeit&&sent[1].Zeitzone==='Europe/Vienna');
await api.saveDinnerDraft({choice:'20:00'});assert.equal(api.dinnerState().voucher.time,'18:15 Uhr');
vm.runInContext(fs.readFileSync(__dirname+'/../calendar-casino.js','utf8'),ctx);await ctx.ChristmasCalendar.confirmDinner({choice:'17:00'});await wait();assert.equal(sent.length,2);assert.equal(ctx.ChristmasCalendar.dinnerState().voucher.time,'18:15 Uhr');
values.delete(KEY);await ctx.ChristmasCalendar.setAdmin(true);await ctx.ChristmasCalendar.openDoor(8);await ctx.ChristmasCalendar.confirmDinner({choice:'18:30'});await wait();assert.equal(sent.length,2);assert.equal(ctx.ChristmasCalendar.dinnerState().voucher.time,'18:30');assert(Object.values(JSON.parse(values.get(KEY)).events).every(e=>e.status==='suppressed'));await ctx.ChristmasCalendar.setAdmin(false);await wait();assert.equal(sent.length,2);
console.log('PASS: all seven times, custom proposal, validation, draft persistence, atomic double confirmation, one mail, reload, immutable voucher, admin suppression without catch-up.');
})().catch(e=>{console.error(e);process.exitCode=1;});