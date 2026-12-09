(() => {
'use strict';
const api=window.ChristmasCalendar;
const letter=`Meine liebe Polonesische Prinzessin,

da sich dieses Jahr langsam dem Ende zuneigt und ich vorhabe, noch ganz viele weitere Jahre mit dir zu verbringen, würde ich gerne wissen, was du nächstes Jahr alles mit mir erleben möchtest.

Deshalb hat dein super toller Noah dir einen kleinen Wunschzettel vorbereitet, auf dem du fünf Dinge aufschreiben darfst, die du 2027 gerne mit mir machen würdest.

Egal ob es ein gemeinsamer Ausflug, ein besonderes Date oder einfach etwas Kleines ist, das du schon immer mit mir machen wolltest.

Ich werde mein Bestes geben, dir jeden dieser fünf Wünsche zu erfüllen.

Ich freue mich unglaublich auf unser erstes gemeinsames Neujahr und auf all die schönen Erinnerungen, die wir nächstes Jahr sammeln werden.

Ich liebe dich über alles, mein Engel.`;
const dialog=document.createElement('dialog');dialog.id='wishes-dialog';dialog.setAttribute('aria-labelledby','ws-title');
dialog.innerHTML=`<div class="ws-room"><button class="ws-close" aria-label="Zurück zum Adventskalender">×</button><div class="ws-stars" aria-hidden="true">✦ · ✧ · ✦ · ✧ · ✦</div><header><span>9. Dezember · Für unsere gemeinsame Zukunft</span><h2 id="ws-title">Fünf Wünsche.<br>Ein Jahr voller Wir.</h2><p>Ein kleiner Wunschzettel für all das, was noch vor uns liegt.</p></header><div class="ws-keepsake" aria-hidden="true"><i class="ws-candle"></i><div class="ws-book"><span>Unsere Geschichte</span><strong>2027</strong><small>Die schönsten Seiten schreiben wir zusammen.</small></div><i class="ws-candle ws-short"></i></div><button class="ws-open">Deinen Wunschzettel öffnen</button><article class="ws-paper" hidden><div class="ws-letter"></div><div class="ws-divider" aria-hidden="true">♥</div><h3>Das möchte ich 2027 mit dir erleben</h3><p class="ws-hint">Große Abenteuer oder kleine Glücksmomente — hier ist Platz für deine fünf Wünsche.</p><form class="ws-form">${Array.from({length:5},(_,i)=>`<label class="ws-wish"><span><b>0${i+1}</b> Mein ${['erster','zweiter','dritter','vierter','fünfter'][i]} Wunsch</span><textarea name="wish${i+1}" aria-label="Wunsch ${i+1}" rows="3" maxlength="600" required placeholder="Das würde ich gerne mit dir erleben …"></textarea></label>`).join('')}<p class="ws-save" role="status" aria-live="polite"></p><p class="ws-hint">Dein Entwurf bleibt in diesem Browser gespeichert. Beim Absenden bekommt Noah deine fünf Wünsche. Danach bleibt dein Wunschzettel hier zum Wiederlesen.</p><button class="ws-submit" type="submit">Meine fünf Wünsche an Noah schicken</button></form><section class="ws-saved" hidden><span class="ws-kicker">Für dich aufbewahrt</span><h3>Unsere Wünsche für 2027</h3><p>Fünf kleine Anfänge für ganz viele gemeinsame Erinnerungen.</p><ol class="ws-wishes"></ol><p class="ws-mail" role="status"></p><p class="ws-signature">Auf ein wunderschönes Jahr mit dir, mein Engel.</p></section><button class="ws-back" type="button">Zurück zum Adventskalender</button></article><p class="ws-error" role="alert"></p></div>`;
document.body.append(dialog);const $=s=>dialog.querySelector(s);$('.ws-letter').textContent=letter;
let origin,busy=false,saveSequence=0;
const values=()=>Array.from(dialog.querySelectorAll('textarea'),el=>el.value);
const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
function report(e){$('.ws-error').textContent=e.message||'Speichern ist gerade nicht möglich. Bitte versuche es erneut.';}
function receipt(s){$('.ws-open').hidden=true;$('.ws-paper').hidden=false;$('.ws-form').hidden=true;$('.ws-saved').hidden=false;$('.ws-wishes').replaceChildren(...s.wishes.map(t=>{const li=document.createElement('li');li.textContent=t;return li;}));mailStatus();}
function mailStatus(){const status=api.wishMailStatus();$('.ws-mail').textContent=status==='accepted'?'Deine Wünsche wurden an Formspree übergeben.':status==='suppressed'?'Deine Wünsche sind gespeichert. Im Adminmodus wird keine E-Mail verschickt.':status==='failed'||status==='uncertain'?'Deine Wünsche sind gespeichert. Bitte prüfe den Versandhinweis im Adventskalender.':'Deine Wünsche sind gespeichert und warten auf die Übermittlung.';}
function reveal(){if(!$('.ws-paper').hidden)return;$('.ws-open').hidden=true;$('.ws-paper').hidden=false;$('.ws-paper').classList.add('ws-unfold');$('.ws-paper').scrollIntoView({behavior:motion()?'smooth':'instant',block:'start'});}
$('.ws-open').onclick=reveal;
$('.ws-form').addEventListener('input',async()=>{const sequence=++saveSequence;$('.ws-save').textContent='Wird gespeichert …';try{await api.saveWishDraft(values());if(sequence===saveSequence){$('.ws-save').textContent='Entwurf gespeichert.';$('.ws-error').textContent='';}}catch(e){if(sequence===saveSequence){$('.ws-save').textContent='Entwurf noch nicht gespeichert.';report(e);}}});
$('.ws-form').onsubmit=async e=>{e.preventDefault();if(busy)return;busy=true;$('.ws-submit').disabled=true;$('.ws-error').textContent='';try{const s=await api.confirmWishes(values());receipt(s);$('.ws-saved').scrollIntoView({behavior:motion()?'smooth':'instant',block:'start'});if(motion())for(let i=0;i<20;i++){const el=document.createElement('i');el.className='ws-heart';el.textContent=i%3?'✦':'♥';el.setAttribute('aria-hidden','true');el.style.left=(15+Math.random()*70)+'%';dialog.append(el);const a=el.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:`translate(${(Math.random()-.5)*140}px,-280px) rotate(25deg)`}],{duration:1600+Math.random()*1000});a.onfinish=()=>el.remove();}}catch(e){report(e);}finally{busy=false;$('.ws-submit').disabled=false;}};
$('.ws-close').onclick=()=>dialog.close();$('.ws-back').onclick=()=>dialog.close();dialog.addEventListener('close',()=>origin?.focus({preventScroll:true}));
window.addEventListener('storage',e=>{if(e.key==='christmas-time-live-progress-2026-v1'&&dialog.open){try{const s=api.wishState();if(s.confirmedAt)receipt(s);}catch(e){report(e);}}});
setInterval(()=>{if(dialog.open&&!$('.ws-saved').hidden)try{mailStatus();}catch{}},2000);
function show(button){if(dialog.open)return;origin=button;$('.ws-error').textContent='';$('.ws-open').hidden=false;$('.ws-paper').hidden=true;$('.ws-form').hidden=false;$('.ws-saved').hidden=true;$('.ws-paper').classList.remove('ws-unfold');try{const s=api.wishState();dialog.querySelectorAll('textarea').forEach((el,i)=>el.value=s.wishes[i]||'');if(s.confirmedAt)receipt(s);}catch(e){report(e);}dialog.showModal();dialog.scrollTop=0;if(motion()){const r=button.getBoundingClientRect();dialog.animate([{opacity:0,transform:'scale(.06)',transformOrigin:`${r.x+r.width/2}px ${r.y+r.height/2}px`},{opacity:1,transform:'scale(1)',transformOrigin:`${r.x+r.width/2}px ${r.y+r.height/2}px`}],{duration:1400,easing:'cubic-bezier(.2,.7,.2,1)'});}$('.ws-close').focus({preventScroll:true});}
window.ChristmasWishes={show};
})();
