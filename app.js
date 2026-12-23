const $=s=>document.querySelector(s);let stage=0,opening=false,backTimer;
const tree=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-13 0H13V55H-13" fill="#73503a"/><path d="M0-340L-62-215H-40L-105-105H-76L-149 35Q0 78 149 35L76-105H105L40-215H62Z" fill="#234f3b"/><path d="M0-340L-62-215H-40L-105-105H-76L-149 35Q-54 5 0-340" fill="#173d30"/><path d="M-47-211Q0-173 50-211M-87-107Q0-54 89-107M-126 10Q0 64 127 10" fill="none" stroke="#c9a96a" stroke-width="3"/>${Array.from({length:27},(_,i)=>{let yy=-240+(i/26)*270;let xx=Math.sin(i*8.3)*(yy+350)*.37;return `<circle class="bulb" cx="${xx}" cy="${yy}" r="${i%3===0?5:3}" fill="${i%3===0?'#a64b42':'#ffe1a0'}" style="animation-delay:${i*.17}s"/>`}).join('')}<path d="M0-368L7-349 28-349 11-337 17-317 0-330-17-317-11-337-28-349-7-349Z" fill="#e7c47c"/></g>`;
$('#forest').innerHTML=[[-5,1.25],[7,.8],[75,.9],[87,1.3]].map(([left,scale])=>`<svg class="pine" style="left:${left}%;transform:scale(${scale});transform-origin:bottom" viewBox="0 0 340 500">${tree(170,410,1.05)}</svg>`).join('');
$('#room-art').innerHTML=`<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-label="Gemütliches Wohnzimmer mit Adventskalender an der Wand, brennendem Ofen, Weihnachtsbaum und Blick auf einen verschneiten Garten" role="img"><defs><linearGradient id="wall" x2="0" y2="1"><stop stop-color="#2b382e"/><stop offset="1" stop-color="#5d4d36"/></linearGradient><radialGradient id="warm"><stop stop-color="#eea44e" stop-opacity=".38"/><stop offset="1" stop-color="#e9a753" stop-opacity="0"/></radialGradient><linearGradient id="night" x2="0" y2="1"><stop stop-color="#102a32"/><stop offset="1" stop-color="#58767b"/></linearGradient><linearGradient id="floor" x2="0" y2="1"><stop stop-color="#715239"/><stop offset="1" stop-color="#33291f"/></linearGradient><radialGradient id="firelight"><stop stop-color="#ffb74b" stop-opacity=".5"/><stop offset="1" stop-color="#ffb74b" stop-opacity="0"/></radialGradient></defs><path fill="url(#wall)" d="M0 0H1440V720H0Z"/><g stroke="#c1a775" opacity=".09">${Array.from({length:18},(_,i)=>`<path d="M${i*85} 0V720"/>`).join('')}</g><path d="M0 716H1440V900H0Z" fill="url(#floor)"/><g stroke="#1d2019" opacity=".5"><path d="M0 785H1440M0 873H1440"/>${Array.from({length:13},(_,i)=>`<path d="M${i*120} 720L${(i-6)*250+720} 900"/>`).join('')}</g><path d="M0 710H1440" stroke="#a17c4a" stroke-width="15"/><ellipse cx="738" cy="836" rx="475" ry="68" fill="#665640"/><ellipse cx="738" cy="836" rx="440" ry="56" fill="none" stroke="#b49664" stroke-width="2" opacity=".4"/><g id="wall-advent-calendar"><title>Adventskalender mit 24 Türchen an der Wohnzimmerwand</title><path d="M62 306L118 265 174 306" fill="none" stroke="#c9a96a" stroke-width="3"/><circle cx="118" cy="265" r="4" fill="#d4b47a"/><rect x="44" y="308" width="154" height="232" rx="6" fill="#141c17" opacity=".35"/><rect x="40" y="302" width="154" height="232" rx="6" fill="#765139" stroke="#c9a96a" stroke-width="3"/><rect x="47" y="309" width="140" height="218" rx="3" fill="#263f33"/><text x="117" y="331" text-anchor="middle" font-family="Georgia,serif" font-size="17" fill="#f3dfac">Adventszauber</text><g class="wall-calendar-door"><rect x="54" y="343" width="28" height="26" rx="3" fill="#994743" stroke="#ead6a3" stroke-opacity=".45"/><text x="68" y="361" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#fff0cf">1</text></g><g class="wall-calendar-door"><rect x="87" y="343" width="28" height="26" rx="3" fill="#d4b47a" stroke="#ead6a3" stroke-opacity=".45"/><text x="101" y="361" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#493825">2</text></g><g class="wall-calendar-door"><rect x="120" y="343" width="28" height="26" rx="3" fill="#426451" stroke="#ead6a3" stroke-opacity=".45"/><text x="134" y="361" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#fff0cf">3</text></g><g class="wall-calendar-door"><rect x="153" y="343" width="28" height="26" rx="3" fill="#994743" stroke="#ead6a3" stroke-opacity=".45"/><text x="167" y="361" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#fff0cf">4</text></g><g class="wall-calendar-door"><rect x="54" y="374" width="28" height="26" rx="3" fill="#d4b47a" stroke="#ead6a3" stroke-opacity=".45"/><text x="68" y="392" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#493825">5</text></g><g class="wall-calendar-door"><rect x="87" y="374" width="28" height="26" rx="3" fill="#426451" stroke="#ead6a3" stroke-opacity=".45"/><text x="101" y="392" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#fff0cf">6</text></g><g class="wall-calendar-door"><rect x="120" y="374" width="28" height="26" rx="3" fill="#994743" stroke="#ead6a3" stroke-opacity=".45"/><text x="134" y="392" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#fff0cf">7</text></g><g class="wall-calendar-door"><rect x="153" y="374" width="28" height="26" rx="3" fill="#d4b47a" stroke="#ead6a3" stroke-opacity=".45"/><text x="167" y="392" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#493825">8</text></g><g class="wall-calendar-door"><rect x="54" y="405" width="28" height="26" rx="3" fill="#426451" stroke="#ead6a3" stroke-opacity=".45"/><text x="68" y="423" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#fff0cf">9</text></g><g class="wall-calendar-door"><rect x="87" y="405" width="28" height="26" rx="3" fill="#994743" stroke="#ead6a3" stroke-opacity=".45"/><text x="101" y="423" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#fff0cf">10</text></g><g class="wall-calendar-door"><rect x="120" y="405" width="28" height="26" rx="3" fill="#d4b47a" stroke="#ead6a3" stroke-opacity=".45"/><text x="134" y="423" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#493825">11</text></g><g class="wall-calendar-door"><rect x="153" y="405" width="28" height="26" rx="3" fill="#426451" stroke="#ead6a3" stroke-opacity=".45"/><text x="167" y="423" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#fff0cf">12</text></g><g class="wall-calendar-door"><rect x="54" y="436" width="28" height="26" rx="3" fill="#994743" stroke="#ead6a3" stroke-opacity=".45"/><text x="68" y="454" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#fff0cf">13</text></g><g class="wall-calendar-door"><rect x="87" y="436" width="28" height="26" rx="3" fill="#d4b47a" stroke="#ead6a3" stroke-opacity=".45"/><text x="101" y="454" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#493825">14</text></g><g class="wall-calendar-door"><rect x="120" y="436" width="28" height="26" rx="3" fill="#426451" stroke="#ead6a3" stroke-opacity=".45"/><text x="134" y="454" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#fff0cf">15</text></g><g class="wall-calendar-door"><rect x="153" y="436" width="28" height="26" rx="3" fill="#994743" stroke="#ead6a3" stroke-opacity=".45"/><text x="167" y="454" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#fff0cf">16</text></g><g class="wall-calendar-door"><rect x="54" y="467" width="28" height="26" rx="3" fill="#d4b47a" stroke="#ead6a3" stroke-opacity=".45"/><text x="68" y="485" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#493825">17</text></g><g class="wall-calendar-door"><rect x="87" y="467" width="28" height="26" rx="3" fill="#426451" stroke="#ead6a3" stroke-opacity=".45"/><text x="101" y="485" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#fff0cf">18</text></g><g class="wall-calendar-door"><rect x="120" y="467" width="28" height="26" rx="3" fill="#994743" stroke="#ead6a3" stroke-opacity=".45"/><text x="134" y="485" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#fff0cf">19</text></g><g class="wall-calendar-door"><rect x="153" y="467" width="28" height="26" rx="3" fill="#d4b47a" stroke="#ead6a3" stroke-opacity=".45"/><text x="167" y="485" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#493825">20</text></g><g class="wall-calendar-door"><rect x="54" y="498" width="28" height="26" rx="3" fill="#426451" stroke="#ead6a3" stroke-opacity=".45"/><text x="68" y="516" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#fff0cf">21</text></g><g class="wall-calendar-door"><rect x="87" y="498" width="28" height="26" rx="3" fill="#994743" stroke="#ead6a3" stroke-opacity=".45"/><text x="101" y="516" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#fff0cf">22</text></g><g class="wall-calendar-door"><rect x="120" y="498" width="28" height="26" rx="3" fill="#d4b47a" stroke="#ead6a3" stroke-opacity=".45"/><text x="134" y="516" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#493825">23</text></g><g class="wall-calendar-door"><rect x="153" y="498" width="28" height="26" rx="3" fill="#426451" stroke="#ead6a3" stroke-opacity=".45"/><text x="167" y="516" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#fff0cf">24</text></g></g><rect x="620" y="260" width="258" height="320" fill="#a18b64"/><rect x="632" y="272" width="234" height="296" fill="url(#night)"/><circle cx="814" cy="312" r="24" fill="#d9dfd0"/><path d="M632 498Q725 465 866 494V568H632Z" fill="#c2d2ce"/><path d="M632 536Q755 498 866 531V568H632Z" fill="#e1e6d8"/><g fill="#e6ece2"><circle cx="783" cy="515" r="24"/><circle cx="783" cy="479" r="17"/></g><path d="M765 467H802M773 467V448H794V467" stroke="#233635" stroke-width="5"/><circle cx="778" cy="477" r="2"/><circle cx="789" cy="477" r="2"/><path d="M782 482L801 485 782 487" fill="#b57641"/><path d="M767 495H798" stroke="#9b4441" stroke-width="7"/><path d="M760 514L740 500M805 515L824 500" stroke="#65513e" stroke-width="3"/>${Array.from({length:40},(_,i)=>`<circle cx="${638+(i*67)%222}" cy="${284+(i*43)%260}" r="${i%3+1}" fill="#fff" opacity=".65"/>`).join('')}<path d="M749 270V571M631 411H869" stroke="#9c8764" stroke-width="10"/><path d="M606 253H893" stroke="#c1a273" stroke-width="12"/><path d="M610 264Q644 378 605 585L566 596V263M890 264Q856 378 898 585L933 596V263" fill="#763e37"/><path d="M608 570H890" stroke="#c4ab7c" stroke-width="13"/><rect x="223" y="418" width="270" height="302" rx="5" fill="#6a5b47"/><path d="M245 447H470V700H245Z" fill="#3a3027"/><rect x="278" y="476" width="158" height="224" rx="12" fill="#1c2522"/><path d="M341 475V301H376V475" fill="#202825"/><rect x="292" y="500" width="130" height="152" rx="35" fill="#100f0c"/><ellipse cx="350" cy="631" rx="190" ry="190" fill="url(#firelight)"/><path class="fire" d="M304 637Q289 605 326 566Q313 604 346 543Q384 583 377 607Q399 581 407 612Q420 653 358 650Z" fill="#da7138"/><path class="fire" d="M324 638Q313 616 348 585Q344 612 369 600Q390 641 363 646Z" fill="#ffcc68"/><path d="M306 646L395 633M313 632L389 650" stroke="#67442d" stroke-width="10"/><path d="M293 700V722M421 700V722" stroke="#18201d" stroke-width="10"/><rect x="202" y="405" width="308" height="21" rx="3" fill="#a38459"/><path d="M207 404Q350 453 508 404" stroke="#284a34" stroke-width="20" fill="none"/><path d="M270 425V475Q272 490 291 484L305 469 286 457V427M410 425V475Q412 490 431 484L445 469 426 457V427" fill="#9a4842"/><path d="M270 428H288M410 428H428" stroke="#e7d3aa" stroke-width="9"/><rect x="237" y="365" width="12" height="39" fill="#dac29a"/><ellipse cx="243" cy="358" rx="4" ry="9" fill="#ffd583"/><path d="M70 120Q360 202 640 153T1190 155 1435 130" stroke="#152a20" stroke-width="15" fill="none"/>${Array.from({length:30},(_,i)=>`<circle class="bulb" cx="${75+i*46}" cy="${140+Math.sin(i*.3)*28}" r="4" fill="#f9d990" style="animation-delay:${i*.2}s"/>`).join('')}<ellipse cx="1100" cy="495" rx="315" ry="320" fill="url(#warm)"/>${tree(1090,681,1.15)}<path d="M0 645Q20 594 95 618L190 663V814H0Z" fill="#7b5744"/><path d="M0 666Q89 636 170 692V775H0Z" fill="#916c50"/><path d="M32 645L86 614 137 662 88 695Z" fill="#c4aa7c"/><path d="M1334 620H1440V817H1309V660Z" fill="#6f5140"/><ellipse cx="594" cy="759" rx="80" ry="20" fill="#916e45"/><path d="M538 760L527 831M650 760L663 831" stroke="#4a3423" stroke-width="10"/><path d="M579 738H600V752H579Z" fill="#d3bf97"/><ellipse cx="590" cy="738" rx="11" ry="3" fill="#57402e"/></svg>`;
const canvas=$('#snow'),ctx=canvas.getContext('2d');let flakes=[];const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;function resize(){canvas.width=innerWidth;canvas.height=innerHeight;flakes=Array.from({length:85},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2+0.6,v:Math.random()*.7+.3}));}resize();addEventListener('resize',resize);function snow(){ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#e8eee1';flakes.forEach(f=>{ctx.globalAlpha=.25+f.r*.15;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fill();if(!reduced){f.y+=f.v;f.x+=Math.sin(f.y/90)*.2;if(f.y>canvas.height){f.y=-5;f.x=Math.random()*canvas.width}}});if(!$('#winter').hidden)requestAnimationFrame(snow)}snow();
let music19Focus=false;let audio,musicOn=false,musicTimer,master;const notes={C:261.63,D:293.66,E:329.63,F:349.23,G:392,A:440,B:493.88,c:523.25};const melody=[['G',1.5],['A',.5],['G',1],['E',3],['G',1.5],['A',.5],['G',1],['E',3],['D',2],['D',1],['B',3],['C',2],['C',1],['G',3],['A',2],['A',1],['C',1.5],['B',.5],['A',1],['G',1.5],['A',.5],['G',1],['E',3],['A',2],['A',1],['C',1.5],['B',.5],['A',1],['G',1.5],['A',.5],['G',1],['E',3],['D',2],['D',1],['F',1.5],['D',.5],['B',1],['C',3],['E',3],['C',1],['G',1],['E',1],['G',1.5],['F',.5],['D',1],['C',5]];let noteIndex=0;
function playNote(){if(!musicOn||music19Focus)return;let [n,d]=melody[noteIndex++%melody.length];let now=audio.currentTime;[1,2].forEach((harm,i)=>{let osc=audio.createOscillator(),gain=audio.createGain();osc.type='sine';osc.frequency.value=notes[n]*harm;gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(i?.018:.13,now+.035);gain.gain.exponentialRampToValueAtTime(.0001,now+d*.68+1);osc.connect(gain).connect(master);osc.start(now);osc.stop(now+d*.68+1.1)});musicTimer=setTimeout(playNote,d*720)}
async function setMusic(on){try{if(!audio){audio=new(window.AudioContext||window.webkitAudioContext)();master=audio.createGain();master.gain.value=.45;master.connect(audio.destination)}await audio.resume();musicOn=on;clearTimeout(musicTimer);master.gain.setTargetAtTime(on&&!music19Focus?.45:0,audio.currentTime,.15);$('#sound span').textContent=on?'Musik an':'Musik aus';$('#sound').setAttribute('aria-pressed',on);$('#sound').setAttribute('aria-label',on?'Musik ausschalten':'Musik einschalten');if(on)playNote()}catch{$('#sound span').textContent='Musik nicht verfügbar'}}
window.ChristmasMusic19={isOn:()=>musicOn,set:setMusic,focus(active){music19Focus=active;clearTimeout(musicTimer);if(audio&&master)master.gain.setTargetAtTime(musicOn&&!active?.45:0,audio.currentTime,.12);if(!active&&musicOn)playNote();}};
$('#sound').onclick=()=>setMusic(!musicOn);$('#envelope').onclick=()=>{setMusic(true);$('#winter').classList.add('transition-out');setTimeout(()=>{$('#winter').hidden=true;$('#room').hidden=false;$('#gift1').focus()},1000)};
const texts=[{title:'Mein lieber Engel,',paras:['ich würde dich gerne richtig zu Weihnachten am 25.12.2026 einladen, um mit mir und meiner Familie zu feiern.','Da ich nie wirklich weiß, wie ich eine Einladung am besten gestalte, mache ich es so, wie ich es am besten kann: mit einer kleinen Website für dich.','Ich freue mich schon auf unser erstes Weihnachten und ich hoffe, dass du dich genauso freust wie ich.','Ich liebe dich, mein Herz.']},{title:'Meine Süße,',paras:['du weißt, dass ich dir die Welt schenken würde, wenn du es wollen würdest und ich es könnte. So viel besitze ich aber leider nicht.','Dafür hoffe ich, dass dir der kleine Adventskalender, den ich dir vorbereitet habe, stattdessen genauso viel Freude schenken wird.','Ich bringe dir immer für die kommende Woche deine Geschenke am Samstag, wenn wir uns sehen.','Ich liebe dich wirklich über alles, mein Engel.']}];
$('.calendar-grid').innerHTML=Array.from({length:24},(_,i)=>`<span>${i+1}</span>`).join('');
function openGift(i){if(opening)return;opening=true;const gift=$('#gift'+(i+1));const firstOpen=!gift.classList.contains('opened');gift.classList.add('opened');gift.setAttribute('aria-label',i?'Geschenk für Kai erneut ansehen':'Geschenk für dich erneut ansehen');setTimeout(()=>{stage=Math.max(stage,i+1);$('#salutation').textContent=texts[i].title;$('#message').innerHTML=texts[i].paras.map(p=>`<p>${p}</p>`).join('');$('#globe').hidden=i===1;$('#calendar').hidden=i===0;$('#gift-caption').textContent=i?'24 KLEINE FREUDEN':'EIN WEIHNACHTEN MIT DIR';$('#paper-kicker').textContent=i?'FÜR KAI · VON HERZEN':'25. DEZEMBER 2026';clearTimeout(backTimer);$('#back').hidden=firstOpen;$('#wait-note').hidden=!firstOpen;$('#letter').showModal();$('#letter').scrollTop=0;if(firstOpen)backTimer=setTimeout(()=>{$('#back').hidden=false;$('#wait-note').hidden=true},6000);opening=false},850)}
function closeLetter(){clearTimeout(backTimer);$('#letter').close();if(stage>=1){$('#gift2').disabled=false;$('#gift2 .tag').hidden=false;$('#gift2').setAttribute('aria-label','Geschenk für Kai öffnen');$('#hint').textContent=stage===2?'Zwei kleine Geschenke. Und ganz viel Liebe.':'Da ist noch etwas. Dieses Geschenk ist für Kai.'}}
$('#gift1').onclick=()=>openGift(0);$('#gift2').onclick=()=>openGift(1);$('#back').onclick=closeLetter;$('#letter').addEventListener('cancel',e=>{e.preventDefault();closeLetter()});

const adventDateFormat=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Vienna',year:'numeric',month:'2-digit',day:'2-digit'});
function adventDateKey(now=new Date()){
  const parts=Object.fromEntries(adventDateFormat.formatToParts(now).filter(p=>p.type!=='literal').map(p=>[p.type,p.value]));
  return Number(parts.year)*10000+Number(parts.month)*100+Number(parts.day);
}
function adventDoorAvailable(day,now=new Date()){
  // Live calendar: unlock each door at midnight in Vienna.
  return Number.isInteger(day)&&day>=1&&day<=24&&adventDateKey(now)>=20261200+day;
}


function adventWaitText(day,now=new Date()){
  // All December 2026 unlocks occur at midnight CET (UTC+01:00).
  const remaining=Date.parse('2026-12-'+String(day).padStart(2,'0')+'T00:00:00+01:00')-now.getTime();
  if(remaining<=0)return null;
  let duration;
  if(remaining<60000)duration='weniger als einer Minute';
  else if(remaining<3600000){
    const minutes=Math.ceil(remaining/60000);
    duration=minutes+' '+(minutes===1?'Minute':'Minuten');
  }else{
    const totalHours=Math.ceil(remaining/3600000);
    const days=Math.floor(totalHours/24),hours=totalHours%24;
    const parts=[];
    if(days)parts.push(days+' '+(days===1?'Tag':'Tagen'));
    if(hours)parts.push(hours+' '+(hours===1?'Stunde':'Stunden'));
    duration=parts.join(' und ');
  }
  return 'Türchen erst aufmachbar in '+duration+'.';
}
let adventWaitingDay=null;
function refreshAdventWait(){
  if(adventWaitingDay===null)return;
  const text=adventWaitText(adventWaitingDay);
  $('#advent-status').textContent=text||'Türchen '+adventWaitingDay+' kann jetzt geöffnet werden.';
  if(!text)adventWaitingDay=null;
}

function readAdventOpened(){
  try{return window.ChristmasCalendar?.opened()||[];}
  catch(error){console.error('Kalenderfortschritt konnte nicht gelesen werden.',error);return [];}
}
const adventOpened=new Set(readAdventOpened());
let adventClickBusy=false;
const adventDialog=$('#advent-dialog');
$('#advent-doors').innerHTML=Array.from({length:24},(_,i)=>'<button type="button" class="advent-door" data-day="'+(i+1)+'"><strong>'+(i+1)+'</strong><span></span></button>').join('');
function refreshAdventDoors(){
  readAdventOpened().forEach(day=>adventOpened.add(day));
  document.querySelectorAll('.advent-door').forEach(button=>{
    const day=Number(button.dataset.day),available=adventDoorAvailable(day),opened=available&&adventOpened.has(day);
    button.setAttribute('aria-disabled',String(!available));
    button.setAttribute('aria-label',day+'. Dezember 2026, '+(available?(opened?'geöffnet':'Türchen öffnen'):'noch gesperrt'));
    button.classList.toggle('is-open',opened);
    button.querySelector('span').textContent=available?(opened?'Geöffnet':'Öffnen'):'Ab '+day+'.12.';
  });
  refreshAdventWait();
}
function showAdventCalendar(){
  adventWaitingDay=null;
  if(!adventDialog.open)adventDialog.showModal();
  $('#advent-status').textContent='Wähle ein Türchen.';
  try{refreshAdventDoors();}
  catch(error){console.error(error);$('#advent-status').textContent='Der gespeicherte Fortschritt konnte nicht geladen werden. Bitte lade die Seite erneut; deine Daten werden nicht gelöscht.';}
}
$('#advent-launch').onclick=showAdventCalendar;
const wallCalendar=$('#wall-advent-calendar');
wallCalendar.style.cursor='pointer';
wallCalendar.addEventListener('click',showAdventCalendar);
$('#advent-doors').addEventListener('click',async event=>{
  const button=event.target.closest('.advent-door');
  if(!button||decemberLetterBusy||bottleBusy||adventClickBusy)return;
  const day=Number(button.dataset.day);
  adventWaitingDay=null;
  refreshAdventDoors();
  if(!adventDoorAvailable(day)){
    adventWaitingDay=day;
    refreshAdventWait();
    return;
  }
  adventClickBusy=true;
  let saved=false;
  try{
    if(!window.ChristmasCalendar)throw Error('Kalendersteuerung fehlt');
    saved=await ChristmasCalendar.openDoor(day);
  }catch(error){console.error(error);}
  finally{adventClickBusy=false;}
  if(!saved){$('#advent-status').textContent='Das Türchen konnte nicht gespeichert werden. Bitte prüfe die Website-Daten-Einstellungen.';return;}
  adventOpened.add(day);refreshAdventDoors();
  if(day===23){ChristmasTale23.show(button);return;}
  if(day===22){ChristmasMini22.show(button);return;}
  if(day===21){ChristmasPenguin21.show(button);return;}
  if(day===20){ChristmasNoahMachine.show(button);return;}
  if(day===19){ChristmasMusicBox.show(button);return;}
  if(day===18){ChristmasRescue.show(button);return;}
  if(day===16){ChristmasGingerbread.show(button);return;}
  if(day===17){ChristmasNoahDuel.show(button);return;}
  if(day===15){ChristmasRoseGarden.show(button);return;}
  if(day===14){ChristmasJourney.show(button);return;}
  if(day===13){ChristmasKingdom.show(button);return;}
  if(day===12){ChristmasDayPlanner.show(button);return;}
  if(day===11){ChristmasSnowGlobe.show(button);return;}
  if(day===10){ChristmasCapsule.show(button);return;}
  if(day===9){ChristmasWishes.show(button);return;}
  if(day===8){void ChristmasDinner.show(button);return;}
  if(day===7){void ChristmasLovePuzzle.show(button);return;}
  if(day===4){void ChristmasLoveBox.show(button);return;}
  if(day===6){ChristmasIceDate.show(button);return;}
  if(day===3){void ChristmasCalendar.show(button);return;}
  if(day===1){openDecemberLetter(button);return;}
  if(day===2){openBottleDoor(button);return;}
  adventOpened.add(day);
  refreshAdventDoors();
  $('#advent-status').textContent='Türchen '+day+' ist geöffnet. Hier ist noch kein Inhalt hinterlegt.';
});
$('#advent-close').onclick=()=>adventDialog.close();
setInterval(()=>{if(adventDialog.open)refreshAdventDoors();},30000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshAdventDoors();});
refreshAdventDoors();

