(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Penguin21Core=api;})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const intro=`Mein Engel,

dein super toller Noah hat heute einen kleinen Mitarbeiter eingestellt, dessen einzige Aufgabe es ist, dir deinen Tag ein bisschen schöner zu machen.

Er ist vielleicht nicht ganz so talentiert, wunderschön und lustig wie ich, aber er gibt sich unglaublich viel Mühe.

Du darfst ihm einen Namen geben, mit ihm spielen, ihn knuddeln oder einfach ein bisschen Zeit mit ihm verbringen.

Und falls du einmal einen nicht so schönen Tag hast und ich gerade nicht persönlich bei dir sein kann, hoffe ich, dass dieser kleine Pinguin dir wenigstens ein kleines Lächeln ins Gesicht zaubern kann.

Du musst übrigens nicht immer glücklich sein oder lächeln, mein Engel. Ich liebe dich genauso an deinen schlechten Tagen wie an deinen guten.

Ich liebe dich wirklich über alles, mein Engel.`;
const messages=[
'Ich hoffe, du weißt, dass du bei mir nicht immer glücklich sein musst, mein Engel. Ich möchte genauso an deiner Seite sein, wenn es dir einmal nicht so gut geht.',
'Falls du heute noch nicht gelächelt hast, versucht dieser kleine Pinguin gerade sein Bestes. Und falls es nicht klappt, ist das auch vollkommen in Ordnung.',
'Ich würde dich gerade unglaublich gerne in meine Arme nehmen und einfach ein bisschen Zeit mit dir verbringen.',
'Kleine Erinnerung: Du hast einen unglaublich wunderschönen, intelligenten, lustigen und selbstverständlich sehr bescheidenen Freund, der dich über alles liebt.',
'Du musst heute nicht alles schaffen, mein Engel. Manchmal reicht es vollkommen aus, sich ein bisschen auszuruhen und sich Zeit für sich selbst zu nehmen.',
'Ich hoffe, dass du niemals vergisst, wie unglaublich wichtig du mir bist.',
'Dein Pinguin wollte dir eigentlich ein richtiges Küsschen geben. Leider hat er festgestellt, dass er einen Schnabel besitzt. Das Küsschen bekommst du deshalb von mir.',
'Ich liebe nicht nur dein wunderschönes Lächeln, sondern auch all die anderen kleinen Dinge, die dich zu dem Menschen machen, den ich so unglaublich gerne habe.',
'Wenn ich mich gerade zu dir teleportieren könnte, würde ich dir eine ganz lange Umarmung geben. Leider arbeitet dein super toller Noah noch an dieser Erfindung.',
'Auch wenn heute vielleicht nicht alles so läuft, wie du es dir wünschst, hoffe ich, dass du dir trotzdem ein bisschen Zeit für etwas Schönes nehmen kannst.',
'Dein kleiner Pinguin und ich sind uns bei einer Sache vollkommen einig: Du verdienst ganz viele Umarmungen und mindestens genauso viele Küsschen.',
'Ich bin unglaublich froh, dass es dich gibt und dass ich dich meine Freundin nennen darf.',
'Du musst mir nichts beweisen und auch nicht perfekt sein, mein Engel. Ich liebe dich einfach dafür, dass du du bist.',
'Falls du gerade jemanden zum Reden brauchst, darfst du mir jederzeit schreiben. Und falls du einfach ein bisschen Ruhe brauchst, ist das genauso in Ordnung.',
'Ich freue mich schon darauf, dich wieder in meinen Armen halten zu dürfen. Bis dahin passt dein kleiner Pinguin ein bisschen auf dich auf. Ich liebe dich wirklich über alles, mein Engel.'
];
const hats=['Rote Weihnachtsmütze','Rosa Wintermütze','Hellblaue Wintermütze','Cremefarbene Strickmütze','Kleine goldene Krone','Keine Mütze'];
const scarves=['Roter Schal','Rosa Schal','Hellblauer Schal','Weißer Schal','Rot-weiß gestreifter Schal','Kein Schal'];
const initial=()=>({version:1,met:false,intro:false,named:false,name:'Pingu',hat:0,scarf:0,remaining:[],seen:[],last:null,cycle:0,pending:null,lastDance:null});
const index=(x,n)=>Number.isInteger(x)&&x>=0&&x<n;
function validate(s){if(!s||s.version!==1||!['met','intro','named'].every(k=>typeof s[k]==='boolean')||typeof s.name!=='string'||!s.name.trim()||s.name.length>40||!index(s.hat,6)||!index(s.scarf,6)||!['remaining','seen'].every(k=>Array.isArray(s[k])&&s[k].every(x=>index(x,15))&&new Set(s[k]).size===s[k].length)||!(s.last===null||index(s.last,15))||!(s.pending===null||index(s.pending,15))||!(s.lastDance===null||index(s.lastDance,5))||!Number.isInteger(s.cycle)||s.cycle<0)throw Error('Deine gespeicherten Pinguin-Daten konnten nicht gelesen werden. Sie wurden nicht verändert.');return s;}
function reduce(current,a,rng=Math.random){const s=JSON.parse(JSON.stringify(validate(current)));switch(a.type){
case'met':s.met=true;break;
case'intro':s.intro=true;break;
case'name':s.name=String(a.name||'').trim().slice(0,40)||'Pingu';s.named=true;break;
case'clothes':if(!['hat','scarf'].includes(a.part)||!index(a.value,6))throw Error('Ungültige Kleidung');s[a.part]=a.value;break;
case'draw':if(s.pending!==null)break;if(!s.remaining.length){s.remaining=Array.from({length:15},(_,i)=>i);for(let i=14;i>0;i--){const j=Math.floor(rng()*(i+1));[s.remaining[i],s.remaining[j]]=[s.remaining[j],s.remaining[i]];}if(s.remaining[0]===s.last){const j=1+Math.floor(rng()*14);[s.remaining[0],s.remaining[j]]=[s.remaining[j],s.remaining[0]];}s.cycle++;}s.last=s.remaining.shift();s.pending=s.last;break;
case'read':if(s.pending!==null){if(!s.seen.includes(s.pending))s.seen.push(s.pending);s.pending=null;}break;
case'dance':{const options=[0,1,2,3,4].filter(i=>i!==s.lastDance);s.lastDance=options[Math.floor(rng()*options.length)];break;}
default:throw Error('Unbekannte Aktion');}return validate(s);}
return{intro,messages,hats,scarves,initial,validate,reduce};
});
