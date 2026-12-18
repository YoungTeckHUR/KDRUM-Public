'use strict';
// Use the visible title itself as the zoom target. Long captions keep their explanatory copy.
function apply(html,lang){
 const labels={
   'model-workflow':['유역에서 하구까지의 계산 과정','Model workflow'],
   'read-results':['수문곡선과 물수지','Hydrographs and water balance'],
   'program-workflow':['프로그램과 입출력 파일','Programs and data exchange'],
   'rain-methods':['관측소 강우의 공간배분','Rainfall interpolation'],
   'input-readiness':['계산 전 입력자료 점검','Input checks'],
   'continuous-state-cycle':['연속모의와 저장량 변화','Storage in continuous simulation'],
   'initial-state-warmup':['초기 상태 준비','Warm-up and initial conditions'],
   'state-save-restart':['상태 저장과 재시작','Saving and restoring model states'],
   'channelbed-hydraulic-terrain':['하천 단면과 지형의 연결','Cross sections and terrain'],
   'watershed-water-balance':['유역 물수지의 구성','Watershed water balance'],
   'wb-1d2d':['하천과 범람원의 교환량','Exchange volumes'],
   'calibration-evaluation':['매개변수 보정과 평가','Parameter calibration and evaluation'],
   'result-lifecycle':['출력 파일과 기록 시각 확인','Checking output files and time stamps'],
   'river1d':['하천망의 수위와 유량','Stage and discharge in a river network'],
   'structures':['구조물 전후의 흐름','Flow through structures'],
   'reservoir-scenario-assessment':['방류 대안과 하류 제약','Release options and downstream constraints'],
   'nested-grid-patch':['관심 구간의 격자 해상도','Grid resolution in the area of interest'],
   'erosion':['사면의 침식과 퇴적','Hillslope erosion and deposition'],
   'sediment':['하천의 유사 이동','River sediment transport'],
   'parallel':['병렬계산의 분담 방식','Parallel workload distribution'],
   'viewer':['지도와 시계열 비교','Maps and time series'],
   'inputstudio':['입력자료 준비와 실행','Preparing inputs and running the model'],
   'soil-layers-overview':['사면과 하도 사이의 물 이동','Hillslope and channel pathways'],
   'rainfall-coverage':['강우자료의 시간 범위','Rainfall coverage'],
   'green-ampt':['침투 깊이와 습윤전선','Infiltration and the wetting front'],
   'et':['토양 증발과 식물의 증산','Soil evaporation and plant transpiration'],
   'snow-process':['적설과 융설 과정','Snow accumulation and melt'],
   'snowmelt-1280':['사면별 잔설 분포','Snow remaining on shaded slopes'],
   'flood-extras':['계산 영역과 격자 경계','Active cells and boundaries'],
   'netcdf':['출력 변수와 시공간 좌표','Variables, coordinates and times'],
   'estuary-2dv':['하구의 연직 흐름과 염수 침입','Estuarine flow and salt intrusion'],
   'river-result-views':['하천 종단·횡단·시계열','River profiles, sections and time series'],
   'river-floodplain':['하천과 범람원의 연결','River and floodplain connections']
 };
 return html.replace(/<figcaption>([\s\S]*?)<\/figcaption>/g,(full,inside)=>{
  const action=inside.match(/<a\b[^>]*\bdata-enlarge\b[^>]*>[^<]*<\/a>/);
  if(!action)return full;
  const body=inside.replace(action[0],'');
  const anchor=action[0].slice(0,action[0].indexOf('>')+1).replace('<a ','<a class="zoom-title" ');
  const title=body.match(/<(strong)>([^<>]{1,120})<\/\1>/);
  const stem=action[0].match(/href="[^"]*\/([^/"?]+?)(?:-en|-ko)?[.](?:svg|webp)"/)?.[1];
  const label=labels[stem]?.[lang==='ko'?0:1]||(lang==='ko'?'그림 확대':'Enlarge figure');
  const linked=title?body.replace(title[0],() => '<'+title[1]+'>'+anchor+title[2]+'</a></'+title[1]+'>'):'<strong>'+anchor+label+'</a></strong>'+body;
  return '<figcaption>'+linked+'</figcaption>';
 }).replace(/<div class="media-body"><h3>([^<>]+)<\/h3>([\s\S]*?)<div class="concept-links">(<a [^>]*data-enlarge[^>]*>)[^<]*<\/a>/g,(_,title,desc,a)=>
  '<div class="media-body"><h3>'+a.replace('<a ','<a class="zoom-title" ')+title+'</a></h3>'+desc+'<div class="concept-links">');
}
module.exports={apply};
