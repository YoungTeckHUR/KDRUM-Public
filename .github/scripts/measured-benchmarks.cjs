'use strict';
// A timing observation is a workload description only. No site, calendar, or hydraulic output is published.
function render(lang){
 const L=(k,e)=>lang==='ko'?k:e;
 const specs=[
   [L('격자 간격','Grid spacing'),'250 m'],
   [L('활성 격자','Active cells'),L('78,619개','78,619')],
   [L('모의 기간','Simulated duration'),L('335시간','335 h')],
   [L('계산 간격','Time step'),L('1,200초','1,200 s')]
 ];
 return `<div class="timing" id="run-time"><h3>${L('운동파 강우유출 해석의 실행시간','Kinematic-wave rainfall–runoff timing')}</h3>
 <p class="scope">${L('개발 버전에서 운동파 강우유출 계산에 걸린 시간을 측정했습니다. 하천·범람원 수리 해석은 제외했으며, 실제 홍수의 재현성과 예측 정확도는 평가하지 않았습니다.','This development-build timing excludes 1D and 2D hydraulics. The test did not assess accuracy in reproducing or forecasting floods.')}</p>
 <div class="timing-row"><div><strong>${L('125.06초','125.06 s')}</strong><span>${L('전체 실행시간 · 3회 중앙값','Total elapsed time · median of 3 runs')}</span></div>
 <dl>${specs.map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl></div>
 <details><summary>${L('측정 환경과 계산 범위','Test environment and workload')}</summary>
 <p>${L('Windows 노트북에서 Intel Fortran x64 Release 빌드를 OpenMP 4스레드로 실행했습니다. 세 차례의 실행시간은 124.61~125.11초였습니다.','Three runs on a Windows laptop took 124.61–125.11 s using an Intel Fortran x64 Release build with four OpenMP threads.')}</p>
 <p>${L('초기화와 강우 공간배분, 사면·하도 운동파 계산, 저수지 운영, 물수지 계산, 1시간 간격의 NetCDF 저장까지 포함합니다. 이 시험에서는 실제 증발산량을 0으로 설정했습니다.','Timing includes initialization, spatial rainfall mapping, hillslope and channel routing, reservoir operation, water balance and hourly NetCDF output. Actual evapotranspiration was zero.')}</p>
 <p>${L('수온·용질과 1차원·2차원 수리 해석은 제외했습니다. 이 시간으로 전체 연계 해석의 속도나 MPI 병렬화 효과를 추정할 수 없습니다.','Thermal, solute and 1D and 2D hydraulic calculations were excluded. This measurement cannot establish fully coupled performance or MPI speedup.')}</p></details>
 <a href="flow.html#parallel">${L('격자 분할과 하천망 계산 원리','Grid partitioning and river network solution')} →</a></div>`;
}
const topics=[
 ['cell','한 격자의 물순환과 하류 전달','Water pathways between cells','rain-spatial ga runoff continuous et snow dlayer river-infil slope-separate wb'],
 ['river','같은 하천망에서 유량과 수위 비교','Discharge and stage on one network','kw-hill kw-river channelbed dwnet junction structures river-viewer'],
 ['exchange','가상 단면에서 월류와 복귀 비교','Overbank and return flow in a schematic section','wb-1d2d coupling local-inertia fullswe multires flood-extras viewer'],
 ['estuary','하구의 수온과 염분 분포 원리','Estuarine temperature and salinity','estuary temperature'],
 ['parallel','격자 분할과 하천망 계산','Parallel grid and river calculations','parallel'],
 ['tracer','가상 하천에서 추적자 이동 살펴보기','Trace a pulse through a fictional river','dye'],
 ['release','가상 조건에서 방류 시각 비교','Compare hypothetical release times','dam-operation dam-forecast dam-scenario']
];
function related(id,lang){
 const topic=topics.find(t=>t[3].split(' ').includes(id));
 return topic?`<p class="flow-entry"><a href="flow.html#${topic[0]}">${topic[lang==='ko'?1:2]} →</a></p>`:'';
}
module.exports={render,related};
