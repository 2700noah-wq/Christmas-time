(()=>{'use strict';
const KEY='christmas-door24-adventure-v1';
const tasks=['Öffne den Brief unter dem Weihnachtsbaum','Finde das Lebkuchenherz in der Bäckerei','Sammle drei goldene Kugeln am Weihnachtsmarkt','Öffne die Geschenkbox in der Werkstatt','Lies die drei Schilder im Winterwald','Finde Noah am Aussichtspunkt'];
const intro=`Mein Engel,
dein super toller Noah hat sich für das letzte Türchen etwas ganz Besonderes für dich überlegt.
Allerdings musst du mich dafür erst einmal finden.
Ich habe überall in diesem kleinen Weihnachtsdorf Hinweise für dich hinterlassen, die dich Schritt für Schritt zu mir führen werden.
Keine Sorge, ich bin selbstverständlich viel zu wunderschön, um mich dauerhaft verstecken zu können.
Du musst dich auch nicht beeilen, mein Engel. Ich warte ganz geduldig auf dich.
Genieß dein kleines Weihnachtsabenteuer.
Ich freue mich darauf, von dir gefunden zu werden.
Ich liebe dich über alles, mein Engel.`;
const letters=[
`Sehr gut, mein Engel.
Ich wusste natürlich sowieso, dass du das richtige Herz finden würdest.
Dein nächster Hinweis wartet auf dem Weihnachtsmarkt.
Dort habe ich drei goldene Weihnachtskugeln versteckt.
Und nein, du darfst nicht einfach den ganzen Weihnachtsbaum mitnehmen.
Bis gleich, mein Engel.`,
`Du hast tatsächlich alle drei gefunden.
Ich bin unglaublich stolz auf dich, mein Engel.
Wobei ich selbstverständlich nie daran gezweifelt habe, dass meine wunderschöne Freundin das schafft.
Dein nächster Hinweis befindet sich in der kleinen Spielzeugwerkstatt am Ende des Weihnachtsmarktes.
Dort wartet ein kleines Geschenk auf dich.`,
`Mein Engel,
du kommst deinem super tollen Noah immer näher.
Ich hoffe, du hast bis jetzt ein bisschen Spaß gehabt.
Dein nächster Weg führt dich aus dem Weihnachtsdorf hinaus in den verschneiten Wald.
Folge einfach den goldenen Laternen.
Ich habe dafür gesorgt, dass du dich nicht verlaufen musst.
Ich warte auf dich.`,
`Mein Engel,
du hast es fast geschafft.
Geh einfach noch ein kleines Stück weiter und folge den letzten Laternen.
Ich warte an einem wunderschönen Ort auf dich.
Und ich hoffe, dass dir dein letztes kleines Weihnachtsabenteuer gefallen hat.
Bis gleich, meine wunderschöne Polonesische Prinzessin.
Ich liebe dich über alles.`];
const finalLetter=`Mein Engel,
jetzt sind tatsächlich schon alle 24 Tage unseres kleinen Adventskalenders vorbei.
Ich hoffe wirklich, dass ich dir mit den ganzen kleinen Geschenken, Briefen, Spielen und Überraschungen in den letzten Wochen ab und zu ein Lächeln ins Gesicht zaubern konnte.
Ich habe mir bei jedem einzelnen Türchen Gedanken darüber gemacht, womit ich dir eine kleine Freude machen könnte.
Manchmal wollte ich dich zum Lachen bringen, manchmal wollte ich dir zeigen, wie unglaublich wichtig du mir bist, und manchmal wollte ich dir einfach nur etwas Schönes schenken, das du dir jederzeit wieder anschauen kannst.
Und obwohl dein super toller Noah selbstverständlich unglaublich talentiert ist, muss ich zugeben, dass es gar nicht so einfach ist, 24 verschiedene Möglichkeiten zu finden, dir zu zeigen, wie sehr ich dich liebe.
Vor allem, weil ich das Gefühl habe, dass selbst 24 Türchen nicht ausreichen würden, um dir wirklich zu zeigen, wie viel du mir bedeutest.
Ich bin unglaublich froh, dass es dich gibt.
Ich liebe dein wunderschönes Lächeln. Ich liebe die Art, wie du mit mir umgehst. Ich liebe deine kleinen Eigenheiten und ich liebe es, wie selbst die gewöhnlichsten Momente mit dir zu Erinnerungen werden, die ich niemals vergessen möchte.
Ich liebe es, dass du mir nicht nur deine glückliche, sondern auch manchmal deine traurige und verletzliche Seite zeigst.
Du musst bei mir nicht immer glücklich sein, mein Engel. Du musst nicht perfekt sein und du musst mir auch nichts beweisen.
Ich liebe dich einfach dafür, dass du du bist.
Ich freue mich unglaublich auf unser erstes gemeinsames Weihnachten.
Ich freue mich auf unser erstes gemeinsames Neujahr, auf die ganzen Dates, die wir noch haben werden, auf die kleinen spontanen Unternehmungen und auf all die Momente, von denen wir heute noch gar nicht wissen, dass sie irgendwann zu unseren schönsten Erinnerungen gehören werden.
Und ich hoffe, dass ich dir auch in vielen Jahren noch kleine Weihnachtsüberraschungen vorbereiten darf.
Vielleicht sitzen wir dann irgendwann gemeinsam in unserem eigenen Wohnzimmer vor unserem Weihnachtsbaum und erinnern uns an diesen kleinen Adventskalender, den dein super tolle Noah damals für dich gemacht hat.
Und wahrscheinlich werde ich dir auch dann noch regelmäßig erzählen, wie unglaublich wunderschön, intelligent, lustig und selbstverständlich bescheiden dein Freund ist.
Manche Dinge werden sich vermutlich niemals ändern.
Aber vor allem hoffe ich, dass sich eine Sache niemals ändern wird.
Dass ich dir immer wieder zeigen darf, wie unglaublich sehr ich dich liebe.
Danke, dass du ein Teil meines Lebens bist, mein Engel.
Danke für all die wunderschönen Momente, die ich bis jetzt mit dir erleben durfte.
Und danke dafür, dass ich dich meine wunderschöne Polonesische Prinzessin nennen darf.
Unser kleiner Adventskalender endet heute.
Aber unsere gemeinsame Geschichte hat gerade erst angefangen.
Frohe Weihnachten, mein wunderschöner Engel.
Ich liebe dich wirklich über alles.
Dein super toller Noah.`.replace('dein super tolle Noah','dein super toller Noah');
const voucher=`Der große Weihnachtsgutschein
Für meinen wunderschönen Engel.
Dieser Gutschein berechtigt meine wunderschöne Polonesische Prinzessin zu einem gemeinsamen Tag mit ihrem super tollen Noah, den sie ganz nach ihren eigenen Wünschen gestalten darf.
Ob ein romantisches Date, ein gemütlicher Filmabend, ein gemeinsames Abendessen, ein kleiner Ausflug oder einfach ein ganzer Tag voller Kuscheln und gemeinsamer Zeit.
Du darfst entscheiden, mein Engel.
Selbstverständlich sind ganz viele Küsschen, extra lange Umarmungen und eine unbegrenzte Menge Liebe bereits im Gutschein enthalten.
Ausgestellt von: Deinem super tollen Noah.
Gültigkeit: Unbegrenzt.
Einlösbar: Nach gemeinsamer Absprache.
Ich liebe dich über alles, mein Engel.`;
const d=document.createElement('dialog');d.id='door24';d.innerHTML='<div class="d24"><header><strong>Die Suche nach deinem Noah</strong><button data-act="exit">✕</button></header><div class="d24-scene"><canvas width="960" height="540"></canvas><div class="d24-hud"><span class="d24-task"></span><button data-act="hint">Hinweis</button><button data-act="inventory">Inventar</button><button data-act="pause">Pause</button></div><div class="d24-controls"><div class="d24-pad"><button data-move="up">▲</button><div><button data-move="left">◀</button><button data-move="down">▼</button><button data-move="right">▶</button></div></div><button data-act="interact">Interagieren</button><button data-act="sprint">Sprint</button></div></div><div class="d24-modal"><h2></h2><div class="d24-content"></div><div class="d24-actions"></div></div></div>';document.body.append(d);
const css=document.createElement('style');css.textContent=`#door24{padding:0;border:1px solid #bd9758;background:#101b29;color:#f8e9cc;width:min(100vw,1100px);max-width:none;max-height:100dvh}#door24::backdrop{background:#020712e8}.d24{font:16px/1.55 Georgia,serif}.d24 header{display:flex;justify-content:space-between;align-items:center;padding:8px 16px;background:#1c2838}.d24 button{border:1px solid #c9a36d;border-radius:10px;background:#593441;color:#fff3db;padding:9px 13px;cursor:pointer}.d24-scene{position:relative}.d24 canvas{display:block;width:100%;height:auto;max-height:75dvh;object-fit:contain;background:#15293d}.d24-hud{position:absolute;top:8px;left:8px;right:8px;display:flex;align-items:center;gap:5px;flex-wrap:wrap}.d24-task{background:#111b2dd9;padding:7px;border-radius:6px;flex:1}.d24-controls{position:absolute;bottom:12px;left:12px;right:12px;display:flex;justify-content:space-between;align-items:end;gap:8px}.d24-pad{text-align:center}.d24-pad button{min-width:45px;touch-action:none}.d24-modal{position:absolute;inset:10% 9%;overflow:auto;background:#182439f5;border:2px solid #c7a36e;border-radius:18px;padding:clamp(12px,3vw,30px);box-shadow:0 15px 70px #000b}.d24-modal[hidden]{display:none}.d24-modal h2{color:#f6cf8a;margin:0 0 12px}.d24-content{white-space:pre-line;max-height:48dvh;overflow:auto}.d24-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:15px}@media(min-width:800px){.d24-controls{opacity:.65}}@media(max-width:650px){.d24{font-size:13px}.d24 button{padding:6px}.d24-hud{font-size:11px}.d24-controls button{font-size:12px}} `;document.head.append(css);
const $=s=>d.querySelector(s),ctx=$('canvas').getContext('2d');let state,keys=new Set(),last=0,raf=0,origin;
function initial(){return {stage:0,x:480,y:420,balls:[],symbols:[0,0,0],signs:[],inventory:[],final:false,seen:[]};}
function save(){localStorage.setItem(KEY,JSON.stringify(state));}
function panel(title,body,actions){$('.d24-modal').hidden=false;$('.d24-modal h2').textContent=title;$('.d24-content').textContent=body;$('.d24-actions').replaceChildren();actions.forEach(([label,fn])=>{const b=document.createElement('button');b.textContent=label;b.onclick=fn;$('.d24-actions').append(b);});}
function closePanel(){$('.d24-modal').hidden=true;}
function advance(n,item){state.stage=n;if(item&&!state.inventory.includes(item))state.inventory.push(item);state.x=480;state.y=420;save();update();}
function update(){$('.d24-task').textContent=tasks[Math.min(state.stage,5)]+(state.stage===2?' ('+state.balls.length+'/3)':'');}
function start(){closePanel();update();}
function sceneName(){return ['Dorfplatz','Weihnachtsbäckerei','Weihnachtsmarkt','Spielzeugwerkstatt','Winterwald','Ort unserer Liebe'][Math.min(state.stage,5)];}
function draw(t){if(!d.open)return;const dt=Math.min((t-last)/16.67||1,2);last=t;const w=960,h=540;let g=ctx;let sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#08172f');sky.addColorStop(1,'#506e83');g.fillStyle=sky;g.fillRect(0,0,w,h);g.fillStyle='#e9eef0';g.beginPath();g.moveTo(0,300);for(let x=0;x<=960;x+=20)g.lineTo(x,295+Math.sin(x*.025)*20);g.lineTo(960,540);g.lineTo(0,540);g.fill();
for(let i=0;i<75;i++){let x=(i*131+17)%960,y=(i*73+t*.012*(i%3+1))%530;g.fillStyle='#ffffff99';g.beginPath();g.arc(x,y,1.2+(i%3)*.4,0,7);g.fill();}
for(let i=0;i<8;i++){let x=i*130-30;g.fillStyle='#254839';g.beginPath();g.moveTo(x,350);g.lineTo(x+42,195+(i%3)*18);g.lineTo(x+84,350);g.fill();g.fillStyle='#f3f4ee';g.fillRect(x+29,287,26,5);}
const stage=state.stage;
if(stage===0||stage===2){for(let i=0;i<4;i++){let x=75+i*235;g.fillStyle='#674b43';g.fillRect(x,300,125,92);g.fillStyle='#e8eef0';g.beginPath();g.moveTo(x-10,300);g.lineTo(x+60,256);g.lineTo(x+135,300);g.fill();g.fillStyle='#f7c86b';g.fillRect(x+15,320,30,26);}}
if(stage===1||stage===3){g.fillStyle='#614c40';g.fillRect(0,210,960,330);for(let i=0;i<6;i++){g.fillStyle='#bd9767';g.fillRect(70+i*140,265,100,125);g.fillStyle='#e8bc7c';g.fillRect(70+i*140,280,85,16);}}
if(stage===4){for(let i=0;i<7;i++){g.fillStyle='#d8a94b';g.fillRect(65+i*140,310,8,70);g.fillStyle='#fff0a0';g.beginPath();g.arc(69+i*140,307,13,0,7);g.fill();}}
if(stage===5){g.fillStyle='#704d3c';g.fillRect(260,275,440,18);for(let i=0;i<5;i++)g.fillRect(270+i*105,275,12,140);g.fillStyle='#e5c079';g.fillRect(450,320,45,95);g.fillStyle='#f2d8bd';g.beginPath();g.arc(473,303,23,0,7);g.fill();g.fillStyle='#a52e45';g.fillRect(535,365,55,50);}
g.fillStyle='#fff4ce';g.font='bold 24px Georgia';g.fillText(sceneName(),24,64);
g.fillStyle='#a83748';g.beginPath();g.ellipse(state.x,state.y,16,11,0,0,7);g.fill();g.fillStyle='#f9ddc0';g.beginPath();g.arc(state.x,state.y-15,10,0,7);g.fill();
if($('.d24-modal').hidden){let dx=(keys.has('d')||keys.has('right')?1:0)-(keys.has('a')||keys.has('left')?1:0),dy=(keys.has('s')||keys.has('down')?1:0)-(keys.has('w')||keys.has('up')?1:0);let speed=(keys.has('shift')?5:2.8)*dt;state.x=Math.max(25,Math.min(935,state.x+dx*speed));state.y=Math.max(350,Math.min(510,state.y+dy*speed));}raf=requestAnimationFrame(draw);}
function interaction(){if(state.stage===0){panel('Ein Brief von Noah',intro,[['Dann finde ich mal meinen super tollen Noah.',()=>{advance(1);closePanel();}]]);return;}
if(state.stage===1){panel('Sechs Lebkuchenherzen','Wie nennt dich dein super toller Noah besonders gerne?',['Frohe Weihnachten','Für dich','Mein Schatz','Mein Engel','Weihnachtszauber','Ganz viel Liebe'].map(x=>[x,()=>{if(x==='Mein Engel')panel('Richtig gefunden!',letters[0],[['Weiter zum Weihnachtsmarkt',()=>{advance(2,'Lebkuchenherz');closePanel();}]]);else panel('Fast, mein Engel','Versuch es noch einmal.',[['Noch einmal',interaction]]);} ]));return;}
if(state.stage===2){panel('Goldene Weihnachtskugeln','Finde die Kugeln bei einem Marktstand, beim Schneemann und beim Weihnachtsbaum.',[0,1,2].filter(i=>!state.balls.includes(i)).map(i=>[['Beim Marktstand','Beim Schneemann','Beim Weihnachtsbaum'][i],()=>{state.balls.push(i);save();if(state.balls.length===3)panel('Alle drei Kugeln!',letters[1],[['Zur Werkstatt',()=>{advance(3,'Drei goldene Weihnachtskugeln');closePanel();}]]);else interaction();} ]));return;}
if(state.stage===3){const opts=['Herz','Stern','Krone','Schneeflocke','Geschenk'];const puzzle=()=>panel('Die goldene Geschenkbox','Das erste Symbol gehört dir schon lange.\nDas zweite leuchtet für dich am Nachthimmel.\nDas dritte trägt selbstverständlich dein unglaublich bescheidener Prinz.\n\n'+state.symbols.map(i=>opts[i]).join(' · '),[...[0,1,2].map(i=>['Symbol '+(i+1)+' drehen',()=>{state.symbols[i]=(state.symbols[i]+1)%5;save();puzzle();}]),['Geschenkbox öffnen',()=>{if(state.symbols.join(',')==='0,1,2')panel('Eine goldene Rose',letters[2],[['Zum Winterwald',()=>{advance(4,'Goldene Rose');closePanel();}]]);else panel('Noch nicht ganz','Versuche eine andere Reihenfolge.',[['Zurück',puzzle]]);}]]);puzzle();return;}
if(state.stage===4){const signs=['Ich liebe die kleinen Momente mit dir, mein Engel.','Ich freue mich auf all die wunderschönen Erinnerungen, die wir noch gemeinsam sammeln werden.','Und ganz egal, wohin uns unsere gemeinsame Geschichte noch führt, ich hoffe, dass ich noch ganz viele Kapitel mit dir schreiben darf.'];const i=state.signs.length;if(i<3){panel('Holzschild '+(i+1),signs[i],[['Weiter',()=>{state.signs.push(i);save();interaction();}]]);}else panel('Letzter Hinweis',letters[3],[['Zum Aussichtspunkt',()=>{advance(5);closePanel();}]]);return;}
if(!state.final){state.final=true;save();panel('Da ist ja mein wunderschöner Engel.','Ich habe schon auf dich gewartet.\nIch wusste natürlich sowieso, dass du deinen super tollen Noah finden würdest.\nUnd jetzt habe ich noch ein letztes kleines Weihnachtsgeschenk für dich.',[['24 goldene Laternen',lanterns]]);}else menu();}
function lanterns(){panel('24 goldene Laternen','24 Tage.\n24 kleine Überraschungen.\n24 kleine Möglichkeiten, dir zu zeigen, wie unglaublich sehr ich dich liebe.\nUnd auch wenn unser kleiner Adventskalender heute zu Ende geht, hoffe ich, dass unsere gemeinsame Geschichte noch ganz lange weitergeht.',[['Das letzte Geschenk öffnen',menu]]);}
function menu(){panel('Unser kleines Weihnachtsabenteuer','Dein letztes Geschenk wartet auf dich.',[['Liebesbrief',()=>panel('Mein Engel',finalLetter,[['Zurück',menu]])],['Weihnachtsgutschein',()=>panel('Der große Weihnachtsgutschein',voucher,[['Zurück',menu]])],['Schneekugel',()=>panel('Unser erstes gemeinsames Weihnachten 2026','Eine kleine Erinnerung an unser erstes gemeinsames Weihnachten und hoffentlich an den Anfang von noch ganz vielen weiteren.',[['Schnee aufwirbeln',()=>{}],['Zurück',menu]])],['Wiedervereinigung',()=>panel('Da ist ja mein wunderschöner Engel.','Ich habe schon auf dich gewartet.',[['24 Laternen',lanterns]])],['Feuerwerk',()=>panel('Frohe Weihnachten','24 Türchen.\n24 kleine Überraschungen.\nEine wunderschöne Freundin.\nUnd hoffentlich noch unzählige gemeinsame Weihnachten.\n\nFrohe Weihnachten, meine wunderschöne Polonesische Prinzessin.\nIch liebe dich wirklich über alles, mein Engel.\nDein super toller Noah.',[['Zurück',menu]])],['Weiter erkunden',closePanel],['Neu spielen',()=>{state=initial();save();start();}],['Zum Adventskalender',()=>d.close()]]);}
d.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;switch(b.dataset.act){case'exit':d.close();break;case'interact':interaction();break;case'hint':panel('Ein kleiner Hinweis',tasks[Math.min(state.stage,5)],[['Weiter',closePanel]]);break;case'inventory':panel('Dein Inventar',state.inventory.join('\n')||'Noch leer',[['Weiter',closePanel]]);break;case'pause':panel('Pause','Dein Abenteuer wartet geduldig auf dich.',[['Fortsetzen',closePanel],['Zum Kalender',()=>d.close()]]);break;case'sprint':keys.add('shift');setTimeout(()=>keys.delete('shift'),1200);}});
d.querySelectorAll('[data-move]').forEach(b=>{const k=b.dataset.move;b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys.add(k);});for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,()=>keys.delete(k));});
document.addEventListener('keydown',e=>{if(!d.open)return;let k=e.key.toLowerCase();if(['w','a','s','d','shift','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){keys.add(k.replace('arrow',''));e.preventDefault();}if(k==='e')interaction();if(k==='i')panel('Inventar',state.inventory.join('\n')||'Noch leer',[['Weiter',closePanel]]);if(k==='escape')d.close();});document.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase().replace('arrow','')));
d.addEventListener('close',()=>{cancelAnimationFrame(raf);keys.clear();origin?.focus?.();});
window.ChristmasDoor24={show(button){origin=button;try{state={...initial(),...JSON.parse(localStorage.getItem(KEY)||'null')};}catch{state=initial();}d.showModal();cancelAnimationFrame(raf);last=0;raf=requestAnimationFrame(draw);panel('Die Suche nach deinem Noah','Ein letztes kleines Weihnachtsabenteuer für meinen wunderschönen Engel.\n\nBeim erstmaligen Öffnen und beim erstmaligen Erreichen des Finales wird Noah benachrichtigt.\n\nBewege dich mit WASD oder den Pfeiltasten und interagiere mit E oder dem Button.',[['Abenteuer beginnen',()=>{state=initial();save();start();}],...(localStorage.getItem(KEY)?[['Abenteuer fortsetzen',start]]:[])]);}};
})();