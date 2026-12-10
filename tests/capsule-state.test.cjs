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
await api.openDoor(10);await api.openDoor(10);await wait();assert.equal(sent.length,1);
const letter='  Liebes zukünftiges Wir,\n\nGrüße, Herzen ♥ und <b>keine HTML-Ausführung</b>!\n'+ 'Eine Erinnerung. '.repeat(700)+'\nENDE VOLLSTÄNDIG  ';
await api.saveCapsuleDraft(letter);reload();api=ctx.ChristmasCalendar;assert.equal(api.capsuleState().letter,letter);
await assert.rejects(api.sealCapsule('  \n '));await assert.rejects(api.sealCapsule('x'.repeat(15001)));
await Promise.all([api.sealCapsule(letter),api.sealCapsule('Zweiter Brief')]);await wait();
assert.equal(sent.length,2);assert.equal(sent[1]['Vollständiger Brief'],letter);assert.equal(sent[1].Türchennummer,'10');assert.equal(sent[1].Zeitzone,'Europe/Vienna');assert(sent[1].Datum&&sent[1].Uhrzeit);
assert.equal(api.capsuleState().letter,'');assert.equal(api.capsuleState().unlocked,false);assert.equal(api.capsuleState().mailStatus,'accepted');
await api.saveCapsuleDraft('nicht überschreiben');reload();api=ctx.ChristmasCalendar;await api.sealCapsule('nicht erneut senden');await wait();assert.equal(sent.length,2);
now=Date.parse('2027-12-09T23:59:59+01:00');assert.equal(api.capsuleState().unlocked,false);assert.equal(api.capsuleState().letter,'');
now=Date.parse('2027-12-10T00:00:00+01:00');assert.equal(api.capsuleState().unlocked,true);assert.equal(api.capsuleState().letter,letter);
now=Date.parse('2028-01-10T00:00:00+01:00');assert.equal(api.capsuleState().letter,letter);
values.delete(KEY);await api.setAdmin(true);await api.openDoor(10);await api.sealCapsule('Adminbrief');await wait();assert.equal(sent.length,2);assert.equal(api.capsuleState().mailStatus,'suppressed');await api.setAdmin(false);await wait();assert.equal(sent.length,2);
values.delete(KEY);online=false;await api.sealCapsule(letter);assert.equal(api.capsuleState().mailStatus,'pending');assert.equal(JSON.parse(values.get(KEY)).capsule.letter,letter);assert.equal(sent.length,2);online=true;reload();await wait();assert.equal(sent.length,3);assert.equal(sent[2]['Vollständiger Brief'],letter);
console.log('PASS: full long letter including whitespace, draft/reload, validation, atomic seal and event, deduplication, Vienna unlock boundary, admin suppression, offline persistence and deferred delivery.');
})().catch(e=>{console.error(e);process.exitCode=1;});
