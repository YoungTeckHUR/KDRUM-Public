/* All image files, including inactive historical material; no private inputs. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const evidence=require('../../docs/assets/verified-result-images.json').items;
const engineering=require('./engineering-figures.cjs');
const reviewedVisuals=[
  {
    "asset_path": "assets/diagrams/visual-review-20261201/backwater-en.svg",
    "topic": "backwater",
    "kind": "physical-concept",
    "caption": {
      "ko": "완경사 하천의 아임계 흐름을 가정한 개념도. 기준 상태는 일정한 수심으로 단순화했다. 하류 수위가 상승하면 상류측에서도 수위가 높아질 수 있으며, 이 예에서는 흐름이 계속 하류를 향한다.",
      "en": "Schematic of subcritical flow on a mild slope. The reference profile assumes uniform depth. A higher downstream stage can raise upstream water levels while the river continues flowing downstream."
    },
    "resolution": {
      "width": 680,
      "height": 590,
      "scalable": true
    },
    "conditions": "Scientific explanatory schematic; not a numerical or observational result",
    "provenance": "2026-12-01 reviewed bilingual scientific schematic"
  },
  {
    "asset_path": "assets/diagrams/visual-review-20261201/backwater-ko.svg",
    "topic": "backwater",
    "kind": "physical-concept",
    "caption": {
      "ko": "완경사 하천의 아임계 흐름을 가정한 개념도. 기준 상태는 일정한 수심으로 단순화했다. 하류 수위가 상승하면 상류측에서도 수위가 높아질 수 있으며, 이 예에서는 흐름이 계속 하류를 향한다.",
      "en": "Schematic of subcritical flow on a mild slope. The reference profile assumes uniform depth. A higher downstream stage can raise upstream water levels while the river continues flowing downstream."
    },
    "resolution": {
      "width": 680,
      "height": 590,
      "scalable": true
    },
    "conditions": "Scientific explanatory schematic; not a numerical or observational result",
    "provenance": "2026-12-01 reviewed bilingual scientific schematic"
  },
  {
    "asset_path": "assets/diagrams/visual-review-20261201/estuary-2dv-en.svg",
    "topic": "estuary",
    "kind": "physical-concept",
    "caption": {
      "ko": "성층이 발달한 하구의 한 예로, 저염분 표층수는 바다 쪽으로 흐르고 고염분수는 하상을 따라 하천 쪽으로 들어옵니다. 실제 흐름과 성층은 하천 유량·조석·혼합에 따라 바뀝니다. 가로선은 고정 표고층의 경계이며 수면과 하상이 가르는 셀에서는 물이 찬 부분만 계산합니다. 색은 상대 염분을 뜻합니다.",
      "en": "In this example of a stratified estuary, fresher water flows seaward near the surface and saltier water moves landward along the bed. River discharge, tides and mixing change this pattern. Horizontal grid lines mark fixed elevations. Cells intersected by the water surface or the bed contribute only their wetted volume. Colour indicates relative salinity."
    },
    "resolution": {
      "width": 820,
      "height": 555,
      "scalable": true
    },
    "conditions": "Scientific explanatory schematic; not a numerical or observational result",
    "provenance": "2026-12-01 reviewed bilingual scientific schematic"
  },
  {
    "asset_path": "assets/diagrams/visual-review-20261201/estuary-2dv-ko.svg",
    "topic": "estuary",
    "kind": "physical-concept",
    "caption": {
      "ko": "성층이 발달한 하구의 한 예로, 저염분 표층수는 바다 쪽으로 흐르고 고염분수는 하상을 따라 하천 쪽으로 들어옵니다. 실제 흐름과 성층은 하천 유량·조석·혼합에 따라 바뀝니다. 가로선은 고정 표고층의 경계이며 수면과 하상이 가르는 셀에서는 물이 찬 부분만 계산합니다. 색은 상대 염분을 뜻합니다.",
      "en": "In this example of a stratified estuary, fresher water flows seaward near the surface and saltier water moves landward along the bed. River discharge, tides and mixing change this pattern. Horizontal grid lines mark fixed elevations. Cells intersected by the water surface or the bed contribute only their wetted volume. Colour indicates relative salinity."
    },
    "resolution": {
      "width": 820,
      "height": 555,
      "scalable": true
    },
    "conditions": "Scientific explanatory schematic; not a numerical or observational result",
    "provenance": "2026-12-01 reviewed bilingual scientific schematic"
  },
  {
    "asset_path": "assets/diagrams/visual-review-20261201/et-en.svg",
    "topic": "et",
    "kind": "physical-concept",
    "caption": {
      "ko": "기상자료로 FAO-56 Penman–Monteith 기준 증발산(ET₀)을 계산합니다. 그림은 토양 증발과 식생 증산의 두 경로를 예시합니다. 실제 증발산에는 토지피복·계절별 잎면적지수(LAI), 뿌리 깊이, 층별 수분상태가 반영됩니다. 그림 속 뿌리는 식생이 물을 이용하는 과정을 나타냅니다.",
      "en": "Meteorological inputs drive FAO-56 Penman–Monteith reference evapotranspiration (ET₀). The figure illustrates two pathways, soil evaporation and plant transpiration. Land cover, seasonal leaf area index (LAI), root depth and layer water availability inform actual evapotranspiration. The roots illustrate water uptake by vegetation."
    },
    "resolution": {
      "width": 800,
      "height": 660,
      "scalable": true
    },
    "conditions": "Scientific explanatory schematic; not a numerical or observational result",
    "provenance": "2026-12-01 reviewed bilingual scientific schematic"
  },
  {
    "asset_path": "assets/diagrams/visual-review-20261201/et-ko.svg",
    "topic": "et",
    "kind": "physical-concept",
    "caption": {
      "ko": "기상자료로 FAO-56 Penman–Monteith 기준 증발산(ET₀)을 계산합니다. 그림은 토양 증발과 식생 증산의 두 경로를 예시합니다. 실제 증발산에는 토지피복·계절별 잎면적지수(LAI), 뿌리 깊이, 층별 수분상태가 반영됩니다. 그림 속 뿌리는 식생이 물을 이용하는 과정을 나타냅니다.",
      "en": "Meteorological inputs drive FAO-56 Penman–Monteith reference evapotranspiration (ET₀). The figure illustrates two pathways, soil evaporation and plant transpiration. Land cover, seasonal leaf area index (LAI), root depth and layer water availability inform actual evapotranspiration. The roots illustrate water uptake by vegetation."
    },
    "resolution": {
      "width": 800,
      "height": 660,
      "scalable": true
    },
    "conditions": "Scientific explanatory schematic; not a numerical or observational result",
    "provenance": "2026-12-01 reviewed bilingual scientific schematic"
  },
  {
    "asset_path": "assets/diagrams/visual-review-20261201/green-ampt-en.svg",
    "topic": "ga",
    "kind": "physical-concept",
    "caption": {
      "ko": "습윤전선까지 젖은 토양의 깊이와 그 구간에서 증가한 체적함수율을 곱하면 단위면적당 누적 침투 깊이 F가 됩니다. 균질한 토양과 균일한 초기 함수율, 피스톤형 습윤전선을 가정한 개념도입니다.",
      "en": "Depth to the wetting front multiplied by the increase in volumetric water content gives cumulative infiltration depth F. The diagram assumes homogeneous soil, uniform initial moisture and a sharp piston-like wetting front."
    },
    "resolution": {
      "width": 760,
      "height": 722,
      "scalable": true
    },
    "conditions": "Scientific explanatory schematic; not a numerical or observational result",
    "provenance": "2026-12-01 reviewed bilingual scientific schematic"
  },
  {
    "asset_path": "assets/diagrams/visual-review-20261201/green-ampt-ko.svg",
    "topic": "ga",
    "kind": "physical-concept",
    "caption": {
      "ko": "습윤전선까지 젖은 토양의 깊이와 그 구간에서 증가한 체적함수율을 곱하면 단위면적당 누적 침투 깊이 F가 됩니다. 균질한 토양과 균일한 초기 함수율, 피스톤형 습윤전선을 가정한 개념도입니다.",
      "en": "Depth to the wetting front multiplied by the increase in volumetric water content gives cumulative infiltration depth F. The diagram assumes homogeneous soil, uniform initial moisture and a sharp piston-like wetting front."
    },
    "resolution": {
      "width": 760,
      "height": 722,
      "scalable": true
    },
    "conditions": "Scientific explanatory schematic; not a numerical or observational result",
    "provenance": "2026-12-01 reviewed bilingual scientific schematic"
  },
  {
    "asset_path": "assets/diagrams/visual-review-20261201/rainfall-grid-en.svg",
    "topic": "rain",
    "kind": "physical-concept",
    "caption": {
      "ko": "관측소 시계열은 역거리가중법(IDW)으로 격자에 배분합니다. 레이더 등 격자 강우는 공간 정합을 거치며, 두 입력 모두 시간간격·단위·결측을 확인합니다. 도식의 색은 예시입니다.",
      "en": "Point rainfall series are mapped to model cells by inverse distance weighting (IDW). Gridded rainfall is spatially aligned. Check time interval, units and missing values for both. Colours are illustrative."
    },
    "resolution": {
      "width": 760,
      "height": 590,
      "scalable": true
    },
    "conditions": "Scientific explanatory schematic; not a numerical or observational result",
    "provenance": "2026-12-01 reviewed bilingual scientific schematic"
  },
  {
    "asset_path": "assets/diagrams/visual-review-20261201/rainfall-grid-ko.svg",
    "topic": "rain",
    "kind": "physical-concept",
    "caption": {
      "ko": "관측소 시계열은 역거리가중법(IDW)으로 격자에 배분합니다. 레이더 등 격자 강우는 공간 정합을 거치며, 두 입력 모두 시간간격·단위·결측을 확인합니다. 도식의 색은 예시입니다.",
      "en": "Point rainfall series are mapped to model cells by inverse distance weighting (IDW). Gridded rainfall is spatially aligned. Check time interval, units and missing values for both. Colours are illustrative."
    },
    "resolution": {
      "width": 760,
      "height": 590,
      "scalable": true
    },
    "conditions": "Scientific explanatory schematic; not a numerical or observational result",
    "provenance": "2026-12-01 reviewed bilingual scientific schematic"
  },
  {
    "asset_path": "assets/diagrams/visual-review-20261201/reservoir-en.svg",
    "topic": "reservoir",
    "kind": "physical-concept",
    "caption": {
      "ko": "한 계산시간 동안 들어온 물의 체적에서 방류체적과 손실체적을 빼 저수량 변화를 구한다. 갱신된 저수량 V(m³)를 입력한 수위–저수량 관계에 대입해 저수위 H(m)를 얻는다. 유입량과 방류량 Q의 단위는 m³/s이다. 수문을 적용한 경우에는 상류 유효수두와 수문 수·폭·개도를 반영하고 개폐속도는 시간단계별 개도 변화를 제한한다. 환경유량·하류 허용유량 등의 운영 제약은 설정에 따라 적용된다.",
      "en": "Over a time step, inflow volume minus released and lost volumes gives the storage change. The supplied stage–storage relation converts updated storage V (m³) to stage H (m). Inflow and release rates Q are in m³/s. In the gated path, the model uses upstream effective head, gate count, width and opening. Gate movement rate limits the opening change within a step. Operating constraints, such as environmental flows or downstream flow limits, apply when configured."
    },
    "resolution": {
      "width": 680,
      "height": 640,
      "scalable": true
    },
    "conditions": "Scientific explanatory schematic; not a numerical or observational result",
    "provenance": "2026-12-01 reviewed bilingual scientific schematic"
  },
  {
    "asset_path": "assets/diagrams/visual-review-20261201/reservoir-ko.svg",
    "topic": "reservoir",
    "kind": "physical-concept",
    "caption": {
      "ko": "한 계산시간 동안 들어온 물의 체적에서 방류체적과 손실체적을 빼 저수량 변화를 구한다. 갱신된 저수량 V(m³)를 입력한 수위–저수량 관계에 대입해 저수위 H(m)를 얻는다. 유입량과 방류량 Q의 단위는 m³/s이다. 수문을 적용한 경우에는 상류 유효수두와 수문 수·폭·개도를 반영하고 개폐속도는 시간단계별 개도 변화를 제한한다. 환경유량·하류 허용유량 등의 운영 제약은 설정에 따라 적용된다.",
      "en": "Over a time step, inflow volume minus released and lost volumes gives the storage change. The supplied stage–storage relation converts updated storage V (m³) to stage H (m). Inflow and release rates Q are in m³/s. In the gated path, the model uses upstream effective head, gate count, width and opening. Gate movement rate limits the opening change within a step. Operating constraints, such as environmental flows or downstream flow limits, apply when configured."
    },
    "resolution": {
      "width": 680,
      "height": 640,
      "scalable": true
    },
    "conditions": "Scientific explanatory schematic; not a numerical or observational result",
    "provenance": "2026-12-01 reviewed bilingual scientific schematic"
  },
  {
    "asset_path": "assets/diagrams/visual-review-20261201/runoff-paths-en.svg",
    "topic": "runoff",
    "kind": "physical-concept",
    "caption": {
      "ko": "사면의 지표유출과 토양에 저장되었다가 C층에서 하천으로 이동하는 측방유출을 구분한 모식도. 두 경로의 기여도는 강우·토양 상태와 모의 설정에 따라 달라진다.",
      "en": "Surface runoff travels downslope. Water stored in the soil can also reach the channel by lateral flow from layer C. The relative contributions depend on rainfall, soil conditions and model settings."
    },
    "resolution": {
      "width": 704,
      "height": 454,
      "scalable": true
    },
    "conditions": "Scientific explanatory schematic; not a numerical or observational result",
    "provenance": "2026-12-01 reviewed bilingual scientific schematic"
  },
  {
    "asset_path": "assets/diagrams/visual-review-20261201/runoff-paths-ko.svg",
    "topic": "runoff",
    "kind": "physical-concept",
    "caption": {
      "ko": "사면의 지표유출과 토양에 저장되었다가 C층에서 하천으로 이동하는 측방유출을 구분한 모식도. 두 경로의 기여도는 강우·토양 상태와 모의 설정에 따라 달라진다.",
      "en": "Surface runoff travels downslope. Water stored in the soil can also reach the channel by lateral flow from layer C. The relative contributions depend on rainfall, soil conditions and model settings."
    },
    "resolution": {
      "width": 704,
      "height": 454,
      "scalable": true
    },
    "conditions": "Scientific explanatory schematic; not a numerical or observational result",
    "provenance": "2026-12-01 reviewed bilingual scientific schematic"
  },
  {
    "asset_path": "assets/diagrams/visual-review-20261201/snowmelt-1280.webp",
    "topic": "snow",
    "kind": "physical-concept",
    "caption": {
      "ko": "산지에 남은 눈이 녹아 계곡 물길로 이어지는 봄철의 모습을 그린 창작 삽화입니다. 적설 저장과 융설의 계산 과정은 기존 기능 도식에서 확인할 수 있습니다.",
      "en": "An original, AI-generated landscape illustration of spring snowmelt in a mountain catchment. The companion process diagram explains snow storage and melt in the model."
    },
    "resolution": {
      "width": 1280,
      "height": 853
    },
    "conditions": "AI-generated landscape illustration; not observed or simulated data",
    "provenance": "2026-12-01 approved visual review illustration"
  },
  {
    "asset_path": "assets/diagrams/visual-review-20261201/snowmelt-640.webp",
    "topic": "snow",
    "kind": "physical-concept",
    "caption": {
      "ko": "산지에 남은 눈이 녹아 계곡 물길로 이어지는 봄철의 모습을 그린 창작 삽화입니다. 적설 저장과 융설의 계산 과정은 기존 기능 도식에서 확인할 수 있습니다.",
      "en": "An original, AI-generated landscape illustration of spring snowmelt in a mountain catchment. The companion process diagram explains snow storage and melt in the model."
    },
    "resolution": {
      "width": 640,
      "height": 427
    },
    "conditions": "AI-generated landscape illustration; not observed or simulated data",
    "provenance": "2026-12-01 approved visual review illustration"
  },
  {
    "asset_path": "assets/diagrams/visual-review-20261201/soil-layers-en.svg",
    "topic": "dlayer",
    "kind": "physical-concept",
    "caption": {
      "ko": "C층에서 침루한 물이 D층을 함양합니다. 하류 방향으로 D층 수위가 낮고 격자 간 전달이 활성화되면 이웃 D층으로 물이 이동합니다. D층의 지연 복류수는 C층으로 돌아온 뒤 C층 측방 유출로 하천에 기여합니다. 그림은 가능한 연결 경로를 나타내며, 각 교환량과 시점은 저장 상태와 설정에 따라 달라집니다. 선택형 심부 손실은 별도 수지 항목입니다.",
      "en": "Percolation from C recharges D. Where intercell transfer is enabled and the downstream head is lower, water can move into D in the neighbouring cell. Delayed return carries water from D to C. Lateral outflow from C then contributes to the stream. These are possible paths; the transfers and their timing depend on storage and settings. Optional deep loss is accounted for separately."
    },
    "resolution": {
      "width": 842,
      "height": 580,
      "scalable": true
    },
    "conditions": "Scientific explanatory schematic; not a numerical or observational result",
    "provenance": "2026-12-01 reviewed bilingual scientific schematic"
  },
  {
    "asset_path": "assets/diagrams/visual-review-20261201/soil-layers-ko.svg",
    "topic": "dlayer",
    "kind": "physical-concept",
    "caption": {
      "ko": "C층에서 침루한 물이 D층을 함양합니다. 하류 방향으로 D층 수위가 낮고 격자 간 전달이 활성화되면 이웃 D층으로 물이 이동합니다. D층의 지연 복류수는 C층으로 돌아온 뒤 C층 측방 유출로 하천에 기여합니다. 그림은 가능한 연결 경로를 나타내며, 각 교환량과 시점은 저장 상태와 설정에 따라 달라집니다. 선택형 심부 손실은 별도 수지 항목입니다.",
      "en": "Percolation from C recharges D. Where intercell transfer is enabled and the downstream head is lower, water can move into D in the neighbouring cell. Delayed return carries water from D to C. Lateral outflow from C then contributes to the stream. These are possible paths; the transfers and their timing depend on storage and settings. Optional deep loss is accounted for separately."
    },
    "resolution": {
      "width": 842,
      "height": 580,
      "scalable": true
    },
    "conditions": "Scientific explanatory schematic; not a numerical or observational result",
    "provenance": "2026-12-01 reviewed bilingual scientific schematic"
  },
  {
    "asset_path": "assets/diagrams/visual-review-20261201/soil-layers-overview-en.svg",
    "topic": "layers",
    "kind": "physical-concept",
    "caption": {
      "ko": "강우·융설수의 일부는 지표로 흐르고, 일부는 토양에 침투합니다. 토양에 저장된 물은 증발산으로 대기에 돌아가거나 더 깊은 층으로 전달됩니다. C층에서 침루한 물이 D층을 함양합니다. 하류 방향으로 D층 수위가 낮고 격자 간 전달이 활성화되면 이웃 D층으로 물이 이동합니다. D층의 지연 복류수는 C층으로 돌아온 뒤 C층 측방 유출로 하천에 기여합니다. 그림은 가능한 연결 경로를 나타내며, 각 교환량과 시점은 저장 상태와 설정에 따라 달라집니다. 선택형 심부 손실은 별도 수지 항목입니다.",
      "en": "Rain and meltwater can run off at the surface or enter the soil. Water stored in the soil can return to the atmosphere through evapotranspiration or percolate into deeper layers. Percolation from C recharges D. Where intercell transfer is enabled and the downstream head is lower, water can move into D in the neighbouring cell. Delayed return carries water from D to C. Lateral outflow from C then contributes to the stream. These are possible paths; the transfers and their timing depend on storage and settings. Optional deep loss is accounted for separately."
    },
    "resolution": {
      "width": 842,
      "height": 580,
      "scalable": true
    },
    "conditions": "Scientific explanatory schematic; not a numerical or observational result",
    "provenance": "2026-12-01 reviewed bilingual scientific schematic"
  },
  {
    "asset_path": "assets/diagrams/visual-review-20261201/soil-layers-overview-ko.svg",
    "topic": "layers",
    "kind": "physical-concept",
    "caption": {
      "ko": "강우·융설수의 일부는 지표로 흐르고, 일부는 토양에 침투합니다. 토양에 저장된 물은 증발산으로 대기에 돌아가거나 더 깊은 층으로 전달됩니다. C층에서 침루한 물이 D층을 함양합니다. 하류 방향으로 D층 수위가 낮고 격자 간 전달이 활성화되면 이웃 D층으로 물이 이동합니다. D층의 지연 복류수는 C층으로 돌아온 뒤 C층 측방 유출로 하천에 기여합니다. 그림은 가능한 연결 경로를 나타내며, 각 교환량과 시점은 저장 상태와 설정에 따라 달라집니다. 선택형 심부 손실은 별도 수지 항목입니다.",
      "en": "Rain and meltwater can run off at the surface or enter the soil. Water stored in the soil can return to the atmosphere through evapotranspiration or percolate into deeper layers. Percolation from C recharges D. Where intercell transfer is enabled and the downstream head is lower, water can move into D in the neighbouring cell. Delayed return carries water from D to C. Lateral outflow from C then contributes to the stream. These are possible paths; the transfers and their timing depend on storage and settings. Optional deep loss is accounted for separately."
    },
    "resolution": {
      "width": 842,
      "height": 580,
      "scalable": true
    },
    "conditions": "Scientific explanatory schematic; not a numerical or observational result",
    "provenance": "2026-12-01 reviewed bilingual scientific schematic"
  }
];
reviewedVisuals.push(...require('./additional-figures-20261201.cjs').inventory);
const revisedMap=new Map(reviewedVisuals.map(a=>[a.asset_path,a]));
const docs=path.resolve(__dirname,'../../docs');
function walk(d){return fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);}
const html=walk(docs).filter(p=>p.endsWith('.html'));const uses=new Map();
for(const file of html){const s=fs.readFileSync(file,'utf8');for(const m of s.matchAll(/(?:src|href)="([^"?#]+)(?:[?#][^"]*)?"/g)){
 if(/^(https?:|data:)/.test(m[1]))continue;const target=path.resolve(path.dirname(file),m[1]);const list=uses.get(target)||new Set();list.add(path.relative(docs,file).replaceAll('\\','/'));uses.set(target,list);
}
 for(const m of s.matchAll(/\bsrcset="([^"]+)"/g))for(const entry of m[1].split(',')){const target=path.resolve(path.dirname(file),entry.trim().split(/\s+/)[0]);const list=uses.get(target)||new Set();list.add(path.relative(docs,file).replaceAll('\\','/'));uses.set(target,list);}
}
const entries=walk(docs).filter(p=>/\.(svg|png|jpe?g|webp)$/i.test(p)).map(file=>{
 const rel=path.relative(docs,file).replaceAll('\\','/'),usedBy=[...(uses.get(file)||[])];
 const original=evidence.find(x=>x.asset_path===rel),revised=revisedMap.get(rel);
 if(revised)return {conditions:revised.conditions,caption:revised.caption,resolution:revised.resolution,publicReview:'approved-for-website-visual-review',id:rel.replace(/[^a-z0-9]+/gi,'-'),asset_path:rel,kind:revised.kind,usedBy,sha256:crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'),bytes:fs.statSync(file).size,status:usedBy.length?'current-public-illustration':'retained-inactive-not-current-page',provenance:revised.provenance,verification:'Original supplied asset byte identity verified; browser/layout checks separate from model validation',replacement:'Replace the independent source asset; update reviewed bilingual metadata, intrinsic dimensions and safety checksum where required.'};
 const result=/thermal\/(soil|river)-response|wb-result-bars/.test(rel);
 const identity=/branding\/|qr\/|symbol|kwater-ci|institute-qr/.test(rel);
 const historical=/presentation\/|visuals\/(explainers|features|units)\//.test(rel);
 const algorithm=/workflow|finite-volume|local-inertia|parallel|inputstudio|input-readiness|state-save|result-lifecycle|netcdf|rain-methods|rainfall-coverage/.test(rel);
 const damaged=['assets/kdrum-hero-overview.jpg','assets/visuals/explainers/01-grid-distributed.jpg','assets/visuals/explainers/02-rainfall-runoff.jpg','assets/visuals/explainers/11-inputstudio.svg','assets/visuals/kdrum-watershed-hero-approved.jpg'].includes(rel);
 if(damaged&&usedBy.length)throw Error('Damaged image referenced: '+rel);
 const kind=original?original.kind:identity?'identity-or-navigation':result?'verified-simulation-output':algorithm?'numerical-architecture':'physical-concept';
 return {conditions:original?{ko:original.conditionsKo,en:original.conditionsEn}:undefined,caption:original?{ko:original.captionKo,en:original.captionEn}:undefined,resolution:original?{width:original.width,height:original.height}:undefined,publicReview:original?.publicReview,id:rel.replace(/[^a-z0-9]+/gi,'-'),asset_path:rel,kind,usedBy,
  sha256:crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'),bytes:fs.statSync(file).size,
  status:original?'reviewed-original-for-user-review':damaged?'inactive-damaged-excluded-from-current-pages':usedBy.length?(historical?'historical-public-material-with-current-scope-note':result?'existing-public-result-reference':'current-public-illustration'):'retained-inactive-not-current-page',
  provenance:original?original.source:result?(rel.includes('thermal')?'THERMAL_VALIDATION.md and assets/diagrams/thermal/endpoint-data.json':'Existing published water-balance example; no new private basin data imported'):historical?'Existing public illustration; historical labels do not establish current implementation':'Existing repository asset or deterministic reviewed diagram generator',
  verification:original?'Byte-identical source image; caption and public-suitability review in resultImages; no new model run':damaged?'Decode failed in full inventory; repair or replace before any reuse':result?'Original private run was not rerun in website QA; do not extrapolate accuracy':identity?'Identity/navigation asset, outside the four technical illustration categories':'Browser decode and layout audit; visual inspection recorded separately',
  replacement:'Replace this independent file, preserve filename/viewBox, update bilingual caption and this register; generated SVGs also require editing their generator.'};
});
const manifest=JSON.parse(fs.readFileSync(path.join(docs,'visual-assets/manifest.json'),'utf8'));
manifest.inventory=entries;manifest.updated='2026-12-02';manifest.inventoryNote='Four technical kinds: physical-concept, numerical-architecture, verified-simulation-output, verified-software-screenshot. Branding and QR assets are separately identified. Pending actual results/screenshots remain public:false and are not substituted with synthetic results.';
manifest.engineeringImages=Object.entries(engineering.titles).flatMap(([type,titles])=>['ko','en'].map(lang=>({asset_path:engineering.directory+'/'+type+'-'+lang+'.svg',features:Object.keys(engineering.features).filter(id=>engineering.features[id]===type),kind:['system','parallel'].includes(type)?'numerical-architecture':'physical-concept',source:'.github/scripts/engineering-figures.cjs',conditions:'Concept illustration; not to scale; no simulation or observation values',publicReview:'reviewed-concept-for-website-draft',caption:{ko:titles[0],en:titles[1]},resolution:{width:1200,height:720,scalable:true},replacement:'Edit engineering-figures.cjs, run build-site.cjs and visual-inventory.cjs, review both languages.'})));
for(const item of manifest.items){if(item.id==='river-dw-concept'){Object.assign(item,{status:'reviewed-concept-for-website-draft',public:true,source:'.github/scripts/engineering-figures.cjs',asset_path:engineering.directory+'/river1d-ko.svg'});}if(item.id==='river-dw-viewer'){Object.assign(item,{status:'screened-for-requested-website-draft',public:true,source:'Original archived Viewer fixture screen; see resultImages',asset_path:'assets/results-20261130/viewer-1d-profile.png'});}}
manifest.reviewedAssets=reviewedVisuals.filter(a=>entries.find(e=>e.asset_path===a.asset_path)?.usedBy.length);
manifest.resultDetail={"asset_path":"result-detail/estuary-salinity.html","source":"assets/results-20261130/estuary-research-salinity.png","purpose":"Select 24/48/72 h and full domain/estuary detail while preserving original image, scale, axes and original view; no new model run."};
fs.writeFileSync(path.join(docs,'visual-assets/manifest.json'),JSON.stringify(manifest,null,2)+'\n');
console.log('Inventoried',entries.length,'images;',entries.filter(e=>e.usedBy.length).length,'referenced by HTML');
