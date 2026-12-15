const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const KEY='christmas-time-live-progress-2026-v1',ADMIN='christmas-time-live-admin-v1';
const values=new Map(),sent=[],elements=new Map(),locks=new Map();let now=Date.parse('2026-12-10T12:00:00+01:00'),online=true;
class Clock extends Date{constructor(...a){super(...(a.length?a:[now]));}static now(){return now;}}
const el=()=>({textContent:'',disabled:false,hidden:false,style:{},addEventListener(){}});
const ctx={location:{pathname:'/Christmas-time/'},console,JSON,Date:Clock,Math,Number,Array,Object,Error,String,Set,Uint32Array,crypto:require('crypto').webcrypto,AbortController,
localStorage:{getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)},
document:{hidden:false,querySelector:s=>{if(!elements.has(s))elements.set(s,el());return elements.get(s)},dispatchEvent(){},addEventListener(){}},
navigator:{get onLine(){return online;},locks:{request:(name,fn)=>{const prev=locks.get(name)||Promise.resolve(),next=prev.then(fn);locks.set(name,next.catch(()=>{}));return next;}}},
fetch:async(url,options)=>{sent.push(JSON.parse(options.body));return {ok:true,json:async()=>({ok:true})}},setTimeout,clearTimeout,Event:class{},addEventListener(){},matchMedia:()=>({matches:true})};ctx.window=ctx;vm.createContext(ctx);
const source=fs.readFileSync(__dirname+'/../calendar-casino.js','utf8');const reload=()=>vm.runInContext(source,ctx);
const wait=async()=>{for(let i=0;i<8;i++){await new Promise(r=>setTimeout(r,5));await Promise.all([...locks.values()]);}};
(async()=>{
reload();let api=ctx.ChristmasCalendar;await Promise.all([api.openDoor(15),api.openDoor(15)]);await wait();assert.equal(sent.length,1);assert.equal(JSON.parse(values.get(KEY)).events['open-15'].status,'accepted');
reload();api=ctx.ChristmasCalendar;await api.openDoor(15);await wait();assert.equal(sent.length,1);
const S=require('../rose-state');for(let i=0;i<5;i++){S.update(ctx.localStorage,'bloom',i);S.update(ctx.localStorage,'read',i);}S.update(ctx.localStorage,'letter');await wait();assert.equal(sent.length,1);
values.delete(KEY);await api.setAdmin(true);await api.openDoor(15);await wait();assert.equal(sent.length,1);assert.equal(JSON.parse(values.get(KEY)).events['open-15'].status,'suppressed');await api.setAdmin(false);await wait();assert.equal(sent.length,1);
console.log('PASS door 15 first-open mail, concurrent/reload dedup, no rose/letter/bouquet mail, admin suppression.');
})().catch(e=>{console.error(e);process.exitCode=1;});
