/* One bilingual register supplies the additional topics in every feature. */
'use strict';
const register=require('../../docs/assets/technical-method-register.json');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(id,lang){
 const item=register.items.find(x=>x.id===id);if(!item)throw Error('Missing method '+id);
 const ko=lang==='ko';
 return (item.subtopics||[]).map((t,n)=>`<section class="method-subtopic" id="method-${id}-${n+1}"><h4>${esc(t[lang])}</h4><p>${esc(t[ko?'textKo':'textEn'])}</p>${t.equation?`<div class="equation"><div class="formula" role="math">${esc(t.equation)}</div>${t.unitsKo?`<p>${esc(t[ko?'unitsKo':'unitsEn'])}</p>`:''}</div>`:''}</section>`).join('');
}
function search(id){const r=register.items.find(x=>x.id===id);return (r?.subtopics||[]).map(t=>t.ko+' '+t.en).join(' ');}
module.exports={render,search};
