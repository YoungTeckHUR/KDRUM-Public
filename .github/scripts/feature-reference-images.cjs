/* Independent explanatory illustrations, mapped to individual capabilities. */
const concepts = {
 'rain-spatial': ['rainfall-input', '관측소·레이더 등에서 얻은 강우자료를 공간적으로 배분하여 계산격자의 강우 입력으로 구성합니다.', 'Observed rainfall is spatially mapped to the model grid.'],
 snow: ['snow-storage-melt', '강설은 적설로 저장되고, 이후 기상조건에 따른 융설을 통해 유출에 기여합니다.', 'Snowfall is stored as snowpack and later contributes meltwater to runoff.'],
 hotstart: ['state-continuity', '계산 중 저장한 모형 상태를 읽어 이후 시점의 모의를 이어갑니다.', 'A saved model state provides the starting point for a subsequent simulation.'],
 'slope-separate': ['hillslope-channel', '사면에서 발생한 흐름이 하천으로 유입되고, 하도 흐름을 따라 하류로 전달됩니다.', 'Hillslope runoff enters the channel and is routed downstream.'],
 channelbed: ['channel-geometry', 'DEM만으로 부족한 수중 하상 형상을 단면 등 추가 자료로 보완하는 개념입니다.', 'Cross-section information supplements riverbed geometry that a DEM may not resolve.'],
 'subbasin-report': ['subbasin-assessment', '소유역과 관측지점을 구분하여 유역 내부의 강우·유출·상태를 비교합니다.', 'Subbasins and gauge locations support comparison within the watershed.'],
 'dam-operation': ['river-reservoir', '저수지와 하천 합류부, 수리구조물 및 하류 구간의 연결 관계를 보여줍니다.', 'The illustration shows a reservoir, a confluence, a hydraulic structure and the downstream reach.'],
 coupling: ['river-floodplain', '하천과 범람원 사이의 유출 및 복귀 흐름을 보여주는 양방향 교환 개념입니다.', 'The illustration shows possible outflow and return flow between a river and its floodplain.'],
 'sed-hill': ['sediment-transport', '사면에서 발생한 유사가 물과 함께 이동하고 하류에서 퇴적되는 과정을 보여줍니다.', 'Sediment can be eroded, transported by flow and deposited downstream.'],
 dye: ['conservative-tracer', '상류에서 주입한 보존성 물질의 하류 이동과 지점별 관측 개념을 보여줍니다.', 'An upstream tracer injection is transported downstream and observed at selected locations.'],
 estuary: ['estuary-vertical-section', '하천 유입수와 해수의 연직 분포 및 교환을 보여주는 하구 x-z 단면 개념입니다.', 'An x-z section illustrates the vertical distribution and exchange of river inflow and saline water.'],
 parallel: ['parallel-computation', '계산 작업을 나누어 처리하고 결과를 결합하는 병렬계산의 기본 개념입니다.', 'Parallel tasks contribute to a combined model output.']
};
const directory = 'assets/diagrams/feature-reference-2026-09-19/';
const wave2Directory = 'assets/diagrams/feature-reference-wave2-2026-09-19/';
const wave2Concepts = {
 snow: ['snow-process', '강우·강설 구분, 적설 저장량, 경험적 융설계수 보정과 수문 입력의 관계입니다.', 'Precipitation partition, snow storage, empirical melt-factor adjustment and hydrologic input.'],
 dlayer: ['deep-storage-path', 'A/B/C/D 다층 구조에서 D층이 기존 지하수 저장층임을 확인하고, 지연 복귀와 선택적 심부 손실을 구분합니다.', 'The A/B/C/D structure shows D as the existing groundwater-storage layer and separates delayed return from optional deep loss.'],
 continuous: ['continuous-water-storage', '강우가 없는 기간에도 저장상태를 이어가며 다음 강우에 대한 유역의 반응을 계산합니다.', 'Storage states carry through drier periods and influence the response to subsequent rainfall.'],
 'rain-spatial': ['rainfall-spatial-forcing', '관측소·레이더·격자 강우를 공간·시간 기준에 맞춰 계산격자별 강우 입력으로 구성합니다.', 'Gauge, radar and gridded rainfall are aligned in space and time to prepare cell-based rainfall forcing.'],
 channelbed: ['channelbed-hydraulic-terrain', 'DEM으로 부족한 수중 하상·저수로 형상을 중심선·횡단면 등 추가 자료로 보완하는 개념입니다.', 'Centerline and cross-section information supplement submerged channel-bed geometry that a surface DEM may not resolve.'],
 'river-infil': ['river-deep-storage-exchange', '하천에서 빠진 물과 D층 심부저장 증가를 같은 이동량으로 연결하고, 침투가능량과 저장여유의 제한을 구분합니다.', 'The same transferred volume links river loss to deeper D-layer storage gain, subject to infiltration and storage limits.'],
 dwnet: ['river-network-hydraulics', 'Reach, 분기·합류와 횡단면을 한 하천망에서 연결하여 수위와 유량을 함께 해석하는 개념입니다.', 'Reaches, branches, confluences and cross sections are linked to analyze water level and discharge across one river network.'],
 coupling: ['river-floodplain-coupling', '1D 하천과 2D 범람원의 상대 수위와 교환경계에 따라 월류와 복귀가 바뀌는 양방향 연계 개념입니다.', 'The schematic shows two-way river–floodplain coupling in which overflow or return flow changes with relative levels across the exchange interface.'],
 structures: ['hydraulic-structures', '월류턱을 넘는 흐름과 게이트·개구부 통과 흐름을 구조물 제원과 수위조건에 따라 구분합니다.', 'Overflow and gate/opening flow are distinguished using structure geometry and water-level conditions.'],
 'dam-forecast': ['reservoir-scenario-assessment', '예측 유입과 저수지 연결, 하류 조건을 함께 검토하여 방류 대안을 비교하는 개념입니다.', 'Forecast inflows, reservoir connections and downstream conditions inform comparison of release alternatives.'],
 'local-inertia': ['local-inertia-grid', '셀 중심 수심 h와 격자면 유량 q를 시간단계마다 갱신하는 Local Inertia 범람 계산 개념입니다.', 'The schematic shows Local Inertia floodplain updates of cell depth h and face discharge q through time.'],
 'input-precheck': ['input-readiness', '원자료의 공간·시간 범위, 연결성과 값의 범위를 확인하여 실행 준비 상태를 점검합니다.', 'Spatial and temporal extent, connectivity and value ranges are checked to assess readiness for execution.'],
 'rain-summary': ['rainfall-coverage', '관측·예측·결측 구간의 시간수를 구분해 강우자료의 구성과 누락 상태를 요약합니다.', 'Observed, forecast and missing intervals are counted by category to summarize rainfall input coverage.'],
 warmup: ['initial-state-warmup', '초기 토양·유출 상태를 반복 조정하고 목표지점 유량과의 오차 및 수렴품질을 평가합니다.', 'Initial soil and runoff states are adjusted iteratively while target-discharge discrepancy and convergence quality are evaluated.'],
 wb: ['watershed-water-balance', '같은 집계 범위에서 외부 유입, 유출과 저장량 변화를 비교하여 폐합오차를 평가합니다.', 'Boundary inputs, outputs and storage changes are compared over the same water-balance domain to evaluate the closure residual.'],
 optimization: ['calibration-evaluation', '관측유량과 여러 매개변수 조합의 결과를 같은 조건에서 비교하고 성능지표로 평가합니다.', 'Observed discharge and parameter-case results are compared under consistent conditions using performance metrics.'],
 'output-integrity': ['result-lifecycle', '실행 조건과 진단을 기록하고 출력 파일의 생성·종료 및 필요한 항목을 점검하여 결과 분석 준비 상태를 확인합니다.', 'Run conditions and diagnostics are recorded, and output creation, closure and requirements are checked for postprocessing readiness.'],
 multires: ['nested-grid-patch', '원지형 격자를 묶은 배경과 원해상도를 유지한 관심영역(Patch)의 관계입니다. 입력보다 세밀한 지형정보를 생성하지 않습니다.', 'Background cells group source-terrain cells while patches retain source resolution; no finer terrain data is created.'],
 'river-viewer': ['river-result-views', '1D 결과를 종단면·횡단면과 수위·유량 시계열로 읽는 개념입니다. 뷰어는 개발 완료되었으며 정식 배포 예정입니다.', 'The schematic shows longitudinal, cross-sectional and time-series views of 1D outputs. The viewer is complete, with official distribution planned.'],
 continuous: ['continuous-state-cycle', '강우가 없는 기간에도 저장상태를 이어가며 다음 강우에 대한 유역의 반응을 계산합니다.', 'Storage states carry through drier periods and influence the response to subsequent rainfall.'],
 hotstart: ['state-save-restart', '계산 중 저장한 모형 상태를 읽어 이후 시점의 모의를 이어가는 상태 저장·재시작 개념입니다.', 'Saved model states provide the starting point for a subsequent simulation.'],
 'dam-operation': ['reservoir-operation', '저수지 상태와 운영규칙·방류 제약을 이용해 방류를 하류 하천과 연결하는 개념입니다.', 'Reservoir state and operating constraints are linked to structure releases and downstream conditions.'],
 'dam-forecast': ['reservoir-scenario-assessment', '같은 예측조건에서 여러 방류대안의 저수지·하류 영향을 비교하는 개념입니다.', 'Alternative releases are compared under common forecast conditions for reservoir and downstream effects.'],
 'sed-hill': ['sediment-transport-pathways', '사면에서 발생한 유사가 하천으로 유입되어 이송·퇴적되는 연결을 보여줍니다.', 'Hillslope sediment is delivered to the river and then transported or deposited.'],
 dye: ['conservative-tracer-path', '상류에서 주입한 보존성 물질이 하류로 이동하고 지점별로 확인되는 과정을 보여줍니다.', 'A conservative tracer moves downstream and is reviewed at selected locations.'],
 'slope-separate': ['separate-slope-domains', '사면경사와 하도경사를 서로 다른 계산영역의 지형조건으로 구분해 적용하는 개념입니다.', 'Hillslope and channel slopes are applied as terrain conditions in separate calculation domains.'],
 'subbasin-report': ['subbasin-comparison', '유역 결과를 소유역별로 집계하고 관측지점의 집수범위와 비교하는 개념입니다.', 'Watershed results are summarized by subbasin and compared with the contributing area of evaluation sites.'],
 estuary: ['estuary-xz-section', '하천 유입과 해측 경계 사이의 종·연직 x-z 하구 수리동역학·염분 연구영역을 보여줍니다.', 'The x-z estuary section shows longitudinal–vertical hydrodynamics and salinity between river and sea boundaries.'],
 parallel: ['parallel-execution-modes', '동일 입력을 단일·OpenMP·MPI 방식으로 계산하고 결과 일관성과 병렬 성능을 구분해 평가하는 개념입니다.', 'The same inputs are run in serial, OpenMP and MPI modes, separating result-consistency checks from performance evaluation.']

};
const schematicIds=new Set(['rain-spatial','input-precheck','rain-summary','warmup','wb','optimization','output-integrity','multires','river-viewer','snow','continuous','hotstart','dlayer','river-infil','channelbed','dwnet','structures','dam-operation','dam-forecast','coupling','local-inertia','sed-hill','dye','slope-separate','subbasin-report','estuary','parallel']);
Object.assign(concepts,wave2Concepts);
// Shared references stay links, preserving one representative inline illustration.
const linkedConcepts={
 'rain-methods': [['rain-spatial','공간 강우 입력의 개념','Spatial rainfall input concept']],
 'rain-qc': [['rain-spatial','공간 강우 입력의 개념','Spatial rainfall input concept'],['input-precheck','입력자료 점검의 개념','Input checking concept']],
 'kw-hill': [['slope-separate','사면에서 하천으로 이어지는 유출','Runoff from hillslope to channel']],
 'kw-river': [['slope-separate','하도 경로를 통한 유량 전달','Routing along a channel']],
 'wb-1d2d': [['coupling','하천·범람원의 교환 영역','River and floodplain exchange domains']],
 'run-report': [['output-integrity','실행 기록과 출력 점검','Run records and output checks']],
 subcal: [['subbasin-report','소유역별 비교 영역','Subbasin comparison domains'],['optimization','목표지점 보정과 평가','Target-site calibration and evaluation']],
 junction: [['dwnet','분기·합류와 하천망 연결','Branches, confluences and connected reaches']],
 'dam-scenario': [['dam-forecast','저수지망과 운영 대안 비교','Reservoir networks and scenario comparison']],
 fullswe: [['local-inertia','2D 범람해석의 공간 개념','Spatial setting for 2D flood analysis']],
 'flood-extras': [['local-inertia','범람원과 계산격자','Floodplain and computational cells'],['dye','추적자 이동의 개념','Tracer transport concept']],
 'sed-river': [['sed-hill','유사의 이송·퇴적 개념','Sediment transport and deposition concept']],
 netcdf: [['@program-workflow','결과 파일과 분석도구의 연결','Result files and analysis tools']],
 viewer: [['@program-workflow','프로그램별 역할과 결과 분석','Program roles and result interpretation']],
 inputstudio: [['@program-workflow','입력 작성에서 계산까지','From input preparation to model execution']]
};
const galleryConcepts={ga:'concept-ga',runoff:'concept-runoff',et:'concept-et'};
const omittedConcepts={temperature:'Dedicated thermal illustration is rendered by thermal-feature.cjs',wq:'The water-quality module is disabled; retain the availability explanation without depicting an active result.'};
function getReference(id,lang,prefix=''){
 if(['rain-spatial','dlayer'].includes(id)){const a=require('./visual-review-20261201.cjs').asset(id,lang,prefix);if(a)return a;}
 if(id==='@program-workflow')return {src:prefix+'assets/diagrams/program-workflow-'+lang+'.svg',width:960,height:600,caption:lang==='ko'?'입력 작성, 계산, 결과 저장과 분석 도구의 역할 및 개발 상태입니다.':'Roles and development states of input preparation, computation, output storage and analysis tools.'};
 const concept=concepts[id];if(!concept)return null;
 const schematic=schematicIds.has(id),dir=wave2Concepts[id]?wave2Directory:directory;
 return {src:prefix+dir+concept[0]+(schematic?'-'+lang+'.svg':'-en.webp'),width:schematic?1200:1672,height:schematic?(id==='river-viewer'?930:720):941,caption:concept[lang==='ko'?1:2]};
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function referenceFigure(item, lang, prefix) {
 const concept = concepts[item.id];
 if (!concept) return '';
 const ko = lang === 'ko', asset=getReference(item.id,lang,prefix),caption=asset.caption,file=asset.src;
 const label = ko ? '기능 이해를 돕는 참고 그림' : 'Capability reference illustration';
 const scope = ko ? '개념 설명용 이미지이며 실제 모의 결과가 아닙니다.' : 'Concept illustration; not a simulation result.';
 return `<figure class="figure feature-reference" data-reference-feature="${esc(item.id)}"><a class="feature-reference-image" href="${file}" data-enlarge data-caption="${esc(caption+' '+scope)}" aria-label="${ko?'참고 그림 크게 보기':'Enlarge reference illustration'}: ${esc(item[lang])}"><img src="${file}" alt="${esc(caption)}" width="${asset.width}" height="${asset.height}" loading="lazy" decoding="async"></a><figcaption><strong>${label}</strong><span>${esc(caption)}</span><small>${scope}</small><a href="${file}" data-enlarge data-caption="${esc(caption+' '+scope)}">${ko?'그림 크게 보기 ↗':'Enlarge illustration ↗'}</a></figcaption></figure>`;
}
function referenceLinks(item,lang,prefix){
 const links=linkedConcepts[item.id];if(!links)return '';
 return `<div class="related-reference-links" data-reference-links="${esc(item.id)}"><h4>${lang==='ko'?'관련 참고 그림':'Related reference illustrations'}</h4><div class="resource-links">${links.map(([id,ko,en])=>{const asset=getReference(id,lang,prefix);return `<a href="${asset.src}" data-enlarge data-reference-target="${esc(id)}" data-caption="${esc(asset.caption)}">${esc(lang==='ko'?ko:en)} ↗</a>`;}).join('')}</div></div>`;
}
function validate(data) {
 const fs = require('node:fs'), path = require('node:path');
 for (const [id, concept] of Object.entries(concepts)) {
  if (!data.items.some(item => item.id === id)) throw new Error('Unknown reference feature: '+id);
  if (concept.length !== 3 || concept.some(value => !value.trim())) throw new Error('Incomplete reference: '+id);
  for(const lang of ['ko','en'])if (!fs.existsSync(path.join(__dirname,'../../docs',getReference(id,lang).src))) throw new Error('Missing reference image: '+id+' '+lang);
 }
 const categories=[concepts,linkedConcepts,galleryConcepts,omittedConcepts];
 for(const item of data.items){
  if(categories.filter(group=>Object.hasOwn(group,item.id)).length!==1)throw new Error('Reference coverage must be explicit and unique: '+item.id);
  if(galleryConcepts[item.id]&&galleryConcepts[item.id]!==item.conceptAnchor)throw new Error('Gallery reference changed: '+item.id);
 }
 for(const group of categories)for(const id of Object.keys(group))if(!data.items.some(item=>item.id===id))throw new Error('Unknown coverage feature: '+id);
 for(const links of Object.values(linkedConcepts))for(const [id] of links)for(const lang of ['ko','en']){const asset=getReference(id,lang);if(!asset||!fs.existsSync(path.join(__dirname,'../../docs',asset.src)))throw new Error('Invalid shared reference: '+id);}
 if(data.items.find(item=>item.id==='wq')?.s!=='DISABLED / REDEVELOPMENT')throw new Error('Review water-quality illustration scope after availability changes');
}
module.exports = {concepts,directory,wave2Directory,wave2Concepts,schematicIds,linkedConcepts,galleryConcepts,omittedConcepts,getReference,referenceFigure,referenceLinks,validate};