let decemberLetterBusy=false,decemberLetterClosable=false,decemberCloseTimer;
const decemberLetter=$('#december-letter');
async function playDecemberAnimation(element,frames,duration){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||typeof element.animate!=='function')return;
  const animation=element.animate(frames,{duration,easing:'cubic-bezier(.22,.61,.36,1)',fill:'forwards'});
  try{await animation.finished;}finally{animation.cancel();}
}
async function openDecemberLetter(button){
  if(decemberLetterBusy||!adventDoorAvailable(1))return;
  decemberLetterBusy=true;
  decemberLetterClosable=false;
  clearTimeout(decemberCloseTimer);
  const paper=$('#december-paper'),envelope=$('#december-envelope'),close=$('#december-letter-close');
  close.hidden=true;
  paper.hidden=true;
  envelope.hidden=false;
  $('#advent-close').disabled=true;
  const source=button.getBoundingClientRect();
  try{
    await playDecemberAnimation(button,[
      {transform:'perspective(500px) rotateY(0deg)',transformOrigin:'left center'},
      {transform:'perspective(500px) rotateY(-105deg)',transformOrigin:'left center'}
    ],700);
    decemberLetter.showModal();
    const target=envelope.getBoundingClientRect();
    const dx=source.x+source.width/2-target.x-target.width/2;
    const dy=source.y+source.height/2-target.y-target.height/2;
    await playDecemberAnimation(envelope,[
      {transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) scale(.22) rotate(-10deg)',opacity:.3},
      {transform:'translate(-50%,-50%) scale(1) rotate(0deg)',opacity:1}
    ],1800);
    await playDecemberAnimation($('.december-flap'),[{transform:'rotateX(0deg)'},{transform:'rotateX(180deg)'}],650);
    envelope.hidden=true;
    paper.hidden=false;
    await playDecemberAnimation(paper,[{transform:'scale(.65,.12)',opacity:.3},{transform:'scale(1,1)',opacity:1}],900);
  }catch(error){
    // Keep the letter accessible even if the browser interrupts an animation.
    if(!decemberLetter.open)decemberLetter.showModal();
    envelope.hidden=true;
    paper.hidden=false;
  }
  paper.scrollTop=0;
  paper.focus({preventScroll:true});
  adventOpened.add(1);
  refreshAdventDoors();
  $('#advent-status').textContent='Dein Brief zum 1. Dezember.';
  // Start the seven seconds only after the paper is completely unfolded.
  decemberCloseTimer=setTimeout(()=>{
    decemberLetterClosable=true;
    close.hidden=false;
  },7000);
}
function closeDecemberLetter(){
  if(!decemberLetterClosable)return;
  clearTimeout(decemberCloseTimer);
  decemberLetter.close();
}
$('#december-letter-close').onclick=closeDecemberLetter;
decemberLetter.addEventListener('cancel',event=>{
  event.preventDefault();
  closeDecemberLetter();
});
decemberLetter.addEventListener('close',()=>{
  clearTimeout(decemberCloseTimer);
  decemberLetterBusy=false;
  decemberLetterClosable=false;
  $('#advent-close').disabled=false;
  document.querySelector('.advent-door[data-day="1"]').focus({preventScroll:true});
});
adventDialog.addEventListener('cancel',event=>{if(decemberLetterBusy)event.preventDefault();});

