/* Guard against maturity/status contradictions in the public Visual Guide. */
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'../..');
const content=JSON.parse(fs.readFileSync(path.join(root,'docs/assets/site-content.json'),'utf8'));
const siteJs=fs.readFileSync(path.join(root,'docs/assets/site.js'),'utf8');

function assert(condition,message){
  if(!condition){
    console.error(`FAIL: ${message}`);
    process.exitCode=1;
  } else {
    console.log(`PASS: ${message}`);
  }
}

const items=Array.isArray(content.items)?content.items:[];
const waterQualityDisabled=items.some(item=>
  item.s==='DISABLED / REDEVELOPMENT' &&
  /수질|water[- ]?quality/i.test(`${item.ko||''} ${item.en||''} ${item.sumKo||''} ${item.sumEn||''} ${item.nowKo||''} ${item.nowEn||''}`)
);

assert(waterQualityDisabled,'water-quality capability remains explicitly disabled/redevelopment');
const html=fs.readFileSync(path.join(root,'docs/media.html'),'utf8');
assert((html.match(/data-water-quality-note/g)||[]).length===2,'bilingual status shown even without scripting');
for(const lang of ['ko','en']){
 const gallery=html.split('id="gallery-'+lang+'"')[1].split('</article>');
 for(const i of [1,6])assert(gallery[i].includes(lang==='ko'?'D층 저장·지연 복귀 구현':'D-layer storage and delayed return implemented'),'D-layer extension in '+lang+' illustration '+(i+1));
 assert(gallery[3].includes(lang==='ko'?'반응성 수질 항목은 현재 비활성':'Reactive water-quality outputs shown in the diagram are disabled'),'water-quality status beside diagram in '+lang);
 for(let i=0;i<18;i++)assert(gallery[i].includes('class="gallery-topic"'),'link from '+lang+' illustration '+(i+1));
}
if(process.exitCode) process.exit(process.exitCode);
console.log('Media maturity/status consistency checks passed.');
