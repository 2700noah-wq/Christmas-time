(function(root,factory){const c=factory();if(typeof module==='object'&&module.exports)module.exports=c;else root.Mini22Core=c;})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const intro=`Mein Engel,

da dein super toller Noah leider nicht jeden einzelnen Tag persönlich bei dir sein kann, habe ich dir heute eine kleine Version von mir vorbereitet.

Du darfst heute mit deinem Mini-Noah frühstücken, kuscheln, einen Film schauen, im Schnee spazieren gehen und noch ein paar andere schöne Dinge machen.

Natürlich ist dein Mini-Noah nicht ganz so wunderschön, intelligent, lustig und unglaublich bescheiden wie das Original, aber er wird sich größte Mühe geben.

Und auch wenn ich heute vielleicht nicht persönlich neben dir sitzen kann, hoffe ich, dass du mit deinem kleinen Noah trotzdem ein bisschen Spaß haben wirst.

Am liebsten würde ich natürlich all diese Dinge gerade wirklich mit dir machen.

Ich liebe dich wirklich über alles, mein Engel.`;
const letter=`Mein Engel,

ich hoffe, du hattest ein bisschen Spaß mit deinem kleinen Noah.

Auch wenn wir heute vielleicht nur virtuell gemeinsam gefrühstückt, gekuschelt, getanzt oder einen Film geschaut haben, freue ich mich unglaublich darauf, all diese Dinge auch wirklich mit dir zu machen.

Ich freue mich auf die Tage, an denen wir gemeinsam aufwachen, darüber diskutieren, was wir frühstücken wollen, und uns wahrscheinlich nicht entscheiden können, welchen Film wir am Abend anschauen möchten.

Ich freue mich darauf, mit dir spazieren zu gehen, dich in meinen Armen zu halten und irgendwann nach einem schönen gemeinsamen Tag neben dir einzuschlafen.

Und dabei müssen wir nicht jeden Tag irgendetwas Besonderes unternehmen.

Manchmal reicht es mir vollkommen aus, einfach nur neben dir zu sitzen und zu wissen, dass du bei mir bist.

Denn das Schönste an all diesen Dingen ist für mich nicht, was wir machen, sondern dass ich sie mit dir machen darf.

Ich freue mich schon unglaublich auf unser erstes gemeinsames Weihnachten und auf all die wunderschönen Erinnerungen, die wir noch gemeinsam sammeln werden.

Ich liebe dich wirklich über alles, mein Engel.`;
const activities=['Gemeinsam frühstücken','Gemeinsam kuscheln','Gemeinsam einen Film schauen','Im Schnee spazieren gehen','Einen Schneemann bauen','Heiße Schokolade trinken','Gemeinsam tanzen','Gemeinsam einschlafen'];
const memory=['Unser kleines gemeinsames Frühstück.','Ein gemütlicher Moment in deinen Armen.','Unser kleiner gemeinsamer Filmabend.','Hand in Hand durch den Schnee.','Unser erster kleiner Schneemann.','Eine heiße Schokolade mit ganz viel Liebe.','Ein kleiner Tanz mit meinem Lieblingsmenschen.','Gemeinsam einschlafen und von schönen Dingen träumen.'];
const comments=[
['Guten Morgen, mein wunderschöner Engel.','Ich habe dir Frühstück gemacht. Es ist sogar essbar. Ich bin selbst überrascht.','Für meine Prinzessin gibt es natürlich nur das beste Frühstück.','Ich würde unglaublich gerne jeden Morgen neben dir aufwachen und mit dir frühstücken.'],
['Genau hier würde ich gerade am liebsten mit dir sein.','Du darfst übrigens so lange mit mir kuscheln, wie du möchtest.','Ich würde dich am liebsten gar nicht mehr loslassen.','Das Einzige, was mir gerade fehlt, ist, dass ich dich wirklich in meinen Armen halten kann.'],
['Falls dir kalt wird, dein super toller Noah ist direkt neben dir.','Ich hoffe, du weißt, dass ich das Popcorn selbstverständlich mit dir teile. Zumindest theoretisch.','Mit dir würde ich sogar einen dreistündigen Film über Kartoffeln anschauen.','Das Schönste an diesem Filmabend ist sowieso, dass du neben mir sitzt.'],
['Falls dir kalt wird, musst du dich einfach ein bisschen näher an mich kuscheln.','Ich liebe solche kleinen Momente mit dir.','Du bist übrigens der einzige Grund, warum ich freiwillig so lange draußen in der Kälte herumlaufen würde.','Ganz egal, wohin wir gehen, solange du neben mir bist, bin ich glücklich.'],
['Ich finde, er sieht mir erstaunlich ähnlich. Wunderschön ist er jedenfalls.','Unser erstes gemeinsames Schneemannkind. Ich bin unglaublich stolz.','Ich hoffe, er hat deinen Charakter und selbstverständlich meine Bescheidenheit.','Ich glaube, wir sind offiziell professionelle Schneemannbauer.'],
['Eine heiße Schokolade für meinen wunderschönen Engel.','Ich habe extra viel Liebe hineingemischt. Das ist übrigens meine geheime Zutat.','Ich würde gerade unglaublich gerne wirklich mit dir hier sitzen.','Heiße Schokolade, Weihnachten und du. Viel mehr brauche ich eigentlich nicht.'],
['Ich bin selbstverständlich ein hervorragender Tänzer. Meine Füße haben nur manchmal eine andere Meinung.','Mit dir würde ich sogar mitten auf der Straße tanzen.','Falls ich dir auf den Fuß steige, bekommst du selbstverständlich ein Entschädigungsküsschen.','Ich wünschte, ich könnte dich gerade wirklich in meinen Armen halten.'],
['Schlaf gut, mein wunderschöner Engel. Ich hoffe, dass du wunderschöne Träume hast und morgen mit einem kleinen Lächeln aufwachst. Ich liebe dich über alles.']];
const tease=['Also wirklich, so behandelt man doch keinen so unglaublich tollen Freund.','Das wird beim nächsten Treffen mit mindestens zehn Küsschen bestraft.','Ich werde mich offiziell beim Ministerium für schlecht behandelte Mini-Noahs beschweren.','Ich liebe dich trotzdem, du kleiner Frechdachs.'];
const compliments=['Du bist unglaublich wunderschön, mein Engel.','Ich liebe dein wunderschönes Lächeln.','Ich bin unglaublich froh, dass ich dich meine Freundin nennen darf.','Ich liebe all die kleinen Dinge, die dich zu dir machen.','Ich hoffe, du weißt, wie unglaublich wichtig du mir bist.'];
const idle=['Ich liebe dich übrigens immer noch.','Dein super toller Noah steht jederzeit zu deiner Verfügung.','Ich hoffe, du hast heute schon etwas Schönes erlebt.','Du darfst dich ruhig ein bisschen ausruhen, mein Engel.','Ich freue mich schon unglaublich auf unser gemeinsames Weihnachten.','Ich würde dich gerade wirklich gerne umarmen.'];
const outfits=['Dunkelroter Weihnachtspullover','Gemütlicher schwarzer Hoodie','Eleganter Anzug','Winterjacke mit Schal','Gemütlicher Pyjama','Weihnachtspullover mit Rentiermotiv'];
const hair=['Lange Haare','Kurzer Bob','Pferdeschwanz'],hairColors=['Braun','Dunkelbraun','Blond','Kupferrot'],girlOutfits=['Gemütlicher Pullover','Elegantes Kleid','Kuscheliger Pyjama'];
const breakfast=['Pancakes','Croissants','Verschiedene Früchte','Heiße Schokolade','Tee','Kleine Weihnachtskekse'];
const genres=['Romantik','Komödie','Action','Horror','Weihnachtsfilm'];
const dances=['Langsamer romantischer Tanz','Lustiger Weihnachtstanz','Freier, etwas tollpatschiger Tanz'];
const bases=['Vollmilchschokolade','Weiße Schokolade','Dunkle Schokolade'],toppings=['Marshmallows','Schlagsahne','Zimt','Schokoladenstreusel'];
const snowOptions={size:['Klein & rund','Klassisch','Groß & gemütlich'],hat:['Zylinder','Rote Mütze','Blaue Mütze','Ohne Hut'],scarf:['Rot','Rosa','Blau','Gestreift'],nose:['Karotte','Rote Beerennase','Kleine Knopfnase'],eyes:['Kohleaugen','Glitzernde Knopfaugen','Lachende Augen'],buttons:['Drei Kohleknöpfe','Goldene Knöpfe','Rote Herzen'],arms:['Zweige','Winkende Zweige','Mit Handschuhen']};
const decorations=['Kleine Krone','Goldene Sterne','Rote Schleife'];
const initial=()=>({version:1,met:false,intro:false,love:false,outfit:0,girl:{hair:0,color:0,outfit:0},memories:[],breakfast:0,genre:0,dance:0,cocoa:{base:0,toppings:[]},snow:{size:1,hat:0,scarf:0,nose:0,eyes:0,buttons:0,arms:0,deco:[],name:'Unser Schneefreund',finished:false}});
const idx=(x,n)=>Number.isInteger(x)&&x>=0&&x<n;
function validate(s){if(!s||s.version!==1||!['met','intro','love'].every(k=>typeof s[k]==='boolean')||!idx(s.outfit,6)||!s.girl||!idx(s.girl.hair,3)||!idx(s.girl.color,4)||!idx(s.girl.outfit,3)||!Array.isArray(s.memories)||s.memories.some(x=>!idx(x,8))||new Set(s.memories).size!==s.memories.length||!idx(s.breakfast,6)||!idx(s.genre,5)||!idx(s.dance,3)||!s.cocoa||!idx(s.cocoa.base,3)||!Array.isArray(s.cocoa.toppings)||s.cocoa.toppings.some(x=>!idx(x,4))||!s.snow||!Object.entries(snowOptions).every(([k,v])=>idx(s.snow[k],v.length))||!Array.isArray(s.snow.deco)||s.snow.deco.some(x=>!idx(x,3))||typeof s.snow.name!=='string'||s.snow.name.length>40||typeof s.snow.finished!=='boolean')throw Error('Deine gespeicherten Erinnerungen konnten nicht gelesen werden. Sie wurden nicht verändert.');return s;}
function reduce(current,a){const s=JSON.parse(JSON.stringify(validate(current)));switch(a.type){case'met':case'intro':case'love':s[a.type]=true;break;case'memory':if(!idx(a.value,8))throw Error('Unbekannte Aktivität');if(!s.memories.includes(a.value))s.memories.push(a.value);break;case'outfit':if(!idx(a.value,6))throw Error('Unbekanntes Outfit');s.outfit=a.value;break;case'girl':if(!['hair','color','outfit'].includes(a.part)||!idx(a.value,a.part==='color'?4:3))throw Error('Ungültige Auswahl');s.girl[a.part]=a.value;break;case'breakfast':case'genre':case'dance':if(!idx(a.value,{breakfast:6,genre:5,dance:3}[a.type]))throw Error('Ungültige Auswahl');s[a.type]=a.value;break;case'cocoa':if(a.part==='base'&&idx(a.value,3))s.cocoa.base=a.value;else if(a.part==='toppings'&&idx(a.value,4))s.cocoa.toppings=s.cocoa.toppings.includes(a.value)?s.cocoa.toppings.filter(x=>x!==a.value):[...s.cocoa.toppings,a.value];else throw Error('Ungültige Auswahl');break;case'snow':if(a.part==='name')s.snow.name=String(a.value).slice(0,40);else if(a.part==='deco'&&idx(a.value,3))s.snow.deco=s.snow.deco.includes(a.value)?s.snow.deco.filter(x=>x!==a.value):[...s.snow.deco,a.value];else if(snowOptions[a.part]&&idx(a.value,snowOptions[a.part].length))s.snow[a.part]=a.value;else throw Error('Ungültige Auswahl');break;case'finish-snow':s.snow.finished=true;s.snow.name=s.snow.name.trim()||'Unser Schneefreund';if(!s.memories.includes(4))s.memories.push(4);break;default:throw Error('Unbekannte Aktion');}return validate(s);}
return{intro,letter,activities,memory,comments,tease,compliments,idle,outfits,hair,hairColors,girlOutfits,breakfast,genres,dances,bases,toppings,snowOptions,decorations,initial,validate,reduce};
});
