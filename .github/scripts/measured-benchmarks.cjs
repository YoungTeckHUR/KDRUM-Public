'use strict';
/* Public benchmark summaries and charts derived from verified calculation output. */
const benchmark={
  "date": "2026-12-13",
  "version": "v3.0.5.20",
  "cases": [
    {
      "id": "namgang",
      "grid": 500,
      "active": 9147,
      "area": 2286.75,
      "hours": 168,
      "wall": 23.36,
      "range": [
        23.2,
        24.33
      ],
      "repeats": 3,
      "steps": 504
    },
    {
      "id": "seomjin",
      "grid": 250,
      "active": 78619,
      "area": 4913.6875,
      "hours": 335,
      "wall": 125.06,
      "range": [
        124.61,
        125.11
      ],
      "repeats": 3,
      "steps": 1005
    },
    {
      "id": "coupled",
      "grid": 200,
      "active": 3331,
      "area": 133.24,
      "hours": 72,
      "wall": 24.66,
      "repeats": 1,
      "steps": 216,
      "floodGrid": 50,
      "floodActive": 793,
      "dem": 10,
      "riverCells": 105,
      "crossSections": 107,
      "wbPercent": -0.0177,
      "exchangeResidual": 0
    }
  ]
};
function renderBenchmarks(lang,pre,b){
 const ko=lang==="ko",L=(k,e)=>ko?k:e,esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const comma=n=>Number(n).toLocaleString("en-US",{maximumFractionDigits:2});
 const labels=[L("남강댐 유역","Namgang Dam basin"),L("섬진강 전체 시험유역","Seomjin full test basin"),L("섬진강 국부 연계 시험유역","Seomjin local coupled test basin")];
 const duration=[L("7일","7 days"),L("13일 23시간","13 days 23 h"),L("3일","3 days")];
 const functions=[L("공간 강우 배분, 토양수분 초기화, 격자 수문·운동파 사면 및 하도 유출추적, 저수지 운영, 물수지, 시간별 NetCDF 출력","Spatial rainfall mapping, soil-state initialization, distributed hydrology and kinematic hillslope/channel routing, reservoir operation, water balance and hourly NetCDF output"),L("공간 강우 배분, 토양수분 초기화, 격자 수문·운동파 사면 및 하도 유출추적, 저수지 운영, 물수지, 시간별 NetCDF 출력","Spatial rainfall mapping, soil-state initialization, distributed hydrology and kinematic hillslope/channel routing, reservoir operation, water balance and hourly NetCDF output"),L("격자 수문·운동파 유출, 증발산, 1D 하천망 수리, 저수지 운영, 2D 국부관성 범람, 양방향 체적교환, 물수지 및 시간별 수문·범람 NetCDF","Distributed hydrology and kinematic runoff, evapotranspiration, 1D river-network hydraulics, reservoir operation, 2D local-inertial inundation, two-way volume exchange, water balance and hourly hydrologic/flood NetCDF")];
 const cases=b.cases.map((c,i)=>{
  const detail=c.id==="coupled"?`<p><strong>${L("범람격자","Floodplain grid")}:</strong> ${c.floodGrid} m · ${comma(c.floodActive)} ${L("활성 셀","active cells")}<br><strong>DEM:</strong> ${c.dem} m · 1D ${c.riverCells} ${L("하천 셀","river cells")} / ${c.crossSections} ${L("횡단면","cross sections")}</p>`:"";
  return `<article class="intro-block"><p class="eyebrow">${L("실제 실행 측정","Measured run")} · ${i===2?L("연계 수리","Coupled hydraulics"):L("운동파 기반","Kinematic-wave routing")}</p><h4>${labels[i]}</h4><p><strong>${duration[i]} (${c.hours} h) → ${c.wall.toFixed(2)} s</strong></p><p><strong>${L("계산영역 면적","Modeled area")}:</strong> ${comma(c.area)} km²<br><strong>${L("수문 격자","Hydrologic grid")}:</strong> ${c.grid} m · ${comma(c.active)} ${L("활성 셀","active cells")}<br><strong>DT:</strong> 1,200 s (${L("20분","20 min")}) · ${comma(c.steps)} ${L("시간 단계","steps")}</p>${detail}<p><strong>${L("적용 기능","Active processes")}:</strong> ${functions[i]}</p><p class="small">${c.repeats===3?L("전체 실행시간 3회 중앙값","Median of three end-to-end runs")+' · '+c.range[0].toFixed(2)+'–'+c.range[1].toFixed(2)+' s':L("단일 전체 실행 측정값","Single end-to-end run")}</p></article>`;
 }).join("");
 const chartCards=[
 ["namgang-outlet",L("남강 유역 출구 유량","Namgang outlet discharge"),L("168시간 운동파 모의 · 1시간 간격 실제 계산값","168 h kinematic-wave run · actual hourly outputs")],
 ["seomjin-outlet",L("섬진강 전체 시험유역 출구 유량","Seomjin full test basin outlet discharge"),L("335시간 운동파 모의 · 1시간 간격 실제 계산값","335 h kinematic-wave run · actual hourly outputs")],
 ["coupled-outlet",L("섬진강 1D–2D 연계 출구 유량","Seomjin 1D–2D coupled outlet discharge"),L("72시간 시험의 실제 모의값. 음의 유량 구간을 포함하며 OMP와 MPI 4랭크 시계열이 동일합니다.","Actual 72 h trial output, including negative flows; the OMP and four-rank MPI series coincide.")],
 ["coupled-stage-change",L("섬진강 연계 시험 수위 변화","Seomjin coupled trial stage change"),L("첫 시간 기록 대비 수위 변화량으로 표시했습니다. 관측수위와의 일치도는 평가하지 않습니다.","Stage is shown relative to the first hourly record; agreement with observed stage is not assessed.")]
 ].map(([id,title,caption])=>{const src=pre+"assets/results-20261214/"+id+"-"+lang+".svg";return `<figure class="figure"><h4>${title}</h4><a href="${src}" data-enlarge data-caption="${esc(caption)}"><img src="${src}" width="1000" height="420" alt="${esc(title)}" loading="lazy" decoding="async"></a><figcaption><span>${caption}</span><a href="${src}" data-enlarge data-caption="${esc(caption)}">${L("그림 확대","Enlarge")} ↗</a></figcaption></figure>`}).join("");
 return `<div class="diagram-panel research-evidence" data-public-evidence="measured-benchmarks"><h3>${L("실유역 모의 성능 · 실제 실행 기록","Measured performance on real-basin test cases")}</h3><p>${L("K-DRUM Core v3.0.5.20 계열의 2026년 12월 13일 실행 기록입니다. Windows 노트북, Intel Fortran Release x64, OpenMP 4스레드, 1시간 결과 출력 조건입니다. 계산시간은 입력 준비·초기화·본모의·결과 기록을 포함하는 전체 실행시간입니다.","Measured on 13 December 2026 with the Core v3.0.5.20 development line, using a Windows laptop, Intel Fortran Release x64, four OpenMP threads and hourly outputs. Wall times include input preparation, initialization, simulation and output.")}</p><div class="intro-grid">${cases}</div><p class="small">${L("면적은 해당 모의에서 활성 수문격자 수 × 격자면적으로 산정한 계산영역 면적입니다. 남강·섬진강 전체 시험은 이전 개발 빌드의 운동파 사례(실제 증발산 0, 수온·용질·1D/2D 수리 제외)이며, 72시간 연계 시험은 이후 등록된 개발 정본의 별도 국부 영역입니다. 세 사례 모두 물수지 기준을 통과했습니다. 모든 모듈을 동시에 켠 성능이나 다른 모형 대비 우위를 의미하지 않습니다.","Areas are active hydrologic cell counts multiplied by cell area. The two full-basin runs used an earlier development build with kinematic routing (actual ET zero; heat, solute and 1D/2D hydraulic solvers excluded). The 72 h coupled trial uses a later registered development baseline over a separate local domain. All three passed their water-balance checks. These measurements do not describe all modules enabled simultaneously or establish superiority over another model.")}</p><p><strong>${L("72시간 연계 검증","72 h coupled verification")}:</strong> ${L("전체 유역 물수지 잔차","Basin water-balance residual")} ${b.cases[2].wbPercent.toFixed(4)}% (${L("강우 체적 대비","relative to rainfall volume")}); ${L("1D–2D 누적 교환체적 차이","Cumulative 1D–2D exchange-volume discrepancy")} 0 m³. ${L("ST·OMP·MPI 2/4랭크 완주 및 물리 결과 일치 확인.","ST, OMP and MPI with two/four ranks completed and physical results were consistent.")}</p><p class="small">${L("계산 완료·수치 보존성 검증은 관측자료 기반 정확도 또는 공식 운영 승인을 의미하지 않습니다.","Run completion and numerical conservation do not establish observation-based accuracy or operational approval.")} <a href="https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/PERFORMANCE_RESULTS_20261214.md">${L("시험조건 및 결과 설명","Benchmark conditions and results")} ↗</a></p></div><div class="diagram-panel research-evidence" data-public-evidence="latest-hydrographs"><h3>${L("실제 시간별 모의 결과","Actual hourly simulation results")}</h3><p>${L("GitHub에 보관된 계산 결과로 작성한 수문곡선입니다. 모의값을 임의로 평활화하거나 보정하지 않았습니다.","Hydrographs derived from archived model outputs. The computed values have not been smoothed or adjusted.")}</p>${chartCards}<p class="small">${L("공개용 그래프에는 내부 입력자료, 관측 원자료, 운영 규칙 및 지점 식별정보를 포함하지 않습니다.","Public charts omit internal input files, raw observations, operating rules and site identifiers.")}</p></div>`;
}
module.exports={render:(lang,pre)=>renderBenchmarks(lang,pre,benchmark)};
