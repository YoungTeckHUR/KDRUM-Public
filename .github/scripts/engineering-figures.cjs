/* Deterministic engineering illustrations. No synthetic chart is a result image. */
'use strict';
const fs=require('node:fs'),path=require('node:path');
const directory='assets/diagrams/engineering-20261130';
const features={runoff:'layers',ga:'infiltration','kw-hill':'hillslope','kw-river':'kinematic',dwnet:'river1d','local-inertia':'inertia2d',fullswe:'swe2d',coupling:'exchange',structures:'structures','dam-operation':'reservoir',temperature:'thermal',estuary:'estuary','sed-hill':'erosion','sed-river':'sediment',dye:'tracer',parallel:'parallel'};
const titles={system:['K-DRUM 해석 영역과 선택 경로','K-DRUM domains and selected pathways'],layers:['격자 내 저장층과 물의 이동','Storage layers and water movement'],infiltration:['Green–Ampt 침투 전선','Green–Ampt wetting front'],hillslope:['사면 운동파: 지표수의 전달','Hillslope kinematic routing'],kinematic:['하도 운동파: 유량의 전달','Channel kinematic routing'],river1d:['1D 수리: 단면과 수위 영향','1D hydraulics: sections and water levels'],inertia2d:['2D 국부관성: 격자면의 유량','2D local inertia: flow across cell faces'],swe2d:['Full SWE: 수평 질량·운동량 전달','Full SWE: horizontal mass and momentum'],exchange:['1D–2D 양방향 체적 교환','Bidirectional 1D–2D volume exchange'],structures:['위어와 수문의 수위차 흐름','Head-driven weir and gate flows'],reservoir:['저수지 저장·수위와 방류','Reservoir storage, stage and release'],thermal:['토양 열전도와 하천 현열수송','Soil conduction and river heat transport'],estuary:['종·연직 2DV와 염분 성층','Longitudinal–vertical 2DV and stratification'],erosion:['사면 침식·이송·퇴적','Hillslope erosion, transport and deposition'],sediment:['하천 유사: 부유와 하상 교환','River sediment and bed exchange'],tracer:['보존성 물질의 이류·분산','Conservative transport: advection and dispersion'],parallel:['영역 분할과 경계정보 교환','Domain partitioning and boundary exchange']};
const c={ink:'#173d50',muted:'#4e6875',water:'#cfe7f3',blue:'#287ca5',soil:'#ece4d5',bed:'#8a806f',teal:'#338a80',orange:'#b47439',grid:'#9eb4bf'};
const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
function diagram(type,lang){const L=(a,b)=>lang==='ko'?a:b;let s='';
 const text=(x,y,t,size=22,color=c.ink,anchor='start')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}">${esc(t)}</text>`;
 const line=(x,y,X,Y,color=c.grid,width=2,dash='')=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="${color}" stroke-width="${width}"${dash?` stroke-dasharray="${dash}"`:''}/>`;
 const route=(d,color=c.blue,width=3,dash='')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"${dash?` stroke-dasharray="${dash}"`:''}/>`;
 const poly=(d,fill,stroke=c.bed)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
 const rect=(x,y,w,h,fill,stroke=c.grid)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
 const arrow=(x,y,X,Y,color=c.blue,both=false)=>line(x,y,X,Y,color,3)+`<path d="M-10 -5L0 0L-10 5" fill="none" stroke="${color}" stroke-width="3" transform="translate(${X} ${Y}) rotate(${Math.atan2(Y-y,X-x)*180/Math.PI})"/>`+(both?`<path d="M10 -5L0 0L10 5" fill="none" stroke="${color}" stroke-width="3" transform="translate(${x} ${y}) rotate(${Math.atan2(Y-y,X-x)*180/Math.PI})"/>`:'');
 const label=(x,y,a,b,size=22)=>text(x,y,L(a,b),size);
 const panel=(x,y,w,h,a,b)=>rect(x,y,w,h,'#f8fafb','#cbd9df')+label(x+20,y+32,a,b,22);
 const note=(a,b)=>label(44,650,a,b,18);
 const dot=(x,y,r=4,color=c.orange)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
 const bed=(x=70,y=390,w=720)=>poly(`M${x} ${y}L${x+140} ${y}L${x+235} ${y+110}L${x+440} ${y+110}L${x+530} ${y}L${x+w} ${y}V${y+170}H${x}Z`,c.soil);
 const grid=(x,y,nx,ny,dx,dy)=>{let q='';for(let i=0;i<=nx;i++)q+=line(x+i*dx,y,x+i*dx,y+ny*dy);for(let j=0;j<=ny;j++)q+=line(x,y+j*dy,x+nx*dx,y+j*dy);return q;};
 const title= titles[type][lang==='ko'?0:1];
 if(type==='layers'){
  const surface='M70 235L420 310L605 350L700 315L835 315';
  s+=poly(surface+'V580H70Z','#e8eee1');
  s+=poly('M70 305L420 380L605 420L835 420V580H70Z','#f1e4cc');
  s+=poly('M70 390L420 465L605 505L835 505V580H70Z','#dfece9');
  s+=poly('M70 470L420 545L605 570L835 570V600H70Z','#e4e3ef');
  s+=route(surface,c.bed,4)+poly('M605 350L700 315H835V355H605Z',c.water,c.blue);
  for(let x of [180,260,340])s+=arrow(x,165,x,220+(x-180)*.2);
  s+=label(145,145,'강우·융설','Rain / snowmelt');
  s+=arrow(460,302,590,332)+label(430,267,'지표 유출','Surface runoff',19);
  s+=arrow(420,335,420,412,c.teal)+arrow(420,445,420,510,c.teal);
  s+=label(435,430,'침투·연직 이동','Vertical transfer',19);
  s+=arrow(110,265,110,190,c.teal)+label(75,175,'증발산','ET',18);
  s+=arrow(500,470,600,492,c.teal)+arrow(665,565,665,365,'#75689a');
  s+=label(685,474,'지연 복귀','Delayed return',18);
  for(const [y,a,b]of [[290,'A · 지표·상부층','A · upper layer'],[370,'B · 토양 저장','B · soil storage'],[452,'C · 중간 저장','C · intermediate'],[550,'D · 지하수 저장','D · groundwater']])s+=label(90,y,a,b,20);
  s+=panel(880,190,275,350,'층별 수지','Layer budgets');
  s+=label(900,270,'유입 → 저장 → 유출','In → storage → out',19)+label(900,327,'연직·측방 이동 구분','Vertical / lateral',19)+label(900,384,'선택형 요지저류','Optional depression',19)+label(900,415,'및 불투수면 처리','storage / impervious',19)+label(900,475,'심부 손실은 별도 항','Deep loss is separate',18);
  s+=note('층 두께·지형 비율은 설명용입니다. 실제 계산격자와 층별 지원 조건은 기술 설명을 따릅니다.','Layer thickness and geometry are illustrative; use the documented computational-layer conditions.');
 }else if(type==='infiltration'){
  s+=rect(100,220,500,350,c.soil)+rect(100,220,500,155,'#d9e8df')+rect(100,195,500,25,c.water,c.blue);
  s+=line(100,375,600,375,c.teal,3,'8 5')+label(120,278,'습윤 영역 θs','Wetted zone θs')+label(120,460,'초기 함수량 θi','Initial water content θi');
  for(let x of [180,330,480])s+=arrow(x,240,x,350,c.teal);
  s+=arrow(640,220,640,375,c.ink,true)+text(655,305,'zf',24);
  s+=label(115,170,'지표 담수 / 유효 공급수','Ponding / available supply',21)+label(110,410,'습윤 전선','Wetting front',20);
  s+=panel(760,195,390,375,'계산에서 확인할 조건','Computational conditions');
  s+=text(785,285,'fc = Ks (1 + ψf Δθ / F)',26)+label(785,350,'공급수와 침투능을 비교','Supply versus capacity',21)+label(785,400,'초기 상태·포화 전환','Initial state / saturation',21)+label(785,450,'층별 저장 한계와 연결','Layer storage limits',21)+label(785,500,'불투수면은 별도 처리','Impervious fraction separate',20);
  s+=note('식은 Green–Ampt 대표 관계식입니다. 초기화·가용수량·층별 제약을 포함한 실제 적용은 본문을 따릅니다.','The equation is a Green–Ampt relation; initialization, available water and layer limits follow the text.');
 }else if(type==='hillslope'||type==='kinematic'){
  const hill=type==='hillslope';
  s+=poly('M80 300L850 470V570H80Z',c.soil)+poly('M80 285L850 455V470L80 300Z',c.water,c.blue);
  for(let i=0;i<7;i++){const x=130+i*100,y=310+i*22;s+=line(x,y,x,y+125,c.grid,1,'5 5');s+=arrow(x,y-9,x+75,y+8);}
  s+=label(105,245,hill?'사면 셀':'하도 구간',hill?'Hillslope cells':'Channel reaches',24);
  s+=label(230,490,'저장량 변화 = 유입 − 유출 + 측방 유입','Storage change = inflow − outflow + lateral inflow',21);
  s+=panel(900,200,255,370,'지형·저항','Terrain / resistance');
  s+=text(925,280,hill?'q = α hᵐ':'Q = α Aᵐ',27)+label(925,340,'경사 · 조도','Slope · roughness',19)+label(925,395,'하류 방향 전달','Downstream routing',19)+label(925,450,'역류·배수영향은','Backwater / reversal:',18)+label(925,480,'별도 수리해법 선택','select hydraulics',18);
  s+=note(hill?'사면 경사와 하도 경사를 구분합니다. 화살표와 수심은 실제 모의값이 아닙니다.':'단면 유량 관계를 이용한 운동파 개념도입니다. 1D 동역학파와 구분합니다.',hill?'Use the hillslope slope separately from the channel slope. Arrows and depths are schematic.':'Kinematic routing through a section discharge relation; distinguish this from 1D dynamic-wave analysis.');
 }else if(type==='river1d'){
  s+=poly('M70 420L340 448L540 440L820 475V570H70Z',c.soil)+poly('M70 350Q340 360 540 345T820 350L820 475L540 440L340 448L70 420Z',c.water,c.blue);
  for(let x of [170,360,550,740])s+=line(x,340,x,490,c.grid,2,'5 5');
  s+=arrow(130,390,290,390)+arrow(490,388,660,388)+label(240,310,'断面 i'.replace('断面','단면'),'Section i')+text(475,315,'i + 1');
  s+=arrow(160,250,750,250,c.teal,true)+label(300,220,'수위 영향의 전달','Water-level influence');
  s+=panel(885,185,270,385,'선택형 1D 해법','Selected 1D solvers');
  s+=label(905,260,'국부관성','Local inertia',21)+label(905,295,'가속·수위경사·마찰','Acceleration / head / drag',17)+label(905,365,'동역학파','Dynamic wave',21)+label(905,400,'대류 관성 포함','Includes advection',18)+label(905,465,'플럭스·음해법 선택은','Flux / implicit options:',17)+label(905,495,'활성 해법의 지원 범위','active solver scope',18);
  s+=label(100,535,'하상 zb','Bed zb',21)+label(650,330,'수위 η','Stage η',21);
  s+=note('단면 기하와 상·하류 경계가 수리응답을 결정합니다. 시간적분과 반복해법은 기능 설명을 참고하세요.','Section geometry and boundary conditions control the response; time stepping and solvers follow the text.');
 }else if(type==='inertia2d'||type==='swe2d'){
  s+=rect(90,190,660,390,'#f0eee8')+poly('M90 390Q260 180 400 340T750 260V440Q540 560 400 460T90 540Z',c.water,c.blue)+grid(90,190,11,6,60,65);
  s+=rect(390,320,60,65,'#8bbbd2',c.blue)+arrow(420,350,510,350)+arrow(420,350,420,440);
  s+=text(450,315,'qₓ',24)+text(435,420,'qᵧ',24)+label(110,160,'지형 위의 수평 격자','Horizontal cells over terrain');
  s+=panel(805,190,350,390,'셀·격자면·경계','Cells, faces and boundaries');
  s+=label(825,275,'수심 h · 하상 zb','Depth h · bed zb',21)+label(825,330,'면 유량 → 셀 수량 갱신','Face flux → cell volume',20);
  if(type==='swe2d')s+=text(825,395,'h, hu, hv',28)+text(825,445,'HLL / HLLC / Hybrid',21);
  else s+=label(825,395,'수위경사·마찰·가속','Head slope / drag / acceleration',18)+label(825,445,'국부관성 활성 경로','Local-inertia path',20);
  s+=label(825,515,'마름·젖음과 CFL 제한','Wet / dry and CFL limits',19);
  s+=note('음영은 모식 침수영역입니다. 실제 침수심·지도·예측 결과가 아닙니다. 해법별 지원 옵션을 확인합니다.','Shading is a schematic wet region, not a flood map or prediction. Check the options supported by each solver.');
 }else if(type==='exchange'){
  s+=bed(70,365,1040)+poly('M225 385L305 475L510 475L595 385Z',c.water,c.blue)+rect(670,330,410,35,'#d9ebf3',c.blue);
  s+=grid(670,330,8,1,51.25,35)+label(310,540,'1D 하천 단면','1D river section')+label(730,420,'2D 범람원 격자','2D floodplain cells',21);
  s+=arrow(440,290,800,290,c.blue,true)+text(620,265,'ΔV',27,'#173d50','middle');
  s+=label(120,210,'동일 체적 · 반대 부호','Same volume · opposite signs',27)+label(570,345,'제방·교환고','Exchange crest',18);
  s+=text(155,590,'ΔV₁ᴅ = −ΔV₂ᴅ',26)+label(660,590,'수위차에 따라 교환 방향 전환','Direction follows head difference',19);
  s+=note('지원 기준은 수평 국부관성 연계입니다. 최신 1D–Full SWE 양방향 연계는 향후 확장입니다.','The supported baseline uses horizontal local inertia. Latest 1D–Full SWE bilateral coupling is a future extension.');
 }else if(type==='structures'||type==='reservoir'){
  const dam=type==='reservoir';
  s+=panel(45,180,535,400,dam?'저수지 종단 개념':'위어 월류',dam?'Reservoir section':'Weir overflow')+panel(620,180,535,400,dam?'수문과 하류 제약':'수문·개구부',dam?'Gate and downstream limits':'Gate / opening');
  s+=poly('M70 370H290V485H555V545H70Z',c.soil)+poly('M70 295H310V370H290H70Z',c.water,c.blue)+rect(290,340,45,145,'#c4c9c8',c.bed)+route('M310 295Q355 300 370 395T470 460',c.blue,5)+arrow(200,310,280,310);
  s+=label(90,265,dam?'저장 V · 수위 H':'상류 수위',dam?'Storage V · stage H':'Upstream stage',22)+label(365,520,dam?'방류 Q':'월류 Q',dam?'Release Q':'Overflow Q',21);
  s+=rect(645,355,215,115,c.water,c.blue)+rect(900,410,230,60,c.water,c.blue)+rect(860,240,40,165,'#c4c9c8',c.bed)+rect(645,470,485,65,c.soil)+arrow(780,440,1005,440,c.blue,true);
  s+=arrow(875,410,875,465,c.ink,true)+text(910,390,'a',23)+label(660,305,'상·하류 수위차 ΔH','Head difference ΔH',22)+label(945,520,'하류 수위','Tailwater',20);
  s+=note(dam?'수위–저수량 역산, 개도·변화율·하류 제약의 적용은 기능별 조건을 따릅니다. 실제 운영 지시가 아닙니다.':'잠수와 역류는 구조물별 적용 조건이 다릅니다. 그림은 축척 도면이나 시설 운영자료가 아닙니다.',dam?'Stage–storage inversion, opening/ramp and downstream limits follow feature scope; this is not an operating instruction.':'Submergence and reverse flow depend on the structure law. This is not an as-built drawing or operating record.');
 }else if(type==='thermal'){
  s+=panel(45,180,530,400,'토양층 열전도','Heat conduction in soil')+panel(620,180,535,400,'하천의 현열수송','River sensible-heat transport');
  for(let j=0;j<4;j++){s+=rect(90,290+j*58,350,58,['#efe1c7','#e9e0d2','#e3e4df','#dce7e6'][j])+text(110,327+j*58,['A','B','C','D'][j],24);if(j<3)s+=arrow(310,323+j*58,310,365+j*58,c.orange,true);}
  s+=arrow(230,230,230,280,c.orange,true)+label(105,260,'지표 열교환','Surface heat exchange',18)+text(458,410,'T(z)',24);
  s+=poly('M655 350H760L810 455H1000L1050 350H1120V530H655Z',c.soil)+poly('M770 370H1040L1000 455H810Z',c.water,c.blue)+arrow(800,410,1015,410,c.orange)+text(835,395,'ρ cp Q T',26)+arrow(930,275,930,355,c.orange,true)+label(785,245,'대기 열교환','Atmospheric exchange',20);
  s+=label(680,565,'유입·유출 수량과 온도를 함께 사용','Use water flux and donor temperature',20);
  s+=note('토양 열전도와 이동하는 물의 현열수송을 구분합니다. 도식의 색은 실제 온도 결과가 아닙니다.','Separate soil conduction from sensible heat carried by moving water. Colors do not encode simulated temperature.');
 }else if(type==='estuary'){
  s+=poly('M70 230H1120V510L960 530L760 505L560 540L350 480L70 470Z','#e1eff5',c.blue);
  s+=poly('M460 480Q700 380 1120 345V510L960 530L760 505L560 540Z','#9cc0cc',c.blue);
  s+=poly('M70 470L350 480L560 540L760 505L960 530L1120 510V590H70Z',c.soil)+grid(70,230,14,6,75,60);
  s+=arrow(150,290,400,290)+arrow(700,285,960,285)+arrow(1000,450,750,450,c.teal)+label(155,205,'하천 유입','River inflow',22)+label(1000,205,'해측 경계','Sea boundary',22);
  s+=label(210,350,'저염분 표층','Fresher surface',22)+label(780,490,'고염분 저층','Saltier bottom',22)+arrow(610,325,610,460,c.orange,true)+label(625,390,'연직 혼합','Vertical mixing',20);
  s+=text(60,155,'z ↑',22)+text(1020,615,'x →',22)+label(85,615,'종방향–연직 단면 · 폭 평균','Longitudinal–vertical section · width averaged',21);
  s+=note('모식 성층과 교환 흐름입니다. 실제 결과가 아닙니다. 1D 완료 결과 → 2DV 순차 연결이며 Core로 되먹임하지 않습니다.','Schematic stratification, not a result. Completed 1D output drives sequential 2DV; there is no feedback to Core.');
 }else if(['erosion','sediment','tracer'].includes(type)){
  const slope=type==='erosion',tracer=type==='tracer';
  s+=poly(slope?'M70 300L1120 500V585H70Z':'M70 440Q350 475 560 440T1120 455V585H70Z',c.soil);
  s+=poly(slope?'M70 280L1120 480V500L70 300Z':'M70 285H1120V455Q850 420 560 440T70 440Z',c.water,c.blue);
  for(let i=0;i<23;i++){const x=110+i*43,y=slope?295+i*8.1:350+Math.sin(i*.9)*36;s+=dot(x,y,tracer?5:4,tracer?c.teal:c.orange);}
  for(let x of [220,530,840])s+=arrow(x,slope?240+(x-220)*.18:310,x+140,slope?265+(x-220)*.18:310);
  if(!tracer){
   s+=slope ? line(1050,430,1050,510,c.ink,2)+label(925,422,'하천 진입','Channel entry',18) :
    line(120,285,120,441,c.ink,2)+line(1070,285,1070,448,c.ink,2)+label(95,263,'상류 유입','Upstream input',18)+label(946,263,'하류 유출','Export',18)+arrow(575,230,575,285,c.orange)+label(609,258,'측방 유입','Lateral input',18);
   s+=arrow(300,slope?350:450,300,slope?310:390,c.orange)+arrow(850,slope?440:385,850,slope?480:440,c.orange)+label(150,555,'침식·재부유','Erosion / entrainment',21)+label(820,555,'퇴적','Deposition',21);}
  else{s+=arrow(650,315,650,415,c.teal,true)+label(685,405,'분산·혼합','Dispersion / mixing',21)+label(100,555,'유입 질량 − 유출 질량 = 저장 질량 변화','Input mass − output mass = change in stored mass',22);}
  s+=label(90,190,tracer?'수량 플럭스와 농도에 따른 질량 전달':'유수에 의한 입자의 이송',tracer?'Mass transport uses water flux and concentration':'Particles transported by flowing water',26);
  s+=note(tracer?'보존성 물질은 반응 소멸항이 없는 경우를 뜻합니다. 점은 개념 표현이며 계산된 입자 궤적이 아닙니다.':'입경·유속·경사와 활성 계산기법에 따라 이송·침식·퇴적을 계산합니다. 점은 설명용입니다.',tracer?'Conservative transport has no reactive decay term. Dots are conceptual, not computed particle trajectories.':'Transport, erosion and deposition depend on grain size, flow and the active method. Dots are illustrative.');
 }else if(type==='parallel'){
  for(let k=0;k<3;k++){s+=rect(90+k*330,210,300,315,['#e4eee8','#e1eaf2','#eee7dc'][k])+grid(90+k*330,210,5,7,60,45)+text(240+k*330,180,'MPI rank '+k,25,c.ink,'middle');s+=label(110+k*330,565,'영역 내부 계산','Interior computation',20);}
  s+=arrow(355,340,445,340,c.blue,true)+arrow(685,340,775,340,c.blue,true)+label(155,610,'OpenMP: 랭크 내부 병렬 루프','OpenMP: parallel loops within each rank',23);
  s+=note('MPI 경계정보 교환과 OpenMP 공유 메모리 계산을 구분합니다. 분할 수와 실제 지원은 해법·빌드에 따릅니다.','Distinguish MPI boundary exchange from shared-memory OpenMP. Actual partitioning/support depends on solver and build.');
 }else if(type==='system'){
  s+=label(55,145,'강우·기상 · 지형·토양 · 초기·경계조건','Rain / weather · terrain / soil · initial and boundary data',25);
  s+=panel(45,185,340,235,'분포형 유역 물순환','Distributed hydrology')+poly('M65 280L170 240L355 350V375H65Z','#e5eadf')+route('M170 260L215 305L355 350',c.blue,5)+label(65,398,'저장층 · 사면·하도 운동파','Stores · kinematic routing',18);
  s+=panel(425,185,340,235,'선택형 1D 하천수리','Selected 1D hydraulics')+poly('M445 290H500L550 365H640L695 290H745V375H445Z',c.soil)+route('M520 320H675',c.blue,4)+label(445,398,'국부관성 / 동역학파 · 구조물','Local inertia / DW · structures',17);
  s+=panel(805,185,350,235,'수평 2D 범람','Horizontal 2D flood')+rect(830,250,295,115,c.water)+grid(830,250,5,3,59,38.3)+label(825,398,'국부관성 / Full SWE 선택','Local inertia / Full SWE',18);
  s+=arrow(215,160,215,185)+arrow(385,305,425,305)+arrow(765,305,805,305,c.blue,true);
  s+=panel(45,465,340,125,'선택형 수송','Selected transport')+label(65,535,'수온·염분·유사·보존성 물질','Heat · salt · sediment · tracer',17);
  s+=panel(425,465,340,125,'1D → 연직 2DV','1D → longitudinal 2DV')+label(445,535,'완료 결과 → 경계 · 되먹임 없음','Completed output → boundary',17)+label(445,567,'순차 실행 · Core로 되먹임 없음','Sequential · no feedback to Core',16);
  s+=panel(805,465,350,125,'결과 출력·분석','Output and analysis')+label(825,535,'수지 · NetCDF · Viewer','Budgets · NetCDF · viewers',19);
  s+=route('M215 590V610H980V590',c.teal,2)+arrow(980,603,980,590,c.teal)+route('M765 375H785V445H980V465',c.blue,2);
  s+=arrow(595,420,595,465)+arrow(980,420,980,465)+arrow(765,525,805,525)+arrow(215,420,215,465,c.teal);
  s+=label(45,627,'양방향 연계는 국부관성 기준이며, 1D–Full SWE 양방향 연계는 향후 확장 범위입니다.','Two-way coupling uses local inertia. 1D–Full SWE two-way coupling is a future extension.',18);
  s+=label(45,661,'기능은 설정·해법·입력에 따라 선택하며, 모두 동시에 실행하는 것은 아닙니다.','Paths are selected by settings, solver and inputs; not all functions run together.',18);
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="720" viewBox="0 0 1200 720" role="img" aria-labelledby="title desc" lang="${lang}"><title id="title">${esc(title)}</title><desc id="desc">${esc((type==='system'?L('개발 완료된 선택형 수리 기능의 연결. ','Connections between hydrology and selected completed hydraulic modules. '):'')+L('물리·수치 개념 설명용 그림. 실제 계산 결과나 프로그램 화면이 아닙니다.','Engineering concept illustration, not a simulation result or software screenshot.'))}</desc><rect width="1200" height="720" fill="white"/><g font-family="Malgun Gothic,Arial,sans-serif" stroke-linejoin="round" stroke-linecap="round">${text(44,42,L('수문·수리 공학 개념도','HYDROLOGY / HYDRAULICS'),16,c.muted)}${text(44,88,title,32)}${line(44,110,1156,110,'#b6cbd6')}${s}${text(44,700,L('개념도 · 비례 축척 아님 · 실제 모의 결과 아님','Concept diagram · not to scale · not a simulation result'),15,c.muted)}</g></svg>\n`;
}
function build(){const out=path.resolve(__dirname,'../../docs',directory);fs.mkdirSync(out,{recursive:true});for(const type of Object.keys(titles))for(const lang of ['ko','en'])fs.writeFileSync(path.join(out,type+'-'+lang+'.svg'),diagram(type,lang));for(const lang of ['ko','en']){fs.writeFileSync(path.resolve(__dirname,'../../docs/assets/diagrams/model-workflow-'+lang+'.svg'),diagram('system',lang));fs.writeFileSync(path.resolve(__dirname,'../../docs/assets/diagrams/grid-water-cycle-'+lang+'.svg'),diagram('layers',lang));}}
function asset(item,lang,pre=''){const type=features[item.id];return type?{src:pre+directory+'/'+type+'-'+lang+'.svg',width:1200,height:720,caption:titles[type][lang==='ko'?0:1],shared:false}:null;}
module.exports={build,asset,diagram,directory,titles,features};
if(require.main===module)build();
