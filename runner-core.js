/* Two-lane runner simulation. Units are metres and seconds. No DOM or network. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.RomanticRunnerCore=api;})(typeof window!=='undefined'?window:globalThis,()=>{
'use strict';
const MIN_SPEED=10,ACCEL=.0539,LANE_TIME=.18,JUMP_V=8,GRAVITY=16,SLIDE_TIME=.85;
const variants={jump:['log','gifts-low','fence','snow','gap'],slide:['branch','arch','garland','barrier'],block:['tree','gifts','rock','snowman','wall']};
function rng(seed){return()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296;};}
function create(seed=1){return {seed,random:rng(seed),elapsed:0,distance:0,speed:MIN_SPEED,lane:0,x:-1.3,fromX:-1.3,switchTime:LANE_TIME,y:0,vy:0,slide:0,slidePose:0,land:0,hearts:0,rows:[],coins:[],nextZ:40,nextId:0,dead:false,events:[],hit:null};}
function command(s,key){if(s.dead)return;if(key==='left'||key==='right'){const lane=key==='left'?0:1;if(s.lane!==lane){s.lane=lane;s.fromX=s.x;s.switchTime=0;s.events.push('lane');}}else if(key==='jump'&&s.y===0&&s.slide<=0){s.vy=JUMP_V;s.events.push('jump');}else if(key==='slide'&&s.y===0&&s.vy===0&&s.slide<=0){s.slide=SLIDE_TIME;s.events.push('slide');}}
function generate(s){while(s.nextZ<s.distance+Math.max(180,(s.speed+ACCEL*10)*8)){const r=s.random,progress=Math.min(1,s.nextZ/1800),blocked=r()<.5?0:1;let kinds=['none','none'];kinds[blocked]=['jump','slide','block'][Math.floor(r()*3)];
 // One clear lane, or one shared action. The spacing exceeds every action + lane transition.
 if(s.nextId>3&&r()<progress*.38){if(r()<.5){const type=r()<.5?'jump':'slide';kinds=[type,type];}else{kinds[blocked]='block';kinds[1-blocked]=r()<.5?'jump':'slide';}}
 const row={id:s.nextId++,z:s.nextZ,kinds,variants:kinds.map(k=>k==='none'?'none':variants[k][Math.floor(r()*variants[k].length)])};s.rows.push(row);
 for(let lane=0;lane<2;lane++){
  const kind=kinds[lane];if(kind==='block')continue;const height=kind==='jump'?1.5:kind==='slide'?.35: r()<.3?1.5:.85;
  for(let j=0;j<3;j++)s.coins.push({id:`${row.id}-${lane}-${j}`,z:row.z+(j-1)*3,lane,y:height,taken:false});
 }
 s.nextZ+=Math.max(22,Math.sqrt(s.speed*s.speed+2*ACCEL*Math.max(0,s.nextZ-s.distance))+ACCEL*3)*(1.6+r()*.65);
 }
 s.rows=s.rows.filter(row=>row.z>s.distance-8);s.coins=s.coins.filter(coin=>coin.z>s.distance-8);
}
function step(s,dt){s.events=[];if(s.dead)return;const old=s.distance;s.elapsed+=dt;s.speed=MIN_SPEED+ACCEL*s.elapsed;s.distance+=s.speed*dt;s.switchTime=Math.min(LANE_TIME,s.switchTime+dt);const u=s.switchTime/LANE_TIME,ease=u*u*(3-2*u);s.x=s.fromX+((s.lane===0?-1.3:1.3)-s.fromX)*ease;
 s.slide=Math.max(0,s.slide-dt);s.slidePose+=(Number(s.slide>0)-s.slidePose)*Math.min(1,dt*22);s.land=Math.max(0,s.land-dt);
 if(s.vy!==0||s.y>0){s.vy-=GRAVITY*dt;s.y+=s.vy*dt;if(s.y<=0){s.y=0;s.vy=0;s.land=.12;s.events.push('land');}}
 generate(s);
 for(const row of s.rows){if(row.z+1<old||row.z-1>s.distance)continue;for(let lane=0;lane<2;lane++){if(Math.abs(s.x-(lane===0?-1.3:1.3))>1.02)continue;const kind=row.kinds[lane];const safe=kind==='none'||(kind==='jump'&&s.y>(row.variants[lane]==='gap'?.45:.72))||(kind==='slide'&&s.slide>0&&s.y===0);if(!safe){s.dead=true;s.hit={kind,variant:row.variants[lane],lane};s.events.push('collision');return;}}}
 for(const coin of s.coins){if(coin.taken||coin.z+1<old||coin.z-1>s.distance)continue;const bodyY=s.y+(s.slide>0?.35:.85);if(Math.abs(s.x-(coin.lane===0?-1.3:1.3))<.8&&Math.abs(bodyY-coin.y)<.62){coin.taken=true;s.hearts++;s.events.push('heart');}}
}
return {MIN_SPEED,ACCEL,LANE_TIME,JUMP_V,GRAVITY,SLIDE_TIME,variants,create,command,generate,step,score:s=>Math.floor(s.distance)+s.hearts*25};
});
