'use strict';
function renderIntegration(lang){
 const ko=lang==='ko',L=(k,e)=>ko?k:e;
 return `<div class="note" data-public-evidence="integration"><h3>${L('유역·하천·저수지·하구의 연계 해석','Watershed, river, reservoir and estuary connections')}</h3><p><a href="#cap-runoff">${L('유역 유출','Watershed runoff')}</a> → <a href="#cap-dwnet">${L('1D 하천망','1D river network')}</a> · <a href="#cap-dam-operation">${L('댐·저수지 운영','Dam and reservoir operation')}</a></p><p><a href="#cap-coupling">${L('1D 하천 ↔ 2D 범람원','1D river ↔ 2D floodplain')}</a> · <a href="#cap-estuary">${L('1D 결과 → 종·연직 2DV 하구','1D results → longitudinal–vertical 2DV estuary')}</a></p><p class="small">${L('하천과 범람원은 물을 양방향으로 주고받습니다. 하구 해석은 1차원 하천 결과를 경계조건으로 사용하며, 하구의 계산 결과를 하천에 다시 전달하지 않습니다.','Horizontal 1D–2D coupling supports two-way exchange in supported configurations. Optional longitudinal–vertical 2DV uses completed 1D results as boundary conditions without feeding back into 1D hydraulics.')}</p></div>`;
}
module.exports={integration:renderIntegration};
