/* Current implementation descriptions, independently from validation and release status. */
'use strict';
const review=require('../../docs/assets/capability-review.json');
const theory=require('../../docs/assets/theory-current.json');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels={
 'ESTABLISHED':['확립된 기능','Established'],
 'IMPLEMENTED / RELEASE PLANNED':['구현 완료 · 정식 배포 예정','Implemented · official distribution planned'],
 'IMPLEMENTED':['구현 완료','Implemented'],
 'COMPLETED':['개발 완료','Development complete'],
 'COMPLETED / SELECTIVE':['개발 완료 · 선택 적용','Complete · selected configurations'],
 'IMPLEMENTED / SELECTIVE':['구현 · 조건부 적용','Implemented · conditional use'],
 'ESTABLISHED / MODERNIZING':['구현 · 성능 개선','Implemented · performance refinement'],
 'ACTIVE DEVELOPMENT':['도구 개발 중','Tool in development'],
 'RELEASE CANDIDATE':['공개 준비 중','Release candidate'],
 'SEPARATE DEVELOPMENT':['별도 도구 개발','Separate tool development'],
 'COMPLETED / RELEASE PLANNED':['개발 완료 · 정식 배포 예정','Complete · official distribution planned'],
 'RESEARCH FUNCTION':['연구 기능','Research function'],
 'EXPERIMENTAL':['실험 연구모형','Experimental research model'],
 'DISABLED / REDEVELOPMENT':['비활성 · 재개발 대상','Disabled · redevelopment'],
};
const label=(status,lang)=>{if(!labels[status])throw Error('Unreviewed status '+status);return labels[status][lang==='ko'?0:1];};
function badgeType(s){return /^(ESTABLISHED|IMPLEMENTED|COMPLETED)/.test(s)?'established':s.startsWith('DISABLED')?'disabled':/RESEARCH|EXPERIMENTAL|RELEASE/.test(s)?'research':'development';}
function refs(ids,lang){return `<p class="method-references"><strong>${lang==='ko'?'이론·자료 근거':'Theory and data references'}</strong> ${ids.map(id=>{const r=review.references[id];if(!r)throw Error('Missing reference '+id);return `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.label)} ↗</a>`;}).join(' · ')}</p>`;}
const chapterLabels={
 'numerical-processes':['격자 수문과 토양층별 저장','Cell hydrology and storage'],
 'numerical-equations':['운동파와 동역학파 방정식','Kinematic and dynamic wave equations'],
 'numerical-discretization':['격자별 유량과 저장량 계산','Discharge and storage by cell'],
 'numerical-1d-implementation':['하천망의 수위·유량 계산','Stage and discharge in a river network'],
 'numerical-2d-implementation':['국부관성과 완전 천수방정식 비교','Local inertia and full shallow water equations'],
 'numerical-exchange':['하천과 범람원의 교환량 계산','River–floodplain exchange'],
 'numerical-operations':['구조물·저수지 운영과 보정','Structures, reservoir operation and calibration'],
 'numerical-state-data':['상태 저장과 결과 파일·병렬계산','Saved states, output files and parallel execution'],
 'numerical-thermal':['토양온도와 하천수온 계산','Soil and river temperature'],
 'numerical-estuary':['하구의 연직 흐름과 수온·염분 계산','Vertical flow, temperature and salinity in the estuary']
};
function feature(item,lang){const r=review.items[item.id];if(!r)throw Error('Missing reviewed capability '+item.id);const d=r[lang],ko=lang==='ko';
 return `<div class="feature-methodology" data-methodology-for="${item.id}"><h4>${ko?'입력자료와 연결 조건':'Inputs and connection requirements'}</h4><p>${esc(d.inputs)}</p>${r.equation?`<div class="equation"><h4>${ko?'이론·계산 관계':'Governing or calculation relationship'}</h4><div class="formula" role="math" aria-label="${esc(d.symbols)}">${esc(r.equation)}</div><p>${esc(d.symbols)}</p></div>`:''}${refs(r.references,lang)}<a class="numerical-link" href="#${chapterFor(item.id)}">${chapterLabels[chapterFor(item.id)][ko?0:1]} →</a></div>`;
}
function chapterFor(id){
 if(id==='estuary')return 'numerical-estuary';
 if(['kw-hill','kw-river'].includes(id))return 'numerical-equations';
 if(id==='wb')return 'numerical-discretization';
 if(id==='river-viewer')return 'numerical-1d-implementation';
 if(id==='viewer')return 'numerical-2d-implementation';
 if(id==='temperature')return 'numerical-thermal';if(['dwnet','junction'].includes(id))return 'numerical-1d-implementation';if(['local-inertia','fullswe','multires','flood-extras'].includes(id))return 'numerical-2d-implementation';if(['coupling','wb-1d2d','channelbed'].includes(id))return 'numerical-exchange';if(['structures','dam-operation','dam-forecast','dam-scenario','optimization','subcal'].includes(id))return 'numerical-operations';if(['ga','runoff','continuous','et','snow','dlayer','river-infil','rain-spatial','rain-methods','rain-qc','slope-separate'].includes(id))return 'numerical-processes';return 'numerical-state-data';}
