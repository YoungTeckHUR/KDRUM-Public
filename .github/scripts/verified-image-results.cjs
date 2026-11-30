'use strict';
const {items}=require('../../docs/assets/verified-result-images.json');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(id,lang,pre=''){
 const selected=items.filter(x=>x.features.includes(id));if(!selected.length)return '';
 const ko=lang==='ko',suffix=ko?'Ko':'En';
 return `<section class="verified-visuals" aria-label="${ko?'실제 프로그램 화면 및 연구계산 결과':'Original application and research-output images'}"><h4>${ko?'실제 화면·계산 산출물':'Original screens and computed outputs'}</h4>${selected.map(x=>{
 const src=pre+x.asset_path,caption=x['caption'+suffix],condition=x['conditions'+suffix];
 return `<figure class="figure verified-result" data-result-id="${x.id}"><a href="${src}" data-enlarge data-caption="${esc(caption+' — '+condition)}" aria-label="${esc((ko?'원본 확대: ':'Enlarge original: ')+caption)}"><img src="${src}" width="${x.width}" height="${x.height}" alt="${esc(caption)}" loading="lazy" decoding="async"></a><figcaption><strong>${esc(caption)}</strong><p>${esc(condition)}</p><small>${ko?'원본 축·단위·범례·값 보존 · 관측 정확도 검증과 구분':'Original axes, units, legends and values preserved · separate from observation-based validation'}</small><a href="${src}" data-enlarge data-caption="${esc(caption+' — '+condition)}">${ko?'원본 확대 ↗':'Enlarge original ↗'}</a></figcaption></figure>`;
 }).join('')}</section>`;
}
module.exports={render};
