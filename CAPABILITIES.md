# K-DRUM 기능·입력·계산·출력 / Capabilities, inputs, methods and outputs

**검토일 / Reviewed: 2026-11-30 (selected functions / 선택 기능 갱신)**

1D 하천망 수리, 분기·합류, 2D 국부관성 범람과 양방향 1D–2D 연계는 **개발 완료** 기능입니다. Full SWE는 지원하는 격자·경계·연계 조건에 맞춰 사용하는 **개발 완료·선택 적용** 기능입니다. 기능 개선이나 새로운 유역 검증이 계속된다는 이유로 완료된 기능을 개발 중으로 되돌리지 않습니다.

**1D river-network hydraulics, junctions, 2D local-inertial inundation and two-way 1D–2D exchange are development-complete.** Full SWE is complete for supported configurations. Continued refinement and basin-specific evaluation do not change implementation completion into an unfinished capability.

구현 완료, 유역별 적용·관측 검증, 공식 배포는 별개의 정보입니다. 개발 완료는 모든 유역의 무조건적 정확도 인증이나 모든 공식 배포본에 포함되었다는 뜻이 아닙니다. 공식 설치파일·이용조건은 [MyWater K-Series](https://www.water.or.kr/kor/board/index.do?bid=BD_00026&menuId=15_126_128&mode=list)에서 확인합니다.

Implementation completion, application/observation-based validation and official distribution are distinct. Consult MyWater for actual package versions and terms; do not infer universal accuracy or distribution from implementation alone.

홈페이지는 기능별 개요를 먼저 보이고, 이론·입력·관계식·산출물·적용조건은 세부 내용을 펼쳐 확인하도록 구성합니다. / The website keeps overviews compact and reveals theory, inputs, representative equations, outputs and checks in expandable details.

## 강우 입력·품질관리 / Rainfall input & quality checks

### 공간 강우 입력 / Spatial rainfall forcing

**확립된 기능 / Established**

관측·예측 강우를 모의 시간구간과 정렬하고 누적 깊이를 계산격자에 배분합니다. 입력 시각과 누적구간을 일치시켜 중복 또는 누락을 피합니다. 관측·예측 구간을 모의 시간축에 연결하고 누락·중복을 검사합니다.

Align observed/forecast rainfall with simulation intervals and map accumulated depths to cells. Match timestamp and accumulation conventions to avoid omissions or duplication. Link observed and forecast intervals to the simulation timeline and check gaps/overlaps.

적용 계산기법 / Implemented method: 시간구간 정렬 및 면적 적분 / Interval alignment and area integration

입력 / Inputs: 강우 시계열 또는 강우장, 관측 위치·좌표계, 계산격자, 시간 간격과 결측 표시. / Rainfall time series or fields, station positions and coordinate reference, model cells, timestamps and missing-data flags.

산출물 / Outputs: 격자별 강우 시계열, 유역·소유역 강우량과 누적 강우체적. / Cell rainfall series, basin/subbasin rainfall and accumulated rainfall volume.

적용 조건 / Check: 시간대, 누적구간의 시작·종료 기준, mm와 mm/h, 원자료와 계산격자의 유효 영역을 맞춥니다. / Align time zone, accumulation-window convention, mm versus mm/h and the valid spatial footprint.

대표 관계식 / Representative relationship:

`Vₚ = Σᵢ (Pᵢ / 1000) Aᵢ`

Pᵢ: 구간 강우량[mm], Aᵢ: 격자면적[m²], Vₚ: 강우체적[m³]. 강우량을 체적으로 바꾸는 집계식입니다. / Pᵢ: interval rainfall [mm]; Aᵢ: cell area [m²]; Vₚ: rainfall volume [m³]. This is the aggregation definition.

[K-DRUM: radar rainfall and GIS-based runoff (2012)](https://doi.org/10.1016/j.jher.2011.05.005)

### 강우 공간배분 (IDW) / Rainfall mapping (IDW)

**구현 완료 / Implemented**

선택형 관측소 공간배분에는 Thiessen, IDW 및 고도보정 IDW 경로가 있습니다. 유효한 관측점의 거리 가중치를 정규화하며 관측소와 격자 위치가 일치하는 경우를 구분합니다.

Selectable station mapping includes Thiessen, IDW and elevation-corrected IDW. Normalize weights of valid stations and handle coincident grid/station locations separately.

적용 계산기법 / Implemented method: Thiessen / IDW / Thiessen / IDW

입력 / Inputs: 유효 관측소 강우, 관측소와 격자의 거리, 거리 가중 설정. / Valid station rainfall, station-to-cell distances and distance-weight settings.

산출물 / Outputs: 계산격자별 강우와 공간적인 강우 집중 분포. / Cell rainfall and the spatial pattern of rainfall concentration.

적용 조건 / Check: 관측소가 없는 지역의 분포는 관측망 배치에 민감합니다. 고도보정과 거리 가중 효과를 구분해 비교합니다. / Unsampled areas are sensitive to station layout. Evaluate elevation correction separately from distance weighting.

대표 관계식 / Representative relationship:

`P(x) = Σⱼ wⱼ Pⱼ / Σⱼ wⱼ,   wⱼ = dⱼ⁻ᵖ`

Pⱼ: 관측소 강우, dⱼ: 거리, p: 거리 가중 지수. 동일한 단위의 강우자료를 사용합니다. / Pⱼ: station rainfall; dⱼ: distance; p: weighting exponent. All rainfall values must use the same units.

[K-DRUM: radar rainfall and GIS-based runoff (2012)](https://doi.org/10.1016/j.jher.2011.05.005)

### 강우 고도보정·품질점검 (QC) / Elevation correction & rainfall quality checks

**구현 완료 / Implemented**

인접 관측소의 강우와 표고를 거리 가중 선형회귀로 적합한 뒤 잔차를 IDW로 보간합니다. 유효 관측소 또는 표고 범위가 충분하지 않거나 회귀가 불안정하면 기본 IDW로 전환합니다.

Fit nearby rainfall and elevation using distance-weighted linear regression, then interpolate residuals using IDW. Revert to ordinary IDW when valid stations or elevation variation are insufficient, or the regression is ill-conditioned.

적용 계산기법 / Implemented method: 가중 회귀 + 잔차 IDW / Weighted regression + residual IDW

입력 / Inputs: 관측소·격자 표고, 원강우, 결측·이상값 규칙, 고도보정 설정. / Station/cell elevations, source rainfall, missing/outlier rules and elevation-adjustment settings.

산출물 / Outputs: 보정된 강우 입력, 결측·이상 여부와 입력 품질 정보. / Adjusted rainfall and input-quality information, including missing or suspect values.

보완 관계식 / Representative relationship: `P(x) = max(0, a + b z(x) + Σwⱼrⱼ/Σwⱼ)`

적용 조건 / Check: 고도보정으로 결측이 자동 해소되지는 않습니다. 적용 유역의 관측 특성과 보정 전후 유역 총량을 함께 확인합니다. / Elevation adjustment does not repair missing data automatically. Check local observations and basin totals before and after adjustment.

[K-DRUM: radar rainfall and GIS-based runoff (2012)](https://doi.org/10.1016/j.jher.2011.05.005)

### 강우자료 완전성 점검 / Rainfall data completeness check

**구현 완료 / Implemented**

기대 시간축을 기준으로 유효·결측·관측·예측 자료를 구분해 집계합니다. 결측은 정상적인 무강우와 동일시하지 않습니다.

Count valid, missing, observed and forecast records against the expected timeline; distinguish missing records from valid zero rainfall.

적용 계산기법 / Implemented method: 시간축 대조·집계 / Timeline reconciliation and aggregation

입력 / Inputs: 모의 시작·종료 시각, 자료 종류, 시계열 간격과 유효 여부. / Simulation start/end times, record type, cadence and validity.

산출물 / Outputs: 자료 종류별 사용 구간, 누락 시간과 완전성 요약. / Coverage by data type, missing periods and completeness summaries.

적용 조건 / Check: 모의 종료시각 포함 여부와 중복시각 처리 기준을 동일하게 놓고 집계합니다. / Use consistent end-time inclusion and duplicate-record conventions.

대표 관계식 / Representative relationship:

`C = Nvalid / Nexpected × 100%`

C: 완전성의 설명 지표[%]. 실제 결과요약의 관측·예측 분류와 함께 읽습니다. / C: an illustrative completeness percentage, interpreted with the actual report categories.

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

### 입력자료 사전점검·정합성 / Input precheck & consistency

**구현 완료 / Implemented**

격자 크기·좌표·식별자·시간 범위·필수 입력을 단계적으로 검사합니다. 물리적 타당성 평가와 파일 형식 검사를 구분합니다.

Check grid dimensions, coordinates, identifiers, time coverage and required inputs in stages; distinguish file validity from physical plausibility.

적용 계산기법 / Implemented method: 규칙 기반 입력 검증 / Rule-based input validation

입력 / Inputs: 격자·하천망·단면·경계·구조물, 제어자료, 강우·기상 시계열. / Grid, river network, cross sections, boundaries, structures, controls and forcing series.

산출물 / Outputs: 수정이 필요한 오류·경고, 자료 연결 및 실행 준비상태. / Actionable errors/warnings, linkage checks and run readiness.

적용 조건 / Check: 경고를 무조건 무시하거나 누락 지형을 임의로 채우지 않고, 원자료를 확인한 뒤 다시 점검합니다. / Resolve warnings using source evidence rather than inventing missing geometry, then repeat the checks.

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

## 유역 수문·연속모의 / Watershed hydrology & state

### Green-Ampt 침투 / Green-Ampt infiltration

**확립된 기능 / Established**

습윤전선의 흡인과 포화투수계수를 이용해 침투능을 구하고, 공급 가능한 물과 토양 저장여유를 고려해 실제 침투를 제한합니다. 사건 기반 선택 경로와 기존 경로를 구분합니다.

Compute infiltration capacity from wetting-front suction and saturated conductivity; limit actual infiltration by available water and soil storage. Distinguish optional event-based and legacy paths.

적용 계산기법 / Implemented method: Green-Ampt 침투 및 수량 제한 / Green-Ampt infiltration and water availability

입력 / Inputs: 투수계수, 습윤전선 흡인수두, 초기·포화 함수율, 강우와 지표 가용수. / Hydraulic conductivity, wetting-front suction, initial/saturated water content, rainfall and available surface water.

산출물 / Outputs: 구간 침투량·누적침투량, 지표 초과강우와 토양 저장 변화. / Interval/cumulative infiltration, surface excess and soil-storage change.

적용 조건 / Check: 서로 다른 단위의 투수계수와 시간간격을 섞지 않습니다. 포화·불포화 조건 및 불투수면 설정을 함께 확인합니다. / Keep conductivity and timestep units consistent and review saturation and impervious-area settings.

대표 관계식 / Representative relationship:

`f_c = Kₛ [1 + ψf (θₛ − θᵢ) / F]`

단순 담수조건 설명식: f_c·Kₛ [길이/시간], ψf·F [길이], θ [체적함수율]. 실제 계산은 가용수·초기조건을 함께 처리합니다. / Simplified ponded capacity: f_c and Kₛ [length/time]; ψf and F [length]; θ [volumetric water content]. Available water and initialization also enter the implementation.

[USACE HEC-HMS: Green and Ampt loss model](https://www.hec.usace.army.mil/confluence/hmsdocs/hmstrm/canopy-surface-infiltration-and-runoff-volume/infiltration/green-and-ampt-loss-model) · [K-DRUM: radar rainfall and GIS-based runoff (2012)](https://doi.org/10.1016/j.jher.2011.05.005)

### 지표·지표하 유출 / Surface & subsurface runoff

**확립된 기능 / Established**

A/B/C/D층의 저장량과 층간 전달을 연결합니다. B/C층은 저장 상태에 따른 전달과 용량 초과량을 처리하고, 사면의 포화·지표 흐름은 비선형 유량 관계로 계산합니다. 식생의 저장용량과 강우 공급량으로 차단량을 제한하고 차단수 증발을 계산합니다. 선택형 지연 배수는 보유량을 초과한 물을 시간에 따라 지표로 전달합니다. 선택형 지표 요지저류와 투수·불투수 분리를 통해 침투 공급 및 지표유출을 구분합니다. 세부 활성 조건은 적용 설정에 따릅니다.

Connect A/B/C/D-layer storage and transfers. B/C layers account for storage-dependent transfer and capacity overflow; hillslope saturated and surface flows use nonlinear discharge relations. Limit interception by canopy capacity and rainfall supply, evaporate intercepted water and optionally drain excess canopy storage over time. Selectable surface depression storage and pervious/impervious partition distinguish infiltration supply from surface runoff; applicability depends on settings.

적용 계산기법 / Implemented method: 층별 저장·전달 및 비선형 유출 / Layer storage/transfer and nonlinear runoff

입력 / Inputs: 침투·강우·융설수, A/B/C/D층 상태, 토양·토심·경사 및 유출 연결. / Infiltration, rainfall/melt, A/B/C/D states, soil properties/depth, slope and drainage connectivity.

산출물 / Outputs: 지표·지표하 유출, 층별 저장상태, 하천으로 전달되는 유입. / Surface/subsurface runoff, layer storage and contributions routed to rivers.

적용 조건 / Check: 층 사이 이동은 내부 교환이므로 유역 전체 유출에 중복 합산하지 않습니다. / Interlayer exchange is internal and must not be counted again as basin outflow.

대표 관계식 / Representative relationship:

`ΔSₖ = Iₖ − Oₖ − ETₖ`

같은 구간·체적 단위의 층별 보존식. Iₖ와 Oₖ에는 층간·측방 이동이 포함됩니다. / Layer budget using interval volumes; Iₖ and Oₖ include vertical and lateral transfers.

[K-DRUM: radar rainfall and GIS-based runoff (2012)](https://doi.org/10.1016/j.jher.2011.05.005)

### 연속·장기모의 / Continuous / long-term simulation

**확립된 기능 / Established**

매 시간구간의 강우·융설·증발산·유출·저장을 이어 계산합니다. 준비운전, 상태 저장, 연속모의의 역할을 구분합니다.

Advance rainfall, melt, ET, runoff and storage through consecutive intervals; distinguish initialization, checkpointing and continuous simulation.

적용 계산기법 / Implemented method: 시간 단계별 상태 갱신 / Time-step state updates

입력 / Inputs: 연속 강우·기상 자료, 초기 저장, 토양·식생 조건, 모의기간. / Continuous rainfall/meteorology, initial storage, soil/vegetation properties and simulation period.

산출물 / Outputs: 장기 유량·수문상태 시계열, 기간별 물수지와 저장 변화. / Long-term flow/state series, period balances and storage changes.

적용 조건 / Check: 여러 해의 증발산·물수지를 비교할 때 분석기간, 자료 결측, 초기·최종 저장을 통일합니다. / Compare multi-year evapotranspiration and balance using aligned periods, gap handling and storage endpoints.

대표 관계식 / Representative relationship:

`S(t + Δt) = S(t) + IΔt − OΔt`

저장상태를 다음 시점으로 전달하는 연속모의의 보존 개념입니다. / Conservation concept for carrying storage to the next computational time.

[K-DRUM: long-term snowmelt application (2013)](https://doi.org/10.12652/Ksce.2013.33.6.2237)

### 증발산·토양수분 / Evapotranspiration & soil water

**확립된 기능 / Established**

기상 입력을 공간배분하고 기온 등의 고도 차이를 보정한 뒤 FAO-56 Penman–Monteith 계산 경로를 사용합니다. 시간·일 단위 계산과 실제 증발산의 가용수량 제한을 구분합니다.

Map meteorological inputs, account for elevation effects on temperature and use the FAO-56 Penman–Monteith calculation path. Distinguish hourly/daily demand from water-limited actual ET.

적용 계산기법 / Implemented method: FAO-56 Penman–Monteith / FAO-56 Penman–Monteith

입력 / Inputs: 기상자료, 토지피복·계절별 LAI, 뿌리 깊이와 층별 수분상태. / Meteorology, land cover/seasonal LAI, root depth and layer water availability.

산출물 / Outputs: 실제 증발산, 층별 수분 감소와 연속모의 토양수분. / Actual ET, layer depletion and continuous soil-water states.

보완 관계식 / Representative relationship: `ET₀ = [0.408 Δ(Rₙ−G) + γ Cₙ u₂(eₛ−eₐ)/(T+273)] / [Δ+γ(1+C_d u₂)]`

적용 조건 / Check: 기상 수요식과 실제 수분 제한을 구분합니다. 물이 없는 층에서 증발산을 무제한 차감하지 않는지 물수지로 확인합니다. / Distinguish the demand calculation from moisture limitation and check that extraction is consistent with layer water availability.

대표 관계식 / Representative relationship:

`0 ≤ ETₐ Δt ≤ min(ETd Δt, Wavailable)`

가용수 제한의 설명식. ETₐ: 실제 증발산률, ETd: 수요, Wavailable: 같은 면적 기준의 가용 수량. / Illustrative water-availability bound: ETₐ actual rate, ETd demand, Wavailable water on a consistent area basis.

[FAO-56: evaporative demand and crop evapotranspiration](https://www.fao.org/4/x0490e/x0490e06.htm) · [K-DRUM: long-term snowmelt application (2013)](https://doi.org/10.12652/Ksce.2013.33.6.2237)

### 적설·융설 / Snow accumulation & melt

**확립된 기능 / Established**

현재 경로는 기온 지수계수의 계절 및 시간구간 보정과 액체 강우에 의한 경험적 융설 증가를 적용합니다. 풍속을 직접 곱하지 않으며 적설수량으로 융설을 제한합니다.

The current path applies seasonal and interval adjustment of the temperature-index coefficient and empirical rain-on-snow enhancement. Wind speed is not multiplied directly; melt is limited by available SWE.

적용 계산기법 / Implemented method: 기온 지수법·계절 보정·강우에 의한 융설 증가 / Temperature-index melt with seasonal and rain-on-snow enhancement

입력 / Inputs: 기온·표고·강우·풍속, 경사·D8 방향, 시간대와 적설수량. / Temperature/elevation, rainfall/wind, slope/D8 direction, time of day and snow-water equivalent.

산출물 / Outputs: 적설수량, 융설수 공급량과 계절별 유출 기여. / Snow-water equivalent, meltwater supply and seasonal runoff contribution.

적용 조건 / Check: 적설수량(mm 물깊이)과 적설심(cm 눈깊이)을 혼동하지 않습니다. 융설량은 가용 적설 저장을 넘을 수 없습니다. / Distinguish water-equivalent depth from physical snow depth; melt cannot exceed available snow storage.

대표 관계식 / Representative relationship:

`SWEⁿ⁺¹ = SWEⁿ + Psnow − M`

SWE·Psnow·M을 동일 구간의 물환산 깊이로 집계한 설명식이며, M의 실제 경험식과 구분합니다. / Interval water-equivalent snow budget; this expression is distinct from the empirical calculation of M.

[K-DRUM: long-term snowmelt application (2013)](https://doi.org/10.12652/Ksce.2013.33.6.2237)

### 토양온도·하천수온 연계 모의 / Coupled soil & river temperature

**구현 완료 · 정식 배포 예정 / Implemented · official distribution planned**

토양의 열전도와 하천의 수량 기반 현열수송을 구분합니다. 기상·수분·적설 조건과 대기 열교환을 반영하며 선택한 1D 결과는 2DV 경계로 전달할 수 있습니다. 토양층 열전도와 수리계산의 물 이동에 따른 현열이동을 구분하고 대기 열교환을 적용합니다.

Distinguish soil heat conduction from accepted-water-volume river heat transport. Account for meteorology, moisture, snow and atmospheric exchange; selected 1D results can drive 2DV boundaries. Separate soil-layer conduction from water-borne heat transport and atmospheric exchange.

적용 계산기법 / Implemented method: 열전도·보존형 현열수송 / Heat conduction and conservative sensible-heat transport

입력 / Inputs: 기온 등 기상자료, A/B/C/D층의 두께·수분·적설 상태, 수리계산에서 확정된 하천 저장량·유량과 유입수 온도. 선택적으로 초기 온도 생성용 기상을 사용합니다. / Meteorological forcing including air temperature; A/B/C/D thickness, moisture and snow states; accepted hydraulic storage/fluxes and inflow temperatures. Optional meteorology supports thermal initialization.

산출물 / Outputs: A/B/C/D층 토양온도와 1D 하천수온의 공간·시간별 NetCDF 결과, 초기 온도 상태의 생성·재사용. / Spatial and temporal NetCDF fields for A/B/C/D soil temperatures and 1D river temperature, plus generated and reusable thermal initial states.

보완 관계식 / Representative relationship: `Cᵥ ∂T/∂t = ∂(kₜ ∂T/∂z)/∂z + Sₜ`

적용 조건 / Check: Core v3.0.5.18 정본에서 섬진강 335시간 결합운영과 재시작 시험을 확인했습니다. 실행은 완료되었지만 운영 보고서에는 물수지 경고(2.416%)가 남아 있으며 관측 지온·수온 정확도와 장기 계절 반응은 별도 검증이 필요합니다. 직접 단파·장파복사, 증발·승화 잠열, 하상전도와 동결·하천결빙은 포함하지 않습니다. 온도 NetCDF의 기존 Viewer 실제 표출과 MyWater 공식 배포본 포함 여부는 확인되지 않았습니다. 이후 섬진강 1D→2DV 순차 수온 연계 단기 시험도 확인했습니다. / Canonical Core v3.0.5.18 includes Seomjin 335-hour coupled-operation and restart evidence. The run completed with a reported 2.416% water-balance warning; observed soil/river-temperature accuracy and seasonal behavior remain unverified. Direct shortwave/longwave radiation, evaporation/sublimation latent heat, conductive riverbed exchange and freezing/river ice are excluded. Actual temperature rendering in the existing Viewer and inclusion in the MyWater release remain unverified. A subsequent bounded Seomjin 1D-to-2DV temperature transfer trial was also checked.

대표 관계식 / Representative relationship:

`E = ρ c V T;  ΔE = heat in − heat out + atmospheric exchange`

E: 현열[J], ρ: 물 밀도[kg/m³], c: 비열[J/(kg·°C)], V: 물 체적[m³], T: 온도[°C]. 식은 공통 기준온도에 대한 열 저장 개념식입니다. / E: sensible heat [J], ρ: water density [kg/m³], c: specific heat [J/(kg·°C)], V: volume [m³], T: temperature [°C]. Conceptual storage relative to a common temperature datum.

[K-DRUM soil and river temperature: scope and trial results (2026-11-05)](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/THERMAL_VALIDATION.md)

### 워밍업·초기상태 안정화 / Warm-up & initial-state stabilization

**구현 완료 / Implemented**

목표 초기유량과 모의 유량의 차이를 이용하여 초기 저장상태를 조정합니다. 반복 횟수 및 종료조건 충족 여부를 함께 확인합니다.

Adjust initial storage using target versus simulated discharge; check iteration limits and convergence conditions.

적용 계산기법 / Implemented method: 목표유량 기반 초기상태 반복 조정 / Target-flow initialization

입력 / Inputs: 초기 저장·유량, 목표지점 유량, 반복·종료 조건. / Initial storage/flow, target-site flow and iteration/stopping conditions.

산출물 / Outputs: 조정된 시작 상태, 반복 이력과 목표유량 오차. / Adjusted initial states, iteration history and target-flow residuals.

적용 조건 / Check: 목표유량, 관측 시점과 모의 시작시각의 의미를 맞추고, 준비기간 결과를 분석기간 통계와 구분합니다. / Align target-flow timing with initialization and separate warm-up outputs from analysis-period statistics.

대표 관계식 / Representative relationship:

`eQ = Qinitial − Qtarget`

eQ [m³/s]는 초기유량 차이의 예시입니다. 종료 판단에는 실제 설정의 절대·상대 기준을 사용합니다. / eQ [m³/s] illustrates initial-flow mismatch; use the configured absolute/relative stopping criteria.

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

### 상태 저장·재시작 (HotStart) / State save & restart (HotStart)

**구현 완료 / Implemented**

저장 시각·격자·하천망·해법·상태 형식의 호환성을 확인하고 지원되는 수문·수리·열·염분 상태를 복원합니다.

Check time, grid, network, solver and state-format compatibility before restoring supported hydrologic, hydraulic and thermohaline states.

적용 계산기법 / Implemented method: 체크포인트 검증 및 복원 / Checkpoint validation and restoration

입력 / Inputs: 상태 파일, 격자·하천·시간 정보, 모형·상태 형식의 호환성. / Saved state, grid/network/time identity and model/state-format compatibility.

산출물 / Outputs: 복원된 모의상태, 재시작 실행과 연속 계산 비교 결과. / Restored states and resumed results that can be compared with an uninterrupted run.

적용 조건 / Check: 선택한 장시간 모의에서 분할 재시작과 연속 실행의 출력 일치를 확인했습니다. 저장 형식·초기상태·재개 시각을 맞춰 비교해야 하며 모든 모드·유역의 동일한 결과를 보장하지는 않습니다. 남강댐 단기 ST·OMP·MPI 재시작과 낙동강 2DV 분할 재시작 시험을 확인했습니다. / Selected long-duration runs matched resumed and uninterrupted outputs. Saved-state format, initialization and restart times must agree; the results do not establish equivalence for every mode or basin. Bounded Namgang serial/OpenMP/MPI restart and Nakdong 2DV split-restart trials have been checked.

대표 관계식 / Representative relationship:

`Xrestart(t₀) = Xsaved(t₀)`

X는 해당 형식이 저장·복원하는 상태 묶음입니다. 저장하지 않은 변수를 복원했다고 가정하지 않습니다. / X denotes the state covered by the selected format; variables outside that coverage are not implied to be restored.

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

### D층 지하수 저장·장기유출 / D-layer groundwater storage & long-term runoff

**구현 완료 / Implemented**

유효 복귀계수 k_eff, 활성 저장량 및 저장비에 따라 계산하고 단계별 최대 복귀량을 제한합니다. 선택형 심부손실과 구분합니다.

Compute return using effective rate k_eff, active storage and storage ratio, then limit per-step return. Distinguish optional deep loss.

적용 계산기법 / Implemented method: 활성 저장량·저장비 기반 비선형 복귀 / Nonlinear active-storage and storage-ratio return

입력 / Inputs: D층 저장, 상부층 유입, 지연 복귀·심부손실 설정, 하류 수위 조건. / D-layer storage, inflow from upper layers, delayed-return/deep-loss settings and downstream-stage conditions.

산출물 / Outputs: 심부 저장 변화, 지연 복귀량·기저유출 기여, 심부손실. / Deep-storage change, delayed return/baseflow contribution and deep loss.

보완 관계식 / Representative relationship: `q_r = k_eff S_active (S_D/S_max)^m`

적용 조건 / Check: 기존 D층을 새로 추가한 기능으로 설명하지 않습니다. 감수곡선과 장기 물수지를 함께 사용해 유역별 계수를 검토합니다. / Do not treat the D layer itself as newly introduced. Assess basin-specific response using recession curves and long-term balance.

대표 관계식 / Representative relationship:

`ΔSD = Recharge − Return − DeepLoss − LateralOut`

D층의 구간 체적 수지 설명식. 내부 복귀량을 유역 외부 유출과 중복 집계하지 않습니다. / Illustrative D-layer interval-volume balance; internal return must not be counted twice as external outflow.

[K-DRUM: long-term snowmelt application (2013)](https://doi.org/10.12652/Ksce.2013.33.6.2237)

## 유출전달·하천지형 / Routing & river terrain

### 사면·하도 경사 개별 적용 / Separate hillslope & channel slopes

**구현 완료 / Implemented**

격자 지표경사와 하도 종단경사를 구분해 각각의 유출 추적에 사용합니다.

Use separate terrain and channel-bed slopes in the corresponding routing calculations.

적용 계산기법 / Implemented method: 경사 분리 및 연결 검사 / Separate slope assignment and connectivity checks

입력 / Inputs: 사면 경사, 하도 종단경사, 흐름방향과 하도 길이. / Hillslope gradient, longitudinal channel slope, flow direction and reach length.

산출물 / Outputs: 영역별 경사 입력, 유출 속도와 하도 전달 반응. / Domain-specific slopes and corresponding routing responses.

적용 조건 / Check: 표고 차이/거리로 계산한 경사가 무차원인지, 각도·백분율인지 구분합니다. / Distinguish dimensionless elevation-drop/distance slope from degrees or percent slope.

대표 관계식 / Representative relationship:

`S = Δz / L`

Δz·L [m], S [m/m]. 사면과 하도에 각각 해당 기하를 사용합니다. / Δz and L [m]; S [m/m]. Use the geometry of the appropriate domain.

[USACE HEC-HMS: Kinematic-wave channel routing](https://www.hec.usace.army.mil/confluence/hmsdocs/hmstrm/channel-flow/kinematic-wave-channel-routing-model)

### 사면 운동파 추적 / Hillslope kinematic routing

**확립된 기능 / Established**

단위폭 유량 q와 유효 공급률 r로 저장 깊이 h의 보존 잔차를 구성합니다. 비음수 깊이와 구간 제한을 적용해 반복 풀이합니다.

Form a storage-depth residual from unit-width flow q and supply rate r. Iterate with nonnegative depth and bracket safeguards.

적용 계산기법 / Implemented method: 비선형 보존 잔차·Newton 보정 및 구간 제한 반복 / Nonlinear conservation residual with safeguarded Newton iteration

입력 / Inputs: 사면 유출, 격자 연결, 경사·길이·조도와 저장상태. / Generated runoff, connectivity, slope, length, roughness and storage.

산출물 / Outputs: 격자별 사면 유출·저장과 하천 측방유입. / Cell hillslope outflow/storage and lateral river contributions.

적용 조건 / Check: 침투에 의해 정해진 유출 생성과 운동파 전달을 구분하고, 완만한 배수 영향 구간의 수리해석 필요성을 검토합니다. / Separate runoff generation from routing and assess whether backwater-affected areas require a hydraulic solver.

대표 관계식 / Representative relationship:

`∂A/∂t + ∂Q/∂x = ql,   Q = α Aᵐ`

운동파의 대표 연속식·폐합관계. A [m²], Q [m³/s], ql [m²/s]; α,m은 형상·조도 조건을 나타냅니다. / Representative continuity and closure: A [m²], Q [m³/s], ql [m²/s]; α,m represent geometry and roughness.

[USACE HEC-HMS: Kinematic-wave channel routing](https://www.hec.usace.army.mil/confluence/hmsdocs/hmstrm/channel-flow/kinematic-wave-channel-routing-model) · [K-DRUM: radar rainfall and GIS-based runoff (2012)](https://doi.org/10.1016/j.jher.2011.05.005)

### 하도 운동파 추적 / Channel kinematic routing

**확립된 기능 / Established**

하도 운동파는 중력·마찰 균형에 기반한 유량–단면 관계와 연속식을 결합합니다. 하천망 방향을 따라 상류·측방 유입을 전달합니다.

Channel kinematic-wave routing couples continuity to a gravity/friction discharge–area relation and routes upstream/lateral inputs along the network.

적용 계산기법 / Implemented method: 운동파 및 Manning 관계 / Kinematic wave and Manning relation

입력 / Inputs: 상류 유량·측방유입, 하도 폭·길이·경사·조도, 흐름방향. / Upstream/lateral inflows, channel width, length, slope, roughness and routing direction.

산출물 / Outputs: 하도 유량과 저장, 유역 출구·소유역 지점의 수문곡선. / Channel flow/storage and outlet or subbasin hydrographs.

보완 관계식 / Representative relationship: `Q = (1/n) A R^(2/3) S₀^(1/2)`

적용 조건 / Check: 같은 유량에 서로 다른 수위가 가능한 배수 영향 구간은 단일 운동파 수위 관계로 설명하지 않습니다. / Do not use a single kinematic rating to explain backwater reaches where the same discharge can occur at different stages.

대표 관계식 / Representative relationship:

`Vⁿ⁺¹ − Vⁿ = Δt (Qup + Qlat − Qdown)`

구간 저장체적 V [m³], 유량 Q [m³/s]. 하류로 전달되는 물을 단계 간에 중복 소비하지 않습니다. / Reach volume V [m³], discharge Q [m³/s]. Transfers must not be consumed twice across routing stages.

[USACE HEC-HMS: Kinematic-wave channel routing](https://www.hec.usace.army.mil/confluence/hmsdocs/hmstrm/channel-flow/kinematic-wave-channel-routing-model) · [K-DRUM: radar rainfall and GIS-based runoff (2012)](https://doi.org/10.1016/j.jher.2011.05.005)

### 하천 침투·심부저장 연계 / River infiltration to deeper storage

**구현 완료 / Implemented**

하천 물 공급과 침투 가능량 및 심부층 수용능을 함께 제한하고 내부 교환을 물수지에 대응시킵니다.

Limit exchange by river-water availability, infiltration capacity and deep-storage capacity, accounting for internal transfer in the water balance.

적용 계산기법 / Implemented method: 가용량 제한 교환 / Availability-limited exchange

입력 / Inputs: 하천 수량·하상 침투특성, D층 상태와 저장여유, 시간간격. / River water, bed infiltration properties, D-layer storage capacity and timestep.

산출물 / Outputs: 하천 침투량, D층 저장 증가와 교환 물수지. / River infiltration, D-layer storage gain and transfer balance.

적용 조건 / Check: 모의영역에 남아 있는 물과 영역 밖 손실을 구분하고, 내부 이동을 유역 전체 손실에 다시 더하지 않습니다. / Separate retained internal transfer from loss outside the domain to avoid double counting.

대표 관계식 / Representative relationship:

`Vexchange ≤ min(Vriver, Vinfiltration, Vcapacity)`

모두 같은 계산구간의 체적[m³]으로 비교한 제한 개념입니다. / All terms are interval volumes [m³]; this expresses the transfer bound.

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

### 수리해석 지형·하상 보완(ChannelBed) / Hydraulic terrain & channel-bed representation (ChannelBed)

**구현 완료 · 선택 적용 / Implemented · selected configurations**

실측 단면과 종단 하상고, 주변 DEM을 정합시키는 지형 보완입니다. 관측되지 않은 하상 형상을 자동으로 사실화하지 않습니다.

Reconcile measured sections, longitudinal bed elevations and surrounding DEM; do not treat inferred bathymetry as observation.

적용 계산기법 / Implemented method: 단면·종단·DEM 정합 / Section/profile/DEM reconciliation

입력 / Inputs: DEM, 하천 중심선, 실측·설계 횡단면, 하상고·좌우안 위치·표고 기준. / DEM, centerline, measured/design sections, bed elevations, bank positions and vertical datum.

산출물 / Outputs: 보완 하상·수리 입력 지형과 단면–DEM 정합 점검자료. / Supplemented hydraulic terrain and cross-section/DEM consistency information.

적용 조건 / Check: 수위·단면·DEM의 수직기준을 맞추고 실제 측량자료와 보완·가정 구간을 구분해 기록합니다. / Align vertical datums and distinguish measured from supplemented or assumed geometry.

대표 관계식 / Representative relationship:

`η = zbed + h`

η: 수면표고[m], zbed: 하상고[m], h: 수심[m]. 서로 다른 수직기준을 혼용하지 않습니다. / η water-surface elevation, zbed bed elevation and h depth [m] must share a datum.

[USACE: 1D unsteady-flow hydrodynamics](https://www.hec.usace.army.mil/confluence/rasdocs/ras1dtechref/6.5/theoretical-basis-for-one-dimensional-and-two-dimensional-hydrodynamic-calculations/1d-unsteady-flow-hydrodynamics)

## 물수지·보정·결과검증 / Water balance, calibration & result checks

### 유역 물수지 분석 / Basin water-balance analysis

**구현 완료 / Implemented**

강우·외부유입·출구유출·외부손실과 최종 저장 변화로 유역 잔차를 계산하고 내부 교환의 중복 계상을 방지합니다.

Calculate basin residual from external fluxes and storage change; prevent double counting internal exchange.

적용 계산기법 / Implemented method: 통합 물수지 감사 / Integrated water-balance accounting

입력 / Inputs: 강우·외부유입·출구유출·증발산·심부손실, 초기·최종 저장. / Rainfall, external inflow, outlet flow, ET, deep loss and initial/final storage.

산출물 / Outputs: 체적·등가수심별 수지항, 잔차와 상대오차, 내부 이동 설명. / Balance terms in volume/equivalent depth, residuals, relative error and internal-transfer interpretation.

적용 조건 / Check: 유량은 시간 적분하고 수심은 면적을 곱합니다. 상대오차 분모와 수리·수문 저장 집계범위를 먼저 확인합니다. / Integrate flow over time and multiply depth by area; check the relative-error denominator and hydrologic/hydraulic storage domain.

대표 관계식 / Representative relationship:

`εV = Vin − Vout − Vloss − (Sfinal − Sinitial)`

모든 항 [m³]. 내부 교환은 전체 영역 합계에서 상쇄됩니다. / All terms [m³]; internal transfers cancel over the combined domain.

[Hodges (2019): conservative finite-volume Saint-Venant forms](https://hess.copernicus.org/articles/23/1281/2019/)

### 1D-2D 교환 물수지 / 1D-2D exchange water balance

**개발 완료 / Development complete**

동일 경계에서 수락한 교환 체적을 반대 부호로 기록하고 시험 교환과 최종 반영을 분리합니다.

Record accepted interface volumes with opposite signs and distinguish trial exchange from committed exchange.

적용 계산기법 / Implemented method: 동일 교환체적 보존 / Shared exchange-volume conservation

입력 / Inputs: 확정된 계산구간의 교환유량·체적, 하천·범람원 저장, 교환 연결정보. / Accepted-interval exchange fluxes/volumes, domain storage and interface mapping.

산출물 / Outputs: 1D→2D·2D→1D 누적체적, 순교환량과 양 영역 교환 잔차. / Cumulative volumes in each direction, net exchange and inter-domain transfer residual.

적용 조건 / Check: 연계 시간구간과 부호·단위를 일치시키고, 한 영역의 수위 오차가 교환수지 오차와 같은 의미인지 구분합니다. / Match interval, sign and units; stage errors and exchange-balance errors are different quantities.

대표 관계식 / Representative relationship:

`ΔV₁D = −Vex,   ΔV₂D = +Vex;   ΔV₁D + ΔV₂D = 0`

1D→2D를 Vex>0으로 정의한 교환 보존식. 복귀 시 부호가 바뀝니다. / Positive Vex denotes 1D→2D; the signs reverse for return flow.

[Hodges (2019): conservative finite-volume Saint-Venant forms](https://hess.copernicus.org/articles/23/1281/2019/) · [Bates, Horritt & Fewtrell (2010): local-inertial formulation](https://doi.org/10.1016/j.jhydrol.2010.03.027)

### 통합 실행 결과요약 / Unified run summary

**구현 완료 / Implemented**

입력 검사·초기화·본계산·출력의 단계별 상태와 경과시간·경고를 집계하고 완료 여부를 판정합니다.

Aggregate status, elapsed time and warnings for input checks, initialization, computation and output; determine completion.

적용 계산기법 / Implemented method: 단계별 상태·시간 집계 / Stage/status/timing aggregation

입력 / Inputs: 실행 모드·버전, 모의기간, 자료점검·초기화·계산·출력 상태. / Run mode/version, period, input checks, initialization, solver and output status.

산출물 / Outputs: 실행 요약, 물수지·자료 품질·출력상태·시간 정보. / Run summaries combining balance, input quality, output state and timing.

적용 조건 / Check: 실제 총 소요시간과 반복·실패 시도가 포함된 개별 계산기 누적시간을 같은 지표로 비교하지 않습니다. / Do not equate end-to-end elapsed time with cumulative solver timings that may include repeated or rejected trials.

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

### 소유역 결과요약 / Subbasin result summary

**구현 완료 / Implemented**

소유역별 면적가중 집계와 하천망 누적 출구유량을 구분합니다.

Distinguish area-weighted local basin statistics from cumulative network outlet discharge.

적용 계산기법 / Implemented method: 면적 가중 및 연결 집계 / Area-weighted and network aggregation

입력 / Inputs: 소유역 구분·연결, 평가 지점, 강우·유출·저장 등 집계 결과. / Subbasin delineation/connectivity, target sites and rainfall/runoff/storage outputs.

산출물 / Outputs: 소유역별 요약, 목표지점 수문곡선과 기여량 비교. / Subbasin summaries, target-site hydrographs and contribution comparisons.

적용 조건 / Check: 관측소의 집수면적과 집계한 소유역 범위를 맞추고, 상류 누적량을 국소 발생량과 중복 합산하지 않습니다. / Match gauge drainage area with the aggregation domain and avoid double counting upstream totals as local contributions.

대표 관계식 / Representative relationship:

`P̄basin = Σᵢ Aᵢ Pᵢ / Σᵢ Aᵢ`

면적 가중 평균의 예시입니다. 유량 누적은 별도의 하천 연결관계를 따릅니다. / Example of area weighting; accumulated discharge follows network connectivity separately.

[K-DRUM: radar rainfall and GIS-based runoff (2012)](https://doi.org/10.1016/j.jher.2011.05.005)

### 목표지점 매개변수 보정·최적화 / Target-point parameter calibration & optimization

**구현 완료 · 선택 적용 / Implemented · selected configurations**

후보 매개변수 조합을 모의하고 관측 유량과 비교합니다. NSE 등 평가 지표는 목적에 따라 구분하며 보정기간과 검증기간을 분리합니다.

Simulate candidate parameter sets and compare with observations. Use metrics such as NSE according to purpose; separate calibration and verification periods.

적용 계산기법 / Implemented method: 후보 탐색 및 적합도 평가 / Candidate search and fit evaluation

입력 / Inputs: 관측 유량·수위, 평가기간, 조정 매개변수 범위·조합, 목적지표. / Observed flow/stage, evaluation period, parameter ranges/combinations and objectives.

산출물 / Outputs: 후보 조합별 성능, 선택 매개변수와 관측·계산 비교. / Candidate performance, selected parameters and observation/simulation comparisons.

적용 조건 / Check: 단일 지표의 최대값만으로 첨두·도달시간·갈수량이 모두 개선됐다고 판단하지 않습니다. / A better single score does not imply improvement of peak, timing and low flow simultaneously.

대표 관계식 / Representative relationship:

`NSE = 1 − Σ(Qsim − Qobs)² / Σ(Qobs − Q̄obs)²`

NSE는 무차원이며 관측 분산이 0이면 정의되지 않습니다. 결측 제외와 시간 정렬을 먼저 수행합니다. / NSE is dimensionless and undefined for zero observed variance; align times and handle missing values first.

[Nash & Sutcliffe (1970): river-flow forecasting and model evaluation](https://www.sciencedirect.com/science/article/pii/0022169470902556)

### 소유역·목표지점 평가 및 보정 / Subbasin & target-site evaluation and calibration

**구현 완료 · 선택 적용 / Implemented · selected configurations**

소유역·목표지점별 관측과 모의 반응을 비교해 후보 매개변수의 적용 영역과 연결 영향을 평가합니다.

Compare observed and simulated responses at subbasins/targets, accounting for parameter regions and network dependencies.

적용 계산기법 / Implemented method: 지점별 적합도 평가 / Site-specific fit evaluation

입력 / Inputs: 소유역·목표지점 연결, 관측자료, 후보 매개변수와 지역별 결과. / Subbasin/target-site mapping, observations, parameter candidates and spatial diagnostics.

산출물 / Outputs: 지점별 성능, 보정 전후의 지역 반응과 적용 매개변수 범위. / Site-wise performance, spatial response before/after calibration and parameter application scope.

보완 관계식 / Representative relationship: `RMSE = √[Σ(Qsim−Qobs)²/N]`

적용 조건 / Check: 소유역 결과 보고, 선택 지점 보정, 모든 지점 동시 최적화는 서로 다른 기능입니다. / Subbasin reporting, selected-site calibration and simultaneous all-site optimization are different capabilities.

[Nash & Sutcliffe (1970): river-flow forecasting and model evaluation](https://www.sciencedirect.com/science/article/pii/0022169470902556)

### 출력 파일 무결성·생성상태 점검 / Output-file integrity & completion checks

**구현 완료 / Implemented**

필수 변수·차원·시간 범위·유효값·완료 상태를 확인합니다. 파일 생성 여부만으로 정상 완료를 판정하지 않습니다.

Check required variables, dimensions, time coverage, valid values and completion state; file existence alone is insufficient.

적용 계산기법 / Implemented method: 스키마·시간·값 검사 / Schema, time and value checks

입력 / Inputs: 출력 파일·메타데이터, 요구 변수, 마지막 저장시각과 종료상태. / Output files/metadata, required variables, last stored timestamp and completion state.

산출물 / Outputs: 출력 준비상태, 누락·불완전 기록과 검토 가능한 결과기간. / Output readiness, missing/incomplete records and the available analysis period.

적용 조건 / Check: 마지막 기록시각, 단위·좌표·시간 기준, 비정상 값과 정상 마감 여부를 함께 확인합니다. / Inspect final timestamp, units, spatial/time reference, invalid values and finalization together.

[Unidata: NetCDF data model](https://docs.unidata.ucar.edu/netcdf-c/current/netcdf_data_model.html)

## 1D 하천수리·구조물·댐 / 1D river hydraulics, structures & dams

### 1D 하천망 수리 해석 / 1D river-network hydraulics

**개발 완료 / Development complete**

실측 단면에서 수리량을 구하고, 동역학파는 이류 운동량까지 포함한 유한체적 공간해법과 HLLE 계열 플럭스를 사용합니다. 선택형 음해 시간적분과 비선형 반복을 구분합니다. 유역 운동파와 선택 하천의 국부관성파·동역학파를 하천망에서 연결하고 수락 경계 교환을 전달합니다. 각 해법의 적용 구간을 구분합니다.

Derive hydraulic metrics from measured sections; dynamic waves retain advective momentum, using finite-volume spatial discretization and HLLE-family fluxes. Distinguish selectable implicit time integration and nonlinear iteration. Connect basin kinematic routing with selected local-inertial/dynamic-wave river reaches and transfer accepted boundary exchange; distinguish solver domains.

적용 계산기법 / Implemented method: Saint-Venant / FV / HLLE / Backward Euler·TR-BDF2 / Saint-Venant / FV / HLLE / Backward Euler·TR-BDF2

입력 / Inputs: 횡단면 X–Z, 종단 하상고·하천 연결, 조도, 상류·측방 유입과 하류 수위·구조물. / X–Z sections, longitudinal bed elevations/connectivity, roughness, upstream/lateral flows and downstream stage/structures.

산출물 / Outputs: 하천망 수위·유량·유속, 종단·횡단 수리상태와 저장량. / Network stage, discharge, velocity, section profiles and hydraulic storage.

적용 조건 / Check: 섬진강 단기 동역학파·수온 결합 시험에서 계산 완료와 수치 보존을 확인했습니다. 관측 수위·유량 정확도 및 전체 유역 성능은 별도 평가합니다. / A bounded Seomjin dynamic-wave and temperature trial completed with numerical conservation checks. Observed stage/discharge accuracy and general basin performance require separate evaluation.

대표 관계식 / Representative relationship:

`∂A/∂t + ∂Q/∂x = ql;   ∂Q/∂t + ∂(Q²/A + gI₁)/∂x = Sgeom − g A Sf + Slat`

A [m²], Q [m³/s], I₁: 단면 정수압 적분[m³], ql [m²/s]. 두 번째 식은 비등단면·마찰·측방항을 묶어 쓴 보존형 개요입니다. Sf는 무차원 마찰경사이며 Sgeom·Slat는 단위 길이당 운동량 소스입니다. / A [m²], Q [m³/s], I₁ hydrostatic section integral [m³], ql [m²/s]. Geometry, friction and lateral terms are grouped schematically. Sf is dimensionless friction slope; Sgeom and Slat are momentum sources per unit length.

[USACE: 1D unsteady-flow hydrodynamics](https://www.hec.usace.army.mil/confluence/rasdocs/ras1dtechref/6.5/theoretical-basis-for-one-dimensional-and-two-dimensional-hydrodynamic-calculations/1d-unsteady-flow-hydrodynamics) · [Hodges (2019): conservative finite-volume Saint-Venant forms](https://hess.copernicus.org/articles/23/1281/2019/)

### 하천 분기·합류 수리해석 / Branch & confluence hydraulics

**개발 완료 / Development complete**

접합부 유입·유출 방향과 저장량, 연결 경계의 수량을 일관되게 처리합니다. 해법별 운동량 표현과 단순 유량 합을 구분합니다.

Reconcile junction flow directions, storage and shared interface fluxes; distinguish solver-specific momentum from simple discharge summation.

적용 계산기법 / Implemented method: 하천망 접합부 보존 / Network junction conservation

입력 / Inputs: 하천망 위상, 접합부 연결·기하, 연결 하도의 수위·유량과 외부 유입. / Network topology, junction connections/geometry, adjoining states and external inflow.

산출물 / Outputs: 접합부 수위·저장, 분기·합류 유량 및 연결 구간의 수리 반응. / Junction stage/storage, branch flows and connected-reach hydraulic response.

적용 조건 / Check: 접합부의 연결 방향·표고·저장 기하가 맞는지 확인하고, 역류가 가능한 조건에서는 부호를 포함해 비교합니다. / Check connectivity, elevation and storage geometry; include discharge signs when reversals are possible.

대표 관계식 / Representative relationship:

`dVj/dt = Σ Qin − Σ Qout + Qexternal`

Vj [m³], Q [m³/s]. 접합부 질량보존식이며 운동량 조건은 선택한 수리 경로가 추가로 처리합니다. / Vj [m³], Q [m³/s]. Junction mass balance; momentum conditions are handled by the selected hydraulic path.

[USACE: 1D unsteady-flow hydrodynamics](https://www.hec.usace.army.mil/confluence/rasdocs/ras1dtechref/6.5/theoretical-basis-for-one-dimensional-and-two-dimensional-hydrodynamic-calculations/1d-unsteady-flow-hydrodynamics) · [Hodges (2019): conservative finite-volume Saint-Venant forms](https://hess.copernicus.org/articles/23/1281/2019/)

### 수리구조물 / Hydraulic structures

**구현 완료 / Implemented**

위어·오리피스의 수두 관계와 잠수·역류 조건을 구분하며 구조물 수리 계산과 운영 규칙을 분리합니다.

Distinguish weir/orifice head laws, submerged/reverse-flow conditions and hydraulic evaluation from operating rules.

적용 계산기법 / Implemented method: 위어·오리피스 수리 / Weir and orifice hydraulics

입력 / Inputs: 구조물 위치·형상·마루고·개구, 상하류 수위와 방류 관계. / Structure location, geometry, crest/opening, upstream/downstream stage and discharge relationships.

산출물 / Outputs: 구조물 통과유량, 상하류 수위 반응과 수지항. / Structure discharge, upstream/downstream response and corresponding balance terms.

적용 조건 / Check: 마루고·저수위의 표고 기준과 자유/잠수 조건, 역방향 지원 범위를 실제 선택 방식에 맞춥니다. / Align crest/stage datum and check free/submerged flow and directional support for the selected structure law.

대표 관계식 / Representative relationship:

`Qweir ∝ L H³ᐟ²;   Qorifice ∝ Aopening √(2gΔH)`

월류와 개구부의 대표 수리 관계이며 실제 계수·잠수 보정·개구 규칙은 구조물 설정에 따릅니다. / Representative weir/orifice relations; coefficients, submergence corrections and opening rules follow structure configuration.

[USACE: hydraulic structures and flow equations](https://www.hec.usace.army.mil/confluence/rasdocs/ras1dtechref/6.5)

### 댐·저수지 운영 / Dam & reservoir operation

**구현 완료 / Implemented**

저수량을 유입·방류로 갱신한 뒤 수위–저수량 관계로 변환하며 방류능력 및 운영 제약을 반영합니다.

Advance reservoir storage using inflow and release, invert the storage–stage relation and apply release capacity and operational constraints.

적용 계산기법 / Implemented method: 저수지 연속식·수위 역산 / Reservoir continuity and stage inversion

입력 / Inputs: 유입량, 초기 수위·저류량, H–V 관계, 방류능력·운영규칙·환경유량. / Inflow, initial stage/storage, H–V relationship, release capacity/rules and minimum flows.

산출물 / Outputs: 저수위·저류량·방류량 시계열, 제약 충족 여부와 하류 영향. / Stage, storage, release, constraint compliance and downstream effects.

적용 조건 / Check: 방류 변화율의 단위 (m³/s)/h와 계산시간을 맞추고, 운영 모의 결과를 실제 시설의 자동 제어 명령으로 사용하지 않습니다. / Align release-ramp units [(m³/s)/h] with timestep; simulated operations are not direct control commands to real infrastructure.

대표 관계식 / Representative relationship:

`dV/dt = Qin − Qrelease − Qloss,   H = H(V)`

V [m³], Q [m³/s], H [m]. 초기 수위와 초기 저장량의 대응이 물수지 기준이 됩니다. / V [m³], Q [m³/s], H [m]. Consistent initial stage/storage is required for the balance reference.

[USACE HEC-HMS: reservoir routing](https://www.hec.usace.army.mil/confluence/hmsdocs/hmstrm/reservoir-modeling/reservoir-modeling-concepts-and-equations)

### 예측 기반 사전방류·하류 제약 검토 / Forecast-based pre-release & downstream constraints

**구현 완료 · 선택 적용 / Implemented · selected configurations**

예측 유입과 후보 방류 계획을 비교하고 저수량·수위 및 하류 영향을 평가합니다. 실제 운영 결정과 계산 후보 추천은 구분합니다. 저수지 상태와 방류 후보에 대한 간략화 계산 경로를 포함합니다. 실제 운영 정책·최적화 가중치는 공개하지 않고 지원 범위와 검증은 별도로 판단합니다.

Evaluate forecast inflow and candidate releases against storage, stage and downstream effects; distinguish candidate recommendations from operational decisions. Reduced-order calculation paths evaluate reservoir states and release candidates. Operational policies and optimization weights are excluded from publication; support and validation are separate.

적용 계산기법 / Implemented method: 예측 시나리오 평가·제약 확인 / Forecast scenario evaluation and constraints

입력 / Inputs: 현재 저수상태, 예측 유입기간, 방류능력·목표수위, 하류 허용조건. / Current reservoir state, forecast horizon/inflow, release capacity/targets and downstream limits.

산출물 / Outputs: 사전방류 후보와 저수위·하류 유량 변화, 제약 평가. / Pre-release candidates, reservoir/downstream response and constraint evaluations.

보완 관계식 / Representative relationship: `Vⁿ⁺¹ = Vⁿ + Δt(Qin−Qrelease−Qloss)`

적용 조건 / Check: 동일 초기상태·예측기간으로 대안을 비교하고 예측 수정 시 판단도 다시 수행합니다. / Compare alternatives from the same initial state/horizon and reassess when forecasts change.

[USACE HEC-HMS: reservoir routing](https://www.hec.usace.army.mil/confluence/hmsdocs/hmstrm/reservoir-modeling/reservoir-modeling-concepts-and-equations)

### 다수 댐 운영 시나리오 비교 / Multi-reservoir operating scenarios

**구현 완료 · 선택 적용 / Implemented · selected configurations**

동일 입력·초기조건의 복수 방류 대안을 하천망과 연계해 비교하며 하류 제약 및 누적 평가량을 사용합니다.

Compare multiple release alternatives with the same inputs and initial state, using network routing and downstream constraints/aggregate criteria.

적용 계산기법 / Implemented method: 다수 대안 비교 및 평가 / Multi-alternative comparison and evaluation

입력 / Inputs: 댐 네트워크, 기준·대안 운영규칙, 초기 저장, 유입과 평가 지점. / Reservoir network, baseline/alternative rules, initial storage, inflow and target sites.

산출물 / Outputs: 대안별 방류·저수위·목표지점 유량, 제약 및 비교 지표. / Scenario releases, stages, target flows, constraints and comparison metrics.

보완 관계식 / Representative relationship: `s* = argminₛ J(s)`

적용 조건 / Check: 기준안과 시나리오의 파일·입력·평가기간을 구분하고 운영 대안이 원본 결과를 덮어쓰지 않도록 합니다. / Keep baseline/scenario inputs, files and periods distinct so alternatives do not overwrite source results.

[USACE HEC-HMS: reservoir routing](https://www.hec.usace.army.mil/confluence/hmsdocs/hmstrm/reservoir-modeling/reservoir-modeling-concepts-and-equations) · [USACE HEC-HMS: Kinematic-wave channel routing](https://www.hec.usace.army.mil/confluence/hmsdocs/hmstrm/channel-flow/kinematic-wave-channel-routing-model)

## 1D–2D 연계·홍수범람 / 1D–2D coupling & floodplain

### 양방향 1D-2D 연계 / Bidirectional 1D-2D coupling

**개발 완료 / Development complete**

하천과 범람원의 수위차에 따른 교환을 계산하고 수락 체적을 양쪽에 반대 부호로 반영합니다. 최신 Full SWE 결합의 미검증 범위를 구분합니다.

Evaluate exchange from river/floodplain head differences and apply accepted volumes with opposite signs. Distinguish unverified latest Full SWE coupling.

적용 계산기법 / Implemented method: 수위차 기반 교환 및 보존형 연계 / Head-based exchange and conservative coupling

입력 / Inputs: 1D 하천 수리상태, 2D 지형·수심, 제방·연결경계, 교환 시간구간. / 1D hydraulic state, 2D terrain/depth, banks/interface geometry and exchange interval.

산출물 / Outputs: 월류·복귀유량, 하천 수위 피드백, 범람 전개와 교환 물수지. / Overflow/return discharge, river-stage feedback, inundation development and exchange balance.

적용 조건 / Check: 연결 위치·제방고·단면·DEM 수직기준이 맞아야 합니다. 같은 물의 양이 교환되는 것과 두 영역의 운동량을 완전 보존하는 것은 다릅니다. 최신 1D 동역학파와 Full SWE의 결합은 통합 검증이 완료되지 않았습니다. / Match interface location, crest and section/DEM datums. Equal exchanged water volume does not imply complete coupled momentum conservation. Integrated validation of the latest 1D dynamic-wave to Full SWE combination remains incomplete.

대표 관계식 / Representative relationship:

`Vex = ∫ Qex dt;   ΔVriver = −Vex;   ΔVflood = +Vex`

Qex [m³/s], Vex [m³]. 월류를 양, 복귀를 음으로 둔 예시입니다. / Qex [m³/s], Vex [m³]; positive for overflow and negative for return in this convention.

[Bates, Horritt & Fewtrell (2010): local-inertial formulation](https://doi.org/10.1016/j.jhydrol.2010.03.027) · [Hodges (2019): conservative finite-volume Saint-Venant forms](https://hess.copernicus.org/articles/23/1281/2019/)

### 2D 국부관성(Local Inertia) 범람 / 2D Local-Inertia floodplain analysis

**개발 완료 / Development complete**

국부가속도와 수면경사·마찰을 유지하고 이류 운동량을 생략합니다. 면 유량을 반음해 마찰 처리와 함께 갱신하고 저장량을 보존합니다.

Retain local acceleration, surface slope and friction but omit advective momentum. Update face flow with semi-implicit friction and conserve storage.

적용 계산기법 / Implemented method: 국부관성·반음해 마찰 / Local inertia and semi-implicit friction

입력 / Inputs: 수리 지형·격자, 조도, 초기 수심, 경계·교환유입·강우·배수. / Hydraulic terrain/grid, roughness, initial depth, boundary/exchange inflows, rainfall and drainage.

산출물 / Outputs: 수심·수면표고·유속, 침수영역과 시간 변화·최대값. / Depth, water-surface elevation, velocity, inundation evolution and maxima.

적용 조건 / Check: 유속과 급변류 영향이 큰 구간은 국부관성 가정의 적합성을 검토합니다. 최소수심·조도·시간간격에 대한 민감도와 물수지를 함께 봅니다. / Assess local-inertial assumptions where advection or rapid transitions matter, together with wet/dry, roughness, timestep sensitivity and balance.

대표 관계식 / Representative relationship:

`∂q/∂t + gh ∂η/∂x + g n² q|q|/h⁷ᐟ³ = 0`

한 방향 국부관성 설명식: q [m²/s], h·η [m], n: Manning 조도. 2D에서는 x·y 경계 흐름을 수심 연속식으로 연결합니다. / One-direction local-inertial form: q [m²/s], h and η [m], n Manning roughness. The 2D mass equation connects x/y face fluxes.

[Bates, Horritt & Fewtrell (2010): local-inertial formulation](https://doi.org/10.1016/j.jhydrol.2010.03.027)

### 2D 완전 천수방정식(Full SWE) / 2D full shallow-water equations (Full SWE)

**개발 완료 · 선택 적용 / Complete · selected configurations**

수심과 두 방향 운동량을 보존형으로 갱신하며 HLL 계열 플럭스, 지형·마찰 소스, 마름·젖음과 선택형 공간/시간 기법을 사용합니다.

Conservatively advance depth and both momentum components using HLL-family fluxes, terrain/friction sources, wet/dry treatment and selectable space/time methods.

적용 계산기법 / Implemented method: Full SWE / HLL / Full SWE / HLL

입력 / Inputs: 지원되는 수리격자·지형, 수심·두 방향 유량, 조도, 경계·소스. / Supported hydraulic grid/terrain, depth and directional discharge, roughness, boundaries and sources.

산출물 / Outputs: 수심·유속벡터·운동량 변화, 급격한 흐름 전이와 침수 결과. / Depth, velocity vectors, momentum response, flow transitions and inundation.

적용 조건 / Check: 작은 격자와 빠른 유속은 시간간격을 제한합니다. 국부관성 결과와 비교할 때 입력·경계·해상도를 동일하게 놓습니다. 최신 1D 동역학파와 Full SWE 결합은 통합 검증이 완료되지 않았습니다. / Small cells and high velocities constrain the timestep. Compare against local inertia using matched inputs, boundaries and resolution. Integrated validation of the latest 1D dynamic-wave to Full SWE combination remains incomplete.

대표 관계식 / Representative relationship:

`∂U/∂t + ∂F(U)/∂x + ∂G(U)/∂y = S;   U = (h, hu, hv)ᵀ`

h [m], u·v [m/s]. F·G는 질량·운동량 플럭스, S는 지형·마찰·외부 소스입니다. / h [m], u/v [m/s]; F/G are mass and momentum fluxes and S includes terrain, friction and external sources.

[Clawpack Riemann book: shallow-water equations](https://www.clawpack.org/riemann_book/html/Shallow_water.html) · [Hodges (2019): conservative finite-volume Saint-Venant forms](https://hess.copernicus.org/articles/23/1281/2019/)

### 다중해상도·관심영역(Patch) 2D / Multi-resolution & local-area (Patch) 2D

**구현 완료 · 선택 적용 / Implemented · selected configurations**

배경 격자와 세밀한 관심영역의 수위–저장 관계 및 공유 경계 교환을 연결합니다. 해법별 지원 구성을 확인합니다.

Connect stage–storage relationships and shared interface volumes across background and fine patches; verify supported solver configurations.

적용 계산기법 / Implemented method: 다중해상도 저장·경계 교환 / Multiresolution storage and interface exchange

입력 / Inputs: 원지형 격자, 관심영역 지정·추천, 병합 규칙과 수리 연결. / Source terrain, selected/recommended patches, aggregation rules and hydraulic connectivity.

산출물 / Outputs: 다중해상도 수리격자, 관심영역 결과와 계산량·해상도 비교. / Multi-resolution mesh, patch results and cost/resolution comparisons.

적용 조건 / Check: 관심영역 경계의 저장·교환량 보존과 주요 지형 연결을 확인하고 원해상도 결과와 민감도를 비교합니다. / Check patch-interface conservation and terrain connectivity and compare sensitivity with source-resolution results.

대표 관계식 / Representative relationship:

`Vcell(η) = Σk max(η − zk, 0) Ak`

소격자의 표고 zk·면적 Ak로 구성하는 저장–수위 관계의 설명식입니다. / Illustrative storage–elevation relation constructed from subcell elevations zk and areas Ak.

[Hodges (2019): conservative finite-volume Saint-Venant forms](https://hess.copernicus.org/articles/23/1281/2019/)

### 2D 직접강우·배수·구조물·물질추적 / 2D rainfall, drainage, structures & material tracking

**구현 완료 · 선택 적용 / Implemented · selected configurations**

직접강우·배수·수리구조물과 지원되는 추적 계산을 수평 2D 수량 및 수송 경로에 연결합니다. 입자추적은 농도 기반 물질수송과 구별하며 지원 해법을 확인합니다. Full SWE 계열의 선택형 입자 상태·이동 구현이 존재합니다. 활성 호출 경로 및 실유역 검증은 아직 별도 확인 대상이며 일반적인 지원 완료로 표시하지 않습니다.

Connect direct rainfall, drainage, structures and supported tracking paths to horizontal 2D flow/transport. Distinguish particles from concentration-based transport and check solver support. Selectable particle-state and movement implementation exists in the Full SWE family; active dispatch and field validation require further confirmation.

적용 계산기법 / Implemented method: 소스·싱크 및 선택형 수송 / Sources/sinks and selectable transport

입력 / Inputs: 직접강우·배수조건, 구조물 형상·개구, 추적자 주입·입자 초기 위치. / Direct rainfall/drainage, structure geometry/opening, tracer injection and particle starting positions.

산출물 / Outputs: 강우·배수 반영 수심, 구조물 유량, 농도 분포와 입자 이동. / Source-adjusted depth, structure flow, concentration fields and particle trajectories.

적용 조건 / Check: 하천을 통한 유입과 같은 강우를 2D에 중복 투입하지 않습니다. 입자 개수·위치를 수질 반응농도로 해석하지 않습니다. / Avoid double counting water already entering via the river; particle positions/counts are not reactive water-quality concentrations.

대표 관계식 / Representative relationship:

`∂h/∂t + ∂qx/∂x + ∂qy/∂y = rain − drainage + sources`

h [m], q [m²/s], 우변 [m/s]로 환산한 수심 연속식입니다. / Depth h [m], unit-width q [m²/s], and source/sink rates [m/s].

[Clawpack Riemann book: shallow-water equations](https://www.clawpack.org/riemann_book/html/Shallow_water.html) · [Unidata: NetCDF data model](https://docs.unidata.ucar.edu/netcdf-c/current/netcdf_data_model.html)

## 연구·확장 기능 / Research & extensions

### 사면 유사·침식·퇴적 / Hillslope sediment, erosion & deposition

**구현 완료 · 선택 적용 / Implemented · selected configurations**

Govers 계열의 대표 운반능 관계입니다. Everaert 계열의 별도 경로와 침강 계산도 존재합니다. 입경·단위·적용 조건을 구분하며 기존 운동파 유사 범위로 한정합니다.

Representative Govers-family capacity relation; a separate Everaert-family path and settling calculation also exist. Distinguish grain-size units and applicability; limited to legacy kinematic-wave sediment.

적용 계산기법 / Implemented method: Govers·Everaert 계열 운반능 및 침강 / Govers/Everaert-family capacity and settling

입력 / Inputs: 토양 침식특성, 경사, 유출량·유속, 유사 공급·저장. / Soil erodibility, slope, runoff/velocity and sediment supply/storage.

산출물 / Outputs: 사면 유사 발생·이동·퇴적과 하천으로 전달되는 유사. / Hillslope sediment generation, transport, deposition and delivery to channels.

적용 조건 / Check: 기존 운동파 유사 계산의 지원 범위입니다. 최신 LI/DW native 유사 및 완전한 하상변동은 지원 완료로 안내하지 않으며, 관측 검보정과 독립 유사 질량수지 검증은 별도입니다. / Supported legacy kinematic-wave sediment scope. Native LI/DW sediment and complete morphodynamics are not advertised as completed; observation calibration and independent sediment mass balance remain separate.

대표 관계식 / Representative relationship:

`ΔMs = Detachment + Min − Mout − Deposition`

유사 질량 보존의 개념식이며 특정 침식 경험식의 계수나 적용성을 대신하지 않습니다. / Conceptual sediment mass budget, not a substitute for an erosion law and its applicability.

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

### 하천 유사이송 / River sediment transport

**구현 완료 · 선택 적용 / Implemented · selected configurations**

하도 유사 경로는 유속·경사·입경에 의한 운반능과 유사 공급·퇴적을 연결합니다. LI/DW native 유사는 지원 완료로 안내하지 않습니다.

Channel sediment links velocity/slope/grain-size-dependent capacity to supply and deposition. Native LI/DW sediment is not advertised as completed.

적용 계산기법 / Implemented method: 기존 운동파 하도 유사·Govers 계열 운반능 / Legacy kinematic-wave channel sediment and Govers-family capacity

입력 / Inputs: 상류·측방 유사 공급, 유량·단면·경사, 운반 특성과 저장량. / Upstream/lateral sediment supply, flow, section, slope and transport/storage properties.

산출물 / Outputs: 구간별 유사 이송·퇴적, 유출 유사량과 질량 변화. / Reach transport/deposition, sediment export and mass change.

보완 관계식 / Representative relationship: `dM_s/dt = F_in − F_out + E − D`

적용 조건 / Check: 기존 운동파 유사 계산의 지원 범위입니다. 최신 LI/DW native 유사 및 완전한 하상변동은 지원 완료로 안내하지 않으며, 관측 검보정과 독립 유사 질량수지 검증은 별도입니다. / Supported legacy kinematic-wave sediment scope. Native LI/DW sediment and complete morphodynamics are not advertised as completed; observation calibration and independent sediment mass balance remain separate.

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

### 보존성 물질·염료 추적 / Conservative material & dye tracking

**구현 완료 / Implemented**

하천의 수락 물량과 보존성 질량을 연결해 농도를 계산하는 수송 경로입니다. 사면·토양 전체 반응성 수질 및 다중입도 유사와 구분합니다.

Transport conservative mass using accepted river water transfers to compute concentration; distinguish full soil/slope transport, reactive water quality and multi-size sediment.

적용 계산기법 / Implemented method: 보존형 수량 기반 하천 질량수송 / Conservative water-volume-based river mass transport

입력 / Inputs: 주입 위치·시각·질량, 하천 저장량·상하류 유량, 초기 농도. / Injection location/time/mass, river storage, connecting flow and initial concentration.

산출물 / Outputs: 농도 시계열, 질량 유출입과 잔존 질량. / Concentration series, transported mass and remaining mass.

적용 조건 / Check: 섬진강 장시간 하천 결합운영 및 재시작, 남강댐 선택형 추적자 출력 시험을 확인했습니다. 전체 추적자 질량수지와 관측 농도 정확도는 별도 평가합니다. / Selected long Seomjin coupled operation/restart and Namgang tracer-output trials were checked. Full tracer mass closure and observed concentration accuracy require separate assessment.

대표 관계식 / Representative relationship:

`C = M/V;   ΔM = Min + Minjection − Mout`

M [kg], V [m³], C [kg/m³]의 보존성 혼합 설명식입니다. / Conservative mixing with M [kg], V [m³] and C [kg/m³].

[Clawpack Riemann book: shallow-water equations](https://www.clawpack.org/riemann_book/html/Shallow_water.html)

### 수질 과정 모듈 / Water-quality process module

**비활성 · 재개발 대상 / Disabled · redevelopment**

기존 반응성 수질 경로는 현재 활성 지원 기능으로 안내하지 않습니다. 보존성 Dye 및 수온·염분 수송과 구별합니다.

Legacy reactive water quality is not advertised as active supported functionality; distinguish it from conservative Dye and thermohaline transport.

적용 계산기법 / Implemented method: 비활성·별도 재개발 / Inactive; separate redevelopment

입력 / Inputs: 재개발 시 필요한 수질 경계·반응계수·수온 등 자료와 과거 구현. / Historical implementations and, for redevelopment, water-quality boundaries, reaction parameters and temperature.

산출물 / Outputs: 현재 실행 가능한 반응성 수질 결과는 제공하지 않습니다. / No currently active reactive water-quality output is offered.

적용 조건 / Check: 코드의 보존 여부와 현재 계산 가능 여부를 구분하며, 수질 결과를 기대하는 사용자는 기능 활성 범위를 먼저 확인해야 합니다. / Distinguish retained historical code from active capability before expecting quality outputs.

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

### Estuary2DV 종·연직 2차원 하구 해석 / Estuary2DV longitudinal–vertical estuary hydraulics

**구현 완료 · 정식 배포 예정 / Implemented · official distribution planned**

실측 단면의 폭과 고정 표고층으로 습윤 체적·부분 셀을 구성하고, 정수압·Boussinesq 근사로 밀도 효과를 다룹니다. 수리와 보존형 열·염분 이송을 연계하며 1D 결과를 경계로 하는 순차 해석입니다. 수온·염분에 따른 밀도차와 경압력, 선택형 연직 혼합을 반영합니다. 밀도 관계와 정수압은 대표 물리식으로 설명합니다. 개구부와 습윤 층의 겹침에 따라 층별 유량 및 열·염분을 전달합니다. 실유역 운영 정확도는 별도 검증합니다. 고정 표고 부분 셀, 보존형 수송, 선택형 플럭스 보정과 반복 선형계 풀이를 적용할 수 있습니다. 실제 해법 선택 및 장기 성능을 구분합니다.

Construct wet volumes and partial cells from measured section widths and fixed-elevation layers, with hydrostatic/Boussinesq density effects. Couple hydraulics with conservative heat/salt transport in sequential 1D-driven domains. Account for temperature/salinity density differences, baroclinic pressure and selectable vertical mixing; equations represent the physical framework. Transfer layer-wise flow, heat and salinity through wet openings; operational field accuracy requires separate validation. Fixed-elevation partial cells, conservative transport, selectable flux correction and iterative linear solves; distinguish actual solver choice and long-run performance.

적용 계산기법 / Implemented method: fixed-z / 부분 셀 / 밀도 효과 / 보존 수송 / fixed-z / partial cells / density effects / conservative transport

입력 / Inputs: 실측 횡단면·종단 위치·고정 표고층, 상류 유량·수위·수온, 하류 조위·염분 및 초기 상태. / Measured sections and fixed-elevation layers, upstream flow/stage/temperature, downstream tide/salinity, and initial states.

산출물 / Outputs: 종·연직 수위·유속·수온·염분·밀도, 성층 및 보존수지. / Longitudinal–vertical stage, velocity, temperature, salinity, density, stratification and conservation balances.

적용 조건 / Check: 최신 Core 소스에 통합되었으며 섬진강 순차 연계와 낙동강 하구 계산·재시작 시험을 수행했습니다. 관측 검보정, 장기 성능 및 최신 실행파일 배포는 별도입니다. / Integrated in the current Core source; bounded Seomjin sequential coupling and Nakdong estuary calculation/restart trials have been performed. Observation-based calibration, long-duration performance and distribution of the latest executable remain separate.

대표 관계식 / Representative relationship:

`d(VC)/dt = ΣF_in − ΣF_out + S_C`

V: 습윤 체적, C: 수송 상태량, F: 계면 수송, S: 외부 소스. / V: wet volume, C: transported state, F: interface transport, S: external source.

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

## 입력·실행·결과도구 / Input, execution & result tools

### 단일·병렬계산(OpenMP·MPI) / Serial & parallel execution (OpenMP/MPI)

**구현 · 성능 개선 / Implemented · performance refinement**

공유메모리 OpenMP와 프로세스 분할 MPI에서 상하류 의존성·경계 동기화·출력 집계를 고려합니다. 시간과 결과 재현성은 동일 조건으로 비교합니다.

Account for routing dependencies, interface synchronization and output aggregation under shared-memory OpenMP and distributed MPI. Compare timing/reproducibility under matched conditions.

적용 계산기법 / Implemented method: OpenMP / MPI / 영역 분할 / OpenMP / MPI / domain partition

입력 / Inputs: 유역 규모·흐름 연결, 실행파일 종류, CPU·메모리와 병렬 설정. / Domain size/connectivity, executable type, CPU/memory and parallel settings.

산출물 / Outputs: 계산시간·병렬 효율, 실행방식별 유량·저장·물수지 비교. / Timing, parallel efficiency and comparisons of flow, storage and balance between modes.

적용 조건 / Check: 동일 조건에서 계산시간과 물리량 재현성을 비교합니다. 짧은 시험 결과를 장기 모의 성능으로 환산하지 않습니다. / Compare runtime and physical-field reproducibility under matched conditions; do not extrapolate short tests to long-duration performance.

대표 관계식 / Representative relationship:

`Speedup = T₁/Tp;   Efficiency = T₁/(p Tp)`

T₁·Tp: 동일 작업의 경과시간, p: 병렬 작업자 수. 측정값이 있어야 계산할 수 있습니다. / T₁/Tp are elapsed times for the same workload and p is worker count; measurement is required.

[K-DRUM: MPI distributed rainfall–runoff (2011)](https://doi.org/10.1007/s12205-011-1194-9) · [OpenMP: specifications](https://www.openmp.org/specifications/)

### NetCDF 통합 결과 출력 / Integrated NetCDF output

**구현 완료 / Implemented**

격자·시간·변수·단위·결측값의 의미를 명시하고 계산 결과와 후처리의 좌표·시간 연결을 검사합니다.

Define grid, time, variables, units and missing values; check coordinate/time correspondence between engine output and postprocessing.

적용 계산기법 / Implemented method: NetCDF 데이터 구조·시간축 검사 / NetCDF data model and time-axis checks

입력 / Inputs: 계산된 격자·하천·범람 상태, 저장 변수·간격, 좌표·시간 기준. / Computed cell/river/flood states, selected variables/intervals and spatial/time reference.

산출물 / Outputs: 자기설명형 결과 파일, 시계열·공간분포와 분석도구 연결. / Self-describing result files for temporal/spatial analysis and viewer integration.

적용 조건 / Check: 파일 확장자만 보고 격자·시간이 같다고 가정하지 않고 차원·단위·결측값·최종 저장시각을 확인합니다. / Check dimensions, units, missing values and final timestamp rather than inferring alignment from the extension.

[Unidata: NetCDF data model](https://docs.unidata.ucar.edu/netcdf-c/current/netcdf_data_model.html)

### FloodViewer 결과 분석 / FloodViewer result analysis

**공개 준비 중 / Release candidate**

공간 분포·침수심·시계열 조회 및 계산 시각 연계를 통해 수평 수리 결과를 분석합니다. Viewer 표시와 실제 수치해석은 구분합니다.

Analyze horizontal hydraulic outputs through spatial fields, inundation depth and synchronized time-series views; visualization is not a solver.

적용 계산기법 / Implemented method: 공간·시간 결과 연결 / Spatial and temporal result linking

입력 / Inputs: 지원 결과파일, 공간좌표·시간축·변수, 관심지점·영역. / Supported results, coordinates, time axis, variables and selected points/areas.

산출물 / Outputs: 지도·시계열·최대값과 관심지점 변화 비교. / Maps, series, maxima and selected-location comparisons.

적용 조건 / Check: rc2.21 정본에 VWorld 관련 수정과 Windows 포터블 패키징이 반영되었습니다. 실제 위성·Hybrid 지도 수신, 사용자 PC 실행 및 전체 결과 호환성은 별도로 확인해야 합니다. / Canonical rc2.21 includes VWorld-related fixes and Windows portable packaging. Live satellite/hybrid delivery, user-PC execution and broad result compatibility require separate verification.

[Unidata: NetCDF data model](https://docs.unidata.ucar.edu/netcdf-c/current/netcdf_data_model.html)

### InputStudio 입력자료 작성·점검 / InputStudio input authoring & checks

**도구 개발 중 / Tool in development**

입력자료 탐색·편집·검사와 모의 실행·결과 연계를 지원하는 별도 도구입니다. 정식 배포 및 실제 통합시험 범위를 구분합니다.

Separate tool for input browsing, editing, validation, run launch and result linkage; distinguish official release and tested integration.

적용 계산기법 / Implemented method: 입력·검사·실행 작업흐름 / Input/validation/run workflow

입력 / Inputs: DEM·토지피복·토양·토심, 강우·기상, 하천·단면·구조물·경계. / Terrain, land cover, soil/depth, forcing, rivers, sections, structures and boundaries.

산출물 / Outputs: 입력 프로젝트, 검사 결과와 엔진용 입력자료. / Authored projects, diagnostics and engine-compatible inputs.

적용 조건 / Check: 새 K-DRUM Studio P11.10.11-dev는 공간정보 범례·실측단면–DEM 비교와 지도 캐시 보완의 후보 검사·Windows 빌드를 마쳤지만, Draft 상태로 정본에 병합되지 않았습니다. 기존 InputStudio와 정식 배포를 혼동하지 않습니다. / The new Studio P11.10.11-dev candidate passed scoped legend, surveyed-section/DEM comparison, map-cache and Windows build checks, but remains an unmerged draft. Distinguish it from the existing InputStudio and official releases.

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

### 1D 하천수리 결과 분석 Viewer / 1D river-hydraulics results viewer

**개발 완료 · 정식 배포 예정 / Complete · official distribution planned**

종단·횡단·시계열을 단면 식별자와 계산 시각으로 연결하여 1D 결과를 확인합니다. 지원되는 연직 결과 형식과 배포 범위는 별도로 확인합니다.

Link longitudinal, cross-section and time-series views by section identity and simulation time; verify supported vertical-output formats and distribution separately.

적용 계산기법 / Implemented method: 단면·시각 동기화 조회 / Section/time synchronized visualization

입력 / Inputs: 1D 하천망·단면 결과, 수위·유량 시계열, 관측자료와 표시 설정. / 1D network/section results, stage/flow series, observations and display settings.

산출물 / Outputs: 종·횡단면 수위, 지점별 수문곡선과 연동 비교. / Longitudinal/cross-section levels, site hydrographs and synchronized comparisons.

적용 조건 / Check: v3.5.2 정본에 공간지도·VWorld 및 Windows 포터블 배포 구성이 반영되었습니다. 개발 완료·정식 배포 예정이며 사용자 PC의 실제 데이터·배경지도 호환성은 별도로 확인합니다. / Canonical v3.5.2 includes spatial/VWorld and Windows portable-package work. Development is complete with official distribution planned; real-data and basemap compatibility on user machines remain to be checked.

[Unidata: NetCDF data model](https://docs.unidata.ucar.edu/netcdf-c/current/netcdf_data_model.html) · [USACE: 1D unsteady-flow hydrodynamics](https://www.hec.usace.army.mil/confluence/rasdocs/ras1dtechref/6.5/theoretical-basis-for-one-dimensional-and-two-dimensional-hydrodynamic-calculations/1d-unsteady-flow-hydrodynamics)
