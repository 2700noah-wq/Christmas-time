(function(root,factory){const v=factory();if(typeof module==='object'&&module.exports)module.exports=v;else root.WinterGifts=v;})(typeof window!=='undefined'?window:globalThis,()=>{
'use strict';
const groups=[
{key:'shape',title:'Hausform',items:['Kleines gemütliches Lebkuchenhaus','Klassisches zweistöckiges Lebkuchenhaus','Märchenhaftes Lebkuchenhaus','Großes Lebkuchen-Traumhaus','Lebkuchenvilla mit Balkon']},
{key:'roof',title:'Dach',items:['Klassisches Schokoladendach','Rotes Zuckergussdach','Weißes, verschneites Dach','Rosa Zuckergussdach','Dach aus bunten Süßigkeiten','Goldverziertes Dach']},
{key:'windows',title:'Fenster',items:['Klassische rechteckige Fenster','Runde Fenster','Herzförmige Fenster','Märchenhafte Bogenfenster','Große Panoramafenster']},
{key:'door',title:'Eingangstür',items:['Klassische Schokoladentür','Rote Weihnachtstür','Rosa Tür','Herzförmige Tür','Goldverzierte Märchentür']},
{key:'lights',title:'Beleuchtung',multi:true,items:['Warmweiße Lichterketten','Bunte Weihnachtsbeleuchtung','Goldene Lichterketten','Rosa Beleuchtung','Kleine leuchtende Herzen','Beleuchtete Zuckerstangen']},
{key:'sweets',title:'Süßigkeiten',place:true,items:['Zuckerstangen','Schokoladenstücke','Gummibärchen','Bunte Bonbons','Kleine Lebkuchenfiguren','Zuckerherzen','Zuckergussverzierungen','Goldene Zuckersterne','Rosa und rote Schleifen']},
{key:'garden',title:'Garten',place:true,items:['Verschneite Tannenbäume','Schneemann','Kleiner Gartenzaun','Zuckerstangenweg','Romantische Gartenbank','Kleiner Teich','Weihnachtsbaum','Goldene Laternen','Kleine Geschenkepakete','Herzförmige Dekorationen']}];
const levels=['Leicht','Mittel','Schwer','Super toller Noah','Unbesiegbarer Noah'];
const clone=x=>JSON.parse(JSON.stringify(x));
function design(){return {shape:0,roof:0,windows:0,door:0,lights:[0],decor:[],name:'Unser kleines Traumhaus',nextId:1};}
function initial(day){return day===16?{intro:false,design:design(),history:[],category:0,finished:false,letter:false,completedAt:null}:{intro:false,level:1,unlocked:1,completed:[],board:Array(9).fill(null),turn:'heart',starter:'heart',nextStarter:'heart',active:false,result:null,line:[],wins:0,losses:0,draws:0,rounds:0,elapsed:0,seed:1234567,letter:false,voucher:false,completedAt:null};}
const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function outcome(b){for(const line of lines)if(b[line[0]]&&line.every(i=>b[i]===b[line[0]]))return {winner:b[line[0]],line};return b.every(Boolean)?{winner:'draw',line:[]}:null;}
const minimaxCache=new Map();
function minimax(b,who,depth=0){const key=b.map(v=>v?v[0]:"-").join("")+who+depth;if(minimaxCache.has(key))return minimaxCache.get(key);const end=outcome(b);if(end)return end.winner==='kiss'?10-depth:end.winner==='heart'?depth-10:0;const scores=[];for(let i=0;i<9;i++)if(!b[i]){b[i]=who;scores.push(minimax(b,who==='kiss'?'heart':'kiss',depth+1));b[i]=null;}const value=who==='kiss'?Math.max(...scores):Math.min(...scores);minimaxCache.set(key,value);return value;}
function random(s){let x=s.seed|0;x^=x<<13;x^=x>>>17;x^=x<<5;s.seed=x>>>0;return s.seed/4294967296;}
function aiMove(s){const free=s.board.map((v,i)=>v?null:i).filter(v=>v!==null);if(!free.length)return null;const pick=a=>a[Math.floor(random(s)*a.length)];const tactical=who=>free.filter(i=>{const b=s.board.slice();b[i]=who;return outcome(b)?.winner===who;});const win=tactical('kiss'),block=tactical('heart');if(s.level===1)return pick(free);if(s.level===2){if(win.length&&random(s)<.6)return pick(win);if(block.length&&random(s)<.45)return pick(block);return pick(free);}if(s.level===3){if(win.length)return pick(win);if(block.length&&random(s)<.85)return pick(block);if(!s.board[4]&&random(s)<.6)return 4;if(random(s)<.35)return pick(free);}
const scores=free.map(i=>{const b=s.board.slice();b[i]='kiss';return {i,v:minimax(b,'heart')};});const best=Math.max(...scores.map(x=>x.v)),good=scores.filter(x=>x.v===best),bad=scores.filter(x=>x.v<best);const error=s.level===5?.055:s.level===4?.11:.32;
// A real legal, suboptimal move gives even the final opponent a genuine chance to lose.
return pick(bad.length&&random(s)<error?bad:good).i;}
function settle(s,time){const end=outcome(s.board);if(!end)return;s.result=end.winner;s.line=end.line;s.active=false;s.rounds++;s.nextStarter=s.starter==='heart'?'kiss':'heart';if(end.winner==='heart'){s.wins++;if(!s.completed.includes(s.level))s.completed.push(s.level);s.unlocked=Math.min(5,Math.max(s.unlocked,s.level+1));}else if(end.winner==='kiss')s.losses++;else s.draws++;if(s.completed.length===5){s.letter=true;s.voucher=true;if(!s.completedAt)s.completedAt=time;}}
function reduce(day,current,a,time=new Date().toISOString()){const s=clone(current||initial(day));if(a.type==='intro'){s.intro=true;return s;}
if(day===16){
 if(a.type==='category'){if(Number.isInteger(a.value)&&a.value>=0&&a.value<7)s.category=a.value;return s;}
 if(a.type==='finish'){s.finished=true;s.letter=true;if(!s.completedAt)s.completedAt=time;return s;}
 if(a.type==='edit'){s.finished=false;return s;}
 if(a.type==='undo'){if(s.history.length)s.design=s.history.pop();return s;}
 const before=clone(s.design),d=s.design;let changed=false;
 if(a.type==='select'){const g=groups.find(g=>g.key===a.key);if(!g||g.place||!Number.isInteger(a.value)||!g.items[a.value])throw Error('Ungültige Auswahl.');if(g.multi){d[a.key]=d[a.key].includes(a.value)?d[a.key].filter(v=>v!==a.value):[...d[a.key],a.value];}else d[a.key]=a.value;changed=true;}
 if(a.type==='name'){d.name=String(a.value).slice(0,100);changed=d.name!==before.name;}
 if(a.type==='add'){const g=groups.find(g=>g.key===a.key&&g.place);if(!g||!g.items[a.value])throw Error('Ungültige Dekoration.');if(d.decor.length>=80)throw Error('Dein Garten ist gut gefüllt. Entferne zuerst eine Dekoration.');d.decor.push({id:d.nextId++,group:a.key,item:a.value,x:Math.max(4,Math.min(96,a.x??(25+(d.nextId*13)%50))),y:Math.max(10,Math.min(92,a.y??(a.key==='garden'?80:54)))});changed=true;}
 if(a.type==='move'){const v=d.decor.find(x=>x.id===a.id);if(v&&Number.isFinite(a.x)&&Number.isFinite(a.y)){v.x=Math.max(4,Math.min(96,a.x));v.y=Math.max(10,Math.min(92,a.y));changed=true;}}
 if(a.type==='remove'){d.decor=d.decor.filter(v=>v.id!==a.id);changed=d.decor.length!==before.decor.length;}
 if(a.type==='reset'){s.design=design();changed=true;}
 if(changed){s.history.push(before);if(s.history.length>40)s.history.shift();s.finished=false;}return s;
}
if(day!==17)throw Error('Unbekanntes Türchen.');
if(a.type==='time'){if(s.active&&Number.isFinite(a.seconds))s.elapsed+=Math.max(0,Math.min(10,a.seconds));return s;}
if(a.type==='start'){if(!Number.isInteger(a.level)||a.level<1||a.level>s.unlocked)throw Error('Diese Stufe ist noch verschlossen.');if(s.active)throw Error('Bitte spiele diese Runde zuerst zu Ende.');s.level=a.level;s.board=Array(9).fill(null);s.starter=s.nextStarter;s.turn=s.starter;s.active=true;s.result=null;s.line=[];if(a.seed)s.seed=(a.seed>>>0)||1234567;return s;}
if(a.type==='move'){if(!s.active||s.turn!=='heart'||!Number.isInteger(a.index)||a.index<0||a.index>8||s.board[a.index])throw Error('Dieses Feld kann gerade nicht gespielt werden.');s.board[a.index]='heart';settle(s,time);if(s.active)s.turn='kiss';return s;}
if(a.type==='ai'){if(!s.active||s.turn!=='kiss')return s;const index=aiMove(s);if(index!==null)s.board[index]='kiss';settle(s,time);if(s.active)s.turn='heart';return s;}
return s;
}
function summary(day,s){if(day===16){const d=s.design;return {'Name des Hauses':d.name||'Unser kleines Traumhaus',...Object.fromEntries(groups.filter(g=>!g.place).map(g=>[g.title,g.multi?d[g.key].map(i=>g.items[i]).join(', ')||'Keine':g.items[d[g.key]]])),Süßigkeiten:d.decor.filter(v=>v.group==='sweets').map(v=>groups[5].items[v.item]).join(', ')||'Keine',Gartengestaltung:d.decor.filter(v=>v.group==='garden').map(v=>groups[6].items[v.item]).join(', ')||'Keine'};}return {'Gespielte Runden':s.rounds,Siege:s.wins,Niederlagen:s.losses,Unentschieden:s.draws,'Benötigte gesamte Spielzeit':Math.floor(s.elapsed/60)+' Minuten '+Math.floor(s.elapsed%60)+' Sekunden','Freigeschalteter Gewinnergutschein':'Der offizielle Siegerinnen-Gutschein'};}
return {groups,levels,initial,reduce,outcome,minimax,aiMove,summary};
});
