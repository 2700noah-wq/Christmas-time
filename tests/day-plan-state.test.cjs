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
reload();let api=ctx.ChristmasCalendar;await api.openDoor(12);await api.openDoor(12);await wait();assert.equal(sent.length,1);
await assert.rejects(api.dayPlanAction({type:'confirm'}));await assert.rejects(api.dayPlanAction({type:'page',page:5}));
await api.dayPlanAction({type:'page',page:0});await api.dayPlanAction({type:'page',page:1});
for(let i=0;i<4;i++){for(const option of api.dayPlanGroups[i].options){await api.dayPlanAction({type:'choice',index:i,value:option});assert.equal(api.dayPlanState().choices[i],option);}await assert.rejects(api.dayPlanAction({type:'page',page:i+2}));await api.dayPlanAction({type:'custom',index:i,value:'  Eigener Vorschlag '+i+' ♥\nZweite Zeile  '});await api.dayPlanAction({type:'page',page:i+2});}
await wait();assert.equal(sent.length,1);const saved=JSON.stringify(api.dayPlanState());reload();api=ctx.ChristmasCalendar;assert.equal(JSON.stringify(api.dayPlanState()),saved);
await api.dayPlanAction({type:'page',page:1});await api.dayPlanAction({type:'choice',index:0,value:'Frühstück im Bett'});assert.equal(api.dayPlanState().custom[0],'  Eigener Vorschlag 0 ♥\nZweite Zeile  ');await api.dayPlanAction({type:'page',page:5});
await assert.rejects(api.dayPlanAction({type:'custom',index:0,value:'x'.repeat(601)}));await assert.rejects(api.dayPlanAction({type:'choice',index:0,value:'invalid'}));
await Promise.all([api.dayPlanAction({type:'confirm'}),api.dayPlanAction({type:'confirm'})]);await wait();assert.equal(sent.length,2);assert.equal(sent[1].Morgenprogramm,'Frühstück im Bett');assert.equal(sent[1].Unternehmung,'  Eigener Vorschlag 1 ♥\nZweite Zeile  ');assert.equal(sent[1]['Eigener Vorschlag – Morgenprogramm'],'  Eigener Vorschlag 0 ♥\nZweite Zeile  ');assert.equal(sent[1].Türchennummer,'12');assert(sent[1].Datum&&sent[1].Uhrzeit);assert.equal(sent[1].Zeitzone,'Europe/Vienna');
const voucher=JSON.stringify(api.dayPlanState().voucher);await api.dayPlanAction({type:'choice',index:0,value:'Gemeinsam Frühstück machen'});reload();api=ctx.ChristmasCalendar;await api.dayPlanAction({type:'confirm'});await wait();assert.equal(sent.length,2);assert.equal(JSON.stringify(api.dayPlanState().voucher),voucher);assert.equal(api.dayPlanState().page,6);
values.delete(KEY);await api.setAdmin(true);await api.openDoor(12);for(let i=0;i<4;i++)await api.dayPlanAction({type:'choice',index:i,value:api.dayPlanGroups[i].options[0]});await api.dayPlanAction({type:'confirm'});await wait();assert.equal(sent.length,2);assert.equal(api.dayPlanMailStatus(),'suppressed');await api.setAdmin(false);await wait();assert.equal(sent.length,2);
console.log('PASS: all options, custom validation, drafts and page reload, backwards editing, full payload, exactly two mails, concurrent confirmation, immutable voucher, admin suppression.');
})().catch(e=>{console.error(e);process.exitCode=1;});
