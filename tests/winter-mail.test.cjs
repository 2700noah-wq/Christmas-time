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
vm.runInContext(fs.readFileSync(__dirname+'/../winter-gifts-core.js','utf8'),ctx);
const source=fs.readFileSync(__dirname+'/../calendar-casino.js','utf8');const reload=()=>vm.runInContext(source,ctx);
const wait=async()=>{for(let i=0;i<8;i++){await new Promise(r=>setTimeout(r,5));await Promise.all([...locks.values()]);}};
(async()=>{
reload();let api=ctx.ChristmasCalendar;
await Promise.all([api.openDoor(16),api.openDoor(16),api.openDoor(17)]);await wait();assert.equal(sent.length,2);
await api.winterAction(16,{type:'select',key:'roof',value:3});await api.winterAction(16,{type:'name',value:'Unser kleines Schloss'});await wait();assert.equal(sent.length,2);
await Promise.all([api.winterAction(16,{type:'finish'}),api.winterAction(16,{type:'finish'})]);await wait();assert.equal(sent.length,3);assert.equal(sent[2].subject,'Weihnachtswebsite – Unser Lebkuchen-Traumhaus');assert.equal(sent[2]['Name des Hauses'],'Unser kleines Schloss');assert.equal(sent[2].Dach,'Rosa Zuckergussdach');
await api.winterAction(16,{type:'edit'});await api.winterAction(16,{type:'reset'});await api.winterAction(16,{type:'finish'});await wait();assert.equal(sent.length,3);assert(api.winterState(16).letter);
const state=JSON.parse(values.get(KEY));state.winter[17]={...ctx.WinterGifts.initial(17),level:5,unlocked:5,completed:[1,2,3,4],board:['heart','heart',null,'kiss','kiss',null,null,null,null],active:true,turn:'heart',wins:4,rounds:6,losses:1,draws:1,elapsed:122};values.set(KEY,JSON.stringify(state));await api.winterAction(17,{type:'move',index:2});await wait();assert.equal(sent.length,4);assert.equal(sent[3].subject,'Weihnachtswebsite – Noah wurde besiegt!');assert.equal(sent[3].Siege,5);assert(api.winterState(17).voucher);reload();api=ctx.ChristmasCalendar;await api.winterAction(17,{type:'intro'});await wait();assert.equal(sent.length,4);
values.delete(KEY);await api.setAdmin(true);await api.openDoor(16);await api.winterAction(16,{type:'finish'});await wait();assert.equal(sent.length,4);assert.equal(JSON.parse(values.get(KEY)).events['winter-16-complete'].status,'suppressed');await api.setAdmin(false);await wait();assert.equal(sent.length,4);
values.delete(KEY);ctx.fetch=async()=>{throw Error('offline');};await api.winterAction(16,{type:'finish'});await wait();assert(api.winterState(16).letter);assert(api.winterState(16).finished);assert.equal(JSON.parse(values.get(KEY)).events['winter-16-complete'].status,'uncertain');
console.log('PASS first-open dedup, no edit/round mails, completion summaries, concurrent dedup, admin suppression, reward persistence after mail failure.');
})().catch(e=>{console.error(e);process.exitCode=1;});
