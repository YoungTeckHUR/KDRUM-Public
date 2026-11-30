/* All image files, including inactive historical material; no private inputs. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const evidence=require('../../docs/assets/verified-result-images.json').items;
const engineering=require('./engineering-figures.cjs');
const docs=path.resolve(__dirname,'../../docs');
function walk(d){return fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);}
const html=walk(docs).filter(p=>p.endsWith('.html'));const uses=new Map();
for(const file of html){const s=fs.readFileSync(file,'utf8');for(const m of s.matchAll(/(?:src|href)="([^"?#]+)(?:[?#][^"]*)?"/g)){
 if(/^(https?:|data:)/.test(m[1]))continue;const target=path.resolve(path.dirname(file),m[1]);const list=uses.get(target)||new Set();list.add(path.relative(docs,file).replaceAll('\\','/'));uses.set(target,list);
}}
const entries=walk(docs).filter(p=>/\.(svg|png|jpe?g|webp)$/i.test(p)).map(file=>{
 const rel=path.relative(docs,file).replaceAll('\\','/'),usedBy=[...(uses.get(file)||[])];
 const original=evidence.find(x=>x.asset_path===rel);
 const result=/thermal\/(soil|river)-response|wb-result-bars/.test(rel);
 const identity=/branding\/|qr\/|symbol|kwater-ci|institute-qr/.test(rel);
 const historical=/presentation\/|visuals\/(explainers|features|units)\//.test(rel);
 const algorithm=/workflow|finite-volume|local-inertia|parallel|inputstudio|input-readiness|state-save|result-lifecycle|netcdf|rain-methods|rainfall-coverage/.test(rel);
 const damaged=['assets/kdrum-hero-overview.jpg','assets/visuals/explainers/01-grid-distributed.jpg','assets/visuals/explainers/02-rainfall-runoff.jpg','assets/visuals/explainers/11-inputstudio.svg','assets/visuals/kdrum-watershed-hero-approved.jpg'].includes(rel);
 if(damaged&&usedBy.length)throw Error('Damaged image referenced: '+rel);
 const kind=original?original.kind:identity?'identity-or-navigation':result?'verified-simulation-output':algorithm?'numerical-architecture':'physical-concept';
 return {conditions:original?{ko:original.conditionsKo,en:original.conditionsEn}:undefined,caption:original?{ko:original.captionKo,en:original.captionEn}:undefined,resolution:original?{width:original.width,height:original.height}:undefined,publicReview:original?.publicReview,id:rel.replace(/[^a-z0-9]+/gi,'-'),asset_path:rel,kind,usedBy,
  sha256:crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'),bytes:fs.statSync(file).size,
  status:original?'reviewed-original-for-user-review':damaged?'inactive-damaged-excluded-from-current-pages':usedBy.length?(historical?'historical-public-material-with-current-scope-note':result?'existing-public-result-reference':'current-public-illustration'):'retained-inactive-not-current-page',
  provenance:original?original.source:result?(rel.includes('thermal')?'THERMAL_VALIDATION.md and assets/diagrams/thermal/endpoint-data.json':'Existing published water-balance example; no new private basin data imported'):historical?'Existing public illustration; historical labels do not establish current implementation':'Existing repository asset or deterministic reviewed diagram generator',
  verification:original?'Byte-identical source image; caption and public-suitability review in resultImages; no new model run':damaged?'Decode failed in full inventory; repair or replace before any reuse':result?'Original private run was not rerun in website QA; do not extrapolate accuracy':identity?'Identity/navigation asset, outside the four technical illustration categories':'Browser decode and layout audit; visual inspection recorded separately',
  replacement:'Replace this independent file, preserve filename/viewBox, update bilingual caption and this register; generated SVGs also require editing their generator.'};
});
const manifest=JSON.parse(fs.readFileSync(path.join(docs,'visual-assets/manifest.json'),'utf8'));
manifest.inventory=entries;manifest.updated='2026-11-30';manifest.inventoryNote='Four technical kinds: physical-concept, numerical-architecture, verified-simulation-output, verified-software-screenshot. Branding and QR assets are separately identified. Pending actual results/screenshots remain public:false and are not substituted with synthetic results.';
manifest.engineeringImages=Object.entries(engineering.titles).flatMap(([type,titles])=>['ko','en'].map(lang=>({asset_path:engineering.directory+'/'+type+'-'+lang+'.svg',features:Object.keys(engineering.features).filter(id=>engineering.features[id]===type),kind:['system','parallel'].includes(type)?'numerical-architecture':'physical-concept',source:'.github/scripts/engineering-figures.cjs',conditions:'Concept illustration; not to scale; no simulation or observation values',publicReview:'reviewed-concept-for-website-draft',caption:{ko:titles[0],en:titles[1]},resolution:{width:1200,height:720,scalable:true},replacement:'Edit engineering-figures.cjs, run build-site.cjs and visual-inventory.cjs, review both languages.'})));
for(const item of manifest.items){if(item.id==='river-dw-concept'){Object.assign(item,{status:'reviewed-concept-for-website-draft',public:true,source:'.github/scripts/engineering-figures.cjs',asset_path:engineering.directory+'/river1d-ko.svg'});}if(item.id==='river-dw-viewer'){Object.assign(item,{status:'screened-for-requested-website-draft',public:true,source:'Original archived Viewer fixture screen; see resultImages',asset_path:'assets/results-20261130/viewer-1d-profile.png'});}}
fs.writeFileSync(path.join(docs,'visual-assets/manifest.json'),JSON.stringify(manifest,null,2)+'\n');
console.log('Inventoried',entries.length,'images;',entries.filter(e=>e.usedBy.length).length,'referenced by HTML');
