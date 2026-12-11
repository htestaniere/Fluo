/* Tests du moteur : npm test (Node 18 ou plus). */
const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const ctx=vm.createContext({console});
for(const f of ['src/data.js','src/engine.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',f),'utf8'),ctx,{filename:f});
const get=n=>vm.runInContext(n,ctx);
const analyse=get('analyse'),docCheck=get('docCheck'),mask=get('mask');
const J=v=>JSON.parse(JSON.stringify(v)); // tableaux venant du contexte vm
const ids=(t,o)=>analyse(t,o).list.map(x=>x.id);

test('faux amis et constructions fautives',()=>{
  const r=ids('Actually, this method allows to reduce the error. Eventually, it depends of the gain.');
  for(const id of ['actually','allowto','eventually','dependof'])assert.ok(r.includes(id),id);
});
test('suggestions avec la bonne forme du verbe',()=>{
  const x=analyse('The tests were realized on the bench.').list.find(i=>i.id==='realise');
  assert.deepEqual(J(x.alts.slice(0,2)),['carried out','performed']);
});
test('contractions',()=>{assert.deepEqual(J(analyse("We don't know.").list.find(i=>i.id==='contr').alts),['do not'])});
test('texte propre : aucune erreur',()=>{
  const r=analyse('The proposed controller reduces the roll angle by 35% compared with the passive configuration.').list;
  assert.equal(r.filter(x=>x.t==='e').length,0);
});
test('répétitions : seulement si rapprochées',()=>{
  const near='Fig. 1 shows the roll. Fig. 2 shows the yaw. Fig. 3 shows the pitch.';
  assert.ok(ids(near).includes('show'));
  const far=['Fig. 1 shows the roll.',...Array(80).fill('The vehicle is stable at low speed.'),'Fig. 2 shows the yaw.',...Array(80).fill('The vehicle is stable at low speed.'),'Fig. 3 shows the pitch.'].join(' ');
  assert.ok(!ids(far).includes('show'));
});
test('« the use of » n\'est pas compté comme le verbe use',()=>{
  assert.ok(!ids('The use of a damper, the use of a valve and the use of a sensor.').includes('use'));
});
test('LaTeX : maths, commentaires et commandes ignorés',()=>{
  const t='\\section{Intro}\nThe gain $actually$ is set % actually a comment\nas in \\cite{actually}.';
  const r=analyse(t,{fmt:'auto'});
  assert.ok(r.tex);assert.equal(r.list.filter(x=>x.id==='actually').length,0);
  assert.equal(mask(t).length,t.length);
});
test('LaTeX : une erreur en prose reste détectée',()=>{
  assert.ok(ids('\\section{Intro}\nActually, the model in \\cite{a} is used.').includes('actually'));
});
test('acronymes',()=>{
  assert.ok(ids('The MPC is fast.').includes('acro-undef'));
  assert.ok(!ids('Model predictive control (MPC) is used. The MPC is fast.').includes('acro-undef'));
  assert.ok(ids('The MPC is fast. Model predictive control (MPC) is used.').includes('acro-before'));
});
test('trait d\'union incohérent',()=>{assert.ok(ids('A semi-active damper. A semi active valve. A semi-active law.').includes('hyphen'))});
test('glossaire',()=>{
  const x=analyse('The shock absorbers are tuned.',{gloss:'damper: shock absorber'}).list.find(i=>i.id==='gloss');
  assert.ok(x);assert.deepEqual(J(x.alts),['dampers']);
});
test('règles personnelles',()=>{
  const x=analyse('In the frame of this project, we work.',{personal:'in the frame of => as part of # calque'}).list.find(i=>i.id.startsWith('perso:'));
  assert.ok(x);assert.deepEqual(J(x.alts),['as part of']);
});
test('mot ignoré',()=>{
  const r=analyse('Actually, it works.');const k=r.list.find(i=>i.id==='actually').key;
  assert.ok(!analyse('Actually, it works.',{ign:new Set([k])}).list.some(i=>i.id==='actually'));
});
test('orthographe UK / US imposée',()=>{assert.ok(ids('The modeling is done.',{variant:'uk'}).includes('variant'))});
test('phrases longues',()=>{assert.ok(ids(Array(35).fill('word').join(' ')+'.').includes('long'))});
test('article : renvois, figures non citées, ordre',()=>{
  const d=docCheck(get('SAMPLE_TEX'),{absLimit:40});
  const m=d.problems.map(p=>p.msg).join('\n');
  assert.match(m,/fig:valve.*jamais citée/);
  assert.match(m,/tab:param/);
  assert.match(m,/pas citées dans l'ordre/);
  assert.match(m,/Résumé de \d+ mots/);
  assert.ok(d.sections.length>=3);
});
