/* Door four: private letters. No network calls; independent, additive storage keys. */
(() => {
'use strict';
const letters = [
['Öffne mich, wenn du mich vermisst', `Wär ich gerade bei dir, würde ich dich umarmen,
dich ganz fest halten und dein Herz erwärmen.

Doch auch wenn ich gerade nicht bei dir sein kann,
denk immer daran, wie sehr ich dich liebhaben kann.

Und könnt ich mir jetzt etwas wünschen, glaub es mir,
wär mein einziger Wunsch, ich wäre bei dir.`],
['Öffne mich, wenn du traurig bist', `Könnt ich dir jede deiner Sorgen nehmen,
würde ich keine Sekunde überlegen.

Könnt ich jede deiner Tränen in ein Lächeln verwandeln,
würde ich mit jedem Stern am Himmel verhandeln.

Denn wenn ich mir eines wünsche, mein Engel, für dich,
dann, dass du glücklich bist, nicht nur für mich.`],
['Öffne mich, wenn du nicht einschlafen kannst', `Könnt ich jetzt neben dir liegen,
würdest du ganz viele Küsschen kriegen.

Ich würde dich halten, ganz fest und ganz sacht,
und dich nicht loslassen, die ganze Nacht.

Also schließ deine Äuglein und träum von mir,
denn in Gedanken lieg ich neben dir.`],
['Öffne mich, wenn du einen schlechten Tag hattest', `Auch wenn heute nicht alles so lief, wie es sollte,
und nichts so recht funktionieren wollte,

vergiss niemals, meine Süße, ich bin für dich da,
egal wie blöd dein heutiger Tag auch war.

Und könnt ich dir den schönsten aller Tage schenken,
müsste ich darüber keine Sekunde nachdenken.`],
['Öffne mich, wenn du einfach etwas Liebe brauchst', `Ich würde dir die ganze Welt schenken,
ohne auch nur eine Sekunde nachzudenken.

Leider gehört mir diese Welt noch nicht,
dafür gehört mein ganzes Herz nur dir, mein Licht.

Und sollte ich eines Tages die ganze Welt besitzen,
würde ich sie dir schenken, mit all ihren Schätzen und Spitzen.

Denn so viel diese Welt auch zu bieten mag,
ich würde dich wählen, jeden einzelnen Tag.`]
];
const key='christmas-time-live-love-letters-2026-v1:';
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const dialog=document.createElement('dialog');
dialog.id='love-room';dialog.setAttribute('aria-labelledby','love-title');
const rose=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0Q-25 45 4 75M-3 40Q-45 18-34 51Q-14 58-3 40M0 58Q36 25 32 64Q11 72 0 58" fill="#344e35" stroke="#577047" stroke-width="2"/><g fill="#9d263c" stroke="#d65161" stroke-width="2"><path d="M0 16C-45 12-36-27-13-24C-6-44 30-30 30-10C48 12 16 31 0 16Z"/><path d="M0 13Q-31-3-15-18Q6-30 21-8Q18 19 0 13Z"/><path d="M0 6Q-18-5-3-14Q15-12 10 1Z"/></g></g>`;
dialog.innerHTML=`<div class="love-atmosphere" aria-hidden="true"><div class="love-arch"></div><div class="love-garland">✦ · ✧ · ✦ · ✧ · ✦</div>${Array.from({length:18},(_,i)=>`<i class="love-mote" style="--x:${(i*37)%100}%;--d:${i%7+6}s;--delay:-${i*.8}s"></i>`).join('')}<svg class="love-roses" viewBox="0 0 1000 220" preserveAspectRatio="xMidYMax meet">${rose(65,115,1.3)+rose(125,155,.9)+rose(910,130,1.2)+rose(855,172,.8)}${Array.from({length:18},(_,i)=>`<ellipse cx="${100+i*47}" cy="${190+(i%3)*9}" rx="9" ry="4" fill="#a43549" transform="rotate(${i*29} ${100+i*47} ${190+(i%3)*9})"/>`).join('')}</svg><div class="love-candles left"><i></i><i></i><i></i></div><div class="love-candles right"><i></i><i></i><i></i></div></div>
<div class="love-content"><button id="love-close" class="love-exit" type="button">Zurück zum Kalender</button><header class="love-heading"><p class="love-kicker">4. DEZEMBER · FÜR IMMER FÜR DICH</p><h2 id="love-title">Eine kleine Box voller Liebe, <br><em>nur für dich, mein Engel.</em></h2><p>Ein kleiner Rückzugsort. Immer, wenn du ihn brauchst.</p></header>
<section id="love-collection" aria-label="Deine Schatztruhe"><button id="love-chest" type="button" aria-label="Schatztruhe öffnen" aria-expanded="false"><span class="love-glow"></span><svg viewBox="0 0 420 300" aria-hidden="true"><defs><linearGradient id="love-wood" x2="0" y2="1"><stop stop-color="#a16442"/><stop offset=".5" stop-color="#5e3028"/><stop offset="1" stop-color="#321d20"/></linearGradient><linearGradient id="love-gold"><stop stop-color="#95602a"/><stop offset=".45" stop-color="#ffe4a0"/><stop offset="1" stop-color="#b2823b"/></linearGradient></defs><ellipse cx="210" cy="270" rx="172" ry="19" fill="#080707" opacity=".5"/><path d="M53 152H367V249L338 273H80L53 250Z" fill="url(#love-wood)" stroke="#b8844d" stroke-width="3"/><path d="M70 168H350M70 191H350M70 219H350M70 245H350" stroke="#db9b66" opacity=".18"/><path d="M88 156H109V267H88ZM311 156H332V267H311Z" fill="url(#love-gold)"/><path d="M55 154H366V171H55Z" fill="#291216"/><g class="love-lid"><path d="M53 154V119Q53 51 115 51H305Q367 51 367 119V154Z" fill="url(#love-wood)" stroke="#cc9b58" stroke-width="4"/><path d="M57 121H363M66 91H354M90 64H331" fill="none" stroke="#f1c182" opacity=".22"/><path d="M88 57H109V154H88ZM311 57H332V154H311Z" fill="url(#love-gold)"/><path d="M53 143H367V158H53Z" fill="url(#love-gold)"/><path d="M192 139H228V181Q210 197 192 181Z" fill="url(#love-gold)"/><path d="M210 163C198 149 190 168 210 180C230 168 222 149 210 163" fill="#773442"/><path d="M146 113Q210 75 274 113M146 119Q210 88 274 119" fill="none" stroke="#dcbd7c" stroke-width="2"/></g></svg></button><p id="love-hint">Tippe auf die Schatztruhe.</p><div id="love-envelopes" hidden>${letters.map((l,i)=>`<button class="love-envelope" type="button" data-letter="${i}"><span class="love-envelope-fold" aria-hidden="true"></span><span class="love-heart" aria-hidden="true">♥</span><span class="love-label">${l[0]}</span><span class="love-read"></span></button>`).join('')}</div></section>
<section id="love-reading" hidden><div id="love-unseal" aria-hidden="true"><span class="love-heart">♥</span></div><article id="love-paper" tabindex="-1"><p class="love-kicker">EIN BISSCHEN NÄHE, NUR FÜR DICH</p><h3 id="love-letter-title"></h3><div class="love-poem-wrap"><div id="love-poem"></div><div id="love-ink" aria-hidden="true"></div></div><div class="love-paper-ornament" aria-hidden="true">❦</div><button id="love-return" type="button">Zurück zur Schatztruhe</button></article></section><p id="love-storage-note" role="status"></p></div>`;
document.body.append(dialog);
const $=s=>dialog.querySelector(s);
let origin,letterOrigin,session=0,busy=false,chestOpen=false;
const animations=new Set();
function seen(i){try{return localStorage.getItem(key+i)==='read';}catch{return false;}}
function refresh(){dialog.querySelectorAll('[data-letter]').forEach(b=>b.querySelector('.love-read').textContent=seen(b.dataset.letter)?'Schon gelesen · immer für dich da':'Versiegelt mit Liebe');}
async function animate(el,frames,duration){if(reduced())return;const a=el.animate(frames,{duration,easing:'cubic-bezier(.22,.7,.25,1)',fill:'both'});animations.add(a);try{await a.finished;}catch{}finally{a.cancel();animations.delete(a);}}
function stop(){session++;animations.forEach(a=>a.cancel());animations.clear();busy=false;}
function collection(){stop();$('#love-reading').hidden=true;$('#love-collection').hidden=false;refresh();if(letterOrigin)letterOrigin.focus({preventScroll:true});}
async function openChest(){
 if(busy||chestOpen)return;busy=true;const token=session;
 $('#love-chest').classList.add('is-open');$('#love-chest').setAttribute('aria-expanded','true');
 await animate($('.love-lid'),[{transform:'translateY(0) rotateX(0)'},{transform:'translateY(-42px) rotateX(-62deg)'}],1800);
 if(token!==session)return;chestOpen=true;$('#love-envelopes').hidden=false;$('#love-hint').textContent='Fünf Briefe. Für all die kleinen Momente.';
 await Promise.all([...dialog.querySelectorAll('.love-envelope')].map((e,i)=>animate(e,[{opacity:0,transform:'translateY(-90px) scale(.25) rotate(-8deg)',offset:0},{opacity:0,transform:'translateY(-90px) scale(.25)',offset:i*.08},{opacity:1,transform:'translateY(0) scale(1) rotate(0)'}],1600+i*160)));
 if(token!==session)return;busy=false;dialog.querySelector('[data-letter]').focus({preventScroll:true});
}
async function openLetter(button){
 if(busy)return;busy=true;letterOrigin=button;const i=Number(button.dataset.letter),repeat=seen(i),token=++session;
 $('#love-letter-title').textContent=letters[i][0];$('#love-poem').textContent=letters[i][1];$('#love-ink').textContent=repeat||reduced()?letters[i][1]:'';
 $('#love-collection').hidden=true;$('#love-reading').hidden=false;$('#love-paper').style.visibility=repeat||reduced()?'visible':'hidden';$('#love-unseal').hidden=repeat||reduced();
 dialog.scrollTop=0;
 if(!repeat&&!reduced()){
 await animate($('#love-unseal'),[{opacity:0,transform:'translateY(150px) scale(.35) rotate(-8deg)'},{opacity:1,transform:'translateY(0) scale(1) rotate(0)'}],1100);
 if(token!==session)return;
 await animate($('#love-unseal .love-heart'),[{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(65px) rotate(22deg)'}],700);
 if(token!==session)return;$('#love-unseal').hidden=true;$('#love-paper').style.visibility='visible';
 await animate($('#love-paper'),[{opacity:0,transform:'scaleY(.08) rotate(-2deg)'},{opacity:1,transform:'scaleY(1) rotate(0)'}],1100);
 if(token!==session)return;
 const start=performance.now(),text=letters[i][1];
 await new Promise(resolve=>{function write(now){if(token!==session){resolve();return;}const ratio=Math.min(1,(now-start)/4500);$('#love-ink').textContent=text.slice(0,Math.ceil(text.length*ratio));if(ratio<1)requestAnimationFrame(write);else resolve();}requestAnimationFrame(write);});
 }
 if(token!==session)return;
 try{localStorage.setItem(key+i,'read');}catch{$('#love-storage-note').textContent='Dein Browser kann den Lesestatus gerade nicht speichern. Alle Briefe bleiben trotzdem lesbar.';}
 busy=false;refresh();$('#love-paper').focus({preventScroll:true});
}
async function show(button){
 if(dialog.open)return;stop();origin=button;letterOrigin=null;$('#love-reading').hidden=true;$('#love-collection').hidden=false;refresh();
 // A previously opened collection stays available during this visit.
 if(!chestOpen){$('#love-chest').classList.remove('is-open');$('#love-chest').setAttribute('aria-expanded','false');$('#love-envelopes').hidden=true;}
 dialog.showModal();dialog.scrollTop=0;busy=true;const token=session,r=button.getBoundingClientRect();dialog.style.transformOrigin=`${r.x+r.width/2}px ${r.y+r.height/2}px`;
 await animate(dialog,[{opacity:0,transform:'scale(.06)'},{opacity:1,transform:'scale(1)'}],1800);
 if(token===session){busy=false;$('#love-chest').focus({preventScroll:true});}
}
$('#love-chest').onclick=()=>void openChest();
$('#love-envelopes').onclick=e=>{const b=e.target.closest('[data-letter]');if(b)void openLetter(b);};
$('#love-return').onclick=collection;
$('#love-close').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{stop();origin?.focus({preventScroll:true});});
window.addEventListener('storage',e=>{if(e.key?.startsWith(key))refresh();});
window.ChristmasLoveBox={show};
})();
