/* Door 20: browser-local message collection. No network or analytics. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.NoahMachineCore=api;})(typeof window!=='undefined'?window:globalThis,()=>{
'use strict';
const intro=`Mein Engel,

da dein super toller Noah leider nicht immer persönlich bei dir sein kann, hat er sich heute etwas ganz Besonderes für dich überlegt.

Du bekommst deinen eigenen kleinen Noah-Automaten, der dir jederzeit ein Kompliment machen, dich zum Lachen bringen oder dich einfach daran erinnern kann, wie unglaublich sehr ich dich liebe.

Natürlich kann dieser Automat nicht mit dem wunderschönen Original mithalten, aber ich hoffe, dass er dir trotzdem ab und zu ein kleines Lächeln ins Gesicht zaubern kann.

Ich liebe dich wirklich über alles, mein Engel.`;
const categories=[
{title:'Ich brauche eine Umarmung',short:'Umarmungen',messages:[
'Wäre ich gerade bei dir, würde ich dich ganz fest in meine Arme nehmen und dich so lange festhalten, bis du mich freiwillig wieder loswerden möchtest.',
'Ich würde gerade unglaublich gerne neben dir liegen, dich in meine Arme nehmen und einfach ein bisschen Zeit mit dir verbringen.',
'Egal wie blöd dein Tag gewesen sein mag, bei deinem Noah bekommst du immer eine Umarmung, mein Engel.',
'Wenn ich mich gerade zu dir teleportieren könnte, würde ich keine Sekunde darüber nachdenken. Du würdest sofort eine ganz lange Umarmung bekommen.',
'Ich liebe das Gefühl, dich in meinen Armen zu halten. Am liebsten würde ich dich jedes Mal einfach ein kleines bisschen länger festhalten.'
]},
{title:'Mach mir ein Kompliment',short:'Komplimente',messages:[
'Ich hoffe, du weißt eigentlich, wie unglaublich wunderschön du bist. Falls nicht, erinnert dich dein super toller Noah gerne jeden einzelnen Tag daran.',
'Ich könnte dich wahrscheinlich stundenlang anschauen und würde trotzdem immer wieder irgendwelche Kleinigkeiten an dir entdecken, die ich unglaublich süß finde.',
'Ich liebe dein wunderschönes Lächeln, besonders wenn ich der Grund dafür sein darf.',
'Du bist nicht nur unglaublich wunderschön, sondern auch ein Mensch, bei dem ich einfach ich selbst sein kann. Und genau das liebe ich an dir.',
'Ich finde es unglaublich schön, wie du bist, mit all deinen kleinen Eigenheiten. Ich würde dich gegen niemanden auf dieser Welt eintauschen, mein Engel.'
]},
{title:'Bring mich zum Lachen',short:'Ein Lächeln',messages:[
'Du hast wirklich unglaublich viel Glück, einen so wunderschönen, intelligenten, lustigen und vor allem bescheidenen Freund wie mich zu haben.',
'Dein Noah-Automat wurde erfolgreich gestartet. Leider ist die Bescheidenheitsfunktion aufgrund mangelnder Kompatibilität mit Noah dauerhaft deaktiviert.',
'Ich wollte dir eigentlich die ganze Welt schenken. Leider hat mein Kontostand bei diesem Vorhaben gewisse Einwände geäußert.',
'Offizielle Warnung: Dein Freund könnte dich beim nächsten Treffen aufgrund einer gefährlich hohen Konzentration an Liebe mit Küsschen überhäufen.',
'Nach einer ausführlichen wissenschaftlichen Untersuchung bin ich zu dem Ergebnis gekommen, dass du die schönste Freundin der Welt hast. Ach Moment, die habe ja ich.'
]},
{title:'Ich brauche ein Küsschen',short:'Küsschen',messages:[
'Hiermit erhält mein wunderschöner Engel ein digitales Küsschen. Das echte bekommst du natürlich, sobald wir uns wiedersehen.',
'Ein Küsschen auf deine Stirn, eines auf deine Nase, eines auf deine Wange und natürlich ganz viele weitere, sobald ich wieder bei dir bin.',
'Deine Bestellung wurde erfolgreich entgegengenommen. Die persönliche Zustellung deiner Küsschen erfolgt beim nächsten Treffen durch deinen super tollen Noah.',
'Wäre ich gerade bei dir, würde ich dir wahrscheinlich so viele Küsschen geben, bis du anfängst zu lachen.',
'Leider kann dein virtueller Noah dir keine echten Küsschen geben. Dafür wird sich das Original beim nächsten Treffen umso mehr Mühe geben.'
]},
{title:'Sag mir, dass du mich liebst',short:'Liebeserklärungen',messages:[
'Ich liebe dich nicht nur an den Tagen, an denen alles wunderschön ist, sondern auch an all den Tagen, an denen vielleicht nicht alles so läuft, wie wir es gerne hätten. Ich liebe dich wirklich über alles, mein Engel.',
'Ich bin unglaublich dankbar dafür, dass du in mein Leben gekommen bist und ich dich meine Freundin nennen darf.',
'Du musst bei mir nicht perfekt sein, mein Engel. Ich liebe dich dafür, wie du bist, und nicht dafür, wie du glaubst sein zu müssen.',
'Ich freue mich auf all die kleinen und großen Erinnerungen, die wir noch gemeinsam sammeln werden, und hoffe, dass ich noch ganz viele Jahre an deiner Seite verbringen darf.',
'Selbst wenn ich dir jeden einzelnen Tag sagen würde, wie sehr ich dich liebe, hätte ich wahrscheinlich immer noch nicht oft genug gesagt, wie unglaublich wichtig du mir bist.'
]},
{title:'Überrasche mich',short:'Überraschungen',messages:[
'Herzlichen Glückwunsch, mein Engel! Du hast gerade einen weiteren Grund gewonnen, deinen Noah beim nächsten Treffen ganz fest zu umarmen.',
'Kleine Erinnerung: Irgendwo sitzt gerade ein unglaublich toller Noah, der unheimlich froh darüber ist, dich in seinem Leben zu haben.',
'Ich freue mich schon unglaublich auf unser erstes gemeinsames Weihnachten und hoffe, dass wir noch viele weitere gemeinsam verbringen dürfen.',
'Wenn ich mir gerade etwas wünschen dürfte, würde ich mir wahrscheinlich einfach wünschen, dass du jetzt neben mir liegst.',
'Du bist mein Engel, meine wunderschöne Polonesische Prinzessin, meine Freundin und der Mensch, mit dem ich noch unglaublich viele schöne Erinnerungen sammeln möchte. Ich liebe dich über alles.'
]}
];
function initial(){return{version:1,intro:false,categories:categories.map(()=>({remaining:[],last:null,cycle:0,seen:[]})),current:null};}
function validIndex(n,max){return Number.isInteger(n)&&n>=0&&n<max;}
function validate(s){if(!s||s.version!==1||!Array.isArray(s.categories)||s.categories.length!==6)throw Error('Deine Nachrichtensammlung konnte nicht gelesen werden.');for(const c of s.categories){if(!Array.isArray(c.remaining)||!Array.isArray(c.seen)||c.remaining.some(i=>!validIndex(i,5))||c.seen.some(i=>!validIndex(i,5))||new Set(c.remaining).size!==c.remaining.length||new Set(c.seen).size!==c.seen.length||!(c.last===null||validIndex(c.last,5))||!Number.isInteger(c.cycle)||c.cycle<0)throw Error('Deine Nachrichtensammlung konnte nicht gelesen werden.');}if(s.current&&(!validIndex(s.current.category,6)||!validIndex(s.current.message,5)))throw Error('Die gespeicherte Karte konnte nicht gelesen werden.');return s;}
function reduce(state,action,random=Math.random){const s=JSON.parse(JSON.stringify(validate(state||initial())));if(action.type==='intro')s.intro=true;else if(action.type==='draw'){
if(!validIndex(action.category,6))throw Error('Unbekannte Kategorie.');const c=s.categories[action.category];if(c.remaining.length===0){c.remaining=[0,1,2,3,4];for(let i=4;i>0;i--){const j=Math.floor(random()*(i+1));[c.remaining[i],c.remaining[j]]=[c.remaining[j],c.remaining[i]];}if(c.remaining[0]===c.last){const j=1+Math.floor(random()*4);[c.remaining[0],c.remaining[j]]=[c.remaining[j],c.remaining[0]];}c.cycle++;}
const message=c.remaining.shift();c.last=message;if(!c.seen.includes(message))c.seen.push(message);s.current={category:action.category,message};
}else if(action.type==='read'){const c=s.categories[action.category];if(!c||!c.seen.includes(action.message))throw Error('Diese Nachricht wartet noch im Automaten.');s.current={category:action.category,message:action.message};}else if(action.type==='close')s.current=null;else throw Error('Unbekannte Aktion.');return s;}
return{intro,categories,initial,validate,reduce};
});
