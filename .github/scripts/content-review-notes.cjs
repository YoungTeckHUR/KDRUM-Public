/* Public explanation scope only. Private source identities stay outside this repository. */
const notes={
 5:['snow','적설·융설','Snow processes','경사·D8 흐름방향·시간대는 경험적 융설계수 보정에 반영됩니다. 일사 에너지수지나 적설 이동을 직접 계산하는 방식은 아닙니다.','Slope, D8 flow direction and time of day adjust an empirical melt factor. This is not a direct radiation-energy-balance or snow-transport calculation.'],
 8:['hotstart','HotStart','HotStart','저장 상태에 포함되는 항목은 사용하는 기능에 따라 다를 수 있습니다. 모든 수리 확장의 상태가 동일하게 복원되는 것은 아닙니다.','Saved-state coverage can differ by enabled function; not every hydraulic extension is restored by the same saved state.'],
 10:['subcal','소유역 보정','Subbasin calibration','다지점 보고·진단과 목표지점 보정을 구분합니다. 모든 소유역의 매개변수를 동시에 자동 보정한다는 의미는 아닙니다.','Distinguish multi-site reporting and diagnostics from target-site calibration; this does not imply simultaneous automatic calibration of every subbasin.'],
 13:['multires','1D–2D·다중해상도','1D–2D and multi-resolution','단방향과 양방향 연계는 서로 다른 방식입니다. 관심영역(Patch)은 원지형 해상도를 유지하고 배경 격자를 묶는 방식이며, 입력자료보다 세밀한 지형정보를 새로 만들지는 않습니다.','One-way and two-way coupling are distinct modes. Patches retain source-terrain resolution while background cells are grouped; no terrain detail beyond the input is created.'],
 16:['netcdf','결과·물수지','Outputs and water balance','출력 파일마다 격자와 저장 시각이 다를 수 있습니다. 1D–2D 교환 물수지, 유역 전체 물수지 폐합, 관측자료와의 비교는 서로 다른 평가 항목입니다.','Meshes and output times may differ by file. Exchange balance, watershed closure and observational fit are separate assessments.'],
 17:['estuary','통합 범위','Integration scope','1D 하천수리·2D 범람·양방향 연계는 개발 완료 기능입니다. 원본 통합 그림의 D층은 수문학적 저장층이고 현재 Estuary2DV는 선택형 순차 연직 모듈이며, 수질·도구의 상태는 별도로 확인합니다.','1D hydraulics, 2D inundation and two-way coupling are complete. The historical overview also includes hydrologic D-layer storage, the current optional sequential Estuary2DV module and independently tracked tools/water-quality functions.']
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const topics=[
 ['overview','모형 개요','Overview'],['grid-hydrology-concepts','격자 물순환','Cell water cycle'],['cap-runoff','격자별 유출','Runoff by cell'],['cap-inputstudio','입력자료 준비','Preparing inputs'],
 ['cap-rain-spatial','격자 강우','Rainfall grids'],['cap-snow','적설·융설','Snow accumulation and melt'],['cap-continuous','연속모의','Continuous simulation'],['cap-warmup','워밍업','Warm-up'],
 ['cap-hotstart','계산 재시작','Restarting a run'],['cap-kw-river','하도 유출추적','Channel routing'],['cap-subcal','소유역 보정','Subbasin calibration'],['numerical-methods','수리 해석 기법','Hydraulic methods'],
 ['cap-structures','하천 구조물','River structures'],['cap-coupling','하천과 범람원 연계','River–floodplain coupling'],['cap-dye','보존성 물질 추적','Conservative tracers'],['cap-parallel','병렬계산','Parallel computing'],
 ['cap-wb','유역 물수지','Basin water balance'],['cap-estuary','하구 수온과 염분','Estuary temperature and salinity']
];
function topicLink(id,lang){
 const [target,k,e]=topics[id],ko=lang==='ko';
 return `<a class="gallery-topic" href="${ko?'ko/':'./'}#${target}">${ko?k:e} →</a>`;
}
function cardNote(id,lang){
 if(id===3)return `<p class="media-status-note" data-water-quality-note>${lang==='ko'?'그림에 표시된 반응성 수질 항목은 현재 비활성 상태로, 계산 결과에 포함되지 않습니다.':'Reactive water-quality outputs shown in the diagram are disabled and are not produced by the current model.'}</p>`;
 const n=notes[id];
 return n?`<p class="media-review-note">${esc(n[lang==='ko'?3:4])}</p>`:'';
}
function review(lang){
 const ko=lang==='ko';
 const groups=require('../../docs/assets/site-content.json').media.data;
 return `<nav class="gallery-jump" data-language="${lang}" ${ko?'':'hidden'} aria-label="${ko?'그림 주제 바로가기':'Illustration topics'}">${groups.map(g=>`<a href="#gallery-${lang}-${g[0]}">${esc(g[ko?2:1])}</a>`).join('')}</nav>`;
}
module.exports={notes,cardNote,review,topicLink};
