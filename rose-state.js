/* Door 15 owns a separate key; existing calendar progress is never rewritten. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.RoseGardenState=api;})(typeof window!=='undefined'?window:globalThis,()=>{
'use strict';
const KEY='christmas-time-live-roses15-2026-v1';
function empty(){return {version:1,bloomed:[],read:[],bouquet:false,letterUnlocked:false,letterRead:false,current:null};}
function read(storage){const raw=storage.getItem(KEY);if(!raw)return empty();const s=JSON.parse(raw);if(s.version!==1||!Array.isArray(s.bloomed)||!Array.isArray(s.read))throw Error('Dein Rosenfortschritt kann gerade nicht gelesen werden.');return {...empty(),...s};}
function update(storage,action,id){const s=read(storage);if(['bloom','read'].includes(action)&&(!Number.isInteger(id)||id<0||id>4))throw Error('Ungültige Rose.');if(action==='bloom'){s.bloomed=Array.from(new Set([...s.bloomed,id]));s.current=id;}if(action==='read'){s.bloomed=Array.from(new Set([...s.bloomed,id]));s.read=Array.from(new Set([...s.read,id]));s.current=null;if(s.read.length===5&&s.bloomed.length===5){s.bouquet=true;s.letterUnlocked=true;}}if(action==='letter'&&s.letterUnlocked)s.letterRead=true;storage.setItem(KEY,JSON.stringify(s));return s;}
return {KEY,empty,read,update};
});
