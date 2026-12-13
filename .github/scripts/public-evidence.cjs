'use strict';
/* Publicly cited historical research and already-reviewed image assets. */
const {items}=require('../../docs/assets/verified-result-images.json');
const viewerGallery=require('./viewer-gallery.cjs');
function renderEvidence(lang,pre,items){
 const ko=lang==='ko',L=(k,e)=>ko?k:e,suffix=ko?'Ko':'En',esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const pubs=[
 {year:2012,metric:'2,293 km² · 500 m',title:L('남강 유역 레이더 강우·홍수유출','Radar-driven flood runoff in Namgang'),description:L('2,293 km² 유역을 500 m 격자로 구성하여 태풍·대류성 호우의 유출을 모의하고 관측유량과 비교한 연구입니다.','A 500 m grid represented a 2,293 km² watershed for typhoon and convective-storm runoff analysis against observed discharge.'),url:'https://doi.org/10.1016/j.jher.2011.05.005'},
 {year:2013,metric:'2,500 km² · 4,000 m',title:L('파키스탄 Kunhar강 장기유출','Long-term runoff in the Kunhar basin'),description:L('2,500 km² 유역에서 약 4,000 m의 고도차에 따른 기온과 적설·융설의 영향을 반영하여 장기유출의 재현성을 평가했습니다.','The study assessed long-term runoff over a 2,500 km² basin with an elevation range of about 4,000 m, accounting for temperature and snow processes.'),url:'https://doi.org/10.12652/Ksce.2013.33.6.2237'},
 {year:2011,metric:L('최대 약 10배','Up to ~10×'),title:L('금강 수계 MPI 병렬계산','MPI computation in the Geum basin'),description:L('용담댐·대청댐 유역을 포함하는 연구에서 단일 프로세서와 병렬계산의 소요시간을 비교한 결과입니다. 당시 논문이 보고한 최대 속도 향상이며 최신 Core 성능 측정값은 아닙니다.','The paper reported a maximum speedup in a serial-versus-parallel study covering the Yongdam and Daecheong dam basins. It is not a benchmark of the current Core.'),url:'https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART001562585'}
 ];
 return `<div class="diagram-panel research-evidence" data-public-evidence="publications"><h3>${L('공개 논문으로 확인하는 적용 규모와 성능','Published application scales and performance')}</h3><div class="intro-grid">${pubs.map(p=>`<article class="intro-block"><p class="eyebrow">${p.year} · ${L('학술논문','Published paper')}</p><h4>${esc(p.title)}</h4><p><strong>${esc(p.metric)}</strong></p><p>${esc(p.description)}</p><p><a href="${esc(p.url)}">${L('논문 출처','Paper source')} ↗</a></p></article>`).join('')}</div><p class="small">${L('수치는 각 논문의 대상 유역·계산 조건에 해당합니다. 최신 버전의 관측 정확도 또는 운영 성능으로 환산하지 않습니다.','Figures belong to the configurations reported in the cited studies; they do not establish current-version accuracy or operational speed.')}</p></div>${viewerGallery.render(lang,pre,items)}`;
}
function renderIntegration(lang){
 const ko=lang==='ko',L=(k,e)=>ko?k:e;
 return `<div class="note" data-public-evidence="integration"><h3>${L('유역·하천·저수지·하구의 연계 해석','Watershed, river, reservoir and estuary connections')}</h3><p><a href="#cap-runoff">${L('유역 유출','Watershed runoff')}</a> → <a href="#cap-dwnet">${L('1D 하천망','1D river network')}</a> · <a href="#cap-dam-operation">${L('댐·저수지 운영','Dam and reservoir operation')}</a></p><p><a href="#cap-coupling">${L('1D 하천 ↔ 2D 범람원','1D river ↔ 2D floodplain')}</a> · <a href="#cap-estuary">${L('1D 결과 → 종·연직 2DV 하구','1D results → longitudinal–vertical 2DV estuary')}</a></p><p class="small">${L('수평 1D–2D는 양방향 교환을 지원하는 구성이고, 종·연직 2DV는 완료된 1D 결과를 경계조건으로 사용하는 선택형 순차 해석입니다. 연직 2DV 결과가 1D 수리 계산에 되먹임되는 결합은 아닙니다.','Horizontal 1D–2D supports two-way exchange in supported configurations. Optional longitudinal–vertical 2DV uses completed 1D results as boundary conditions without feeding back into 1D hydraulics.')}</p></div>`;
}
module.exports={research:(lang,pre)=>renderEvidence(lang,pre,items),integration:renderIntegration};
