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

Vielleicht sitzen wir dann irgendwann gemeinsam in unserem eigenen Wohnzimmer vor unserem Weihnachtsbaum und erinnern uns an diesen kleinen Adventskalender, den dein super toller Noah damals für dich gemacht hat.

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

Dein super toller Noah.`;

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

const title = 'Die Suche nach deinem Noah';
const asset = new URL('.',document.currentScript.src);
const signs = [
  'Ich liebe die kleinen Momente mit dir, mein Engel.',
  'Ich freue mich auf all die wunderschönen Erinnerungen, die wir noch gemeinsam sammeln werden.',
  'Und ganz egal, wohin uns unsere gemeinsame Geschichte noch führt, ich hoffe, dass ich noch ganz viele Kapitel mit dir schreiben darf.'
];
const subtitles = {
  reunion:['Da ist ja mein wunderschöner Engel.','Ich habe schon auf dich gewartet.',
    'Ich wusste natürlich sowieso, dass du deinen super tollen Noah finden würdest.',
    'Und jetzt habe ich noch ein letztes kleines Weihnachtsgeschenk für dich.'],
  lanterns:['24 Tage.','24 kleine Überraschungen.','24 kleine Möglichkeiten, dir zu zeigen, wie unglaublich sehr ich dich liebe.',
    'Und auch wenn unser kleiner Adventskalender heute zu Ende geht, hoffe ich, dass unsere gemeinsame Geschichte noch ganz lange weitergeht.'],
  unwrap:['Für dich, mein Engel.'],
  fireworks:['24 Türchen.','24 kleine Überraschungen.','Eine wunderschöne Freundin.',
    'Und hoffentlich noch unzählige gemeinsame Weihnachten.',
    'Frohe Weihnachten, meine wunderschöne Polonesische Prinzessin.\nIch liebe dich wirklich über alles, mein Engel.\n\nDein super toller Noah.']
};
const labels = {
  letter:'Brief unter dem Weihnachtsbaum',bakery:'Lebkuchenherzen an der Theke',box:'Goldverzierte Geschenkbox',
  forest:'Letzter Brief',noah:'Noah im Pavillon',gift:'Letztes Weihnachtsgeschenk',
  ball0:'Goldene Weihnachtskugel',ball1:'Goldene Weihnachtskugel',ball2:'Goldene Weihnachtskugel',
  sign0:'Erstes Holzschild',sign1:'Zweites Holzschild',sign2:'Drittes Holzschild'
};
const descriptions = [
  'Der Tisch mit dem Brief steht vor dem großen Weihnachtsbaum.',
  'Die Bäckerei liegt links vom Dorfplatz. Die Herzen warten drinnen an der Theke.',
  'Sieh beim Gebäckstand, beim Schneemann und rund um den Baum am Ende des Marktes nach.',
  'Die Werkstatt liegt rechts hinter dem Markt. Auf der Werkbank steht eine goldverzierte Schachtel.',
  'Folge dem Weg nach Norden. Lies die drei Schilder und geh dann über die kleine Brücke.',
  'Der Pavillon liegt hinter der Brücke. Folge den goldenen Laternen.'
];
const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = matchMedia('(pointer: coarse)').matches;
const initial = () => ({stage:0,balls:[],symbols:[0,0,0],signs:[],boxOpen:false,arrived:false,giftOpen:false,
  unlocked:false,seen:[],quality:touch?0:1,started:false,completedAt:'',lanternDone:false});
let state=initial();
function restore(){
  try{
    const previous=JSON.parse(localStorage.getItem(KEY));
    if(!previous)return initial();
    const clean={...initial(),...previous,started:true};
    clean.stage=Number.isInteger(clean.stage)?Math.max(0,Math.min(5,clean.stage)):0;
    for(const key of ['balls','signs'])clean[key]=Array.isArray(clean[key])?[...new Set(clean[key].filter(i=>Number.isInteger(i)&&i>=0&&i<3))]:[];
    if(!Array.isArray(clean.symbols)||clean.symbols.length!==3||clean.symbols.some(i=>!Number.isInteger(i)||i<0||i>4))clean.symbols=[0,0,0];
    if(!Array.isArray(clean.seen))clean.seen=[];
    if(![0,1,2].includes(clean.quality))clean.quality=initial().quality;
    if(previous.final){clean.arrived=true;clean.giftOpen=true;clean.unlocked=true;}
    if(clean.stage>3)clean.boxOpen=true;
    return clean;
  }catch{return initial();}
}
const d=document.createElement('dialog');
d.id='door24';
d.setAttribute('aria-label',title);
d.innerHTML=`
  <div class="d24-world"></div>
  <div class="d24-look" aria-hidden="true"></div>
  <div class="d24-hud" hidden>
    <div class="d24-task" role="status"></div>
    <div class="d24-tools">
      <button data-act="hint">Hinweis</button>
      <button data-act="inventory">Inventar</button>
      <button data-act="pause">Pause</button>
    </div>
    <div class="d24-cross" aria-hidden="true"></div>
    <div class="d24-prompt" role="status"></div>
    <div class="d24-turn">Im Querformat siehst du mehr vom Dorf.</div>
    <div class="d24-joystick" aria-label="Joystick"><i></i></div>
    <div class="d24-controls">
      <button data-act="sprint" aria-pressed="false">Sprint</button>
      <button data-act="jump">Springen</button>
      <button data-act="interact" disabled>Interagieren</button>
    </div>
  </div>
  <div class="d24-film" hidden><p aria-live="polite"></p><button data-act="skip">Überspringen</button></div>
  <section class="d24-overlay">
    <article class="d24-paper">
      <button class="d24-close" type="button" aria-label="Zurück zum Adventskalender">×</button>
      <p class="d24-kicker">24. Dezember · Für dich</p>
      <h2 tabindex="-1"></h2>
      <div class="d24-content"></div>
      <div class="d24-actions"></div>
    </article>
  </section>
  <p class="d24-status" role="status"></p>`;
document.body.append(d);
const $=q=>d.querySelector(q);
const style=document.createElement('link');
style.rel='stylesheet';style.href=new URL('door24.css?v=1',asset);
let origin,world,worldModule,position,raf=0,last=0,sceneTime=0,visit=0,loadCount=0,film=null,view='start',hint=false,sprint=false,stepAt=0;
let engineImport,audio,musicDucked=false,touchLook=null,dragLook=null,joystick=null,axis=[0,0],velocity=0;
const held=new Set();
const overlay=$('.d24-overlay'),hud=$('.d24-hud'),look=$('.d24-look'),pad=$('.d24-joystick');
const canPlay=()=>d.open&&world&&view==='play';
function save(){
  try{
    const older=JSON.parse(localStorage.getItem(KEY));
    if(older?.unlocked)state.unlocked=true;
    state.completedAt=older?.completedAt||state.completedAt;
    const {heartAt,...stored}=state;
    localStorage.setItem(KEY,JSON.stringify(stored));
  }catch{$('.d24-status').textContent='Dein Browser konnte den Spielstand gerade nicht speichern.';}
}
function button(label,fn,host){
  const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;host.append(b);return b;
}
function release(){
  held.clear();axis=[0,0];joystick=null;touchLook=null;dragLook=null;sprint=false;
  pad.firstElementChild.style.transform='';$('[data-act="sprint"]').setAttribute('aria-pressed','false');
  if(document.pointerLockElement===look)document.exitPointerLock();
}
function musicDucking(active){
  if(musicDucked===active)return;
  musicDucked=active;
  window.ChristmasMusic19?.focus(active);
}
function sound(freq,duration=.19,volume=.05,type='sine'){
  if(!d.open||document.hidden||document.querySelector('#sound')?.getAttribute('aria-pressed')!=='true')return;
  try{
    audio??=new AudioContext();void audio.resume().catch(()=>{});
    const o=audio.createOscillator(),gain=audio.createGain(),now=audio.currentTime;
    o.type=type;o.frequency.value=freq;
    gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(volume,now+.03);
    gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
    o.connect(gain).connect(audio.destination);o.start();o.stop(now+duration+.01);
    o.onended=()=>{o.disconnect();gain.disconnect();};
  }catch{}
}
function quiet(){if(audio?.state==='running')void audio.suspend().catch(()=>{});}
function panel(name,body,actions,kind='paper'){
  view=kind;release();quiet();musicDucking(Boolean(world));overlay.hidden=false;hud.hidden=true;$('.d24-film').hidden=true;
  overlay.dataset.kind=kind;
  const heading=$('.d24-paper h2');heading.textContent=name;
  const content=$('.d24-content');content.replaceChildren();
  if(typeof body==='string'){
    for(const part of body.split('\n\n')){
      if(!part)continue;
      const p=document.createElement('p');p.textContent=part;content.append(p);
    }
  }else if(body)content.append(body);
  const buttons=$('.d24-actions');buttons.replaceChildren();
  actions.forEach(([label,fn])=>button(label,fn,buttons));
  overlay.scrollTop=0;heading.focus({preventScroll:true});
  if(motion&&kind==='paper')$('.d24-paper').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:280});
}
function resume(){
  view='play';overlay.hidden=true;hud.hidden=false;$('.d24-film').hidden=true;
  hud.classList.toggle('d24-touch',touch);musicDucking(false);look.focus({preventScroll:true});updateTask();
}
function spawn(){
  const [x,z]=worldModule.checkpoints[state.stage];
  position={x,z,y:0,yaw:0,pitch:state.stage===0?-.09:0};velocity=0;
}
function resetRun(){
  const {quality,unlocked,seen,completedAt}=state;
  state={...initial(),quality,unlocked,seen,completedAt,started:true};
  save();
}
function confirmRestart(){
  panel('Das Abenteuer erneut spielen?','Du beginnst wieder am Dorfplatz. Deine freigeschalteten Geschenke bleiben im Abschlussmenü verfügbar.',
    [['Von vorne beginnen',()=>void launch(true)],['Zurück',()=>state.unlocked?menu():startScreen()]]);
}
function startScreen(){
  const actions=[['Abenteuer beginnen',()=>state.started?confirmRestart():void launch(true)]];
  if(state.started)actions.push(['Abenteuer fortsetzen',()=>void launch(false)]);
  if(state.unlocked)actions.push(['Weihnachtsgeschenke ansehen',menu]);
  panel(title,'Ein letztes kleines Weihnachtsabenteuer für meinen wunderschönen Engel.\n\nBeim erstmaligen Öffnen und beim erstmaligen erfolgreichen Erreichen des Finales erhält Noah jeweils eine Benachrichtigung. Im Adminmodus werden Benachrichtigungen unterdrückt.\n\n'+
    (touch?'Links bewegen, rechts wischen. Im Querformat hast du den besten Blick.':'WASD · Maus durch Ziehen oder Klick ins Spielfeld · Leertaste · Shift · E · I · Esc'),
    actions,'start');
}
function disposeWorld(){
  cancelAnimationFrame(raf);raf=0;film=null;
  world?.dispose();world=null;
}
function failed(){
  ++loadCount;disposeWorld();
  panel('Dein Weihnachtsgeschenk wartet','Die 3D-Welt konnte auf diesem Gerät gerade nicht geladen werden. Du kannst es erneut versuchen oder deine Geschenke hier öffnen.',
    [['3D-Welt erneut laden',()=>void launch(false)],['Geschenke öffnen',()=>{state.unlocked=true;state.started=true;save();menu();}],['Zum Adventskalender',()=>d.close()]],'start');
}
async function launch(fresh){
  const request=++loadCount, session=visit;
  panel('Das Dorf wartet auf dich','Die verschneite 3D-Welt wird geladen …',[],'start');
  try{
    engineImport??=import(new URL('door24-world.mjs?v=2',asset));
    worldModule=await engineImport;
    if(session!==visit||request!==loadCount||!d.open)return;
    const needsWorld=!world;
    if(needsWorld)world=worldModule.createWorld($('.d24-world'),failed);
    if(fresh)resetRun();
    state.started=true;save();world.setQuality(state.quality);spawn();last=0;
    if(needsWorld)raf=requestAnimationFrame(frame);
    if(state.giftOpen)menu();
    else if(state.arrived&&!state.lanternDone)cut('reunion');
    else resume();
  }catch{
    engineImport=null;
    if(session===visit&&request===loadCount&&d.open)failed();
  }
}
function updateTask(){
  let objective=tasks[state.stage];
  if(state.stage===2)objective='Goldene Weihnachtskugeln: '+state.balls.length+'/3';
  if(state.stage===4)objective=state.signs.length===3?'Überquere die Brücke und lies den letzten Brief':tasks[4]+' · '+state.signs.length+'/3';
  if(state.giftOpen)objective='Der Ort unserer Liebe';
  else if(state.arrived&&state.lanternDone)objective='Öffne dein Weihnachtsgeschenk im Pavillon';
  $('.d24-task').textContent=objective;
}
function advance(stage){
  state.stage=stage;hint=false;save();resume();
}
function enabledTargets(){
  if(state.stage===0)return ['letter'];
  if(state.stage===1)return ['bakery'];
  if(state.stage===2)return [0,1,2].filter(i=>!state.balls.includes(i)).map(i=>'ball'+i);
  if(state.stage===3)return ['box'];
  if(state.stage===4)return state.signs.length===3?['forest']:[0,1,2].filter(i=>!state.signs.includes(i)).map(i=>'sign'+i);
  if(state.giftOpen||state.lanternDone)return ['gift'];
  return ['noah'];
}
function dist(id){
  const [x,,z]=worldModule.targets[id];
  return Math.hypot(position.x-x,position.z-z);
}
function nearest(){
  const possibilities=enabledTargets();
  return possibilities.reduce((near,id)=>!near||dist(id)<dist(near)?id:near,null);
}
function shortLetter(name,value,label,fn){
  panel(name,value,[[label,fn]]);sound(326,.15,.025,'triangle');
}
function bakery(wrong=false){
  const question='Wie nennt dich dein super toller Noah besonders gerne?';
  panel('Sechs Lebkuchenherzen',wrong?'Fast, mein Engel. Versuch es noch einmal.\n\n'+question:question,[
    ...['Frohe Weihnachten','Für dich','Mein Schatz','Mein Engel','Weihnachtszauber','Ganz viel Liebe'].map(value=>[value,()=>{
      if(value!=='Mein Engel'){bakery(true);return;}
      state.heartAt=sceneTime;
      shortLetter('Das richtige Lebkuchenherz',letters[0],'Zum Weihnachtsmarkt',()=>advance(2));
    }]),['Zurück zur Bäckerei',resume]]);
}
function ballLetter(){
  shortLetter('Alle drei Kugeln gefunden',letters[1],'Zur Spielzeugwerkstatt',()=>advance(3));
}
function boxPuzzle(wrong=false){
  const names=['Herz','Stern','Krone','Schneeflocke','Geschenk'];
  const clue='Das erste Symbol gehört dir schon lange.\n\nDas zweite leuchtet für dich am Nachthimmel.\n\nDas dritte trägt selbstverständlich dein unglaublich bescheidener Prinz.';
  const solved=()=>shortLetter('Eine goldene Rose',letters[2],'Zum Winterwald',()=>advance(4));
  if(state.boxOpen){solved();return;}
  const activeRad=document.activeElement?.textContent?.match(/^Rad ([123])/);
  panel('Die goldverzierte Geschenkbox',clue+(wrong?'\n\nFast, mein Engel. Versuch es mit einer anderen Kombination.':''),[
    ...state.symbols.map((symbol,i)=>['Rad '+(i+1)+' · '+names[symbol],()=>{
      state.symbols[i]=(symbol+1)%5;save();boxPuzzle();sound(180,.1,.02,'triangle');
    }]),['Geschenkbox öffnen',()=>{
      if(state.symbols.join()!=='0,1,2'){boxPuzzle(true);return;}
      state.boxOpen=true;save();solved();
    }],['Zurück zur Werkstatt',resume]]);
  if(activeRad)$('.d24-actions').children[Number(activeRad[1])-1]?.focus({preventScroll:true});
}
function arrived(){
  state.arrived=true;state.completedAt||=new Date().toISOString();save();
  notifyFinal();cut('reunion');
}
function notifyFinal(){
  if(state.completedAt)void window.ChristmasCalendar?.completeDoor24?.().catch(()=>{});
}
function interact(){
  if(!canPlay())return;
  const id=nearest();
  if(!id||dist(id)>2.25)return;
  if(id==='letter')shortLetter('Ein Brief von Noah',intro,'Dann finde ich mal meinen super tollen Noah.',()=>advance(1));
  else if(id==='bakery')bakery();
  else if(id.startsWith('ball')){
    state.balls.push(Number(id.at(-1)));save();hint=false;updateTask();
    if(state.balls.length===3)ballLetter();
    sound(740,.36);
  }else if(id==='box')boxPuzzle();
  else if(id.startsWith('sign')){
    const i=Number(id.at(-1));
    shortLetter('Holzschild '+(i+1),signs[i],'Weiter',()=>{state.signs.push(i);hint=false;save();resume();});
  }else if(id==='forest')shortLetter('Letzter Hinweis',letters[3],'Zum Aussichtspunkt',()=>advance(5));
  else if(id==='noah')arrived();
  else if(id==='gift'){
    if(state.giftOpen)menu();
    else{state.giftOpen=true;state.unlocked=true;save();cut('unwrap');}
  }
}
function help(){
  panel('Ein kleiner Hinweis',state.giftOpen?'Deine Geschenke warten im Abschlussmenü.':descriptions[state.stage],[
    ['Leuchtende Spur anzeigen',()=>{hint=true;resume();}],['Weitergehen',resume]]);
}
function inventory(){
  const items=[];
  if(state.stage>=2)items.push('Lebkuchenherz „Mein Engel“');
  if(state.balls.length)items.push('Goldene Weihnachtskugeln · '+state.balls.length+'/3');
  if(state.boxOpen)items.push('Goldene Rose');
  panel('Dein Inventar',items.join('\n\n')||'Hier ist Platz für die kleinen Schätze deiner Reise.',[['Weitergehen',resume]]);
}
function pause(){
  const actions=[['Fortsetzen',resume],['Grafikqualität',graphics],['Zum letzten Checkpoint',()=>{spawn();resume();}]];
  if(state.unlocked)actions.push(['Abschlussmenü',menu]);
  actions.push(['Zurück zum Adventskalender',()=>d.close()]);
  panel('Eine kleine Pause','Dein Abenteuer wartet auf dich.',actions,'pause');
}
function graphics(){
  const names=['Niedrig','Mittel','Hoch'];
  panel('Grafikqualität','Aktuell: '+names[state.quality],[
    ...names.map((label,i)=>[label,()=>{state.quality=i;save();world.setQuality(i);graphics();}]),['Zurück',pause]],'pause');
}
function cut(kind,replay=false){
  if(!world){void launchFilm(kind);return;}
  release();view='film';musicDucking(true);overlay.hidden=true;hud.hidden=true;$('.d24-film').hidden=false;
  film={kind,time:0,replay,caption:-1};
  if(kind==='fireworks')sound(87,.7,.035,'triangle');
  else sound(392,.75,.03);
  $('[data-act="skip"]').focus({preventScroll:true});
}
async function launchFilm(kind){
  await launch(false);
  if(world&&d.open)cut(kind,true);
}
function endFilm(){
  if(!film)return;
  const {kind,replay}=film;film=null;quiet();$('.d24-film').hidden=true;
  if(!state.seen.includes(kind))state.seen.push(kind);
  if(kind==='lanterns'&&!replay)state.lanternDone=true;
  save();
  if(kind==='unwrap'){cut('fireworks');return;}
  if(replay||kind==='fireworks'){menu();return;}
  if(kind==='reunion'){cut('lanterns');return;}
  position={x:2,z:-70.8,y:0,yaw:0,pitch:-.11};
  resume();
}
function globe(){
  const body=document.createElement('div');body.className='d24-globe-page';
  body.innerHTML=`<button type="button" class="d24-globe" aria-label="Schnee in der Kugel aufwirbeln">
    <span class="d24-glass">
      <svg viewBox="0 0 240 235" aria-hidden="true">
        <defs><radialGradient id="d24glass"><stop stop-color="#7f9bb5"/><stop offset="1" stop-color="#213552"/></radialGradient>
        <linearGradient id="d24coat"><stop stop-color="#542639"/><stop offset="1" stop-color="#a96c76"/></linearGradient></defs>
        <rect width="240" height="235" fill="url(#d24glass)"/>
        <circle cx="175" cy="51" r="13" fill="#ffdfa1"/>
        <path d="M0 164L44 106 75 153 126 86 178 148 219 113 240 157V235H0" fill="#9eb6cc"/>
        <path d="M0 188Q114 144 240 191V235H0" fill="#e1e9ed"/>
        <path d="M175 72L147 137H158L132 173H218L193 136H203Z" fill="#285950"/>
        <path d="M175 72L157 115 175 108 191 119Z" fill="#f3f5ef"/>
        <g fill="#ffd691"><circle cx="165" cy="137" r="3"/><circle cx="191" cy="145" r="3"/><circle cx="181" cy="158" r="3"/><circle cx="151" cy="160" r="3"/></g>
        <path d="M73 174L77 134Q88 117 101 132L110 177Z" fill="#314458"/>
        <path d="M102 177L102 142Q114 125 127 141L137 178Z" fill="url(#d24coat)"/>
        <circle cx="92" cy="119" r="13" fill="#e5c4ad"/><circle cx="111" cy="126" r="12" fill="#edcbb5"/>
        <path d="M78 118Q91 95 105 115M99 123Q111 106 124 123" fill="none" stroke="#58444a" stroke-width="8"/>
        <path d="M86 139Q103 155 122 142M125 146Q109 159 88 148" fill="none" stroke="#a86471" stroke-width="8" stroke-linecap="round"/>
        <path d="M44 76Q50 40 95 25" stroke="#fff" opacity=".45" stroke-width="7" stroke-linecap="round" fill="none"/>
      </svg>${Array.from({length:42},(_,i)=>`<i style="--x:${i*37%100}%;--y:${i*23%100}%;--delay:-${i*.21}s"></i>`).join('')}
    </span><span class="d24-base">Unser erstes gemeinsames Weihnachten<br><b>2026</b></span></button>
    <p>Eine kleine Erinnerung an unser erstes gemeinsames Weihnachten und hoffentlich an den Anfang von noch ganz vielen weiteren.</p>`;
  body.querySelector('button').onclick=()=>{
    body.classList.remove('d24-shake');void body.offsetWidth;body.classList.add('d24-shake');sound(660,.45);
  };
  panel('Deine goldene Schneekugel',body,[['Zurück',menu]],'gift');
}
function voucherView(){
  panel('Der große Weihnachtsgutschein',voucher.split('\n\n').slice(1).join('\n\n'),[['Zurück',menu]],'voucher');
}
function menu(){
  const actions=[
    ['Liebesbrief erneut lesen',()=>panel('Ein Brief von deinem Noah',finalLetter,[['Zurück',menu]],'gift')],
    ['Weihnachtsgutschein ansehen',voucherView],['Schneekugel ansehen',globe]
  ];
  if(state.completedAt||state.giftOpen)actions.push(['Wiedervereinigung erneut ansehen',()=>cut('reunion',true)],['Feuerwerk erneut ansehen',()=>cut('fireworks',true)]);
  if(world)actions.push(['Weihnachtsdorf weiter erkunden',resume]);
  actions.push(['Abenteuer erneut spielen',confirmRestart],['Zurück zum Adventskalender',()=>d.close()]);
  panel('Unser kleines Weihnachtsabenteuer','Unser erstes gemeinsames Weihnachten · 2026',actions,'gift');
}
function move(dt){
  let x=axis[0]+Number(held.has('KeyD'))-Number(held.has('KeyA'));
  let z=axis[1]+Number(held.has('KeyS'))-Number(held.has('KeyW'));
  const length=Math.max(1,Math.hypot(x,z));x/=length;z/=length;
  const speed=(sprint||held.has('ShiftLeft')||held.has('ShiftRight'))?6.2:3.7;
  const c=Math.cos(position.yaw),s=Math.sin(position.yaw);
  const nx=position.x+(x*c+z*s)*speed*dt;
  const nz=position.z+(-x*s+z*c)*speed*dt;
  if(!world.blocked(nx,position.z,state.stage))position.x=nx;
  if(!world.blocked(position.x,nz,state.stage))position.z=nz;
  if(position.y>0||velocity>0){
    velocity-=dt*12;position.y=Math.max(0,position.y+velocity*dt);
    if(position.y===0)velocity=0;
  }
  if(Math.abs(position.x)>19||position.z>12||position.z<-82)spawn();
  if((x||z)&&position.y===0&&sceneTime>=stepAt){stepAt=sceneTime+.44;sound(99,.085,.014,'triangle');}
}
function frame(now){
  if(!d.open||!world)return;
  const dt=last?Math.min(.04,(now-last)/1000):0;last=now;
  sceneTime+=dt;
  let target=null;
  if(canPlay()){
    move(dt);target=nearest();
    const near=target&&dist(target)<2.25;
    $('[data-act="interact"]').disabled=!near;
    const prompt=near?labels[target]+(touch?'':' · E'):'';
    if($('.d24-prompt').textContent!==prompt)$('.d24-prompt').textContent=prompt;
    if(state.stage===2&&state.balls.length===3)ballLetter();
    if(target==='noah'&&dist(target)<2.6)arrived();
    target=hint&&target?worldModule.targets[target]:null;
  }
  if(film){
    film.time+=dt;
    const lines=subtitles[film.kind],duration=film.kind==='unwrap'?1.9:film.kind==='fireworks'?17:14;
    const i=Math.min(lines.length-1,Math.floor(film.time/(duration/lines.length)));
    if(i!==film.caption){
      film.caption=i;const caption=$('.d24-film p');caption.textContent=lines[i];
      if(motion)caption.animate([{opacity:.15},{opacity:1}],{duration:650});
      if(film.kind==='fireworks'&&i<3)sound(87+i*21,.65,.03,'triangle');
      if(film.kind==='reunion')sound([262,330,392,523][i],.8,.025);
    }
    if(film.time>=duration)endFilm();
  }
  if(!overlay.hidden&&['pause','gift','voucher'].includes(view)){
    raf=requestAnimationFrame(frame);return;
  }
  try{world.draw(position,state,sceneTime,film,target);}
  catch{failed();return;}
  raf=requestAnimationFrame(frame);
}
function jump(){if(canPlay()&&position.y===0)velocity=4.2;}
function turn(dx,dy){
  position.yaw-=dx*.004;
  position.pitch=Math.max(-1.43,Math.min(1.43,position.pitch-dy*.004));
}
look.tabIndex=-1;
look.addEventListener('pointerdown',e=>{
  if(!canPlay())return;
  if(e.pointerType==='touch'){
    if(touchLook||e.clientX<innerWidth*.36)return;
    touchLook={id:e.pointerId,x:e.clientX,y:e.clientY};look.setPointerCapture(e.pointerId);
  }else{
    dragLook=e.pointerId;look.setPointerCapture(e.pointerId);
    if(!document.pointerLockElement){
      try{look.requestPointerLock?.()?.catch(()=>{});}catch{}
    }
  }
});
look.addEventListener('pointermove',e=>{
  if(!canPlay())return;
  if(e.pointerId===touchLook?.id){
    turn(e.clientX-touchLook.x,e.clientY-touchLook.y);
    touchLook.x=e.clientX;touchLook.y=e.clientY;
  }else if(document.pointerLockElement===look||e.pointerId===dragLook)turn(e.movementX,e.movementY);
});
for(const event of ['pointerup','pointercancel','lostpointercapture'])look.addEventListener(event,e=>{
  if(e.pointerId===touchLook?.id)touchLook=null;
  if(e.pointerId===dragLook)dragLook=null;
});
function movePad(e){
  const r=pad.getBoundingClientRect(),radius=r.width*.37;
  const x=(e.clientX-r.left-r.width/2)/radius,z=(e.clientY-r.top-r.height/2)/radius;
  const length=Math.max(1,Math.hypot(x,z));axis=[x/length,z/length];
  pad.firstElementChild.style.transform=`translate(${axis[0]*radius}px,${axis[1]*radius}px)`;
}
pad.addEventListener('pointerdown',e=>{
  if(joystick!==null)return;
  joystick=e.pointerId;pad.setPointerCapture(e.pointerId);movePad(e);
});
pad.addEventListener('pointermove',e=>{if(e.pointerId===joystick)movePad(e);});
for(const event of ['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(event,e=>{
  if(e.pointerId!==joystick)return;
  joystick=null;axis=[0,0];pad.firstElementChild.style.transform='';
});
d.addEventListener('click',e=>{
  const action=e.target.closest('[data-act]')?.dataset.act;
  if(action==='skip'){endFilm();return;}
  if(!canPlay())return;
  if(action==='pause')pause();
  if(action==='inventory')inventory();
  if(action==='hint')help();
  if(action==='interact')interact();
  if(action==='jump')jump();
  if(action==='sprint'){sprint=!sprint;$('[data-act="sprint"]').setAttribute('aria-pressed',String(sprint));}
});
d.addEventListener('keydown',e=>{
  if(!canPlay())return;
  if(!['KeyW','KeyA','KeyS','KeyD','ShiftLeft','ShiftRight','Space','KeyE','KeyI','Escape'].includes(e.code))return;
  e.preventDefault();
  held.add(e.code);if(e.repeat)return;
  if(e.code==='Space')jump();
  if(e.code==='KeyE')interact();
  if(e.code==='KeyI')inventory();
  if(e.code==='Escape')pause();
});
window.addEventListener('keyup',e=>held.delete(e.code));
let pointerLocked=false;
document.addEventListener('pointerlockchange',()=>{
  const locked=document.pointerLockElement===look;
  if(pointerLocked&&!locked&&canPlay())pause();
  pointerLocked=locked;
});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&d.open){
    if(canPlay())pause();
    last=0;quiet();
  }
});
window.addEventListener('blur',()=>{if(canPlay())pause();});
window.addEventListener('resize',()=>world?.resize());
d.addEventListener('cancel',e=>{
  if(canPlay()){e.preventDefault();pause();}
  else if(film){e.preventDefault();endFilm();}
});
$('.d24-close').onclick=()=>d.close();
d.addEventListener('close',()=>{
  ++visit;release();disposeWorld();musicDucking(false);
  if(audio){void audio.close().catch(()=>{});audio=null;}
  origin?.focus({preventScroll:true});
});
window.ChristmasDoor24={show(button){
  if(d.open||Date.now()<Date.parse('2026-12-24T00:00:00+01:00'))return;
  if(!style.isConnected)document.head.append(style);
  ++visit;origin=button;state=restore();hint=false;
  d.showModal();startScreen();notifyFinal();
  if(motion){
    const from=button?.getBoundingClientRect();
    d.animate([{transform:'scale(.075)',opacity:0,transformOrigin:from?`${from.x+from.width/2}px ${from.y+from.height/2}px`:'center'},
      {transform:'scale(1)',opacity:1}],{duration:720,easing:'cubic-bezier(.18,.7,.2,1)'});
  }
}};
})();