function lifecycle(item,lang){const r=review.items[item.id],ko=lang==='ko';return `<div class="detail-status lifecycle-status" data-review-date="${review.revision}"><h4>${ko?'구현 상태 · 적용 검증 · 배포':'Implementation · application · distribution'}</h4><dl><dt>${ko?'현재 구현':'Current implementation'}</dt><dd>${esc(label(r.status,lang))}</dd><dt>${ko?'적용 시 확인':'Application check'}</dt><dd class="interpretation-check"><p>${esc(r[lang].check)}</p></dd><dt>${ko?'공식 배포':'Official distribution'}</dt><dd>${item.id==='temperature'?(ko?'수온 기능은 개발 버전에 구현됐으며 정식 배포를 준비 중입니다.':'The temperature feature is implemented in the development version of Core, with official distribution planned. Inclusion in the current MyWater installer is not confirmed.'):''} <a href="#download">${ko?'MyWater 배포 안내와 버전 확인 방법':'How to check the MyWater release'} →</a></dd></dl></div>`;}
function legend(lang){
 const L=(k,e)=>lang==='ko'?k:e;
 return `<aside class="implementation-legend"><strong>${L('하천과 범람원을 연결하는 방법','Linking the river and floodplain')}</strong><p>${L('개발 버전에서는 1차원 하천 해석과 2차원 국부관성 범람 해석을 연결해 월류량과 복귀량을 주고받습니다. 완전 천수방정식(Full SWE)은 선택한 2차원 영역에서 사용하며, 이 방식과 1차원 하천의 양방향 연계는 지원하지 않습니다.','The development version exchanges overbank and return flows between the 1D river and the 2D local-inertia solver. The full shallow water equations (Full SWE) are available for selected 2D domains without this two-way river coupling.')}</p><p class="small">${L('기능 이름 위의 표시는 개발 버전의 구현 상태입니다. 특정 유역의 예측 정확도는 관측자료로 평가하고, 공식 배포판에 포함된 기능은 배포 문서에서 확인하세요.','Status labels refer to the development version. Check accuracy against observations for each basin and consult the release notes for features in the official distribution.')}</p><a href="#cap-coupling">${L('하천과 범람원의 양방향 연계','Two-way exchange')} →</a> <a href="#cap-fullswe">${L('Full SWE 적용 범위','Full SWE scope')} →</a></aside>`;
}
function renderTheory(lang){const ko=lang==='ko';return theory.chapters.map(c=>`<details class="numerical-topic" id="${c.id}" data-theory-review="${theory.revision}"><summary>${esc(c[ko?'titleKo':'titleEn'])}</summary><div class="numerical-body">${c.sections.map(s=>`<h3>${esc(s[ko?'headingKo':'headingEn'])}</h3><p>${esc(s[ko?'textKo':'textEn'])}</p>${s.equation?`<div class="equation"><div class="formula" role="math" aria-label="${esc(s[ko?'unitsKo':'unitsEn'])}">${esc(s.equation)}</div><p>${esc(s[ko?'unitsKo':'unitsEn'])}</p></div>`:''}`).join('')}${refs(c.references,lang)}</div></details>`).join('');}
function validate(data){const assert=require('node:assert/strict');assert.equal(Object.keys(review.items).length,47);assert.deepEqual(data.items.map(i=>i.id).sort(),Object.keys(review.items).sort());for(const i of data.items){const r=review.items[i.id];assert.equal(i.s,r.status,i.id+' current status');for(const l of ['ko','en'])for(const key of ['summary','inputs','mechanism','outputs','check'])assert.ok(r[l][key]?.trim(),`${i.id} ${l} ${key}`);for(const id of r.references)assert.ok(review.references[id],id);}for(const id of ['dwnet','junction','local-inertia','coupling','wb-1d2d'])assert.equal(review.items[id].status,'COMPLETED');assert.equal(review.items.fullswe.status,'COMPLETED / SELECTIVE');assert.equal(review.items.wq.status,'DISABLED / REDEVELOPMENT');}
module.exports={review,theory,labels,label,badgeType,feature,lifecycle,legend,renderTheory,validate,chapterFor};
