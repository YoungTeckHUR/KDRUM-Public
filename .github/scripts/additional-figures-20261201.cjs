'use strict';
/* Additional approved comparison diagrams, independent original SVGs and bilingual metadata. */
function makeAPI(metadata){
 const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const records=metadata.items.concat(metadata.reused||[]);
 const ids=[...new Set(records.flatMap(x=>x.anchors.map(a=>a.replace(/^cap-/,""))))];
 function record(id,lang){return records.find(x=>x.language===lang&&x.anchors.includes("cap-"+id));}
 function asset(id,lang,pre=""){const a=record(id,lang);if(!a)return null;return {src:pre+a.asset_path,width:a.width,height:a.height,title:a.title,caption:a.caption,alt:a.alt,reviewed:true,shared:a.anchors.length>1,sharedGroup:a.topic};}
 function approvedShare(){return false;}
 function figure(id,lang){
  const ko=lang==="ko",a=asset(id,lang,ko?"../":""),scope=ko?"개념도 · 실제 계산 결과나 현장 운영자료가 아닙니다.":"Concept illustration · not model output or field-operation data.",caption=esc(a.caption),label=ko?"확대해서 보기 ↗":"Enlarge ↗";
  return `<figure class="figure feature-reference reviewed-figure" data-reference-feature="${id}" data-reviewed-visual="${a.sharedGroup}"><a class="feature-reference-image" href="${a.src}" data-enlarge data-caption="${caption}" aria-label="${esc((ko?"그림 확대: ":"Enlarge: ")+a.title)}"><img src="${a.src}" alt="${esc(a.alt)}" width="${a.width}" height="${a.height}" loading="lazy" decoding="async"></a><figcaption><strong>${esc(a.title)}</strong><p>${caption}</p><small>${scope}</small><a href="${a.src}" data-enlarge data-caption="${caption}">${label}</a></figcaption></figure>`;
 }
 function apply(html,lang){
  const counts={};const ko=lang==="ko";
  const result=html.split(/(?=<details class="capability" id="cap-)/).map(part=>{
   const id=part.match(/^<details class="capability" id="cap-([^"]+)"/)?.[1];if(!ids.includes(id))return part;
   counts[id]=(counts[id]||0)+1;
   const a=asset(id,lang),replacement=figure(id,lang);
   const re=/<figure class="figure feature-reference(?: [^"]*)?"[^>]*>[\s\S]*?<\/figure>/;
   if(re.test(part)){part=part.replace(re,()=>replacement);}
   else{const marker=/<div class="feature-answer">[\s\S]*?<\/div>/;if(!["dam-scenario","junction","rain-qc","run-report","subcal"].includes(id)||!marker.test(part))throw Error("Expected existing primary figure: "+id);part=part.replace(marker,s=>s+replacement);}
   const reading=/<div class="figure-reading"><h4>[^<]*<\/h4><p>[\s\S]*?<\/p><\/div>/;
   const cue=`<div class="figure-reading"><h4>${ko?"그림에서 볼 부분":"Reading the illustration"}</h4><p>${esc(a.alt)}</p></div>`;
   if(reading.test(part))part=part.replace(reading,()=>cue);else{const intro=/<details class="technical-details"><summary>[^<]*<\/summary>/;if(!intro.test(part))throw Error("Missing technical details: "+id);part=part.replace(intro,s=>s+cue);}
   return part;
  }).join("");
  for(const id of ids)if(counts[id]!==1)throw Error("Missing or duplicate capability "+id);
  return result.replace(/<article class="media-card concept-card[^"]*" id="concept-(runoff|dlayer)"[^>]*>[\s\S]*?<\/article>/g,(old,id)=>{const a=asset(id,lang,ko?"../":""),title=old.match(/<h3>[\s\S]*?<\/h3>/)[0],cap=esc(a.caption),label=ko?"크게 보기 ↗":"Enlarge ↗";return `<article class="media-card concept-card reviewed-figure" id="concept-${id}" data-reviewed-visual="${id}"><a href="${a.src}" data-enlarge data-caption="${cap}" aria-label="${ko?"그림 크게 보기":"Enlarge diagram"}"><img src="${a.src}" alt="${esc(a.alt)}" width="${a.width}" height="${a.height}" loading="lazy" decoding="async"></a><div class="media-body">${title}<p>${cap}</p><div class="concept-links"><a href="${a.src}" data-enlarge data-caption="${cap}">${label}</a><a href="#cap-${id}">${ko?"관련 기능 →":"Capability →"}</a></div></div></article>`;});
 }
 const inventory=metadata.items.map(m=>({asset_path:m.asset_path,topic:m.topic,kind:"physical-concept",caption:Object.fromEntries(["ko","en"].map(l=>[l,metadata.items.find(a=>a.topic===m.topic&&a.language===l).caption])),resolution:{width:m.width,height:m.height,scalable:true},conditions:"Explanatory schematic; not an observed or numerical result or approved operating schedule",provenance:"2026-12-01 supplied bilingual scientific comparison schematic; detail follow-up integrated 2026-12-02"}));
 return {asset,approvedShare,apply,ids,inventory,metadata};
}
module.exports=makeAPI(require('../../docs/visual-assets/additional-figures-20261201.json'));
