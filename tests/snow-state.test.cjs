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
reload();let api=ctx.ChristmasCalendar;
await api.openDoor(11);await api.openDoor(11);await wait();assert.equal(sent.length,0);assert(api.opened().includes(11));assert.equal(JSON.parse(values.get(KEY)).events['open-11'],undefined);
let ids=[];for(let i=0;i<5;i++){const s=await api.snowNext();ids.push(s.last);assert.equal(s.seen.length,i+1);}assert.equal(new Set(ids).size,5);assert.equal(api.snowState().everSeen.length,5);
const saved=JSON.stringify(api.snowState());reload();api=ctx.ChristmasCalendar;assert.equal(JSON.stringify(api.snowState()),saved);
let s=await api.snowNext();assert.equal(s.round,2);assert.equal(s.seen.length,1);assert.equal(s.everSeen.length,5);
await Promise.all(Array.from({length:4},()=>api.snowNext()));assert.equal(new Set(api.snowState().seen).size,5);assert.equal(api.snowState().round,2);
for(let r=0;r<20;r++){const group=[];for(let i=0;i<5;i++)group.push((await api.snowNext()).last);assert.equal(new Set(group).size,5);}
await wait();assert.equal(sent.length,0);
await api.openDoor(12);await wait();assert.equal(sent.length,1);assert.equal(sent[0].Türchennummer,'12');
await api.setAdmin(true);await api.snowNext();await api.openDoor(13);await wait();assert.equal(sent.length,1);
assert.equal(api.snowSentences[0],'Mit dir ist jeder Tag ein kleines Wunder, mein Engel.');assert.equal(api.snowSentences[4],'Ich liebe dich heute, morgen und an all unseren kleinen und großen Tagen.');
console.log('PASS: no door-11 mail, exact sentences, unique rounds, reload persistence, concurrent draws, permanent collection, other door mail unchanged, admin mode.');
})().catch(e=>{console.error(e);process.exitCode=1;});