const bottleDialog=$('#bottle-dialog'),bottleGlobe=$('#bottle-globe'),bottlePaper=$('#bottle-paper');
let bottleBusy=false,bottlePhase='closed',bottleCloseTimer,bottleOrigin;
async function bottleMotion(element,frames,duration){
  try{await playDecemberAnimation(element,frames,duration);}catch{/* Continue if an animation is interrupted. */}
}
async function openBottleDoor(button){
  if(bottleBusy||decemberLetterBusy||!adventDoorAvailable(2))return;
  bottleBusy=true;bottlePhase='entering';bottleOrigin=button;
  clearTimeout(bottleCloseTimer);
  $('#bottle-scene').hidden=false;bottlePaper.hidden=true;
  $('#bottle-close').hidden=true;$('#bottle-scene-close').hidden=false;
  bottleGlobe.disabled=true;bottleGlobe.classList.remove('bottle-swirling');
  $('#bottle-mini').setAttribute('opacity','0');
  $('#bottle-hint').textContent='Tippe auf die Schneekugel.';
  $('#advent-close').disabled=true;
  const source=button.getBoundingClientRect();
  try{bottleDialog.showModal();}catch{bottleBusy=false;bottlePhase='closed';$('#advent-close').disabled=false;return;}
  const target=bottleGlobe.getBoundingClientRect();
  await bottleMotion(bottleGlobe,[
    {transform:'translate('+(source.x+source.width/2-target.x-target.width/2)+'px,'+(source.y+source.height/2-target.y-target.height/2)+'px) scale(.15)',opacity:0},
    {transform:'translate(0,0) scale(1)',opacity:1}
  ],1700);
  bottlePhase='ready';bottleGlobe.disabled=false;bottleGlobe.focus({preventScroll:true});
}
bottleGlobe.onclick=async()=>{
  if(bottlePhase!=='ready')return;
  bottlePhase='revealing';bottleGlobe.disabled=true;$('#bottle-scene-close').hidden=true;
  $('#bottle-hint').textContent='Eine kleine Flaschenpost für dich …';
  bottleGlobe.classList.add('bottle-swirling');
  await bottleMotion(bottleGlobe,[{transform:'rotate(0)'},{transform:'rotate(-5deg)'},{transform:'rotate(5deg)'},{transform:'rotate(0)'}],1200);
  $('#bottle-mini').setAttribute('opacity','1');
  await bottleMotion($('#bottle-mini'),[{opacity:0,transform:'translateY(25px) scale(.5)'},{opacity:1,transform:'translateY(0) scale(1)'}],1300);
  await bottleMotion($('#bottle-mini'),[{transform:'translateY(0) scale(1)',opacity:1},{transform:'translateY(-85px) scale(1.7)',opacity:0}],1600);
  bottleGlobe.classList.remove('bottle-swirling');
  $('#bottle-scene').hidden=true;bottlePaper.hidden=false;
  await bottleMotion(bottlePaper,[{transform:'scale(.35,.08)',opacity:0},{transform:'scale(1,1)',opacity:1}],1100);
  bottlePaper.scrollTop=0;bottlePaper.focus({preventScroll:true});
  adventOpened.add(2);refreshAdventDoors();
  $('#advent-status').textContent='Deine Flaschenpost zum 2. Dezember.';
  bottlePhase='reading';
  bottleCloseTimer=setTimeout(()=>{$('#bottle-close').hidden=false;bottlePhase='closable';},7000);
};
function closeBottleDoor(){
  if(bottlePhase==='ready'||bottlePhase==='closable')bottleDialog.close();
}
$('#bottle-close').onclick=closeBottleDoor;
$('#bottle-scene-close').onclick=closeBottleDoor;
bottleDialog.addEventListener('cancel',event=>{event.preventDefault();closeBottleDoor();});
bottleDialog.addEventListener('close',()=>{
  clearTimeout(bottleCloseTimer);bottleBusy=false;bottlePhase='closed';
  bottleGlobe.classList.remove('bottle-swirling');$('#advent-close').disabled=false;
  if(bottleOrigin)bottleOrigin.focus({preventScroll:true});
});
adventDialog.addEventListener('cancel',event=>{if(bottleBusy)event.preventDefault();});

document.addEventListener('calendar-progress-changed',refreshAdventDoors);



