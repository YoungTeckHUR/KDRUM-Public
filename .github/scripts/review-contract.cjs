const fs=require('fs'),assert=require('assert/strict'),katex=require('katex');
const src=require('../../docs/assets/equations.json').formulas,compiled=require('../../docs/assets/equations-mathml.json');
assert.deepEqual(Object.keys(src).sort(),Object.keys(compiled).sort());
for(const [key,tex] of Object.entries(src)){const s=katex.renderToString(tex,{output:'mathml',displayMode:true,throwOnError:true,strict:'error',trust:false});assert.equal(compiled[key],s.slice(s.indexOf('<math'),s.lastIndexOf('</math>')+7),key);}
const ko=fs.readFileSync('docs/ko/index.html','utf8'),en=fs.readFileSync('docs/index.html','utf8');
const math=s=>[...s.matchAll(/<math\b[\s\S]*?<\/math>/g)].map(m=>m[0]);assert.deepEqual(math(ko),math(en));
const reg=require('../../docs/assets/technical-method-register.json').items,review=require('../../docs/assets/capability-review.json').items,numerical=require('../../docs/assets/numerical-review.json').items;
assert.equal(reg.length,47);assert.deepEqual(reg.map(x=>x.id).sort(),numerical.map(x=>x.id).sort());
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
for(const r of reg){assert.equal(r.status,review[r.id].status);for(const t of r.subtopics||[]){assert(ko.includes(escape(t.textKo)),r.id+' Korean subtopic');assert(en.includes(escape(t.textEn)),r.id+' English subtopic');}}
const result={status:'PASS',compiledFormulas:Object.keys(src).length,bilingualMathInstances:math(ko).length,features:47,subtopics:reg.reduce((s,r)=>s+(r.subtopics||[]).length,0)};
console.log(result);if(process.env.CONTRACT_RESULT)fs.writeFileSync(process.env.CONTRACT_RESULT,JSON.stringify(result,null,2));
