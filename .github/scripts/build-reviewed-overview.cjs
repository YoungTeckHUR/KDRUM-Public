/* Editable public concept, not an execution graph or model result. */
'use strict';
const fs=require('node:fs'),path=require('node:path');
const escape=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
function build(){for(const lang of ['ko','en']){
 const L=(k,e)=>lang==='ko'?k:e;
 const text=(x,y,s,size=18,bold=false)=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${bold?700:400}" fill="#173e53">${escape(s)}</text>`;
 const box=(x,y,w,h,title,lines)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="#f2f7fa" stroke="#9dbdce"/>`+text(x+16,y+30,title,21,true)+lines.map((s,i)=>text(x+16,y+61+i*27,s,lang==='en'?16:18)).join('');
 const arrow=(d,both=false)=>`<path d="${d}" fill="none" stroke="#287c99" stroke-width="2.5" marker-end="url(#arrow)" ${both?'marker-start="url(#back)"':''}/>`;
 const title=L('연결을 선택하는 K-DRUM 해석 체계','K-DRUM: select the analysis connections');
 let s=`<svg xmlns="http://www.w3.org/2000/svg" width="960" height="650" viewBox="0 0 960 650" role="img" aria-labelledby="title desc" lang="${lang}"><title id="title">${title}</title><desc id="desc">${L('분포형 물순환과 운동파, 선택형 1D 수리, 지원되는 수평 2D 국부관성 양방향 연계와 단방향 순차 2DV를 구분한 개념도. 모든 기능의 동시 실행을 뜻하지 않는다.','Concept separating watershed/kinematic routing, selected 1D hydraulics, supported horizontal local-inertial bilateral exchange and one-way sequential 2DV. Not all modules execute together.')}</desc><defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10" fill="#287c99"/></marker><marker id="back" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M10 0L0 5L10 10" fill="#287c99"/></marker></defs><rect width="960" height="650" fill="#fff"/><g font-family="Arial,Malgun Gothic,sans-serif">`;
 s+=text(30,43,title,29,true)+text(30,74,L('기반·선택 경로의 개념도 · 개발 완료와 적용 검증·배포는 별도','Conceptual connections · completed implementation ≠ validation or distribution'),18);
 s+=box(30,100,900,78,L('강우·기상·지형·토양·초기 및 경계조건','Rainfall · weather · terrain · soil · initial and boundary conditions'),[L('InputStudio·지형 전처리 → 격자와 하천망에 맞춘 입력','InputStudio / terrain preparation → inputs aligned with cells and river network')]);
 s+=box(30,218,280,172,L('분포형 물순환','Distributed hydrology'),[L('차단·요지저류·침투·융설','Canopy · storage · infiltration'),L('층별 저장·증발산·지하수','Soil layers · ET · groundwater'),L('사면·하도 운동파','Hillslope / channel kinematic'),L('혼합형 구간 선택','Mixed segment selection')]);
 s+=box(340,218,280,172,L('선택형 1D 하천수리','Selected 1D hydraulics'),[L('국부관성파 / 동역학파','Local inertia / dynamic wave'),L('합류·수리구조물','Junctions / structures'),L('댐·방류·시나리오 평가','Dams / release / scenarios'),L('구간별 해법과 경계 명시','Declare solvers / interfaces')]);
 s+=box(650,218,280,172,L('수평 2D 범람','Horizontal 2D flood'),[L('국부관성: 지원 조합 ↔ 1D','Local inertia: supported ↔ 1D'),L('Full SWE: 선택·독립 경로','Full SWE: selected paths'),L('최신 1D–Full SWE 양방향','Latest 1D–Full SWE bilateral:'),L('연계는 향후 확장','future extension')]);
 s+=box(30,455,280,105,L('선택형 수송','Selected transport'),[L('수온·염분·유사·보존성 물질','Heat / salt / sediment / tracer'),L('해법별 지원 범위 확인','Check support per solver')]);
 s+=box(340,455,280,105,L('1D → 연직 2DV','1D → longitudinal 2DV'),[L('1D 완료 후 순차 실행','Sequential after 1D completion'),L('Core로 되먹임 없음','No feedback to Core')]);
 s+=box(650,455,280,105,L('출력·분석','Output and analysis'),[L('수량·열·염분·유사 수지','Water / heat / salt / sediment'),L('NetCDF · Viewer · 보고서','NetCDF · viewers · reports')]);
 s+=arrow('M170 178V218')+arrow('M310 304H340')+arrow('M620 304H650',true)+arrow('M480 390V455')+arrow('M790 390V455');
 s+=arrow('M620 510H650')+arrow('M620 355H635V430H790V455')+'<path d="M170 390V455M310 485H325V365H340" fill="none" stroke="#7b9cab" stroke-width="2" stroke-dasharray="5 5"/>';
 s+=text(356,423,L('완료 결과 → 경계 입력','Completed results → boundary'),16);
 s+=text(30,600,L('선택 기능은 설정·해법·입력조건에 따라 활성화됩니다. 모든 상자를 동시에 실행하지 않습니다.','Optional paths require matching settings, solvers and inputs; the boxes are not all executed together.'),17);
 s+=text(30,628,L('수송·운영 지원은 각 기능 설명의 범위를 따릅니다. 그림은 실제 모의 결과가 아닙니다.','Transport and operation follow feature-specific scope. This diagram is not a simulation result.'),17)+'</g></svg>';
 fs.writeFileSync(path.resolve(__dirname,'../../docs/assets/diagrams/model-workflow-'+lang+'.svg'),s);
}}
module.exports={build};
if(require.main===module)build();
