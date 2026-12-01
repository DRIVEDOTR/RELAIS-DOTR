const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root=path.join(__dirname,'..'), ctx={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'data/catalogue.js'),'utf8'),ctx);
const hub=ctx.window.HUB;
test('chaque document du catalogue existe, avec un identifiant unique',()=>{
  const ids=new Set();
  for(const d of hub.docs){assert.ok(!ids.has(d.id),'Identifiant dupliqué');ids.add(d.id);assert.ok(fs.existsSync(path.join(root,d.path)),`Document manquant : ${d.path}`);}
  assert.ok(ids.size>0);
});
test('chaque rubrique documentaire est définie et chaque vignette existe',()=>{
  const rubs=new Set(hub.config.rubriques.map(r=>r.id));
  for(const d of hub.docs){assert.ok(rubs.has(d.rub),`Rubrique inconnue : ${d.rub}`);if(d.thumb)assert.ok(fs.existsSync(path.join(root,d.thumb)),`Vignette manquante : ${d.thumb}`);}
});
test('les étapes documentaires référencées sont résolubles',()=>{
  const steps=[...(hub.config.parcours||[]).flatMap(p=>p.steps||[]),...(hub.config.route?.relais||[]).flatMap(r=>(r.moments||[]).flatMap(m=>m.docs||[]))];
  assert.ok(steps.length>0);
  for(const step of steps){assert.ok(step.path||step.dossier||step.pending,"Étape non définie");if(step.path)assert.ok(hub.docs.some(d=>d.id===step.path||d.path===step.path),'Document d’étape absent');if(step.dossier)assert.ok(hub.docs.some(d=>d.path.startsWith(step.dossier+'/')),'Dossier d’étape vide');}
});

test('export CSV neutralise les formules et préserve accents et guillemets',()=>{
  const source=fs.readFileSync(path.join(root,'assets/app.js'),'utf8');
  const start=source.indexOf('var q = function (v)');
  const end=source.indexOf(', base =',start);
  const quote=vm.runInNewContext(source.slice(start,end)+';q');
  for(const value of ['=1+1','+SUM(A1)','-1+2','@SUM(A1)','  =1+1'])assert.ok(quote(value).startsWith('"\''));
  assert.equal(quote('équipe "A"'),'"équipe ""A"""');
});
