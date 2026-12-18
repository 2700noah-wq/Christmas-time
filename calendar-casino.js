/* Live persistent calendar, prize draw and notification outbox. */
(() => {
  'use strict';
  const KEY='christmas-time-live-progress-2026-v1';
  const ADMIN_KEY='christmas-time-live-admin-v1';
  const isAdmin=()=>localStorage.getItem(ADMIN_KEY)==='true';
  const LOCK=KEY+':state', MAIL_LOCK=KEY+':mail';
  const prizes=['Eislaufdate-Gutschein','Kino-Date-Gutschein','Abendessen-Gutschein','20 Minuten Rückenmassage','Wunschdate','Lego- Set'];
  const $=s=>document.querySelector(s);
  let error='',flushBusy=false,finishTimer,animating=false,origin,entering=false;
  function empty(){return {version:1,opened:{},wheel:null,events:{}};}
  function read(){
    const raw=localStorage.getItem(KEY);
    if(raw===null){
      const state=empty();
      // Preserve doors opened before notifications were introduced; no retrospective mail.
      const legacyKey='christmas-time-advent-2026-opened-v1:'+location.pathname.replace(/index\.html$/,'');
      const legacyRaw=localStorage.getItem(legacyKey);
      if(legacyRaw!==null){
        const legacy=JSON.parse(legacyRaw);
        if(Array.isArray(legacy))legacy.forEach(day=>{if(Number.isInteger(day)&&day>=1&&day<=24)state.opened[day]='legacy';});
      }
      return state;
    }
    const s=JSON.parse(raw);
    if(!s||s.version!==1||!s.opened||!s.events||Array.isArray(s.opened)||Array.isArray(s.events))throw Error('Gespeicherter Fortschritt kann nicht gelesen werden.');
    if(s.wheel&&(!Number.isInteger(s.wheel.index)||s.wheel.index<0||s.wheel.index>=6||!Number.isFinite(s.wheel.endsAt)))throw Error('Gespeicherter Gewinn kann nicht gelesen werden.');
    return s;
  }
  function save(s){localStorage.setItem(KEY,JSON.stringify(s));}
  function locked(name,fn){
    if(!navigator.locks)return Promise.reject(Error('Bitte öffne die Website in einem aktuellen Browser, damit dein Gewinn sicher gespeichert werden kann.'));
    return navigator.locks.request(name,fn);
  }
  async function change(fn){return locked(LOCK,()=>{const s=read();const value=fn(s);save(s);return value;});}
  function report(e){error=e.message||'Speichern ist nicht möglich. Bitte erlaube Website-Daten in deinem Browser.';render();}
  function makeEvent(id,day,type,time,prize){
    return {id,day,type,time,prize:prize||'',status:isAdmin()?'suppressed':'pending'};
  }
  async function openDoor(day){
    try{
      await change(s=>{
        if(!s.opened[day]){
          const time=new Date().toISOString();
          s.opened[day]=time;
          if(day!==11)s.events['open-'+day]=makeEvent('open-'+day,day,'Türchen erstmals geöffnet',time);
        }
      });
      error='';render();void flush();return true;
    }catch(e){report(e);return false;}
  }
  function opened(){try{return Object.keys(read().opened).map(Number);}catch(e){report(e);return [];}}
  // Rejection sampling avoids the tiny bias from taking an arbitrary uint32 modulo six.
  function randomIndex(){
    const value=new Uint32Array(1),limit=4294967292;
    do{crypto.getRandomValues(value);}while(value[0]>=limit);
    return value[0]%6;
  }
  function angle(index){return 1800+((360-index*60)%360);}
  function payload(e){
    const time=new Date(e.time);
    return {
      subject:e.rescue?'Weihnachtswebsite – Weihnachten wurde gerettet':e.winter?e.winter.subject:e.journey?'Weihnachtswebsite – Die Reise zu meinem Herzen abgeschlossen':e.royal?'Weihnachtswebsite – Drei königliche Wünsche':e.puzzle?'[Weihnachtswebsite] Puzzle '+e.puzzle+' abgeschlossen':'[Weihnachtswebsite] '+e.type+' · Türchen '+e.day,
      ...(e.puzzle?{Puzzle:e.puzzle+' von 5',Puzzleteile:String(e.count),'Benötigte Zeit':Math.floor(e.elapsed/60)+' Minuten '+Math.floor(e.elapsed%60)+' Sekunden'}:{}),
      ...(e.dinner?{Restaurant:'BURGERISTA Donau Zentrum',Date:'30.12.2026','Ausgewählte Uhrzeit':e.dinner.time,'Anderer Uhrzeitvorschlag':e.dinner.custom||'—'}:{}),
      ...(e.wishes?Object.fromEntries(e.wishes.map((wish,i)=>['Wunsch '+(i+1),wish])):{}),
      ...(e.wishes?{Wunschjahr:'2027'}:{}),
      ...(e.capsule?{'Vollständiger Brief':e.capsule.letter,'Öffnen ab':'10.12.2027, 00:00 Uhr (Europe/Vienna)'}:{}),
      ...(e.dayPlan?Object.fromEntries(e.dayPlan.items.map((v,i)=>[dayPlanGroups[i].label,v])):{}),
      ...(e.dayPlan?Object.fromEntries(e.dayPlan.custom.map((v,i)=>['Eigener Vorschlag – '+dayPlanGroups[i].label,v||'—'])):{}),
      ...(e.royal?Object.fromEntries(e.royal.map((v,i)=>[['Erster königlicher Wunsch','Zweiter königlicher Wunsch','Dritter königlicher Wunsch'][i],v])):{}),
      ...(e.journey?{'Insgesamt gesammelte Herzen':String(e.journey.hearts),'Gesamte benötigte Spielzeit':Math.floor(e.journey.elapsed/60)+' Minuten '+Math.floor(e.journey.elapsed%60)+' Sekunden'}:{}),
      ...(e.winter?e.winter.fields:{}),
      ...(e.rescue?{'Anzahl der gesammelten Geschenke':String(e.rescue.gifts),'Gesamte benötigte Spielzeit':Math.floor(e.rescue.elapsed/60)+' Minuten '+Math.floor(e.rescue.elapsed%60)+' Sekunden'}:{}),Version:'Liveversion',Ereignis:e.type,Datum:time.toLocaleDateString('de-AT',{timeZone:'Europe/Vienna'}),
      Uhrzeit:time.toLocaleTimeString('de-AT',{timeZone:'Europe/Vienna',hour12:false}),
      Zeitzone:'Europe/Vienna',Türchennummer:String(e.day),Gewinn:e.prize||'—',Ereignis_ID:e.id
    };
  }
  async function flush(){
    if(flushBusy||isAdmin()||!navigator.onLine||!navigator.locks)return;
    flushBusy=true;
    try{
      await locked(MAIL_LOCK,async()=>{
        // A previous tab may have closed after sending. Do not silently duplicate that request.
        await change(s=>Object.values(s.events).forEach(e=>{if(e.status==='sending')e.status='uncertain';}));
        for(const candidate of Object.values(read().events).filter(e=>e.status==='pending')){
          const event=await change(s=>{
            const e=s.events[candidate.id];
            if(!e||e.status!=='pending'||isAdmin())return null;
            e.status='sending';return {...e};
          });
          if(!event)continue;
          render();
          const controller=new AbortController();
          const timeout=setTimeout(()=>controller.abort(),15000);
          let status='uncertain';
          try{
            const response=await fetch('https://formspree.io/f/xgakgqdd',{
              method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
              body:JSON.stringify(payload(event)),signal:controller.signal
            });
            const data=await response.json();
            status=response.ok&&data.ok===true?'accepted':'failed';
          }catch{/* The service may already have accepted the request; keep uncertain separate. */}
          finally{clearTimeout(timeout);}
          await change(s=>{s.events[event.id].status=status;});
          render();
        }
      });
    }catch(e){report(e);}finally{
      flushBusy=false;
      try{if(!error&&!isAdmin()&&navigator.onLine&&Object.values(read().events).some(e=>e.status==='pending'))setTimeout(()=>void flush(),200);}catch{}
    }
  }
  async function finish(){
    try{
      await change(s=>{
        if(!s.wheel||Date.now()<s.wheel.endsAt)return;
        s.wheel.status='done';
        if(!s.events['win-3'])s.events['win-3']=makeEvent('win-3',3,'Glücksrad-Gewinn',new Date(s.wheel.endsAt).toISOString(),prizes[s.wheel.index]);
      });
      render();void flush();
    }catch(e){report(e);}
  }
  function resume(){
    clearTimeout(finishTimer);
    try{
      const w=read().wheel;
      if(w&&w.status!=='done'){
        const left=w.endsAt-Date.now();
        if(left<=0)void finish();
        else finishTimer=setTimeout(()=>void finish(),left+25);
      }
    }catch(e){report(e);}
  }
  function render(){
    const mail=$('#test-mail-status'),retry=$('#test-mail-retry');
    if(!mail)return;
    let s;
    try{s=read();}catch(e){mail.textContent=error||e.message;$('#wheel-spin').disabled=true;return;}
    const events=Object.values(s.events),uncertain=events.some(e=>e.status==='uncertain');
    const failed=events.some(e=>e.status==='failed');
    const pending=events.some(e=>e.status==='pending'||e.status==='sending');
    mail.textContent=isAdmin()?'Adminmodus: Benachrichtigungen sind ausgeschaltet.':error|| (uncertain?'Bei einer Benachrichtigung ist der Versand unklar. Erneutes Senden könnte eine doppelte E-Mail auslösen.':
      failed?'Eine Benachrichtigung konnte nicht übermittelt werden. Bitte Formspree-Einstellungen prüfen und erneut versuchen.':
      pending?'Benachrichtigung wartet auf Übermittlung'+(!navigator.onLine?' – du bist offline.':'.'):
      events.length?'Benachrichtigungen an Formspree übergeben.':'');
    retry.hidden=isAdmin()||!(uncertain||failed);retry.textContent=uncertain?'Trotzdem erneut senden':'Versand erneut versuchen';
    const w=s.wheel,button=$('#wheel-spin');
    button.disabled=!!w||entering||!!error||!navigator.locks;
    if(w){
      if(!animating)$('#prize-wheel').style.transform='rotate('+angle(w.index)+'deg)';
      $('#wheel-result').textContent=w.status==='done'?'Dein Gewinn: '+prizes[w.index]+([0,1,2,4].includes(w.index)?' (ich zahle alles)':''):'Dein Gewinn ist gespeichert. Das Rad dreht sich …';
      $('#wheel-note').textContent='Dein einmaliger Dreh bleibt in diesem Browser gespeichert.';
    }else{
      $('#wheel-result').textContent='Sechs kleine Wünsche. Ein Gewinn für dich.';
      $('#wheel-note').textContent='Du darfst einmal drehen. Jeder Gewinn hat die gleiche Chance.';
    }
    $('#wheel-error').textContent=error;
  }
  async function spin(){
    if(animating||entering)return;
    animating=true;$('#wheel-spin').disabled=true;
    let draw;
    try{
      draw=await change(s=>{
        if(s.wheel)return null;
        const now=Date.now();
        s.wheel={index:randomIndex(),startedAt:now,endsAt:now+3000,status:'spinning'};
        return {...s.wheel};
      });
    }catch(e){animating=false;report(e);return;}
    if(!draw){animating=false;render();resume();return;}
    // The entire draw is durably written before animation or any network request.
    render();resume();
    const wheel=$('#prize-wheel'),rotation=angle(draw.index);
    try{
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&wheel.animate){
        const animation=wheel.animate([{transform:'rotate(0deg)'},{transform:'rotate('+rotation+'deg)'}],{duration:3000,easing:'cubic-bezier(.12,.72,.12,1)',fill:'forwards'});
        try{await animation.finished;}finally{animation.cancel();}
      }
    }catch{/* Saved outcome is authoritative even when animation is interrupted. */}
    finally{wheel.style.transform='rotate('+rotation+'deg)';animating=false;render();}
  }
  async function show(button){
    if(entering||$('#casino-dialog').open)return;
    origin=button;entering=true;
    const rect=button.getBoundingClientRect(),dialog=$('#casino-dialog');
    try{
      dialog.showModal();render();
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&dialog.animate){
        const a=dialog.animate([
          {opacity:0,transform:'scale(.06)',transformOrigin:(rect.x+rect.width/2)+'px '+(rect.y+rect.height/2)+'px'},
          {opacity:1,transform:'scale(1)',transformOrigin:(rect.x+rect.width/2)+'px '+(rect.y+rect.height/2)+'px'}
        ],{duration:1400,easing:'cubic-bezier(.2,.7,.2,1)'});
        try{await a.finished;}finally{a.cancel();}
      }
    }finally{entering=false;render();resume();$('#casino-close').focus({preventScroll:true});}
  }
  $('#wheel-spin').onclick=()=>void spin();
  $('#casino-close').onclick=()=>$('#casino-dialog').close();
  $('#casino-dialog').addEventListener('close',()=>{if(origin)origin.focus({preventScroll:true});});
  $('#test-mail-retry').onclick=async()=>{
    try{await change(s=>Object.values(s.events).forEach(e=>{if(e.status==='failed'||e.status==='uncertain')e.status='pending';}));void flush();}
    catch(e){report(e);}
  };
  window.addEventListener('online',()=>void flush());
  window.addEventListener('storage',e=>{if(e.key===KEY){render();resume();document.dispatchEvent(new Event('calendar-progress-changed'));}});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){render();resume();void flush();}});
  async function setAdmin(enabled){
    localStorage.setItem(ADMIN_KEY,String(enabled));
    if(enabled)await change(s=>Object.values(s.events).forEach(e=>{if(['pending','failed','uncertain'].includes(e.status))e.status='suppressed';}));
    render();document.dispatchEvent(new Event('calendar-admin-changed'));if(!enabled)void flush();
  }
  function puzzleState(){return read().puzzles||[];}
  async function puzzleAction(index,action){
    if(!Number.isInteger(index)||index<0||index>4)throw Error('Ungültiges Puzzle.');
    const result=await change(s=>{
      s.puzzles=s.puzzles||[];
      if(index>0&&!s.puzzles[index-1]?.completedAt)throw Error('Schließe zuerst das vorherige Puzzle ab.');
      const count=LovePuzzleCore.config(index).count;
      let p=s.puzzles[index];
      if(!p)p=s.puzzles[index]={placed:[],order:LovePuzzleCore.shuffle(count),elapsed:0,run:crypto.randomUUID()};
      p.board=LovePuzzleCore.positions(p);
      if(action.type==='restart'){
        if(!p.completedAt)throw Error('Dieses Puzzle ist noch nicht abgeschlossen.');
        p.placed=[];p.board={};p.order=LovePuzzleCore.shuffle(count);p.elapsed=0;p.run=crypto.randomUUID();
      }else if(!action.run||action.run===p.run){
        if(p.placed.length<count&&Number.isFinite(action.seconds))p.elapsed+=Math.max(0,Math.min(action.seconds,30));
        if(action.type==='order'&&Array.isArray(action.order)&&action.order.length===count&&new Set(action.order).size===count&&action.order.every(n=>Number.isInteger(n)&&n>=0&&n<count))p.order=action.order;
        if(action.type==='remove'){delete p.board[action.id];p.placed=Object.keys(p.board).map(Number).filter(id=>p.board[id]===id);}
        if(action.type==='place'){
          const slot=action.slot??action.id;
          const reason=LovePuzzleCore.fit(index,p.board,action.id,slot);
          if(reason)throw Error(reason);
          p.board[action.id]=slot;
          p.placed=Object.keys(p.board).map(Number).filter(id=>p.board[id]===id);
          if(p.placed.length===count&&!p.completedAt){
            p.completedAt=new Date().toISOString();p.completionTime=p.elapsed;
            const id='puzzle-7-'+(index+1);
            s.events[id]={...makeEvent(id,7,'Puzzle erfolgreich abgeschlossen',p.completedAt),puzzle:index+1,count,elapsed:p.elapsed};
          }
        }
      }
      return JSON.parse(JSON.stringify(p));
    });
    render();void flush();return result;
  }
  const dinnerTimes=['17:00','17:30','18:00','18:30','19:00','19:30','20:00'];
  function dinnerState(){return read().dinner||{choice:'',custom:''};}
  function dinnerInput(value,confirm=false){
    const choice=String(value.choice||''),custom=String(value.custom||'').trim();
    if(choice!==''&&choice!=='other'&&!dinnerTimes.includes(choice))throw Error('Bitte wähle eine Uhrzeit aus.');
    if(custom.length>120)throw Error('Dein Vorschlag darf höchstens 120 Zeichen lang sein.');
    if(confirm&&(!choice||(choice==='other'&&!custom)))throw Error('Bitte wähle eine Uhrzeit oder gib deinen Vorschlag ein.');
    return {choice,custom:choice==='other'?custom:''};
  }
  async function saveDinnerDraft(value){const draft=dinnerInput(value);return change(s=>{if(!s.dinner?.confirmedAt)s.dinner=draft;return s.dinner;});}
  async function confirmDinner(value){
    const draft=dinnerInput(value,true);
    const result=await change(s=>{
      if(s.dinner?.confirmedAt)return s.dinner;
      const time=new Date().toISOString(),chosen=draft.choice==='other'?draft.custom:draft.choice;
      s.dinner={...draft,confirmedAt:time,voucher:{date:'30.12.2026',restaurant:'BURGERISTA Donau Zentrum',time:chosen,from:'Deinem super tollen Noah'}};
      const id='dinner-8-confirmed';s.events[id]={...makeEvent(id,8,'Dinner-Einladung angenommen',time),dinner:{time:chosen,custom:draft.custom}};
      return s.dinner;
    });render();void flush();return result;
  }
  function wishState(){return read().wishList||{wishes:['','','','','']};}
  function wishMailStatus(){return read().events['wishes-9-confirmed']?.status||'pending';}
  function validateWishes(value,confirm=false){
    if(!Array.isArray(value)||value.length!==5||value.some(v=>typeof v!=='string'||v.length>600))throw Error('Bitte schreibe fünf Wünsche mit jeweils höchstens 600 Zeichen auf.');
    const wishes=confirm?value.map(v=>v.trim()):[...value];
    if(confirm&&wishes.some(v=>!v))throw Error('Bitte fülle alle fünf Wünsche aus.');
    return wishes;
  }
  async function saveWishDraft(value){const wishes=validateWishes(value);return change(s=>{if(!s.wishList?.confirmedAt)s.wishList={wishes};return s.wishList;});}
  async function confirmWishes(value){
    const wishes=validateWishes(value,true);
    const result=await change(s=>{
      if(s.wishList?.confirmedAt)return s.wishList;
      const time=new Date().toISOString();s.wishList={wishes,year:2027,confirmedAt:time};
      const id='wishes-9-confirmed';s.events[id]={...makeEvent(id,9,'Wunschzettel für 2027 abgeschickt',time),wishes:[...wishes]};
      return s.wishList;
    });render();void flush();return result;
  }
  const capsuleUnlock=Date.parse('2027-12-10T00:00:00+01:00');
  function capsuleState(){
    const c=read().capsule||{letter:''};
    const unlocked=Date.now()>=capsuleUnlock;
    return {...c,letter:c.sealedAt&&!unlocked?'':c.letter,unlocked,unlockAt:capsuleUnlock,mailStatus:read().events['capsule-10-sealed']?.status||''};
  }
  function capsuleInput(letter,sealing=false){
    if(typeof letter!=='string'||letter.length>15000)throw Error('Dein Brief darf höchstens 15.000 Zeichen lang sein.');
    if(sealing&&!letter.trim())throw Error('Schreibe zuerst euren Brief an die Zukunft.');
    return letter;
  }
  async function saveCapsuleDraft(letter){
    capsuleInput(letter);
    await change(s=>{if(!s.capsule?.sealedAt)s.capsule={letter};});
    return capsuleState();
  }
  async function sealCapsule(letter){
    capsuleInput(letter,true);
    await change(s=>{
      if(s.capsule?.sealedAt)return;
      const time=new Date().toISOString();
      s.capsule={letter,sealedAt:time,unlockAt:capsuleUnlock};
      const id='capsule-10-sealed';
      s.events[id]={...makeEvent(id,10,'Zeitkapsel versiegelt',time),capsule:{letter}};
    });
    render();void flush();return capsuleState();
  }
  const snowSentences=[
    'Mit dir ist jeder Tag ein kleines Wunder, mein Engel.',
    'Ich bin so froh, dass es genau uns gibt.',
    'Wenn ich an dich denke, wird alles leichter.',
    'Du bist mein Zuhause, egal wo wir sind.',
    'Ich liebe dich heute, morgen und an all unseren kleinen und großen Tagen.'
  ];
  function snowState(){return read().snowGlobe||{seen:[],everSeen:[],last:null,round:1};}
  async function snowNext(){
    return change(s=>{
      const p=s.snowGlobe||{seen:[],everSeen:[],last:null,round:1};
      if(p.seen.length===5){p.seen=[];p.round++;}
      const available=[0,1,2,3,4].filter(i=>!p.seen.includes(i));
      const index=available[Math.floor(Math.random()*available.length)];
      p.seen.push(index);if(!p.everSeen.includes(index))p.everSeen.push(index);p.last=index;
      s.snowGlobe=p;return JSON.parse(JSON.stringify(p));
    });
  }
  const dayPlanGroups=[
    {title:'Wie beginnen wir unseren Tag?',label:'Morgenprogramm',options:['Gemeinsam frühstücken gehen','Frühstück im Bett','Lange ausschlafen und kuscheln','Gemeinsam Frühstück machen','Eigener Vorschlag'],icons:['☕','☀','♥','♨','✎']},
    {title:'Was unternehmen wir?',label:'Unternehmung',options:['Shopping','Kino','Eislaufen','Gemeinsamer Ausflug','LEGO zusammenbauen','Überraschungsunternehmung','Eigener Vorschlag'],icons:['♧','▶','❄','↗','▦','✦','✎']},
    {title:'Was essen wir am Abend?',label:'Abendessen',options:['Burger','Pizza','Asiatisch','Gemeinsam kochen','Restaurant deiner Wahl','Eigener Vorschlag'],icons:['☰','◕','♨','♡','♜','✎']},
    {title:'Wie lassen wir den Tag ausklingen?',label:'Abendprogramm',options:['Romantischer Spaziergang','Gemütlicher Filmabend','Gemeinsam zocken','Kuscheln und reden','Spieleabend','Eigener Vorschlag'],icons:['☾','▶','✚','♥','⚄','✎']}
  ];
  function dayPlanState(){return read().dayPlan||{page:-1,choices:['','','',''],custom:['','','','']};}
  function dayPlanMailStatus(){return read().events['dayplan-12-confirmed']?.status||'';}
  function validateDayPlan(p,count=4){
    for(let i=0;i<count;i++)if(!dayPlanGroups[i].options.includes(p.choices[i])||(p.choices[i]==='Eigener Vorschlag'&&!p.custom[i].trim()))throw Error('Bitte wähle für '+dayPlanGroups[i].label+' etwas aus und fülle deinen eigenen Vorschlag aus, falls du ihn gewählt hast.');
  }
  async function dayPlanAction(action){
    const result=await change(s=>{
      const p=s.dayPlan||{page:-1,choices:['','','',''],custom:['','','','']};
      if(p.confirmedAt)return p;
      if(action.type==='choice'||action.type==='custom'){
        const i=action.index;
        if(!Number.isInteger(i)||i<0||i>3)throw Error('Ungültige Planungsseite.');
        if(action.type==='choice'){
          if(!dayPlanGroups[i].options.includes(action.value))throw Error('Bitte wähle eine der Möglichkeiten.');
          p.choices[i]=action.value;
        }else{
          if(typeof action.value!=='string'||action.value.length>600)throw Error('Dein Vorschlag darf höchstens 600 Zeichen lang sein.');
          p.custom[i]=action.value;
        }
      }else if(action.type==='page'){
        if(!Number.isInteger(action.page)||action.page<0||action.page>5)throw Error('Ungültige Planungsseite.');
        if(action.page>1)validateDayPlan(p,action.page-1);
        p.page=action.page;
      }else if(action.type==='confirm'){
        validateDayPlan(p);
        const time=new Date().toISOString();
        p.confirmedAt=time;p.page=6;
        p.voucher={title:'Ein perfekter Tag mit deinem super tollen Noah',date:'Das konkrete Datum legen wir später gemeinsam fest.',items:p.choices.map((v,i)=>v==='Eigener Vorschlag'?p.custom[i]:v)};
        const id='dayplan-12-confirmed';s.events[id]={...makeEvent(id,12,'Perfekter gemeinsamer Tag geplant',time),dayPlan:{items:[...p.voucher.items],custom:[...p.custom]}};
      }else throw Error('Ungültige Aktion.');
      s.dayPlan=p;return JSON.parse(JSON.stringify(p));
    });
    if(action.type==='confirm'){render();void flush();}
    return result;
  }
  function royalState(){return read().royal||{letterOpened:false,page:'hall',active:0,wishes:['','','']};}
  function royalMailStatus(){return read().events['royal-13-confirmed']?.status||'';}
  async function royalAction(action){
    const result=await change(s=>{
      const p=s.royal||{letterOpened:false,page:'hall',active:0,wishes:['','','']};
      if(p.confirmedAt)return JSON.parse(JSON.stringify(p));
      if(action.type==='wish'){
        if(!Number.isInteger(action.index)||action.index<0||action.index>2||typeof action.value!=='string')throw Error('Dieser Wunsch konnte nicht gespeichert werden.');
        p.wishes[action.index]=action.value;
      }else if(action.type==='letter'){p.letterOpened=true;p.page='letter';}
      else if(action.type==='page'){
        if(!['hall','edit','review'].includes(action.page))throw Error('Ungültige Seite.');
        if(action.page==='review'&&p.wishes.some(v=>!v.trim()))throw Error('Bitte trage zuerst alle drei Wünsche ein.');
        if(action.page==='edit'){
          if(!Number.isInteger(action.index)||action.index<0||action.index>2)throw Error('Ungültiges Pergament.');p.active=action.index;
        }p.page=action.page;
      }else if(action.type==='confirm'){
        if(p.wishes.some(v=>!v.trim()))throw Error('Bitte trage zuerst alle drei Wünsche ein.');
        const time=new Date().toISOString();p.confirmedAt=time;p.page='certificate';p.certificate={title:'Die drei königlichen Wünsche meiner Polonesischen Prinzessin',wishes:[...p.wishes]};
        const id='royal-13-confirmed';s.events[id]={...makeEvent(id,13,'Königliche Wünsche bestätigt',time),royal:[...p.wishes]};
      }else throw Error('Unbekannte Aktion.');
      s.royal=p;return JSON.parse(JSON.stringify(p));
    });
    if(action.type==='confirm'){render();void flush();}return result;
  }

  function journeyState(){return read().journey||{levels:{},highscore:0,bestDistance:0,letterUnlocked:false};}
  async function journeyResult(result){
    const value=await change(s=>{
      const p=s.journey||{levels:{},highscore:0,bestDistance:0,letterUnlocked:false};
      if(result.mode==='endless'){
        if(!Number.isFinite(result.distance)||result.distance<0||!Number.isInteger(result.hearts)||result.hearts<0)throw Error('Ungültiges Spielergebnis.');
        const score=Math.floor(result.distance)+result.hearts*25;p.highscore=Math.max(p.highscore,score);p.bestDistance=Math.max(p.bestDistance,result.distance);
      }else{
        const n=result.level,limits=[10,15,20,25,30];
        if(!Number.isInteger(n)||n<1||n>5||(n>1&&!p.levels[n-1])||!Number.isInteger(result.hearts)||result.hearts<0||result.hearts>limits[n-1]||!Number.isFinite(result.elapsed)||result.elapsed<0)throw Error('Ungültiges Levelergebnis.');
        const old=p.levels[n];p.levels[n]={first:old?.first||{hearts:result.hearts,elapsed:result.elapsed},bestHearts:Math.max(old?.bestHearts||0,result.hearts),bestTime:Math.min(old?.bestTime??Infinity,result.elapsed)};
        if([1,2,3,4,5].every(i=>p.levels[i])&&!p.letterUnlocked){
          p.letterUnlocked=true;p.completedAt=new Date().toISOString();
          const id='journey-14-complete';s.events[id]={...makeEvent(id,14,'Alle fünf Level erfolgreich abgeschlossen',p.completedAt),journey:{hearts:Object.values(p.levels).reduce((a,v)=>a+v.first.hearts,0),elapsed:Object.values(p.levels).reduce((a,v)=>a+v.first.elapsed,0)}};
        }
      }s.journey=p;return JSON.parse(JSON.stringify(p));
    });render();void flush();return value;
  }

  function winterState(day){if(day!==16&&day!==17)throw Error('Ungültiges Türchen.');return read().winter?.[day]||WinterGifts.initial(day);}
  async function winterAction(day,action){
    const result=await change(s=>{
      if(day!==16&&day!==17)throw Error('Ungültiges Türchen.');
      const p=WinterGifts.reduce(day,s.winter?.[day],action,new Date().toISOString());
      if(!s.winter)s.winter={};s.winter[day]=p;
      const id='winter-'+day+'-complete';
      if(p.completedAt&&!s.events[id]){
        const type=day===16?'Lebkuchenhaus fertiggestellt':'Alle fünf Tic-Tac-Toe-Schwierigkeitsgrade erfolgreich abgeschlossen';
        s.events[id]={...makeEvent(id,day,type,p.completedAt),winter:{subject:day===16?'Weihnachtswebsite – Unser Lebkuchen-Traumhaus':'Weihnachtswebsite – Noah wurde besiegt!',fields:WinterGifts.summary(day,p)}};
      }
      return JSON.parse(JSON.stringify(p));
    });void flush();return result;
  }
  function rescueState(){return read().rescue18||{levels:{},letterUnlocked:false,voucherUnlocked:false,totalElapsed:0};}
  async function rescueResult(result){
    const value=await change(s=>{
      const p=s.rescue18||{levels:{},letterUnlocked:false,voucherUnlocked:false,totalElapsed:0};
      const n=result.level,limits=[10,12,15,18,20];
      if(!Number.isInteger(n)||n<1||n>5||(n>1&&!p.levels[n-1])||!Number.isInteger(result.hearts)||result.hearts<0||result.hearts>limits[n-1]||!Number.isFinite(result.elapsed)||result.elapsed<0||!Number.isFinite(result.totalElapsed)||result.totalElapsed<0)throw Error('Ungültiges Levelergebnis.');
      const old=p.levels[n];p.levels[n]={first:old?.first||{hearts:result.hearts,elapsed:result.elapsed},bestHearts:Math.max(old?.bestHearts||0,result.hearts),bestTime:Math.min(old?.bestTime??Infinity,result.elapsed)};
      p.totalElapsed=Math.max(p.totalElapsed,result.totalElapsed);
      if([1,2,3,4,5].every(i=>p.levels[i])&&!p.letterUnlocked){
        p.letterUnlocked=true;p.voucherUnlocked=true;p.completedAt=new Date().toISOString();
        const id='rescue-18-complete';s.events[id]={...makeEvent(id,18,'Alle fünf Level erfolgreich abgeschlossen',p.completedAt),rescue:{gifts:Object.values(p.levels).reduce((a,v)=>a+v.first.hearts,0),elapsed:p.totalElapsed}};
      }
      s.rescue18=p;return JSON.parse(JSON.stringify(p));
    });void flush();return value;
  }
  window.ChristmasCalendar={rescueState,rescueResult,winterState,winterAction,journeyState,journeyResult,royalState,royalMailStatus,royalAction,dayPlanGroups,dayPlanState,dayPlanMailStatus,dayPlanAction,snowSentences,snowState,snowNext,capsuleState,saveCapsuleDraft,sealCapsule,openDoor,opened,show,randomIndex,isAdmin,setAdmin,puzzleState,puzzleAction,dinnerTimes,dinnerState,saveDinnerDraft,confirmDinner,wishState,wishMailStatus,saveWishDraft,confirmWishes};
  render();resume();void flush();
})();