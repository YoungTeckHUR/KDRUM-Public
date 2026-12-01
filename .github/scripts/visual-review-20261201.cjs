'use strict';
/* December 2026 reviewed independent assets; generated base diagrams remain archived. */
const definitions={
  "rain": {
    "stem": "rainfall-grid",
    "width": 760,
    "height": 590,
    "ko": {
      "title": "격자별 강우를 만드는 두 가지 경로",
      "alt": "세 관측소에서 대상 격자까지의 거리를 이용해 강우를 배분하는 그림과, 면으로 주어진 레이더 강우를 계산격자에 맞추는 그림.",
      "caption": "관측소 시계열은 역거리가중법(IDW)으로 격자에 배분합니다. 레이더 등 격자 강우는 공간 정합을 거치며, 두 입력 모두 시간간격·단위·결측을 확인합니다. 도식의 색은 예시입니다."
    },
    "en": {
      "title": "Two ways to prepare rainfall for a grid",
      "alt": "Three gauges contribute by distance to a target cell. In a second panel, gridded radar rainfall is aligned to the model grid.",
      "caption": "Point rainfall series are mapped to model cells by inverse distance weighting (IDW). Gridded rainfall is spatially aligned. Check time interval, units and missing values for both. Colours are illustrative."
    }
  },
  "layers": {
    "stem": "soil-layers-overview",
    "width": 842,
    "height": 580,
    "ko": {
      "lang": "ko",
      "topic": "overview",
      "file": "soil-layers-overview-ko.svg",
      "placements": [
        {
          "anchor": "#cap-runoff",
          "asset": "docs/assets/diagrams/engineering-20261130/layers-ko.svg"
        },
        {
          "anchor": "#grid-hydrology-concepts",
          "asset": "docs/assets/diagrams/grid-water-cycle-ko.svg"
        }
      ],
      "alt": "사면과 하천을 잇는 두 계산격자 단면. 지표 유출과 증발산, 침투·침루의 경로를 D층 함양, 격자 간 전달, C층 복류 및 하천으로의 측방 유출과 함께 표시합니다.",
      "caption": "강우·융설수의 일부는 지표로 흐르고, 일부는 토양에 침투합니다. 토양에 저장된 물은 증발산으로 대기에 돌아가거나 더 깊은 층으로 전달됩니다. C층에서 침루한 물이 D층을 함양합니다. 하류 방향으로 D층 수위가 낮고 격자 간 전달이 활성화되면 이웃 D층으로 물이 이동합니다. D층의 지연 복류수는 C층으로 돌아온 뒤 C층 측방 유출로 하천에 기여합니다. 그림은 가능한 연결 경로를 나타내며, 각 교환량과 시점은 저장 상태와 설정에 따라 달라집니다. 선택형 심부 손실은 별도 수지 항목입니다."
    },
    "en": {
      "lang": "en",
      "topic": "overview",
      "file": "soil-layers-overview-en.svg",
      "placements": [
        {
          "anchor": "#cap-runoff",
          "asset": "docs/assets/diagrams/engineering-20261130/layers-en.svg"
        },
        {
          "anchor": "#grid-hydrology-concepts",
          "asset": "docs/assets/diagrams/grid-water-cycle-en.svg"
        }
      ],
      "alt": "Schematic hillslope and stream in two model cells. Surface runoff, evapotranspiration and infiltration are shown alongside D-layer recharge, intercell transfer, D-to-C return and lateral outflow from C to the channel.",
      "caption": "Rain and meltwater can run off at the surface or enter the soil. Water stored in the soil can return to the atmosphere through evapotranspiration or percolate into deeper layers. Percolation from C recharges D. Where intercell transfer is enabled and the downstream head is lower, water can move into D in the neighbouring cell. Delayed return carries water from D to C. Lateral outflow from C then contributes to the stream. These are possible paths; the transfers and their timing depend on storage and settings. Optional deep loss is accounted for separately."
    }
  },
  "dlayer": {
    "stem": "soil-layers",
    "width": 842,
    "height": 580,
    "ko": {
      "lang": "ko",
      "topic": "D-layer",
      "file": "soil-layers-ko.svg",
      "placements": [
        {
          "anchor": "#cap-dlayer",
          "asset": "docs/assets/diagrams/feature-reference-wave2-2026-09-19/deep-storage-path-ko.svg"
        },
        {
          "anchor": "#concept-dlayer",
          "asset": "docs/assets/diagrams/feature-reference-wave2-2026-09-19/deep-storage-path-ko.svg"
        }
      ],
      "alt": "두 격자와 하천을 잇는 모식 단면. C층에서 D층으로 함양된 물은 수위차에 따라 이웃 D층으로 이동할 수 있습니다. D층 복류의 끝점은 C층이며, 그곳에서 별도 측방 유출 화살표가 하천까지 이어집니다.",
      "caption": "C층에서 침루한 물이 D층을 함양합니다. 하류 방향으로 D층 수위가 낮고 격자 간 전달이 활성화되면 이웃 D층으로 물이 이동합니다. D층의 지연 복류수는 C층으로 돌아온 뒤 C층 측방 유출로 하천에 기여합니다. 그림은 가능한 연결 경로를 나타내며, 각 교환량과 시점은 저장 상태와 설정에 따라 달라집니다. 선택형 심부 손실은 별도 수지 항목입니다."
    },
    "en": {
      "lang": "en",
      "topic": "D-layer",
      "file": "soil-layers-en.svg",
      "placements": [
        {
          "anchor": "#cap-dlayer",
          "asset": "docs/assets/diagrams/feature-reference-wave2-2026-09-19/deep-storage-path-en.svg"
        },
        {
          "anchor": "#concept-dlayer",
          "asset": "docs/assets/diagrams/feature-reference-wave2-2026-09-19/deep-storage-path-en.svg"
        }
      ],
      "alt": "Schematic section through two cells and a stream. Recharge runs from C to D, where water can move into a neighbouring D cell along a hydraulic gradient. Delayed return ends in C. A separate lateral outflow arrow runs from C to the stream.",
      "caption": "Percolation from C recharges D. Where intercell transfer is enabled and the downstream head is lower, water can move into D in the neighbouring cell. Delayed return carries water from D to C. Lateral outflow from C then contributes to the stream. These are possible paths; the transfers and their timing depend on storage and settings. Optional deep loss is accounted for separately."
    }
  },
  "ga": {
    "stem": "green-ampt",
    "width": 760,
    "height": 722,
    "ko": {
      "alt": "토양 단면의 습윤전선 깊이 z_f는 수직 길이입니다. 같은 깊이의 함수율 분포에서 가로 간격 Δθ는 포화 함수율과 초기 함수율의 차이입니다. 빗금 영역의 면적 F는 Δθ와 z_f의 곱입니다.",
      "caption": "습윤전선까지 젖은 토양의 깊이와 그 구간에서 증가한 체적함수율을 곱하면 단위면적당 누적 침투 깊이 F가 됩니다. 균질한 토양과 균일한 초기 함수율, 피스톤형 습윤전선을 가정한 개념도입니다."
    },
    "en": {
      "alt": "A vertical dimension in the soil profile marks wetting-front depth z_f. The horizontal interval Δθ in the accompanying profile is the difference between saturated and initial volumetric water content. The shaded area equals F, the product of Δθ and z_f.",
      "caption": "Depth to the wetting front multiplied by the increase in volumetric water content gives cumulative infiltration depth F. The diagram assumes homogeneous soil, uniform initial moisture and a sharp piston-like wetting front."
    }
  },
  "et": {
    "stem": "et",
    "width": 800,
    "height": 660,
    "ko": {
      "alt": "노출된 토양에서 증발한 물과 뿌리에서 흡수되어 잎에서 증산된 물이 대기로 이동한다. 기상조건이 결정하는 기준 증발산과 달리 실제 증발산은 층별 가용수량의 제약을 받는다.",
      "caption": "기상자료로 FAO-56 Penman–Monteith 기준 증발산(ET₀)을 계산합니다. 그림은 토양 증발과 식생 증산의 두 경로를 예시합니다. 실제 증발산에는 토지피복·계절별 잎면적지수(LAI), 뿌리 깊이, 층별 수분상태가 반영됩니다. 그림 속 뿌리는 식생이 물을 이용하는 과정을 나타냅니다."
    },
    "en": {
      "alt": "Water evaporates from exposed soil and returns to the air through leaves after root uptake. Weather determines reference evapotranspiration, while available water in each layer constrains actual evapotranspiration.",
      "caption": "Meteorological inputs drive FAO-56 Penman–Monteith reference evapotranspiration (ET₀). The figure illustrates two pathways, soil evaporation and plant transpiration. Land cover, seasonal leaf area index (LAI), root depth and layer water availability inform actual evapotranspiration. The roots illustrate water uptake by vegetation."
    }
  },
  "runoff": {
    "stem": "runoff-paths",
    "width": 704,
    "height": 454,
    "ko": {
      "svg": "runoff-paths-ko.svg",
      "png_2x": "runoff-paths-ko@2x.png",
      "alt": "강우가 내리는 사면 단면에서 실선 화살표는 지표를 따라, 파선 화살표는 토양의 C층을 따라 인접한 하천으로 들어간다. 가는 수직 화살표는 토양으로의 침투를 나타낸다.",
      "caption": "사면의 지표유출과 토양에 저장되었다가 C층에서 하천으로 이동하는 측방유출을 구분한 모식도. 두 경로의 기여도는 강우·토양 상태와 모의 설정에 따라 달라진다."
    },
    "en": {
      "svg": "runoff-paths-en.svg",
      "png_2x": "runoff-paths-en@2x.png",
      "alt": "A solid arrow follows the sloping land surface into a stream. A dashed arrow reaches the same stream laterally through soil layer C. A thin vertical arrow shows rainfall infiltrating the slope.",
      "caption": "Surface runoff travels downslope. Water stored in the soil can also reach the channel by lateral flow from layer C. The relative contributions depend on rainfall, soil conditions and model settings."
    }
  },
  "reservoir": {
    "stem": "reservoir",
    "width": 680,
    "height": 640,
    "ko": {
      "title": "유입과 방류가 바꾸는 저수량",
      "alt": "저수지 단면에서 유입량과 방류량을 화살표로, 저수량 V와 이에 대응하는 저수위 H를 표시했다. 수문 방류 경로는 상류 유효수두와 수문 제원·개도를 사용한다.",
      "caption": "한 계산시간 동안 들어온 물의 체적에서 방류체적과 손실체적을 빼 저수량 변화를 구한다. 갱신된 저수량 V(m³)를 입력한 수위–저수량 관계에 대입해 저수위 H(m)를 얻는다. 유입량과 방류량 Q의 단위는 m³/s이다. 수문을 적용한 경우에는 상류 유효수두와 수문 수·폭·개도를 반영하고 개폐속도는 시간단계별 개도 변화를 제한한다. 환경유량·하류 허용유량 등의 운영 제약은 설정에 따라 적용된다."
    },
    "en": {
      "title": "How releases change storage",
      "alt": "Reservoir section showing inflow, controlled release, storage V and its corresponding water level H. Gated release uses upstream effective head, gate dimensions, count and opening.",
      "caption": "Over a time step, inflow volume minus released and lost volumes gives the storage change. The supplied stage–storage relation converts updated storage V (m³) to stage H (m). Inflow and release rates Q are in m³/s. In the gated path, the model uses upstream effective head, gate count, width and opening. Gate movement rate limits the opening change within a step. Operating constraints, such as environmental flows or downstream flow limits, apply when configured."
    }
  },
  "estuary": {
    "stem": "estuary-2dv",
    "width": 820,
    "height": 555,
    "ko": {
      "replacement": "docs/assets/diagrams/engineering-20261130/estuary-ko.svg",
      "anchor": "#cap-estuary",
      "alt": "폭평균 하구 종·연직 개념도. 표층의 저염분수는 해측으로, 하상의 고염분수는 하천측으로 이동하는 성층 예시이며 고정 표고 격자는 수면과 하상 사이에 표시됩니다.",
      "caption": "성층이 발달한 하구의 한 예로, 저염분 표층수는 바다 쪽으로 흐르고 고염분수는 하상을 따라 하천 쪽으로 들어옵니다. 실제 흐름과 성층은 하천 유량·조석·혼합에 따라 바뀝니다. 가로선은 고정 표고층의 경계이며 수면과 하상이 가르는 셀에서는 물이 찬 부분만 계산합니다. 색은 상대 염분을 뜻합니다."
    },
    "en": {
      "replacement": "docs/assets/diagrams/engineering-20261130/estuary-en.svg",
      "anchor": "#cap-estuary",
      "alt": "Width-averaged longitudinal estuary section with fresher water moving seaward near the surface and saltier water moving landward along the bed. The fixed-elevation grid covers only the wetted section.",
      "caption": "In this example of a stratified estuary, fresher water flows seaward near the surface and saltier water moves landward along the bed. River discharge, tides and mixing change this pattern. Horizontal grid lines mark fixed elevations. Cells intersected by the water surface or the bed contribute only their wetted volume. Colour indicates relative salinity."
    }
  },
  "backwater": {
    "stem": "backwater",
    "width": 680,
    "height": 590,
    "ko": {
      "title": "하류 수위가 오르면",
      "alt": "같은 하도의 종단면에서 하류 수위를 올리면 기준 수면선보다 높은 수면이 상류측까지 이어진다. 두 경우 모두 물은 하류로 흐른다.",
      "caption": "완경사 하천의 아임계 흐름을 가정한 개념도. 기준 상태는 일정한 수심으로 단순화했다. 하류 수위가 상승하면 상류측에서도 수위가 높아질 수 있으며, 이 예에서는 흐름이 계속 하류를 향한다."
    },
    "en": {
      "title": "When downstream stage rises",
      "alt": "Longitudinal profiles of the same river show a raised downstream water level lifting the water surface upstream. Both examples have downstream flow.",
      "caption": "Schematic of subcritical flow on a mild slope. The reference profile assumes uniform depth. A higher downstream stage can raise upstream water levels while the river continues flowing downstream."
    }
  },
  "snow": {
    "stem": "snowmelt-1280",
    "width": 1280,
    "height": 853,
    "ko": {
      "alt": "산지 계곡의 그늘진 사면에 눈이 남고, 낮은 곳에서 녹은 눈이 작은 물길로 이어지는 개념 삽화.",
      "caption": "산지에 남은 눈이 녹아 계곡 물길로 이어지는 봄철의 모습을 그린 창작 삽화입니다. 적설 저장과 융설의 계산 과정은 기존 기능 도식에서 확인할 수 있습니다."
    },
    "en": {
      "alt": "Illustration of lingering snow in a shaded mountain catchment and meltwater joining a small stream.",
      "caption": "An original, AI-generated landscape illustration of spring snowmelt in a mountain catchment. The companion process diagram explains snow storage and melt in the model."
    }
  }
};
const featureMap={"rain-spatial":"rain","ga":"ga","runoff":"layers","et":"et","dlayer":"dlayer","dam-operation":"reservoir","estuary":"estuary"};
const galleryMap={"ga":"ga","et":"et","runoff":"runoff","dlayer":"dlayer"};
const directory="assets/diagrams/visual-review-20261201/";
function correctCopy(s){
 return s.split("선택형 관측소 공간배분에는 Thiessen, IDW 및 고도보정 IDW 경로가 있습니다. 유효한 관측점의 거리 가중치를 정규화하며 관측소와 격자 위치가 일치하는 경우를 구분합니다.").join("현재 공개 지원하는 관측소 공간배분은 IDW와 고도보정 IDW입니다. 유효 관측점의 거리 가중치를 정규화하며 관측소와 계산격자 위치가 일치하는 경우를 별도로 처리합니다. 레이더 등 격자 강우는 공간 정합을 거칩니다.").split("Selectable station mapping includes Thiessen, IDW and elevation-corrected IDW. Normalize weights of valid stations and handle coincident grid/station locations separately.").join("The currently supported public station-mapping methods are IDW and elevation-corrected IDW. Normalize distance weights of valid stations and handle coincident station and grid locations separately. Gridded rainfall such as radar is spatially aligned.").split("Thiessen / IDW").join("IDW / elevation-corrected IDW");
}
function makeAPI(D,featureMap,galleryMap,directory,correctCopy){
 const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 function image(key,lang,pre=""){const a=D[key];if(!a)throw Error("Unknown reviewed asset "+key);return {src:pre+directory+a.stem+(key==="snow"?".webp":"-"+lang+".svg"),width:a.width,height:a.height,caption:a[lang].caption,alt:a[lang].alt,title:a[lang].title,shared:false,reviewed:true};}
 function asset(id,lang,pre=""){return featureMap[id]?image(featureMap[id],lang,pre):null;}
 function apply(html,lang){
  const ko=lang==="ko",pre=ko?"../":"",L=(k,e)=>ko?k:e,scope=L("개념도 · 실제 계산 결과나 프로그램 화면이 아닙니다.","Concept illustration · not model output or a software screenshot.");
  const label=L("확대해서 보기 ↗","Enlarge ↗");
  const attr=(a)=>`data-enlarge data-caption="${esc(a.caption)}"`;
  function img(a,more=""){return `<img src="${a.src}" alt="${esc(a.alt)}" width="${a.width}" height="${a.height}" loading="lazy" decoding="async"${more}>`;}
  function fig(key,cls="figure",id=null){const a=image(key,lang,pre),extra=id?` data-reference-feature="${id}"`:"",c=cls.includes("reviewed-figure")?cls:cls+" reviewed-figure",extraImg=key==="snow"?` srcset="${pre+directory}snowmelt-640.webp 640w, ${a.src} 1280w" sizes="(max-width: 700px) 100vw, 800px"`:"",note=key==="snow"?L("AI 창작 경관 삽화 · 관측 또는 모의 결과 아님","AI-generated landscape illustration · not observations or model output"):scope;
   return `<figure class="${c}"${extra} data-reviewed-visual="${key}"><a${id?' class="feature-reference-image"':""} href="${a.src}" ${attr(a)} aria-label="${esc(L("그림 확대: ","Enlarge: ")+(a.title||a.alt))}">${img(a,extraImg)}</a><figcaption>${a.title?`<strong>${esc(a.title)}</strong>`:""}<p>${esc(a.caption)}</p><small>${note}</small><a href="${a.src}" ${attr(a)}>${label}</a></figcaption></figure>`;
  }
  html=correctCopy(html);
  // Update original overview and hydrology master without touching the hero.
  const count={};
  html=html.replace(/<figure\b[^>]*>[\s\S]*?<\/figure>/g,f=>{
   const id=f.match(/data-reference-feature="([^"]+)"/)?.[1];
   if(id&&featureMap[id]){count[id]=(count[id]||0)+1;return fig(featureMap[id],"figure feature-reference",id);}
   if(!id&&f.includes(`assets/diagrams/rainfall-grid-${lang}.svg`)){count.overviewRain=(count.overviewRain||0)+1;return fig("rain");}
   if(!id&&f.includes(`assets/diagrams/grid-water-cycle-${lang}.svg`)){count.overviewLayers=(count.overviewLayers||0)+1;return fig("layers",f.includes("concept-master")?"figure concept-master":"figure");}
   if(id==="snow"){count.snow=(count.snow||0)+1;return f+fig("snow","figure snow-illustration");}
   if(f.includes('data-result-id="estuary-research-salinity"')){count.salinity=(count.salinity||0)+1;return f.replace("</figcaption>",`<p class="salinity-explore"><a class="button primary" href="${pre}result-detail/estuary-salinity.html?lang=${lang}">${L("시각·구간을 골라 염분 분포 보기 →","Explore salinity by time and reach →")}</a></p></figcaption>`);}
   return f;
  });
  for(const id of Object.keys(featureMap))if(count[id]!==1)throw Error("Reviewed capability figure "+id+": "+count[id]);
  if(count.overviewRain!==1||count.overviewLayers!==2||count.snow!==1||count.salinity!==1)throw Error("Reviewed overview/snow/salinity coverage "+JSON.stringify(count));
  // Retain the original gallery titles and related-capability navigation.
  for(const [id,key] of Object.entries(galleryMap)){
   const re=new RegExp('<article class="media-card concept-card" id="concept-'+id+'">[\\s\\S]*?<\\/article>');
   const old=html.match(re)?.[0];if(!old)throw Error("Missing hydrology card "+id);
   const title=old.match(/<h3>([\s\S]*?)<\/h3>/)[1],a=image(key,lang,pre);
   html=html.replace(re,`<article class="media-card concept-card reviewed-figure" id="concept-${id}" data-reviewed-visual="${key}"><a href="${a.src}" ${attr(a)} aria-label="${esc(L("그림 크게 보기","Enlarge diagram"))}">${img(a)}</a><div class="media-body"><h3>${title}</h3><p>${esc(a.caption)}</p><div class="concept-links"><a href="${a.src}" ${attr(a)}>${L("크게 보기 ↗","Enlarge ↗")}</a><a href="#cap-${id}">${L("관련 기능 →","Capability →")}</a></div></div></article>`);
  }
  // Use the reviewed alt text as the short reading cue, the full caption is already visible under the figure.
  html=html.split(/(?=<details class="capability" id="cap-)/).map(part=>{const id=part.match(/^<details class="capability" id="cap-([^"]+)"/)?.[1];if(!featureMap[id])return part;const a=asset(id,lang,pre);return part.replace(/(<div class="figure-reading"><h4>[^<]*<\/h4><p>)[\s\S]*?(<\/p><\/div>)/,(_,x,y)=>x+esc(a.alt)+y);}).join("");
  // Backwater is a distinct explanation, not an assertion about model validation.
  const back=ko?"배수위 영향과 역류는 다릅니다":"Backwater does not necessarily imply reverse flow";
  const needle=new RegExp("(<h3>"+back+"<\\/h3><p>[\\s\\S]*?<\\/p>)");
  if(!needle.test(html))throw Error("Missing backwater explanation");
  html=html.replace(needle,(_,p)=>p+fig("backwater","figure backwater-illustration"));
  // Links to the replaced primary illustrations follow the same canonical assets.
  for(const [old,key] of [
    [`assets/diagrams/feature-reference-wave2-2026-09-19/rainfall-spatial-forcing-${lang}.svg`,"rain"],
    [`assets/diagrams/feature-reference-wave2-2026-09-19/deep-storage-path-${lang}.svg`,"dlayer"],
    [`assets/diagrams/engineering-20261130/infiltration-${lang}.svg`,"ga"],
    [`assets/diagrams/engineering-20261130/layers-${lang}.svg`,"layers"],
    [`assets/diagrams/engineering-20261130/reservoir-${lang}.svg`,"reservoir"],
    [`assets/diagrams/engineering-20261130/estuary-${lang}.svg`,"estuary"]])html=html.split(old).join(image(key,lang).src);
  html=html.replace(/<a\b[^>]*data-reference-target="(?:rain-spatial|dlayer)"[^>]*>/g,tag=>{const id=tag.match(/data-reference-target="([^"]+)"/)[1],a=asset(id,lang,pre);return tag.replace(/data-caption="[^"]*"/,'data-caption="'+esc(a.caption)+'"');});
  html=html.replace(/ Image labels are in Korean\.| Korean labels\./g,"");
  return html;
 }
 return {image,asset,apply,definitions:D,featureMap};
}
module.exports=makeAPI(definitions,featureMap,galleryMap,directory,correctCopy);
