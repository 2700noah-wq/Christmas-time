/* Door six: a little ice date. Notifications stay with the calendar. */
(() => {
'use strict';
const text="Meine liebe Polonesische Prinzessin,\n\nda ich unglaublich gerne Zeit mit dir verbringe und noch ganz viele schöne Erinnerungen mit dir sammeln möchte, würde ich dich gerne zu einem Eislauf-Date einladen (ich zahle alles).\n\nIch weiß zwar nicht, wie gut wir uns beide auf dem Eis anstellen werden, aber im schlimmsten Fall haben wir wenigstens einen guten Grund, uns die ganze Zeit festzuhalten.\n\nIch freue mich schon darauf, mit dir einen schönen Tag zu verbringen, dich ganz oft zum Lachen zu bringen und dich danach mit einer warmen Schokolade aufzuwärmen.\n\nIch liebe dich über alles, mein Engel.";
const KEY='christmas-time-live-ice-letter-2026-v1';
const d=document.createElement('dialog');d.id='ice-date';d.setAttribute('aria-labelledby','ice-title');
const penguin=(x,color,flip)=>`<g transform="translate(${x} 122)"><g class="ice-penguin" style="--tilt:${flip?-7:7}deg"><ellipse cx="0" cy="8" rx="32" ry="48" fill="#263e46"/><ellipse cx="0" cy="20" rx="24" ry="31" fill="#f3efdf"/><ellipse cx="-11" cy="-13" rx="12" ry="14" fill="#fff5df"/><ellipse cx="11" cy="-13" rx="12" ry="14" fill="#fff5df"/><circle cx="-9" cy="-13" r="3" fill="#263e46"/><circle cx="9" cy="-13" r="3" fill="#263e46"/><path d="M-7-4L0 4 7-4Z" fill="#e5a450"/><path d="M-27 4Q0 15 27 4" stroke="${color}" stroke-width="12" fill="none"/><path d="M19 8L25 35" stroke="${color}" stroke-width="10"/><path d="M-27 10L-45 26M27 10L45 26" stroke="#263e46" stroke-width="10" stroke-linecap="round"/><path d="M-19 53H-4M7 53H22" stroke="#d7a464" stroke-width="9" stroke-linecap="round"/><path d="M-24 62H-2Q4 62 4 56M4 62H26Q32 62 32 56" stroke="#bce3e6" stroke-width="3" fill="none"/><path d="M-30-30Q0-72 30-30Z" fill="${color}"/><path d="M-31-30H31" stroke="#f4ead5" stroke-width="9" stroke-linecap="round"/><circle cx="0" cy="-58" r="7" fill="#fff0d6"/></g></g>`;
d.innerHTML=`<div class="ice-shell"><button class="ice-close" type="button" aria-label="Zurück zum Adventskalender">×</button><p class="ice-kicker">6. DEZEMBER · EIN DATE MIT DIR</p><h2 id="ice-title">Auf dünnem Eis.<br><em>In besten Händen.</em></h2><p class="ice-subtitle">Eleganz: optional. Händchenhalten: unbedingt.</p><div class="ice-picture" aria-hidden="true"><svg viewBox="0 0 480 235"><defs><radialGradient id="ice-surface"><stop stop-color="#b9dddc"/><stop offset="1" stop-color="#577f87"/></radialGradient></defs><g fill="#e8ddb4"><circle cx="55" cy="35" r="2"/><circle cx="410" cy="55" r="2"/><circle cx="109" cy="14" r="2"/><circle cx="345" cy="20" r="2"/><path d="M240 7L243 17 253 20 243 23 240 33 237 23 227 20 237 17Z"/></g><g fill="#254c49"><path d="M35 42L7 120H63ZM445 45L415 128H475ZM81 67L58 132H104Z"/></g><g stroke="#cde4dd" stroke-width="3" fill="none"><path d="M19 89L35 48 52 89M429 92L445 51 462 92"/></g><ellipse cx="240" cy="191" rx="215" ry="36" fill="url(#ice-surface)"/><ellipse cx="240" cy="196" rx="139" ry="14" fill="none" stroke="#e1f4eb" opacity=".4"/><g class="ice-couple">${penguin(194,'#a94b60',false)}${penguin(284,'#c29b55',true)}</g><path class="ice-heart" d="M240 83C215 63 221 48 233 51L240 59 247 51C259 48 265 63 240 83" fill="#e49a9f"/></svg></div><p class="ice-caption">Falls einer wackelt, halten wir uns eben beide fest.</p><button id="ice-open" type="button">Unsere Einladung aufs Eis holen</button><article id="ice-letter" hidden tabindex="-1"><div class="ice-ticket-label"><span>FÜR ZWEI · MIT GANZ VIEL LIEBE</span><span>06 / 12</span></div><h3>Ein Eislauf-Date mit dir</h3><div id="ice-message"></div><div class="ice-cocoa" aria-hidden="true"><span>♡</span></div><p class="ice-postscript">Unser Plan: Eis unter den Füßen. Warme Schokolade danach.</p><button id="ice-back" type="button">Zurück zum Adventskalender</button></article></div>`;
document.body.append(d);
const $=s=>d.querySelector(s);$('#ice-message').textContent=text;
let origin,animation;
function hasRead(){try{return localStorage.getItem(KEY)==='read';}catch{return false;}}
function reveal(animate){
 $('#ice-letter').hidden=false;$('#ice-open').hidden=true;
 try{localStorage.setItem(KEY,'read');}catch{/* The invitation remains readable without storage. */}
 animation?.cancel();
 if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&$('#ice-letter').animate){
  animation=$('#ice-letter').animate([{opacity:0,transform:'translateY(45px) rotate(-3deg)'},{opacity:1,transform:'translateY(0) rotate(0)'}],{duration:1100,easing:'cubic-bezier(.2,.7,.2,1)'});
 }
 $('#ice-letter').focus({preventScroll:true});$('#ice-letter').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
}
function show(button){
 if(d.open)return;origin=button;animation?.cancel();const read=hasRead();
 $('#ice-letter').hidden=!read;$('#ice-open').hidden=read;
 d.showModal();d.scrollTop=0;$('.ice-close').focus({preventScroll:true});
}
$('#ice-open').onclick=()=>reveal(true);
$('.ice-close').onclick=()=>d.close();
$('#ice-back').onclick=()=>d.close();
d.addEventListener('close',()=>{animation?.cancel();origin?.focus({preventScroll:true});});
window.ChristmasIceDate={show};
})();
