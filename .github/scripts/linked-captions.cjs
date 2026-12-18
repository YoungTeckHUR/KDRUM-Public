'use strict';
// Use the visible title itself as the zoom target. Long captions keep their explanatory copy.
function apply(html,lang){
 const labels={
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
  const title=body.match(/<(strong|span|p)>([^<>]{1,120})<\/\1>/);
  const stem=action[0].match(/href="[^"]*\/([^/"?]+?)(?:-en|-ko)?[.](?:svg|webp)"/)?.[1];
  const label=labels[stem]?.[lang==='ko'?0:1]||(lang==='ko'?'그림 확대':'Enlarge figure');
  const linked=title?body.replace(title[0],() => '<'+title[1]+'>'+anchor+title[2]+'</a></'+title[1]+'>'):'<strong>'+anchor+label+'</a></strong>'+body;
  return '<figcaption>'+linked+'</figcaption>';
 }).replace(/<div class="media-body"><h3>([^<>]+)<\/h3>([\s\S]*?)<div class="concept-links">(<a [^>]*data-enlarge[^>]*>)[^<]*<\/a>/g,(_,title,desc,a)=>
  '<div class="media-body"><h3>'+a.replace('<a ','<a class="zoom-title" ')+title+'</a></h3>'+desc+'<div class="concept-links">');
}
module.exports={apply};
