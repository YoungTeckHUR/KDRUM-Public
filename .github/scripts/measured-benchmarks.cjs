'use strict';
/* Full-basin representative performance; focused regression examples excluded from the public catalogue. */
const benchmark={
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
      "steps": 1005
    }
  ],
  "namgang250": {
    "grid": 250,
    "active": 36508,
    "area": 2281.75
  }
};
function renderBenchmarks(lang,pre,b){
 const ko=lang==="ko",L=(k,e)=>ko?k:e,esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),fmt=n=>Number(n).toLocaleString("en-US",{maximumFractionDigits:2});
 const labels=[L("남강댐 유역 · 500 m","Namgang Dam basin · 500 m"),L("섬진강 전체 시험유역 · 250 m","Seomjin full test basin · 250 m")];
 const common=L("공간 강우 배분, 토양수분 초기화, 분포형 수문, 운동파 사면·하도 유출추적, 저수지 운영, 물수지, 시간별 NetCDF 출력","Spatial rainfall mapping, soil-state initialization, distributed hydrology, kinematic hillslope/channel routing, reservoir operation, water balance and hourly NetCDF output");
 const cards=b.cases.map((c,i)=>`<article class="intro-block"><p class="eyebrow">${L("실제 실행 측정","Measured run")}</p><h4>${labels[i]}</h4><p><strong>${i===0?L("7일","7 days"):L("13일 23시간","13 days 23 h")} (${c.hours} h) → ${c.wall.toFixed(2)} s</strong></p><p><strong>${L("계산영역 면적","Modeled area")}:</strong> ${fmt(c.area)} km²<br><strong>${L("수문 격자","Hydrologic grid")}:</strong> ${c.grid} m · ${fmt(c.active)} ${L("활성 셀","active cells")}<br><strong>DT:</strong> 1,200 s (${L("20분","20 min")}) · ${fmt(c.steps)} ${L("시간 단계","steps")}</p><p><strong>${L("적용 기능","Active processes")}:</strong> ${common}</p><p class="small">${L("전체 실행시간 3회 중앙값","Median of three end-to-end runs")} · ${c.range[0].toFixed(2)}–${c.range[1].toFixed(2)} s</p></article>`).join("");
 const graphs=b.cases.map((c,i)=>{const src=pre+"assets/results-20261214/"+c.id+"-outlet-"+lang+".svg",caption=ko?`${c.hours}시간 운동파 모의 · 1시간 간격 실제 계산값`:`${c.hours} h kinematic-wave run · actual hourly outputs`,title=labels[i]+L(" 출구 유량"," outlet discharge");return `<figure class="figure"><h4>${title}</h4><a href="${src}" data-enlarge data-caption="${esc(caption)}"><img src="${src}" width="1000" height="420" alt="${esc(title)}" loading="lazy" decoding="async"></a><figcaption><span>${caption}</span><a href="${src}" data-enlarge data-caption="${esc(caption)}">${L("그림 확대","Enlarge")} ↗</a></figcaption></figure>`}).join("");
 return `<div class="diagram-panel research-evidence" data-public-evidence="measured-benchmarks"><h3>${L("실유역 모의 성능 · 실제 실행 기록","Measured performance on real-basin test cases")}</h3><p>${L("K-DRUM Core v3.0.5.20 계열의 2026년 12월 13일 실행 기록입니다. Windows 노트북, Intel Fortran Release x64, OpenMP 4스레드, 1시간 결과 출력 조건입니다. 전체 실행시간은 입력 준비·초기화·본모의·결과 기록을 포함합니다.","Measured on 13 December 2026 with the Core v3.0.5.20 development line, using a Windows laptop, Intel Fortran Release x64, four OpenMP threads and hourly outputs. Wall times include setup, initialization, simulation and output.")}</p><div class="feature-reading">${cards}</div><p class="small">${L("면적은 활성 수문격자 수 × 격자면적으로 산정했습니다. 두 사례는 당시 개발 빌드의 운동파 모의이며 실제 증발산은 0이고 수온·용질·1D/2D 수리 계산은 제외했습니다. 두 사례 모두 물수지 기준을 통과했습니다. 타 모형 대비 우위 또는 관측 정확도는 별도 검증 사항입니다.","Areas are active hydrologic cell counts multiplied by cell area. Both cases use the earlier development build with kinematic routing; actual ET is zero and heat, solute and 1D/2D hydraulic solvers are excluded. Both passed their water-balance checks. Cross-model comparisons and observation-based accuracy require separate assessment.")} <a href="https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/PERFORMANCE_RESULTS_20261214.md">${L("시험조건 및 결과 설명","Benchmark conditions and results")} ↗</a></p></div><div class="diagram-panel research-evidence" data-public-evidence="representative-domains"><h3>${L("고해상도 유역 및 하구 적용","High-resolution basin and estuary applications")}</h3><div class="feature-reading"><article class="intro-block"><h4>${L("남강댐 유역 · 250 m","Namgang Dam basin · 250 m")}</h4><p><strong>${fmt(b.namgang250.area)} km² · ${fmt(b.namgang250.active)} ${L("활성 수문격자","active hydrologic cells")}</strong></p><p>${L("고해상도 유역 수문 및 하천 수리·물질수송 시험용 실유역 입력입니다. 500 m 시험의 계산시간과 결과를 이 입력의 성과로 혼용하지 않습니다.","High-resolution real-basin inputs for hydrology, river hydraulics and transport testing. Results and timing from the 500 m grid are not attributed to this case.")}</p><p><a href="#cap-dwnet">${L("하천수리 기능","River hydraulics")} →</a></p></article><article class="intro-block"><h4>${L("낙동강 하구부","Nakdong River estuary")}</h4><p><strong>${L("종·연직 2DV 수리·열염분 해석","Longitudinal–vertical 2DV hydraulics and thermohaline transport")}</strong></p><p>${L("전체 단면 해석 사례와 근사 지형을 이용한 연구계산을 구분합니다. 기존 염분·유속 그림에는 해당 연구 조건을 표시하며, 전체 단면의 성능은 같은 입력·실행조건이 확인된 기록으로 제시합니다.","Distinguish full-section analysis from research runs using approximate geometry. Existing salinity and velocity figures retain their own research conditions. Full-section performance requires matched input and run evidence.")}</p><p><a href="#cap-estuary">${L("하구 수리·수온·염분 결과","Estuary hydraulics, temperature and salinity")} →</a></p></article></div></div><div class="diagram-panel research-evidence" data-public-evidence="latest-hydrographs"><h3>${L("실제 시간별 모의 결과","Actual hourly simulation results")}</h3><p>${L("전체 시험유역의 보관된 실제 시간별 모의값으로 작성한 수문곡선입니다. 임의로 평활화하거나 보정하지 않았습니다.","Hydrographs use archived hourly outputs from the full-basin runs, without smoothing or adjustment.")}</p>${graphs}<p class="small">${L("모의값이며 관측자료 또는 실시간 예보가 아닙니다.","These are simulation outputs, not observations or live forecasts.")}</p></div>`;
}
module.exports={render:(lang,pre)=>renderBenchmarks(lang,pre,benchmark)};
