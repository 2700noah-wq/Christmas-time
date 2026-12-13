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
reload();let api=ctx.ChristmasCalendar;await api.openDoor(13);await api.openDoor(13);await wait();assert.equal(sent.length,1);
await assert.rejects(api.royalAction({type:'confirm'}));await api.royalAction({type:'letter'});assert.equal(api.royalState().letterOpened,true);
for(let i=0;i<3;i++){await api.royalAction({type:'page',page:'edit',index:i});await api.royalAction({type:'wish',index:i,value:' Wunsch '+i+' ♥\n'+('Langer Text '.repeat(400))});}
await wait();assert.equal(sent.length,1);const draft=JSON.stringify(api.royalState());reload();api=ctx.ChristmasCalendar;assert.equal(JSON.stringify(api.royalState()),draft);assert.equal(api.royalState().active,2);
await api.royalAction({type:'page',page:'review'});await Promise.all([api.royalAction({type:'confirm'}),api.royalAction({type:'confirm'})]);await wait();assert.equal(sent.length,2);assert.equal(sent[1].subject,'Weihnachtswebsite – Drei königliche Wünsche');assert.equal(sent[1]['Dritter königlicher Wunsch'],api.royalState().wishes[2]);assert.equal(sent[1].Türchennummer,'13');assert(sent[1].Datum&&sent[1].Uhrzeit);
const certificate=JSON.stringify(api.royalState().certificate);await api.royalAction({type:'wish',index:0,value:'Overwrite'});reload();api=ctx.ChristmasCalendar;await api.royalAction({type:'confirm'});await wait();assert.equal(sent.length,2);assert.equal(JSON.stringify(api.royalState().certificate),certificate);
values.delete(KEY);await api.setAdmin(true);await api.openDoor(13);for(let i=0;i<3;i++)await api.royalAction({type:'wish',index:i,value:'Admin '+i});await api.royalAction({type:'confirm'});await wait();assert.equal(sent.length,2);assert.equal(api.royalMailStatus(),'suppressed');await api.setAdmin(false);await wait();assert.equal(sent.length,2);
values.delete(KEY);ctx.fetch=async()=>{throw Error('offline');};for(let i=0;i<3;i++)await api.royalAction({type:'wish',index:i,value:'Saved despite failure '+i});await api.royalAction({type:'confirm'});await wait();assert.equal(api.royalMailStatus(),'uncertain');assert.equal(api.royalState().certificate.wishes[2],'Saved despite failure 2');
console.log('PASS royal: draft restore, full long text payload, first-open only, concurrent confirm deduplication, immutable certificate, admin suppression, failed delivery preserves wishes.');
})().catch(e=>{console.error(e);process.exitCode=1;});
