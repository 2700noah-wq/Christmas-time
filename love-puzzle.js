/* Door 7 is isolated from existing gifts; persistence and mail use the shared outbox. */
(() => {
  'use strict';
  const core=window.LovePuzzleCore,api=window.ChristmasCalendar;
  const letter=`Meine liebe Polonesische Prinzessin,

so wie jedes einzelne Puzzleteil seinen Platz in diesem Bild hat, hast auch du deinen ganz besonderen Platz in meinem Leben.

Ich bin unglaublich froh, dich kennengelernt zu haben, und freue mich auf all die schönen Erinnerungen, die wir noch gemeinsam sammeln werden.

Und auch wenn wir bereits viele schöne Momente miteinander hatten, hoffe ich, dass wir gerade erst am Anfang unserer gemeinsamen Geschichte stehen.

Ich liebe dich über alles, mein Engel.`;
  const dialog=document.createElement('dialog');dialog.id='love-puzzle-dialog';dialog.setAttribute('aria-labelledby','lp-title');
  dialog.innerHTML=`<div class="lp-room"><div class="lp-stars" aria-hidden="true"></div><div class="lp-garland" aria-hidden="true">✦ · ✦ · ✦ · ✦ · ✦</div><header class="lp-heading"><span class="lp-eyebrow">7. Dezember · Ein Stück von uns</span><h2 id="lp-title">Das Puzzle unserer Liebe</h2><p>Fünf Erinnerungen. Stück für Stück näher bei dir.</p><button class="lp-close" aria-label="Zurück zum Adventskalender">×</button></header><div class="lp-decor" aria-hidden="true"><i class="lp-candle"></i><i class="lp-rose"></i><i class="lp-candle"></i></div><div class="lp-content"></div><p class="lp-error" role="alert"></p><div class="lp-sparks" aria-hidden="true"></div></div>`;
  document.body.append(dialog);
  const $=s=>dialog.querySelector(s),content=$('.lp-content');
  let current=-1,state=null,selected=null,page=0,busy=false,origin,uid=0,lastTick=0,zoom=1,drag=null,mode='gallery',timer;
  const image=i=>'assets/puzzle-'+(i+1)+'.jpg';
  const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fail(e){$('.lp-error').textContent=e.message||'Dein Fortschritt konnte nicht gespeichert werden. Bitte versuche es erneut.';}
  function clearError(){$('.lp-error').textContent='';}
  function duration(n){return Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');}
  function piece(index,id,cls=''){
    const c=core.config(index),x=id%c.cols*c.w,y=Math.floor(id/c.cols)*c.h,pad=24,clip='lp-clip-'+(++uid);
    return `<svg class="${cls}" viewBox="${x-pad} ${y-pad} ${c.w+2*pad} ${c.h+2*pad}" aria-hidden="true"><defs><clipPath id="${clip}"><path d="${core.path(index,id)}"/></clipPath></defs><image href="${image(index)}" width="${c.width}" height="${c.height}" clip-path="url(#${clip})"/><path class="lp-edge" d="${core.path(index,id)}"/></svg>`;
  }
  function frame(i,p){
    const unlocked=i===0||api.puzzleState()[i-1]?.completedAt;
    return `<button class="lp-frame ${p?.completedAt?'lp-frame-done':''}" data-puzzle="${i}" ${unlocked?'':'disabled'}><span class="lp-photo"><img src="${image(i)}" alt="Unsere gemeinsame Erinnerung ${i+1}" loading="lazy">${unlocked?'':'<span class="lp-lock">Noch verschlossen</span>'}</span><strong>Puzzle ${i+1}</strong><span>${core.config(i).count} Teile · ${p?.completedAt?'Vollendet':unlocked?(p&&(Object.keys(core.positions(p)).length||p.elapsed)?'Fortsetzen':'Für dich bereit'):'Nach Puzzle '+i}</span></button>`;
  }
  async function saveTime(){
    if(mode!=='game'||!state||busy||document.hidden||!dialog.open)return;
    const now=performance.now(),seconds=lastTick?Math.min((now-lastTick)/1000,3):0;lastTick=now;
    if(!seconds||state.placed.length===core.config(current).count)return;
    const idx=current,run=state.run;
    try{const p=await api.puzzleAction(idx,{type:'time',seconds,run});if(current===idx&&state?.run===run){state=p;const el=$('.lp-time');if(el)el.textContent=duration(p.elapsed);}}catch(e){fail(e);}
  }
  function stopDrag(){if(drag?.ghost)drag.ghost.remove();drag=null;}
  async function gallery(){
    await saveTime();stopDrag();current=-1;state=null;mode='gallery';selected=null;
    const states=api.puzzleState();content.innerHTML=`<div class="lp-gallery">${Array.from({length:5},(_,i)=>frame(i,states[i])).join('')}</div><p class="lp-hint">Jede fertige Erinnerung öffnet den nächsten Bilderrahmen.<br>Dein Fortschritt bleibt in diesem Browser erhalten.</p>${states.filter(p=>p?.completedAt).length===5?'<button class="lp-primary" data-finale>Unser gemeinsamer Abschluss</button>':''}`;
    content.querySelectorAll('[data-puzzle]').forEach(b=>b.onclick=()=>void open(Number(b.dataset.puzzle)));
    const finaleButton=$('[data-finale]');if(finaleButton)finaleButton.onclick=finale;
  }
  async function open(index,restart=false){
    if(busy)return;busy=true;clearError();
    try{state=await api.puzzleAction(index,{type:restart?'restart':'open'});current=index;selected=null;page=0;zoom=1;mode='game';lastTick=performance.now();game();$('.lp-game')?.scrollIntoView({block:'start'});}
    catch(e){fail(e);}finally{busy=false;}
  }
  function game(){
    const c=core.config(current),done=state.placed.length===c.count;
    if(done){completeView(false);return;}
    content.innerHTML=`<div class="lp-game"><div class="lp-toolbar"><button data-gallery>Alle Bilder</button><strong>Puzzle ${current+1} · <span class="lp-count">${state.placed.length} von ${c.count} Teilen</span></strong><span class="lp-time">${duration(state.elapsed)}</span></div><p class="lp-instruction" role="status">Lege die Teile frei ins Bild. Nur passende Ausbuchtungen und Einbuchtungen verbinden sich. Antippen oder ziehen.</p><div class="lp-tools"><label>Vergrößern <input aria-label="Spielfeld vergrößern" type="range" min="1" max="2" step="0.25" value="${zoom}"></label><button data-preview aria-pressed="false">Bildhilfe</button><button data-return disabled>Teil zurücklegen</button></div><div class="lp-board-scroll"><div class="lp-board" style="--lp-cols:${c.cols};--lp-rows:${c.rows}"><img class="lp-guide" src="${image(current)}" alt="Vorlage"><div class="lp-targets">${Array.from({length:c.count},(_,id)=>`<button data-target="${id}" aria-label="Platz ${id+1}, Zeile ${Math.floor(id/c.cols)+1}, Spalte ${id%c.cols+1}"></button>`).join('')}</div><div class="lp-placed"></div></div></div><div class="lp-tray-panel"><div class="lp-tray-nav"><button data-prev aria-label="Vorherige Puzzleteile">‹</button><span class="lp-page"></span><button data-next aria-label="Nächste Puzzleteile">›</button></div><div class="lp-tray"></div><p class="lp-tray-note">Antippen oder ziehen · Das Bild lässt sich scrollen.</p></div></div>`;
    $('[data-gallery]').onclick=()=>void gallery();
    const board=$('.lp-board');
    $('.lp-tools input').oninput=e=>{zoom=Number(e.target.value);board.style.width=(100*zoom)+'%';};
    $('[data-preview]').onclick=e=>{const on=e.target.getAttribute('aria-pressed')!=='true';e.target.setAttribute('aria-pressed',String(on));board.classList.toggle('lp-show-guide',on);};
    $('[data-return]').onclick=()=>void removeSelected();
    $('[data-prev]').onclick=()=>{page=Math.max(0,page-1);tray();};
    $('[data-next]').onclick=()=>{page++;tray();};
    $ ('.lp-targets').onclick=e=>{const b=e.target.closest('[data-target]');if(b&&selected!==null)void place(selected,Number(b.dataset.target));};
    renderPlaced();tray();
  }
  function renderPlaced(){
    const c=core.config(current),board=core.positions(state);
    $('.lp-count').textContent=state.placed.length+' von '+c.count+' richtig · '+Object.keys(board).length+' gelegt';
    $('.lp-placed').innerHTML=Object.entries(board).map(([key,slot])=>{
      const id=Number(key),x=slot%c.cols*c.w,y=Math.floor(slot/c.cols)*c.h;
      return `<button class="lp-fixed ${selected===id?'lp-selected':''}" data-piece="${id}" aria-label="Gelegtes Puzzleteil ${id+1}, Platz ${slot+1}" aria-pressed="${selected===id}" style="left:${x/c.width*100}%;top:${y/c.height*100}%;width:${c.w/c.width*100}%;height:${c.h/c.height*100}%"><span style="position:absolute;left:${-24/c.w*100}%;top:${-24/c.h*100}%;width:${(c.w+48)/c.w*100}%;height:${(c.h+48)/c.h*100}%">${piece(current,id)}</span></button>`;
    }).join('');
    content.querySelectorAll('[data-target]').forEach(b=>{b.disabled=Object.values(board).includes(Number(b.dataset.target));});
  }
  function selection(){
    content.querySelectorAll('[data-piece]').forEach(b=>{const on=Number(b.dataset.piece)===selected;b.classList.toggle('lp-selected',on);b.setAttribute('aria-pressed',String(on));});
    $('[data-return]').disabled=selected===null||core.positions(state)[selected]===undefined;
  }
  async function removeSelected(){
    if(busy||selected===null)return;busy=true;
    try{state=await api.puzzleAction(current,{type:'remove',id:selected,run:state.run});selected=null;renderPlaced();tray();announce('Das Teil liegt wieder in der Ablage.');clearError();}catch(e){fail(e);}finally{busy=false;}
  }
  function tray(){
    if(!$('.lp-tray'))return;
    const size=matchMedia('(max-width:700px)').matches?4:6;
    const remaining=state.order.filter(id=>core.positions(state)[id]===undefined),pages=Math.max(1,Math.ceil(remaining.length/size));page=Math.min(page,pages-1);
    $('.lp-page').textContent='Teileablage '+(page+1)+' / '+pages;
    $('[data-prev]').disabled=page===0;$('[data-next]').disabled=page===pages-1;
    $('.lp-tray').innerHTML=remaining.slice(page*size,page*size+size).map(id=>`<button class="lp-piece ${selected===id?'lp-selected':''}" data-piece="${id}" aria-label="Puzzleteil ${id+1}" aria-pressed="${selected===id}">${piece(current,id)}</button>`).join('');
    content.querySelectorAll('[data-piece]').forEach(b=>{
      b.onpointerdown=e=>pointerDown(e,Number(b.dataset.piece));
      b.onpointermove=pointerMove;b.onpointerup=pointerUp;b.onpointercancel=()=>{stopDrag();};
      b.onclick=e=>{if(e.detail===0){selected=Number(b.dataset.piece);selection();announce('Teil gewählt. Wähle einen freien Platz oder lege es zurück.');}};
    });
    selection();
  }
  function announce(s){const el=$('.lp-instruction');if(el)el.textContent=s;}
  function pointerDown(e,id){
    if(busy||e.button!==0)return;stopDrag();selected=id;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag={id,pointerId:e.pointerId,x:e.clientX,y:e.clientY,moved:false,ghost:null};
    selection();
  }
  function pointerMove(e){
    if(!drag||drag.pointerId!==e.pointerId)return;
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7&&!drag.moved)return;
    e.preventDefault();drag.moved=true;
    if(!drag.ghost){const el=document.createElement('div');el.className='lp-drag';el.innerHTML=piece(current,drag.id);dialog.append(el);drag.ghost=el;}
    const c=core.config(current),rect=$('.lp-board').getBoundingClientRect();
    drag.ghost.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;width:${rect.width/c.cols*1.48}px;height:${rect.height/c.rows*(c.h+48)/c.h}px`;
    const scroll=$('.lp-board-scroll'),r=scroll.getBoundingClientRect();
    if(e.clientX>=r.left&&e.clientX<=r.right){if(e.clientY<r.top+40)scroll.scrollTop-=14;if(e.clientY>r.bottom-40&&e.clientY<r.bottom+40)scroll.scrollTop+=14;if(e.clientX<r.left+30)scroll.scrollLeft-=12;if(e.clientX>r.right-30)scroll.scrollLeft+=12;}
  }
  async function pointerUp(e){
    if(!drag||e.pointerId!==drag.pointerId)return;
    const d=drag;stopDrag();
    if(!d.moved){selection();announce('Teil gewählt. Tippe auf einen freien Platz im Bild oder auf „Teil zurücklegen“.');return;}
    const r=$('.lp-board').getBoundingClientRect(),scroll=$('.lp-board-scroll').getBoundingClientRect();
    const c=core.config(current),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    const slot=Math.floor(y*c.rows)*c.cols+Math.floor(x*c.cols);
    if(e.clientX>=scroll.left&&e.clientX<=scroll.right&&e.clientY>=scroll.top&&e.clientY<=scroll.bottom&&x>=0&&x<1&&y>=0&&y<1&&core.target(current,slot,x,y))await place(d.id,slot);
    else{
      const panel=$('.lp-tray-panel').getBoundingClientRect();
      if(core.positions(state)[d.id]!==undefined&&e.clientX>=panel.left&&e.clientX<=panel.right&&e.clientY>=panel.top&&e.clientY<=panel.bottom){selected=d.id;await removeSelected();return;}
      const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('.lp-tray [data-piece]');
      if(target&&core.positions(state)[d.id]===undefined){const order=[...state.order],a=order.indexOf(d.id),b=order.indexOf(Number(target.dataset.piece));[order[a],order[b]]=[order[b],order[a]];try{state=await api.puzzleAction(current,{type:'order',run:state.run,order});}catch(err){fail(err);}}
      tray();announce('Lege das Teil in ein freies Feld oder zurück in die Ablage.');
    }
  }
  async function place(id,target){
    if(busy)return;
    const reason=core.fit(current,core.positions(state),id,target);
    if(reason){announce(reason);selection();return;}
    busy=true;clearError();
    try{
      const now=performance.now(),seconds=lastTick?Math.min((now-lastTick)/1000,3):0;lastTick=now;
      state=await api.puzzleAction(current,{type:'place',id,slot:target,run:state.run,seconds});selected=null;
      const rect=$(`[data-target="${target}"]`).getBoundingClientRect();spark(rect.left+rect.width/2,rect.top+rect.height/2,false);
      if(state.placed.length===core.config(current).count)completeView(true);else{renderPlaced();tray();announce('Die Form passt. Du kannst jedes Teil wieder aufnehmen und verschieben.');}
    }catch(e){fail(e);}finally{busy=false;}
  }

  function spark(x,y,hearts){
    if(reduced())return;
    for(let i=0;i<(hearts?28:10);i++){
      const el=document.createElement('i');el.className='lp-particle';el.textContent=hearts&&i%3===0?'♥':'✦';el.style.left=x+'px';el.style.top=y+'px';dialog.append(el);
      const a=el.animate([{opacity:1,transform:'translate(-50%,-50%) scale(.6)'},{opacity:0,transform:`translate(${(Math.random()-.5)*260}px,${-70-Math.random()*180}px) rotate(${Math.random()*180}deg) scale(1.3)`}],{duration:1400+Math.random()*500,easing:'ease-out'});a.onfinish=()=>el.remove();
    }
  }
  function completeView(celebrate){
    mode='complete';stopDrag();
    const all=api.puzzleState().filter(p=>p?.completedAt).length===5;
    content.innerHTML=`<section class="lp-complete"><p class="lp-eyebrow">Eine Erinnerung, die bleibt</p><h3>Wunderschön — du hast uns zusammengesetzt!</h3><div class="lp-finished-photo"><img src="${image(current)}" alt="Vollständiges Erinnerungsbild ${current+1}"></div><p>Puzzle ${current+1} · ${core.config(current).count} Teile · ${duration(state.elapsed)}</p><p>${current<4?'Der nächste goldene Bilderrahmen ist jetzt für dich geöffnet.':'Jedes Stück hat seinen Platz gefunden.'}</p><div class="lp-actions"><button data-gallery>Alle Bilder</button><button data-replay>Noch einmal spielen</button>${all?'<button class="lp-primary" data-finale>Ein Brief für dich</button>':current<4?'<button class="lp-primary" data-next-puzzle>Zum nächsten Puzzle</button>':''}</div></section>`;
    $('[data-gallery]').onclick=()=>void gallery();$('[data-replay]').onclick=()=>void open(current,true);
    if($('[data-next-puzzle]'))$('[data-next-puzzle]').onclick=()=>void open(current+1);
    if($('[data-finale]'))$('[data-finale]').onclick=finale;
    if(celebrate){spark(innerWidth/2,innerHeight*.65,true);if(all){clearTimeout(timer);timer=setTimeout(()=>{if(dialog.open&&mode==='complete')finale();},2800);}}
    dialog.scrollTop=0;
  }
  function finale(){
    if(api.puzzleState().filter(p=>p?.completedAt).length!==5)return;
    mode='finale';clearTimeout(timer);stopDrag();
    content.innerHTML=`<section class="lp-finale"><h3>Fünf Erinnerungen. Eine gemeinsame Geschichte.</h3><div class="lp-memory-wall">${Array.from({length:5},(_,i)=>`<div style="--lp-delay:${i*160}ms"><img src="${image(i)}" alt="Unsere vollständige Erinnerung ${i+1}"></div>`).join('')}</div><article class="lp-letter" tabindex="0"></article><button data-gallery>Zurück zu unseren Erinnerungen</button></section>`;
    $('.lp-letter').textContent=letter;$('[data-gallery]').onclick=()=>void gallery();dialog.scrollTop=0;spark(innerWidth/2,innerHeight*.6,true);
  }
  async function show(button){
    origin=button;clearError();await gallery();dialog.showModal();
    if(!reduced()){const r=button.getBoundingClientRect();const a=dialog.animate([{opacity:0,transform:'scale(.06)',transformOrigin:`${r.left+r.width/2}px ${r.top+r.height/2}px`},{opacity:1,transform:'scale(1)',transformOrigin:`${r.left+r.width/2}px ${r.top+r.height/2}px`}],{duration:1500,easing:'cubic-bezier(.2,.7,.2,1)'});try{await a.finished;}catch{}}
    $('.lp-close').focus({preventScroll:true});
  }
  $('.lp-close').onclick=async()=>{await saveTime();dialog.close();};
  dialog.addEventListener('cancel',e=>{e.preventDefault();$('.lp-close').click();});
  dialog.addEventListener('close',()=>{clearTimeout(timer);stopDrag();lastTick=0;origin?.focus({preventScroll:true});});
  setInterval(()=>void saveTime(),1000);
  window.addEventListener('resize',()=>{if(mode==='game'&&dialog.open&&!drag)tray();});
  document.addEventListener('visibilitychange',()=>{lastTick=performance.now();});
  window.addEventListener('storage',e=>{if(e.key==='christmas-time-live-progress-2026-v1'&&dialog.open){const next=api.puzzleState()[current];if(current>=0&&next){state=next;selected=null;if(mode==='game')game();}else if(mode==='gallery')void gallery();}});
  // The local switch affects this browser only. It never changes date availability.
  const admin=document.createElement('label');admin.className='lp-admin';admin.innerHTML='<input type="checkbox"> Adminmodus auf diesem Gerät (keine E-Mails)';
  document.querySelector('#advent-dialog').append(admin);const checkbox=admin.querySelector('input');checkbox.checked=api.isAdmin();
  checkbox.onchange=async()=>{try{await api.setAdmin(checkbox.checked);}catch(e){checkbox.checked=api.isAdmin();fail(e);}};
  document.addEventListener('calendar-admin-changed',()=>{checkbox.checked=api.isAdmin();});
  window.ChristmasLovePuzzle={show};
})();
