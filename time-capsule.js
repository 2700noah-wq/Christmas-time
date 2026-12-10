(() => {
'use strict';
const api=window.ChristmasCalendar;
const dialog=document.createElement('dialog');dialog.id='time-capsule-dialog';dialog.setAttribute('aria-labelledby','tc-title');
dialog.innerHTML=`<div class="tc-room"><button class="tc-close" aria-label="Zurück zum Adventskalender">×</button><div class="tc-lights" aria-hidden="true">✦ · ✧ · ✦ · ✧ · ✦</div><header><span>10. Dezember · Eine Erinnerung für morgen</span><h2 id="tc-title">Für unser zukünftiges Wir.</h2><p>Ein kleiner Moment von heute, aufbewahrt für ein ganzes Jahr.</p></header><div class="tc-scene" aria-hidden="true"><i class="tc-candle"></i><div class="tc-capsule"><div class="tc-lid"></div><span>UNSERE ZEITKAPSEL</span><strong>2026 — 2027</strong><i class="tc-seal">♥</i></div><i class="tc-candle tc-short"></i></div><section class="tc-paper"><form class="tc-form"><h3>Ein Brief an uns in der Zukunft</h3><p>Was möchtest du unserem zukünftigen Wir erzählen? Von deinen Gedanken, unseren schönsten Erinnerungen oder dem, worauf du dich mit mir freust.</p><label for="tc-letter">Dein Brief</label><textarea id="tc-letter" rows="12" maxlength="15000" required placeholder="Liebes zukünftiges Wir, …"></textarea><p class="tc-save" role="status"></p><div class="tc-notice"><strong>Noah bekommt eine Kopie per E-Mail.</strong><p>Beim Versiegeln wird dein vollständiger Brief zusammen mit Datum und Uhrzeit über Formspree an Noah geschickt. Er bleibt zusätzlich in diesem Browser gespeichert.</p><p>Danach kannst du ihn hier erst am <strong>10. Dezember 2027 um 00:00 Uhr (Wien)</strong> wieder öffnen und nicht mehr bearbeiten. Wenn du die Website-Daten löschst oder das Gerät wechselst, ist die lokale Kapsel dort nicht mehr vorhanden. Noahs E-Mail-Kopie bleibt als Sicherung.</p></div><button class="tc-submit" type="submit">Brief mit einem Herz versiegeln</button></form><section class="tc-locked" hidden><span class="tc-kicker">Mit Liebe versiegelt</span><h3>Bis zu unserem Wiedersehen.</h3><p>Deine Worte ruhen jetzt in unserer goldenen Zeitkapsel.</p><p class="tc-countdown" role="timer"></p><p>Wir öffnen sie am 10. Dezember 2027.</p><button class="tc-reopen" type="button" disabled>Zeitkapsel ist noch verschlossen</button></section><section class="tc-reading" hidden><span class="tc-kicker">Ein Gruß aus unserer Vergangenheit</span><h3>Für uns. Ein Jahr später.</h3><div class="tc-letter-text"></div></section><p class="tc-mail" role="status" aria-live="polite"></p><button class="tc-retry" type="button" hidden>Versandhinweis im Kalender anzeigen</button><p class="tc-error" role="alert"></p><button class="tc-back" type="button">Zurück zum Adventskalender</button></section></div>`;
document.body.append(dialog);
const $=s=>dialog.querySelector(s);let origin,busy=false,sequence=0,reading=false;
const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
function report(e){$('.tc-error').textContent=e.message||'Speichern ist gerade nicht möglich. Bitte versuche es erneut.';}
function refresh(){
 const s=api.capsuleState();
 if(!s.sealedAt){$('.tc-form').hidden=false;$('.tc-locked').hidden=true;$('.tc-reading').hidden=true;$('.tc-mail').textContent=api.isAdmin()?'Adminmodus: Es wird keine E-Mail verschickt.':'';return;}
 $('.tc-form').hidden=true;$('#tc-letter').value='';$('.tc-save').textContent='';
 dialog.classList.add('tc-is-sealed');
 $('.tc-locked').hidden=reading&&s.unlocked;$('.tc-reading').hidden=!(reading&&s.unlocked);
 $('.tc-letter-text').textContent=reading&&s.unlocked?s.letter:'';
 $('.tc-reopen').disabled=!s.unlocked;$('.tc-reopen').textContent=s.unlocked?'Zeitkapsel öffnen':'Zeitkapsel ist noch verschlossen';
 const seconds=Math.max(0,Math.ceil((s.unlockAt-Date.now())/1000));
 $('.tc-countdown').textContent=s.unlocked?'Unser Moment ist da.':`${Math.floor(seconds/86400)} Tage · ${Math.floor(seconds%86400/3600)} Std. · ${Math.floor(seconds%3600/60)} Min. · ${seconds%60} Sek.`;
 $('.tc-mail').textContent=s.mailStatus==='accepted'?'Dein vollständiger Brief wurde an Formspree übergeben.':s.mailStatus==='suppressed'?'Adminmodus: Der Brief ist lokal gespeichert. Es wurde keine E-Mail verschickt.':['failed','uncertain'].includes(s.mailStatus)?'Dein Brief ist sicher in diesem Browser gespeichert. Die E-Mail-Übermittlung ist fehlgeschlagen oder noch unbestätigt. Bitte prüfe den Versandhinweis im Kalender.':'Dein Brief ist lokal versiegelt. Die vollständige E-Mail-Kopie wartet auf Übermittlung'+(!navigator.onLine?' – du bist offline.':'.');
 $('.tc-retry').hidden=!['failed','uncertain'].includes(s.mailStatus)||api.isAdmin();
}
$('.tc-form').addEventListener('input',async()=>{const current=++sequence;try{await api.saveCapsuleDraft($('#tc-letter').value);if(current===sequence)$('.tc-save').textContent='Entwurf gespeichert.';}catch(e){if(current===sequence){$('.tc-save').textContent='Entwurf noch nicht gespeichert.';report(e);}}});
$('.tc-form').onsubmit=async e=>{
 e.preventDefault();if(busy)return;busy=true;$('.tc-submit').disabled=true;$('.tc-error').textContent='';
 try{await api.sealCapsule($('#tc-letter').value);reading=false;refresh();$('.tc-scene').scrollIntoView({behavior:motion()?'smooth':'instant',block:'center'});if(motion()){
 $('.tc-seal').animate([{opacity:0,transform:'translateY(-90px) scale(1.7)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:1400,easing:'cubic-bezier(.2,.7,.2,1)'});
 $('.tc-lid').animate([{transform:'translateY(-30px)'},{transform:'translateY(0)'}],{duration:900,easing:'ease-in-out'});
 }}catch(e){report(e);}finally{busy=false;$('.tc-submit').disabled=false;}
};
$('.tc-reopen').onclick=()=>{try{if(!api.capsuleState().unlocked)return;reading=true;refresh();$('.tc-reading').scrollIntoView({behavior:motion()?'smooth':'instant',block:'start'});}catch(e){report(e);}};
for(const name of ['.tc-close','.tc-back','.tc-retry'])$(name).onclick=()=>dialog.close();
dialog.addEventListener('close',()=>origin?.focus({preventScroll:true}));
window.addEventListener('storage',e=>{if(e.key==='christmas-time-live-progress-2026-v1'&&dialog.open)try{refresh();}catch(e){report(e);}});
setInterval(()=>{if(dialog.open)try{refresh();}catch(e){report(e);}},1000);
function show(button){if(dialog.open)return;origin=button;reading=false;$('.tc-error').textContent='';try{const s=api.capsuleState();$('#tc-letter').value=s.sealedAt?'':s.letter;refresh();}catch(e){report(e);}dialog.showModal();dialog.scrollTop=0;if(motion()){const r=button.getBoundingClientRect();dialog.animate([{opacity:0,transform:'scale(.06)',transformOrigin:`${r.x+r.width/2}px ${r.y+r.height/2}px`},{opacity:1,transform:'scale(1)',transformOrigin:`${r.x+r.width/2}px ${r.y+r.height/2}px`}],{duration:1400,easing:'cubic-bezier(.2,.7,.2,1)'});}$('.tc-close').focus({preventScroll:true});}
window.ChristmasCapsule={show};
})();
