const assert=require('node:assert/strict'),S=require('../rose-state');
const values=new Map([['unrelated','unchanged']]);const storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};
assert.equal(S.read(storage).bouquet,false);
for(const id of [3,0,4,1]){S.update(storage,'bloom',id);assert.equal(S.read(storage).current,id);assert(S.read(storage).bloomed.includes(id));S.update(storage,'read',id);assert.equal(S.read(storage).bouquet,false);}
S.update(storage,'bloom',2);assert.equal(S.read(storage).bouquet,false);S.update(storage,'read',2);assert(S.read(storage).bouquet&&S.read(storage).letterUnlocked);assert.equal(S.read(storage).read.length,5);
S.update(storage,'read',2);S.update(storage,'bloom',0);assert.equal(S.read(storage).read.length,5);assert.equal(S.read(storage).bloomed.length,5);S.update(storage,'letter');assert(S.read(storage).letterRead);assert.equal(values.get('unrelated'),'unchanged');
assert.throws(()=>S.update(storage,'read',6));
console.log('PASS arbitrary order, reload state, separate bloom/read progress, bouquet/letter unlock, repeat reads, isolated storage.');
