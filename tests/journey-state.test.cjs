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
reload();let api=ctx.ChristmasCalendar;await api.openDoor(14);await api.openDoor(14);await wait();assert.equal(sent.length,1);
await assert.rejects(api.journeyResult({mode:'level',level:5,hearts:30,elapsed:20}));
await api.journeyResult({mode:'endless',hearts:3,distance:250});assert.equal(api.journeyState().highscore,325);assert.equal(api.journeyState().letterUnlocked,false);
for(let i=1;i<=4;i++)await api.journeyResult({mode:'level',level:i,hearts:i*5+5,elapsed:i*30});await wait();assert.equal(sent.length,1);const draft=JSON.stringify(api.journeyState());reload();api=ctx.ChristmasCalendar;assert.equal(JSON.stringify(api.journeyState()),draft);
await Promise.all([api.journeyResult({mode:'level',level:5,hearts:30,elapsed:150}),api.journeyResult({mode:'level',level:5,hearts:30,elapsed:150})]);await wait();assert.equal(sent.length,2);assert.equal(api.journeyState().letterUnlocked,true);assert.equal(sent[1].subject,'Weihnachtswebsite – Die Reise zu meinem Herzen abgeschlossen');assert.equal(sent[1]['Insgesamt gesammelte Herzen'],'100');assert.equal(sent[1]['Gesamte benötigte Spielzeit'],'7 Minuten 30 Sekunden');
await api.journeyResult({mode:'level',level:5,hearts:5,elapsed:100});reload();api=ctx.ChristmasCalendar;await wait();assert.equal(sent.length,2);assert.equal(api.journeyState().levels[5].bestTime,100);assert.equal(api.journeyState().levels[5].bestHearts,30);
values.delete(KEY);await api.setAdmin(true);await api.openDoor(14);for(let i=1;i<=5;i++)await api.journeyResult({mode:'level',level:i,hearts:0,elapsed:1});await wait();assert.equal(sent.length,2);assert.equal(api.journeyState().letterUnlocked,true);await api.setAdmin(false);await wait();assert.equal(sent.length,2);
values.delete(KEY);ctx.fetch=async()=>{throw Error('offline');};for(let i=1;i<=5;i++)await api.journeyResult({mode:'level',level:i,hearts:0,elapsed:1});await wait();assert.equal(api.journeyState().letterUnlocked,true);assert.equal(JSON.parse(values.get(KEY)).events['journey-14-complete'].status,'uncertain');
console.log('PASS journey persistence, unlock order, highscore, total mail payload, no per-level/endless mails, concurrent dedup, replay bests, admin and failed delivery.');
})().catch(e=>{console.error(e);process.exitCode=1;});
