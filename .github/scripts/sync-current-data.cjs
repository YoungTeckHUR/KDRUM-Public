/* Single reviewed source for capability copy. Runs before static-page generation. */
'use strict';
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../..');
const current=require('./current-content.cjs');
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const write=(p,d)=>fs.writeFileSync(path.join(root,p),JSON.stringify(d,null,2)+'\n');
const data=read('docs/assets/site-content.json');
const depth=read('docs/assets/feature-depth.json');
for(const item of data.items){const r=current.review.items[item.id];if(!r)throw Error('Missing review '+item.id);item.s=r.status;
 if(item.id==='dlayer'){item.ko='D층 지하수 저장·장기유출';item.en='D-layer groundwater storage & long-term runoff';}
 for(const [lang,suffix] of [['ko','Ko'],['en','En']]){
  item['sum'+suffix]=r[lang].summary;item['detail'+suffix]=r[lang].mechanism;
  item['now'+suffix]=item[lang]+': '+current.label(r.status,lang)+'.';
  delete item['more'+suffix];
  depth[item.id]['principle'+suffix]=r[lang].mechanism;depth[item.id]['example'+suffix]=r[lang].check;
 }
 if(item.id==='coupling'){
  item.diagramCaptionKo='개념도: 하천–범람원 경계에서 월류와 복귀유량을 양방향으로 전달하고 같은 교환체적을 반대 부호로 반영하는 원리입니다. 실제 계산 결과가 아닙니다.';
  item.diagramCaptionEn='Process-family schematic: overflow and return flow use the same exchanged volume with opposite signs in the river and floodplain. This is not a simulation result.';
 }
}
data.provenance={baseline:'Current capability implementation review',reviewed:current.review.revision,source:'Current implementation and model-developer completion confirmation; implementation, application validation and official distribution are separate.'};
data.media.featureStatus=[
 ['Implemented hydrology and hydraulics · research items shown separately','유역 수문·하천수리'],
 ['D-layer storage and delayed return implemented','D층 저장·지연 복귀 구현'],
 ['Established spatially distributed hydrology','분포형 수문 해석'],
 ['Input/output implementation · GUI integration in progress','입출력 기능 구현 · Studio 개발 중'],
 ['Rainfall forcing and input quality checks implemented','공간 강우·입력 품질점검 구현'],
 ['Established snow accumulation and melt','계산 기능 구현'],
 ['D-layer storage and delayed return implemented','D층 저장·지연 복귀 구현'],
 ['Warm-up implementation','워밍업 구현 완료'],['State save and restart implemented','상태 저장·재시작 구현'],
 ['Kinematic routing and 1D hydraulics implemented','운동파·1D 하천수리 구현 완료'],
 ['Calibration and result reporting implemented','보정·결과요약 구현'],
 ['1D river hydraulics: development complete','1D 하천수리 개발 완료'],
 ['Structure and reservoir operation implemented','구조물·저수지 운영 구현'],
 ['2D inundation and 1D–2D exchange complete','2D 범람·1D–2D 연계 개발 완료'],
 ['Sediment: conditional · tracer: implemented','유사 조건부 적용 · 추적물질 구현'],
 ['Parallel execution implemented · performance refinement','병렬계산 구현 · 성능 개선'],
 ['Result output and water-balance analysis implemented','결과 출력·물수지 분석 구현'],
 ['Hydrology/hydraulics implemented · tools and research listed separately','하구 해석 선택 가능']
];
Object.assign(data.media.txt.ko,{
 title:'K-DRUM 소개 영상과 기능별 그림', intro:'빗물이 하천으로 모이는 과정부터 하구 해석까지 영상과 그림 18점으로 살펴봅니다. 그림을 누르면 확대되고, 아래의 주제 링크를 누르면 해당 기능 설명으로 이동합니다.',
 videoTitle:'산지에서 하구까지 물의 이동',videoText:'빗물과 눈 녹은 물이 하천에 모여 하구로 흐르는 과정을 그린 모형 소개용 AI 개념영상입니다. 실제 K-DRUM 수치모의 결과 영상은 아닙니다.',
 note:'2026년 9월 발표자료의 원본 그림과 현재 기능 설명을 함께 실었습니다. 설치한 버전에서 사용할 수 있는 기능은 배포 문서를 확인하세요.',
 foot:'그림은 2026년 9월 발표자료에서 발췌했습니다.',development:'개발 현황',features:'기능별 안내'});
Object.assign(data.media.txt.en,{
 title:'K-DRUM video and illustrated guide',intro:'Follow runoff from the hillslope to the estuary in a video and 18 illustrations. Select an image to enlarge it or use the topic link below it to open the corresponding feature.',
 videoTitle:'From hillslope to estuary',videoText:'This AI-generated concept visualization follows rain and snowmelt to the estuary. It is not a direct K-DRUM numerical simulation result.',
 note:'The original September 2026 illustrations are paired with current feature descriptions. Check the documentation for your installed release.',
 foot:'Illustrations from the September 2026 presentation.',development:'Development status',features:'Capabilities'});
// Editable gallery captions must match the current badges, not the original slide date.
const captionMap={
 11:['Established kinematic routing and completed 1D hydraulic formulations','운동파 유출추적과 1차원 동역학파 해석의 차이'],
 12:['Implemented river structures, reservoir operation and gate-flow calculations','보와 수문을 통과하는 유량 및 저수지 운영 조건'],
 13:['Completed 1D–2D coupling and 2D inundation; multi-resolution grids are supported for selected configurations','하천과 범람원 사이의 물 이동과 관심 구간의 격자 해상도']
};
const gallery=data.media.data.flatMap(group=>group[3]);
for(const [id,pair] of Object.entries(captionMap)){
 const card=gallery.find(entry=>entry[0]===Number(id));
 if(!card)throw Error('Missing current gallery caption '+id);
 [card[3],card[4]]=pair;
}
write('docs/assets/site-content.json',data);write('docs/assets/feature-depth.json',depth);
console.log('PASS current capability and gallery source synchronized');

require('./current-diagram-status.cjs');
