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
await Promise.all([api.openDoor(18),api.openDoor(18)]);await wait();assert.equal(sent.length,1);
await assert.rejects(api.rescueResult({level:5,hearts:0,elapsed:20,totalElapsed:20}));
for(let n=1;n<=5;n++){await api.rescueResult({level:n,hearts:[10,12,15,18,20][n-1],elapsed:n*10,totalElapsed:n*40});await wait();assert.equal(sent.length,n===5?2:1);}
assert(api.rescueState().letterUnlocked&&api.rescueState().voucherUnlocked);assert.equal(sent[1].subject,'Weihnachtswebsite – Weihnachten wurde gerettet');assert.equal(sent[1]['Anzahl der gesammelten Geschenke'],'75');assert.equal(sent[1]['Gesamte benötigte Spielzeit'],'3 Minuten 20 Sekunden');assert.equal(sent[1].Türchennummer,'18');
reload();api=ctx.ChristmasCalendar;await Promise.all([api.rescueResult({level:5,hearts:18,elapsed:15,totalElapsed:240}),api.rescueResult({level:5,hearts:20,elapsed:18,totalElapsed:245})]);await wait();assert.equal(sent.length,2);assert.equal(api.rescueState().levels[5].bestTime,15);
values.delete(KEY);await api.setAdmin(true);await api.openDoor(18);for(let n=1;n<=5;n++)await api.rescueResult({level:n,hearts:0,elapsed:1,totalElapsed:n});await wait();assert.equal(sent.length,2);assert.equal(JSON.parse(values.get(KEY)).events['rescue-18-complete'].status,'suppressed');await api.setAdmin(false);await wait();assert.equal(sent.length,2);
values.delete(KEY);ctx.fetch=async()=>{throw Error('offline');};for(let n=1;n<=5;n++)await api.rescueResult({level:n,hearts:0,elapsed:1,totalElapsed:n});await wait();assert(api.rescueState().letterUnlocked);assert(api.rescueState().voucherUnlocked);assert.equal(JSON.parse(values.get(KEY)).events['rescue-18-complete'].status,'uncertain');
console.log('PASS completion gate, exact gifts/time mail, no intermediate mails, concurrent dedup, replay, reload, admin suppression and rewards after network failure');
})().catch(e=>{console.error(e);process.exitCode=1;});
