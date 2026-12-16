(() => {
'use strict';
const G=WinterGifts,A=WinterGiftArt,api=ChristmasTest;
const texts={
houseIntro:`Mein Engel,

da ich hoffentlich irgendwann mit dir unser eigenes kleines Zuhause gestalten darf, hat dein super toller Noah beschlossen, dass wir heute schon einmal ein bisschen üben können.

Da ein richtiges Haus zurzeit leider ein kleines bisschen außerhalb meines Budgets liegt, darfst du dir heute wenigstens dein eigenes Lebkuchenhaus bauen.

Du darfst es genauso gestalten, wie du es gerne hättest, und deiner Kreativität freien Lauf lassen.

Ich freue mich schon unglaublich auf den Tag, an dem wir hoffentlich nicht nur ein kleines virtuelles Lebkuchenhaus, sondern unser richtiges gemeinsames Zuhause gestalten werden.

Ich liebe dich über alles, mein Engel.`,
houseEnd:`Mein Engel,

jetzt haben wir tatsächlich schon unser erstes kleines gemeinsames Haus.

Gut, es besteht zwar hauptsächlich aus Lebkuchen, Schokolade und irgendwelchen Süßigkeiten, aber irgendwo müssen wir ja anfangen.

Ich hoffe wirklich, dass wir irgendwann gemeinsam in unserem eigenen Zuhause sitzen, uns darüber streiten, welche Farbe unsere Wände haben sollen, und darüber diskutieren, wer heute aufstehen und das Licht ausschalten muss.

Und ganz egal, wie unser zukünftiges Zuhause einmal aussehen wird, solange du bei mir bist, wird es für mich das schönste Zuhause der Welt sein.

Ich liebe dich wirklich über alles, mein Engel.`,
duelIntro:`Mein Engel,

da dein super toller, unglaublich lieber und selbstverständlich bester Noah nicht nur wunderschön, sondern natürlich auch unglaublich intelligent ist, hat er sich heute etwas ganz Besonderes für dich überlegt.

Du darfst gegen mich in Tic-Tac-Toe antreten und versuchen, mich in fünf verschiedenen Schwierigkeitsgraden zu besiegen.

Ob du es tatsächlich schaffen wirst, deinen unglaublich talentierten Noah zu besiegen, ist natürlich eine ganz andere Frage.

Aber falls du es tatsächlich schaffen solltest, wartet am Ende eine kleine romantische Belohnung auf dich.

Ich wünsche dir viel Glück, mein Engel. Du wirst es brauchen.

Ich liebe dich über alles.`,
duelEnd:`Mein Engel,

jetzt hast du es tatsächlich geschafft, deinen unglaublich talentierten, selbstverständlich besten und angeblich unbesiegbaren Noah zu besiegen.

Ich muss wohl schweren Herzens zugeben, dass du heute tatsächlich besser warst als ich.

Aber wenn ich schon gegen jemanden verlieren muss, dann verliere ich doch am liebsten gegen dich.

Und auch wenn du heute alle fünf Schwierigkeitsgrade gewonnen hast, gab es eine Sache, die du dir eigentlich gar nicht erst hättest erspielen müssen.

Mein Herz hast du nämlich schon lange gewonnen.

Ich liebe dich wirklich über alles, mein Engel.`};
let ctx;function tone(kind){if(document.querySelector('#sound')?.getAttribute('aria-pressed')!=='true')return;try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();void ctx.resume();const freqs=kind==='win'?[523,659,784,1047]:kind==='loss'?[392,330]:kind==='draw'?[440,523]:kind==='ai'?[392]:[659,784];freqs.forEach((f,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*.12;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.025,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.6);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.7);});}catch{}}
function confetti(d){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;for(let i=0;i<32;i++){const p=document.createElement('i');p.className='wg-confetti';p.textContent=i%3?'✦':'♥';p.style.left=(20+Math.random()*60)+'%';d.append(p);const a=p.animate([{opacity:0,transform:'translateY(0) scale(.5)'},{opacity:1,offset:.12},{opacity:0,transform:`translate(${(Math.random()-.5)*230}px,-${150+Math.random()*320}px) rotate(140deg)`}],{duration:2200+Math.random()*1500,easing:'ease-out'});a.onfinish=()=>p.remove();}}
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function shell(id,title,scene){const d=document.createElement('dialog');d.id=id;d.className='wg-dialog';d.setAttribute('aria-label',title);d.innerHTML=`<div class="wg-background">${scene}</div><div class="wg-snow" aria-hidden="true">${Array.from({length:20},(_,i)=>`<i style="left:${i*37%100}%;animation-delay:-${i*.6}s;animation-duration:${8+i%6}s"></i>`).join('')}</div><div class="wg-shell"><button class="wg-close" aria-label="Zurück zum Adventskalender">×</button><header><span>NUR FÜR DICH, MEIN ENGEL</span><h2>${title}</h2></header><div class="wg-content"></div><p class="wg-status" role="status"></p><p class="wg-error" role="alert"></p></div><div class="wg-letter-layer" hidden><article class="wg-paper" tabindex="-1"><span>EIN BRIEF VON DEINEM NOAH</span><div class="wg-letter-text"></div><button class="wg-letter-back"></button></article></div>`;document.body.append(d);return d;}
function showLetter(d,text,label,back){const l=d.querySelector('.wg-letter-layer');d.scrollTop=0;d.style.overflowY='hidden';d.querySelector('.wg-letter-text').textContent=text;const b=d.querySelector('.wg-letter-back');b.textContent=label;b.onclick=async()=>{try{await back?.();l.hidden=true;d.style.overflowY='auto';}catch(e){d.querySelector('.wg-error').textContent=e.message;}};l.hidden=false;l.scrollTop=0;d.querySelector('.wg-paper').focus({preventScroll:true});}
const duel=shell('noah-duel17','Das Duell gegen deinen super tollen Noah',A.room());let ts,duelOrigin,aiTimer,epoch=0,tickAt=0,duelBusy=false,screen='select',saying='',lastComment={};const D=q=>duel.querySelector(q);
function say(kind){const list=comments[kind],ids=list.map((_,i)=>i).filter(i=>i!==lastComment[kind]);const i=ids[Math.floor(Math.random()*ids.length)];lastComment[kind]=i;saying=list[i];}
function stats(){return `<div class="wg-stats"><span><b>${ts.wins}</b> Siege</span><span><b>${ts.losses}</b> Niederlagen</span><span><b>${ts.draws}</b> Unentschieden</span><span><b>${ts.rounds}</b> Runden</span></div><p class="wg-small">${ts.unlocked} von 5 Stufen freigeschaltet · ${ts.completed.length} von 5 besiegt · ${Math.floor(ts.elapsed/60)}:${String(Math.floor(ts.elapsed%60)).padStart(2,'0')} Spielzeit</p>`;}
function duelRender(){const content=D('.wg-content');if(!ts.intro){content.innerHTML='<div class="wg-intro"><button class="wg-envelope">Eine Herausforderung von Noah<span>Öffne mich</span></button></div>';D('.wg-envelope').onclick=()=>showLetter(duel,texts.duelIntro,'Na warte, Noah!',async()=>{ts=await api.winterAction(17,{type:'intro'});duelRender();});return;}
if(screen==='voucher'){content.innerHTML=`<article class="wg-voucher"><span class="wg-crown">♛</span><h3>Der offizielle Siegerinnen-Gutschein</h3><p>Dieser Gutschein berechtigt meine wunderschöne Siegerin zu:</p><ul><li>Einem gemeinsamen Date ihrer Wahl</li><li>Ganz vielen Küsschen</li><li>Einer extra langen Umarmung</li><li>Dem offiziellen Recht, ihren Noah daran zu erinnern, dass sie besser in Tic-Tac-Toe ist als er</li></ul><p>Ausgestellt von: Deinem besiegten, aber selbstverständlich immer noch super tollen Noah.</p><p>Gültigkeit: Unbegrenzt.</p><button data-duel="select">Zur Schwierigkeitsauswahl zurückkehren</button><button data-duel="letter">Abschlussbrief erneut lesen</button></article>`;return;}
if(screen==='select'&&!ts.active){content.innerHTML=`<div class="wg-duel-lounge"><div class="wg-noah">${A.noah}</div><p class="wg-bubble">${escape(saying||'Na, mein Engel, welche Herausforderung darf es sein?')}</p></div><div class="wg-levels">${G.levels.map((v,i)=>`<button data-level="${i+1}" ${i+1>ts.unlocked?'disabled':''}><span>${i+1}</span><b>${v}</b><small>${ts.completed.includes(i+1)?'Besiegt · erneut spielen':i+1>ts.unlocked?'Noch verschlossen':'Bereit für dein Duell'}</small></button>`).join('')}</div>${stats()}${ts.letter?'<button class="wg-gold" data-duel="letter">Deinen Siegerinnen-Brief lesen</button><button data-duel="voucher">Gewinnergutschein ansehen</button>':''}`;return;}
content.innerHTML=`<div class="wg-duel-lounge ${ts.completed.length===5?'wg-champion':''}"><div class="wg-noah">${A.noah}${ts.completed.length===5?'<span class="wg-crown">♛</span>':''}</div><p class="wg-bubble">${escape(saying)}</p></div><section class="wg-game-table"><h3>${G.levels[ts.level-1]}</h3><p class="wg-turn" role="status">${ts.result?ts.result==='heart'?'Du hast gewonnen!':ts.result==='kiss'?'Noah gewinnt diese Runde.':'Unentschieden.':ts.turn==='kiss'?'Noah denkt nach …':'Du bist dran – setze dein Herz.'}</p><div class="wg-board" aria-label="Tic-Tac-Toe-Spielfeld">${ts.board.map((v,i)=>`<button data-cell="${i}" ${v||ts.turn==='kiss'||!ts.active?'disabled':''} class="${ts.line.includes(i)?'wg-winning':''}" aria-label="Reihe ${Math.floor(i/3)+1}, Spalte ${i%3+1}: ${v==='heart'?'Dein Herz':v==='kiss'?'Noahs Kuss':'frei'}">${A.symbol(v)}</button>`).join('')}</div>${ts.result?`<div class="wg-result"><h3>${ts.result==='heart'?'Glückwunsch, meine wunderschöne Siegerin!':ts.result==='kiss'?'Eine Revanche, mein Engel?':'Zwei unglaublich talentierte Menschen.'}</h3><button data-duel="replay">Erneut spielen</button>${ts.result==='heart'&&ts.level<5?'<button class="wg-gold" data-duel="next">Nächster Schwierigkeitsgrad</button>':''}<button data-duel="select">Zur Schwierigkeitsauswahl zurückkehren</button></div>`:'<button data-duel="pause">Pause</button>'}</section>${stats()}${ts.completed.length===5?'<section class="wg-victory"><h3>Unglaublich! Du hast deinen super tollen Noah besiegt!</h3><p>Die offiziell beste Tic-Tac-Toe-Spielerin und Siegerin über Noah.</p><button class="wg-envelope" data-duel="letter">Eine Belohnung für dich<span>Mein Herz hast du schon gewonnen.</span></button></section>':''}`;}
async function duelAction(a){const token=epoch;try{const before=ts?.completed.length||0;ts=await api.winterAction(17,a);if(token!==epoch||!duel.open)return;if(a.type==='start')say('start');if(a.type==='move'||a.type==='ai'){if(ts.result){say(ts.result);tone(ts.result==='heart'?'win':ts.result==='kiss'?'loss':'draw');if(ts.result==='heart')confetti(duel);}else{say('play');tone(a.type==='ai'?'ai':'place');}}duelRender();if(before<5&&ts.completed.length===5)confetti(duel);scheduleAI();}catch(e){D('.wg-error').textContent=e.message;} }
function scheduleAI(){clearTimeout(aiTimer);if(!duel.open||document.hidden||!ts.active||ts.turn!=='kiss'||screen==='paused')return;const token=epoch;aiTimer=setTimeout(async()=>{if(token!==epoch||!duel.open)return;await duelAction({type:'ai'});},700);}
async function start(level){screen='play';await duelAction({type:'start',level,seed:crypto.getRandomValues(new Uint32Array(1))[0]});tickAt=performance.now();}
function pause(){clearTimeout(aiTimer);screen='paused';D('.wg-content').innerHTML='<section class="wg-pause"><h3>Eine kleine Verschnaufpause</h3><p>Deine Runde bleibt gespeichert.</p><button data-duel="resume">Duell fortsetzen</button></section>';}
duel.addEventListener('click',async e=>{const cell=e.target.closest('[data-cell]'),level=e.target.closest('[data-level]'),button=e.target.closest('[data-duel]');if(duelBusy)return;duelBusy=true;try{if(cell){await duelAction({type:'move',index:Number(cell.dataset.cell)});return;}if(level){await start(Number(level.dataset.level));return;}if(!button)return;const a=button.dataset.duel;if(a==='replay')await start(ts.level);if(a==='next')await start(ts.level+1);if(a==='select'){screen='select';duelRender();}if(a==='pause')pause();if(a==='resume'){screen='play';tickAt=performance.now();duelRender();scheduleAI();}if(a==='letter'&&ts.letter){showLetter(duel,texts.duelEnd,'Meinen Siegerinnen-Gutschein ansehen',()=>{screen='voucher';duelRender();});}if(a==='voucher'&&ts.voucher){screen='voucher';duelRender();}}finally{duelBusy=false;}});
async function saveTime(){const now=performance.now();if(tickAt&&duel.open&&ts?.active&&screen!=='paused'&&!document.hidden){const seconds=(now-tickAt)/1000;try{ts=await api.winterAction(17,{type:'time',seconds});}catch(e){D('.wg-error').textContent=e.message;}}tickAt=now;}
setInterval(()=>void saveTime(),1000);document.addEventListener('visibilitychange',()=>{tickAt=performance.now();if(document.hidden)clearTimeout(aiTimer);else scheduleAI();});
function closeDuel(){void saveTime();epoch++;clearTimeout(aiTimer);duel.close();duelOrigin?.focus();}D('.wg-close').onclick=closeDuel;duel.addEventListener('cancel',e=>{e.preventDefault();if(!D('.wg-letter-layer').hidden){D('.wg-letter-layer').hidden=true;duel.style.overflowY='auto';}else closeDuel();});
function showDuel(b){duelOrigin=b;duel.style.overflowY='auto';D('.wg-letter-layer').hidden=true;epoch++;ts=api.winterState(17);screen=ts.active||ts.result?'play':'select';say(ts.result||'start');duelRender();duel.showModal();tickAt=performance.now();D('.wg-close').focus();scheduleAI();}
window.ChristmasNoahDuel={show:showDuel};
})();
