/* Explicit 2026-11-13 review contract: protect accuracy, not obsolete status labels. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..');
const current=require('./current-content.cjs');
const data=require('../../docs/assets/site-content.json');
current.validate(data);
assert.equal(current.review.revision,require('../../docs/assets/technical-method-register.json').revision);
for(const lang of ['ko','en']){
 const file=path.join(root,'docs',lang==='ko'?'ko/index.html':'index.html');
 const html=fs.readFileSync(file,'utf8');
 assert.equal((html.match(/data-methodology-for=/g)||[]).length,47,lang+' methodology coverage');
 assert.equal((html.match(/class="detail-status lifecycle-status"/g)||[]).length,47,lang+' separate lifecycle axes');
 for(const i of data.items){assert.ok(html.includes(`data-methodology-for="${i.id}"`),i.id+' detail');const r=current.review.items[i.id];assert.ok(r[lang].mechanism.trim(),i.id+' mechanism required');assert.notEqual(r[lang].mechanism,r[lang].summary,i.id+' mechanism must add detail');}
 for(const c of current.theory.chapters)assert.ok(html.includes(`id="${c.id}"`),lang+' chapter '+c.id);
 for(const id of ['dwnet','junction','local-inertia','coupling','wb-1d2d']){
  const marker=`id="cap-${id}"`,p=html.indexOf(marker),end=html.indexOf('<details class="capability"',p+marker.length);
  const card=html.slice(p,end<0?undefined:end);
  assert.ok(card.includes('data-status="COMPLETED"'),id+' complete');
  assert.ok(!/ACTIVE DEVELOPMENT|VALIDATED DEVELOPMENT|개발 중|개발중|under development|remains in development/.test(card),id+' no contradictory status');
 }
 assert.ok(html.includes('netcdf')&&html.includes('MyWater'));
}
for(const name of ['DEVELOPMENT_STATUS.md','CAPABILITY_ATLAS.md','CAPABILITIES.md','MODEL_CARD.md','TECHNICAL_METHODS.md','ROADMAP.md','llms.txt','docs/llms.txt']){
 const s=fs.readFileSync(path.join(root,name),'utf8');assert.ok(s.includes(current.review.revision),name+' dated current review');
 assert.ok(!s.includes('public maturity baseline reviewed 2026-10-01'),name+' no frozen status baseline');
}
assert.equal(current.theory.chapters.length,8);
assert.ok(current.theory.chapters.some(c=>c.id==='numerical-estuary'));
assert.ok(data.media.featureStatus[11][1].includes('개발 완료'));
assert.ok(data.media.featureStatus[13][1].includes('개발 완료'));
console.log('PASS 47 bilingual method/status records, completed hydraulics, eight theory chapters, 3-axis availability and current docs');

for(const lang of ['ko','en']){
 for(const stem of ['model-workflow','river-floodplain']){
  const svg=fs.readFileSync(path.join(root,'docs/assets/diagrams',stem+'-'+lang+'.svg'),'utf8');
  assert.ok(!/IN DEVELOPMENT|in development|developing hydraulic|개발 중|개발·검증 단계/.test(svg),stem+' '+lang+' completed SVG labels');
  assert.ok(lang==='ko'?svg.includes('개발 완료'):/complete|COMPLETED/.test(svg),stem+' '+lang+' current label');
 }
 const p=fs.readFileSync(path.join(root,'docs/assets/diagrams/program-workflow-'+lang+'.svg'),'utf8');
 assert.ok(!/수리 확장 개발|통합 개발 중|INTEGRATION DEV\./.test(p),'Core/output diagram status '+lang);
}
console.log('PASS editable overview SVG status matches the reviewed implementation');

// The hero and search guide must describe the same completed hydraulic scope.
for (const file of ['docs/index.html','docs/ko/index.html','docs/seo-kdrum.html']) {
 const html=fs.readFileSync(path.join(root,file),'utf8');
 assert.ok(!/active extensions of this hydrologic foundation|하천수리와 홍수범람 해석을 확장하고 있습니다|확립된 수문 기능과 개발·연구 단계의 확장/.test(html),file+' no outdated introductory copy');
}
console.log('PASS bilingual introduction and search guide match completed hydraulics');

assert.equal(current.review.items['river-viewer'].status,'COMPLETED / RELEASE PLANNED');
for (const lang of ['ko','en']) {
 const html=fs.readFileSync(path.join(root,'docs',lang==='ko'?'ko/index.html':'index.html'),'utf8');
 const p=html.indexOf('data-methodology-for="river-viewer"');
 assert.ok(p>=0,'1D viewer methodology retained');
 assert.ok(html.includes(lang==='ko'?'개발 완료 · 정식 배포 예정':'Complete · official distribution planned'));
}
console.log('PASS completed 1D viewer and planned official distribution in both languages');
