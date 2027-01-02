# K-DRUM 기능·입력·계산·출력 / Capabilities, inputs, methods and outputs

**검토일 / Reviewed: 2026-11-30**

**2026-12-30 개발 현황 / Development update:** [Core 개발 정본 및 검증 범위 / Core baseline and validation scope](DEVELOPMENT_UPDATE_20261230.md).

1D 하천망 수리, 분기·합류, 2D 국부관성 범람과 양방향 1D–2D 연계는 **개발 완료** 기능입니다. Full SWE는 독립·선택형 경로의 격자·경계 조건에 맞춰 사용하는 **개발 완료·선택 적용** 기능입니다. 기능 개선이나 새로운 유역 검증이 계속된다는 이유로 완료된 기능을 개발 중으로 되돌리지 않습니다.

**1D river-network hydraulics, junctions, 2D local-inertial inundation and two-way 1D–2D exchange are development-complete.** Full SWE is complete for supported standalone/selectable configurations; latest 1D–Full SWE bilateral coupling remains a future extension. Continued refinement and basin-specific evaluation do not change implementation completion into an unfinished capability.

구현 완료, 유역별 적용·관측 검증, 공식 배포는 별개의 정보입니다. 개발 완료는 모든 유역의 무조건적 정확도 인증이나 모든 공식 배포본에 포함되었다는 뜻이 아닙니다. 공식 설치파일·이용조건은 [MyWater K-Series](https://www.water.or.kr/kor/board/index.do?bid=BD_00026&menuId=15_126_128&mode=list)에서 확인합니다.

Implementation completion, application/observation-based validation and official distribution are distinct. Consult MyWater for actual package versions and terms; do not infer universal accuracy or distribution from implementation alone.

홈페이지는 기능별 개요를 먼저 보이고, 이론·입력·관계식·산출물·적용조건은 세부 내용을 펼쳐 확인하도록 구성합니다. / The website keeps overviews compact and reveals theory, inputs, representative equations, outputs and checks in expandable details.

## 강우 입력·품질관리 / Rainfall input & quality checks

### 공간 강우 입력 / Spatial rainfall forcing

**확립된 기능 / Established**

관측·예측 강우를 모의 시간구간과 정렬하고 누적 깊이를 계산격자에 배분합니다. 입력 시각과 누적구간을 일치시켜 중복 또는 누락을 피합니다.

Align observed/forecast rainfall with simulation intervals and map accumulated depths to cells. Match timestamp and accumulation conventions to avoid omissions or duplication.

입력 / Inputs: 강우 시계열 또는 강우장, 관측 위치·좌표계, 계산격자, 시간 간격과 결측 표시. / Rainfall time series or fields, station positions and coordinate reference, model cells, timestamps and missing-data flags.

산출물 / Outputs: 격자별 강우 시계열, 유역·소유역별 평균 강우량과 누적 강우 체적 / Cell rainfall series, basin/subbasin rainfall and accumulated rainfall volume.

적용 조건 / Check: 시간대, 누적구간의 시작·종료 기준, mm와 mm/h, 원자료와 계산격자의 유효 영역을 맞춥니다. / Align time zone, accumulation-window convention, mm versus mm/h and the valid spatial footprint.

대표 관계식 / Representative relationship:

`Vₚ = Σᵢ (Pᵢ / 1000) Aᵢ`

Vₚ: 강우체적 [m³], Pᵢ: 구간 강우깊이 [mm], Aᵢ: 격자면적 [m²]. / Vₚ: rainfall volume [m³]; Pᵢ: interval rainfall depth [mm]; Aᵢ: cell area [m²].

[K-DRUM: radar rainfall and GIS-based runoff (2012)](https://doi.org/10.1016/j.jher.2011.05.005)

### 강우 공간배분 (IDW) / Rainfall mapping (IDW)

**구현 완료 / Implemented**

관측소 강우량은 역거리가중법(IDW)으로 격자에 배분합니다. 관측소와 격자의 거리가 가까울수록 큰 가중치를 부여하고, 관측소가 격자 계산 지점과 일치할 때는 해당 관측값을 사용합니다. 필요에 따라 표고 차이를 보정합니다. 레이더 강우와 같은 격자자료는 계산 격자에 맞춰 사용합니다.

The currently supported public station-mapping methods are IDW and elevation-corrected IDW. Normalize distance weights of valid stations and handle coincident station and grid locations separately. Gridded rainfall such as radar is spatially aligned.

입력 / Inputs: 유효 관측소 강우, 관측소와 격자의 거리, 거리 가중 설정. / Valid station rainfall, station-to-cell distances and distance-weight settings.

산출물 / Outputs: 관측소 강우량을 역거리가중법으로 보간한 격자별 강우 분포 / Cell rainfall and the spatial pattern of rainfall concentration.

적용 조건 / Check: 관측소가 드문 지역에서는 관측망 배치에 따라 결과가 달라집니다. 표고 보정 전후의 격자 강우량을 비교하세요. / Unsampled areas are sensitive to station layout. Evaluate elevation correction separately from distance weighting.

대표 관계식 / Representative relationship:

`P(x) = Σⱼ wⱼ Pⱼ / Σⱼ wⱼ,   wⱼ = dⱼ⁻ᵖ`

P: 동일 시간구간 강우깊이 [mm], d: 거리 [m], p: 거리 지수 [무차원]. 정규화한 가중치의 합은 1입니다. / P: rainfall depth for a common interval [mm]; d: distance [m]; p: dimensionless exponent. Normalized weights sum to one.

[K-DRUM: radar rainfall and GIS-based runoff (2012)](https://doi.org/10.1016/j.jher.2011.05.005)

### 강우 고도보정·품질점검 (QC) / Elevation correction & rainfall quality checks

**구현 완료 / Implemented**

인접 관측소의 강우와 표고를 거리 가중 선형회귀로 적합한 뒤 잔차를 IDW로 보간합니다. 유효 관측소 또는 표고 범위가 충분하지 않거나 회귀가 불안정하면 기본 IDW로 전환합니다.

Fit nearby rainfall and elevation using distance-weighted linear regression, then interpolate residuals using IDW. Revert to ordinary IDW when valid stations or elevation variation are insufficient, or the regression is ill-conditioned.

입력 / Inputs: 관측소·격자 표고, 원강우, 결측·이상값 규칙, 고도보정 설정. / Station/cell elevations, source rainfall, missing/outlier rules and elevation-adjustment settings.

산출물 / Outputs: 보정한 강우량과 결측·이상값 점검 결과 / Adjusted rainfall and input-quality information, including missing or suspect values.

적용 조건 / Check: 고도보정으로 결측이 자동 해소되지는 않습니다. 적용 유역의 관측 특성과 보정 전후 유역 총량을 함께 확인합니다. / Elevation adjustment does not repair missing data automatically. Check local observations and basin totals before and after adjustment.

대표 관계식 / Representative relationship:

`P(x) = max(0, a + b z(x) + Σwⱼrⱼ/Σwⱼ)`

P·a·r: 강우깊이 [mm], z: 표고 [m], b: 고도 회귀기울기 [mm/m], w: 거리 가중치. / P/a/r: rainfall depths [mm]; z: elevation [m]; b: regression slope [mm/m]; w: distance weight.

[K-DRUM: radar rainfall and GIS-based runoff (2012)](https://doi.org/10.1016/j.jher.2011.05.005)

### 강우자료 완전성 점검 / Rainfall data completeness check

**구현 완료 / Implemented**

기대 시간축을 기준으로 유효·결측·관측·예측 자료를 구분해 집계합니다. 결측은 정상적인 무강우와 동일시하지 않습니다.

Count valid, missing, observed and forecast records against the expected timeline; distinguish missing records from valid zero rainfall.

입력 / Inputs: 모의 시작·종료 시각, 자료 종류, 시계열 간격과 유효 여부. / Simulation start/end times, record type, cadence and validity.

산출물 / Outputs: 관측·예측 강우의 적용 기간과 자료가 누락된 시간대 / Coverage by data type, missing periods and completeness summaries.

적용 조건 / Check: 모의 종료시각 포함 여부와 중복시각 처리 기준을 통일해 집계합니다. / Use consistent end-time inclusion and duplicate-record conventions.

대표 관계식 / Representative relationship:

`C = Nvalid / Nexpected × 100%`

C: 자료 완전성 [%], Nvalid·Nexpected: 유효·기대 기록 수 [개]. 완전성이 높다고 강우값이 정확한 것은 아닙니다. / C: completeness [%]; Nvalid/Nexpected: valid/expected record counts. Completeness is not rainfall accuracy.

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

### 입력자료 사전점검·정합성 / Input precheck & consistency

**구현 완료 / Implemented**

격자 크기·좌표·식별자·시간 범위·필수 입력을 단계적으로 검사합니다. 파일 형식 검사를 통과해도 물리적 타당성은 따로 평가해야 합니다.

Check grid dimensions, coordinates, identifiers, time coverage and required inputs in stages; distinguish file validity from physical plausibility.

입력 / Inputs: 격자·하천망·단면·경계·구조물, 제어자료, 강우·기상 시계열. / Grid, river network, cross sections, boundaries, structures, controls and forcing series.

산출물 / Outputs: 입력자료 간 연결 상태와 실행 전에 확인할 오류·경고 목록 / Actionable errors/warnings, linkage checks and run readiness.

적용 조건 / Check: 경고를 무시하거나 누락된 지형을 임의로 채우지 말고, 원자료를 확인한 뒤 다시 점검하세요. / Resolve warnings using source evidence rather than inventing missing geometry, then repeat the checks.

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

## 유역 수문·연속모의 / Watershed hydrology & state

### Green-Ampt 침투 / Green–Ampt infiltration

**확립된 기능 / Established**

습윤전선의 흡인과 포화투수계수를 이용해 침투능을 구하고, 공급 가능한 물과 토양 저장여유를 고려해 실제 침투를 제한합니다. 호우사상 단위의 선택 계산 경로는 기존 경로와 구분됩니다.

Compute infiltration capacity from wetting-front suction and saturated conductivity; limit actual infiltration by available water and soil storage. Event-based and legacy options follow separate calculation paths.

입력 / Inputs: 투수계수, 습윤전선 흡인수두, 초기·포화 함수율, 강우와 지표 가용수. / Hydraulic conductivity, wetting-front suction, initial/saturated water content, rainfall and available surface water.

산출물 / Outputs: 시간별 침투량과 누적 침투량, 토양 저류량 변화와 초과강우량 / Interval/cumulative infiltration, surface excess and soil-storage change.

적용 조건 / Check: 투수계수와 시간간격의 단위를 통일합니다. 포화·불포화 조건 및 불투수면 설정을 함께 확인합니다. / Keep conductivity and timestep units consistent and review saturation and impervious-area settings.

대표 관계식 / Representative relationship:

`f_c = Kₛ [1 + ψf (θₛ − θᵢ) / F]`

f_c·Kₛ: 침투능·포화투수계수 [m/s], ψf·F: 흡인수두·누적 침투깊이 [m], θ: 체적 함수율 [m³/m³]. / f_c/Kₛ: capacity/conductivity [m/s]; ψf/F: suction head/cumulative infiltration [m]; θ: volumetric water content [m³/m³].

[USACE HEC-HMS: Green and Ampt loss model](https://www.hec.usace.army.mil/confluence/hmsdocs/hmstrm/canopy-surface-infiltration-and-runoff-volume/infiltration/green-and-ampt-loss-model) · [K-DRUM: radar rainfall and GIS-based runoff (2012)](https://doi.org/10.1016/j.jher.2011.05.005)

### 지표·지표하 유출 / Surface & subsurface runoff

**확립된 기능 / Established**

A/B/C/D층의 저장량과 층간 전달을 연결합니다. B/C층은 저장 상태에 따른 전달과 용량 초과량을 처리하고, 사면의 포화·지표 흐름은 비선형 유량 관계로 계산합니다. 수관 차단과 지연 배수, 지표 요지저류와 투수·불투수 분리도 설정에 따라 반영합니다. 세부 활성 조건은 적용 설정에 따릅니다.

Connect A/B/C/D-layer storage and transfers. B/C layers account for storage-dependent transfer and capacity overflow; hillslope saturated and surface flows use nonlinear discharge relations.

입력 / Inputs: 침투·강우·융설수, A/B/C/D층 상태, 토양·토심·경사 및 유출 연결. / Infiltration, rainfall/melt, A/B/C/D states, soil properties/depth, slope and drainage connectivity.

산출물 / Outputs: 지표·지표하 유출량, 토양층별 저장량과 하천 유입량 / Surface/subsurface runoff, layer storage and contributions routed to rivers.

적용 조건 / Check: 층 사이 이동은 내부 교환이므로 유역 전체 유출에 중복 합산하지 않습니다. / Interlayer exchange is internal and must not be counted again as basin outflow.

대표 관계식 / Representative relationship:

`ΔSₖ = Iₖ − Oₖ − ETₖ`

Sₖ·Iₖ·Oₖ·ETₖ: 한 단계의 저장·유입·유출·증발산 깊이 [m]. 단위시간당 값은 먼저 시간 적분합니다. / Sₖ/Iₖ/Oₖ/ETₖ: storage/input/output/ET depths per step [m]. Integrate rates over the step first.

[K-DRUM: radar rainfall and GIS-based runoff (2012)](https://doi.org/10.1016/j.jher.2011.05.005)

### 연속·장기모의 / Continuous / long-term simulation

**확립된 기능 / Established**

매 시간구간의 강우·융설·증발산·유출·저장을 이어 계산합니다. 준비운전, 상태 저장, 연속모의의 역할을 구분합니다.

Advance rainfall, melt, ET, runoff and storage through consecutive intervals; distinguish initialization, checkpointing and continuous simulation.

입력 / Inputs: 연속 강우·기상 자료, 초기 저장, 토양·식생 조건, 모의기간. / Continuous rainfall/meteorology, initial storage, soil/vegetation properties and simulation period.

산출물 / Outputs: 장기 유량 시계열, 기간별 물수지와 저장량 변화 / Long-term flow/state series, period balances and storage changes.

적용 조건 / Check: 여러 해의 증발산·물수지를 비교할 때 분석기간, 자료 결측, 초기·최종 저장을 통일합니다. / Compare multi-year evapotranspiration and balance using aligned periods, gap handling and storage endpoints.

대표 관계식 / Representative relationship:

`S(t + Δt) = S(t) + IΔt − OΔt`

S: 저장깊이 [m], I·O: 유입·유출률 [m/s], t·Δt: 시간·간격 [s]. / S: storage depth [m]; I/O: input/output rates [m/s]; t/Δt: time/step [s].

[K-DRUM: long-term snowmelt application (2013)](https://doi.org/10.12652/Ksce.2013.33.6.2237)

### 증발산·토양수분 / Evapotranspiration & soil water

**확립된 기능 / Established**

기상 입력을 공간배분하고 기온 등의 고도 차이를 보정한 뒤 FAO-56 Penman–Monteith 계산 경로를 사용합니다. 시간·일 단위 계산과 실제 증발산의 가용수량 제한을 구분합니다.

Map meteorological inputs, account for elevation effects on temperature and use the FAO-56 Penman–Monteith calculation path. Distinguish hourly/daily demand from water-limited actual ET.

입력 / Inputs: 기상자료, 토지피복·계절별 LAI, 뿌리 깊이와 층별 수분상태. / Meteorology, land cover/seasonal LAI, root depth and layer water availability.

산출물 / Outputs: 실제 증발산량과 토양층별 수분 변화 / Actual ET, layer depletion and continuous soil-water states.

적용 조건 / Check: 기상조건으로 구한 증발산 요구량과 토양수분에 의한 실제 제한을 구분합니다. 물이 없는 층에서 증발산을 무제한 차감하지 않는지 물수지로 확인합니다. / Distinguish the demand calculation from moisture limitation and check that extraction is consistent with layer water availability.

대표 관계식 / Representative relationship:

`ET₀ = [0.408 Δ(Rₙ−G) + γ Cₙ u₂(eₛ−eₐ)/(T+273)] / [Δ+γ(1+C_d u₂)]`

ET₀: 기준 증발산 [mm/계산기간], Rₙ·G: 순복사·토양열 [MJ/m²/계산기간], T [°C], u₂ [m/s], eₛ·eₐ [kPa], Δ·γ [kPa/°C]. Cₙ·C_d와 복사 단위는 시간별·일별 경로에 맞춥니다. / ET₀: reference ET [mm/period]; Rₙ/G: radiation/soil heat [MJ/m²/period]; T [°C]; u₂ [m/s]; eₛ/eₐ [kPa]; Δ/γ [kPa/°C]. Cₙ/C_d and radiation units depend on hourly/daily mode.

[FAO-56: evaporative demand and crop evapotranspiration](https://www.fao.org/4/x0490e/x0490e06.htm) · [K-DRUM: long-term snowmelt application (2013)](https://doi.org/10.12652/Ksce.2013.33.6.2237)

### 적설·융설 / Snow accumulation & melt

**확립된 기능 / Established**

현재 경로는 기온 지수계수의 계절 및 시간구간 보정과 비(액체 강수)에 의한 경험적 융설 증가를 적용합니다. 풍속을 직접 곱하지 않으며 적설수량으로 융설을 제한합니다.

The current path adjusts the temperature-index coefficient by season and calculation interval and applies an empirical rain-on-snow enhancement. Wind speed is not multiplied directly; melt is limited by available SWE.

입력 / Inputs: 기온·표고·강우, 경사·D8 방향, 시간대와 적설수량. / Temperature/elevation, rainfall, slope/D8 direction, time of day and snow-water equivalent.

산출물 / Outputs: 눈에 저장된 물의 양과 녹아서 유출에 기여한 양 / Snow-water equivalent, meltwater supply and seasonal runoff contribution.

적용 조건 / Check: 적설수량(mm 물깊이)과 적설심(cm 눈깊이)을 혼동하지 않습니다. 융설량은 가용 적설 저장을 넘을 수 없습니다. / Distinguish water-equivalent depth from physical snow depth; melt cannot exceed available snow storage.

대표 관계식 / Representative relationship:

`M = min(SWE, max(0, (D_eff + c_r P_liquid)(T−T_m)))`

M·SWE·P_liquid: 단계별 융설·적설수량·액체강수 깊이 [mm], T·T_m [°C]. D_eff·c_r는 해당 계산기간의 단위에 맞춘 계수입니다. / M/SWE/P_liquid: melt, snow-water and liquid-rain depths per step [mm]; T/T_m [°C]. D_eff/c_r must match the calculation interval.

[K-DRUM: long-term snowmelt application (2013)](https://doi.org/10.12652/Ksce.2013.33.6.2237)

### 토양온도·하천수온 연계 모의 / Coupled soil & river temperature

**구현 완료 · 정식 배포 예정 / Implemented · official distribution planned**

토양의 열전도와 수리계산의 물 이동량에 따른 현열수송을 구분해 계산합니다. 토양층의 수분 상태에 따른 열물성을 사용하고, 적설층과 토양층의 열저항을 연결해 대기–토양 경계의 열전달을 계산합니다. 하천에서는 운동파·국부관성파·동역학파 계산에서 확정된 물 이동량으로 현열 저장량과 유입·유출을 연결합니다. 대기와의 선형 열교환을 포함하며, 완전한 복사·잠열 수지와는 구분됩니다. 선택한 1D 결과는 2DV 경계로 전달할 수 있습니다.

Soil heat conduction is solved separately from heat transport with accepted river water volumes. The calculation accounts for meteorology, moisture, snow and atmospheric exchange; selected 1D results can drive 2DV boundaries. Moisture-dependent thermal properties and combined snow/soil thermal resistances determine atmospheric–soil heat transfer. Accepted water transfers from kinematic, local-inertial and dynamic-wave routes link sensible-heat inventories to inflows/outflows. Linear atmospheric exchange is distinct from a complete radiative/latent heat budget.

입력 / Inputs: 기온 등 기상자료, A/B/C/D층의 두께·수분·적설 상태, 수리계산에서 확정된 하천 저장량·유량과 유입수 온도. 선택적으로 초기 온도 생성용 기상을 사용합니다. / Meteorological forcing including air temperature; A/B/C/D thickness, moisture and snow states; accepted hydraulic storage/fluxes and inflow temperatures. Optional meteorology supports thermal initialization.

산출물 / Outputs: A·B·C·D층의 토양온도와 1차원 하천 수온의 시공간 분포, 재사용할 수 있는 초기 온도 자료 / Spatial and temporal NetCDF fields for A/B/C/D soil temperatures and 1D river temperature, plus generated and reusable thermal initial states.

적용 조건 / Check: 연계 시험 중 물수지 경고가 발생한 사례가 있습니다. 먼저 물수지와 초기 온도 조건을 점검한 뒤, 계산한 수온을 동일 지점과 시각의 관측값과 비교하세요. / One coupled test raised a water-balance warning, so check these warnings and the initial temperatures before interpreting results. Temperature accuracy requires comparison with observations.

대표 관계식 / Representative relationship:

`Cᵥ ∂T/∂t = ∂(kₜ ∂T/∂z)/∂z + Sₜ`

Cᵥ: 체적 열용량 [J/(m³·K)], kₜ: 열전도율 [W/(m·K)], T [°C], z [m], t [s], Sₜ [W/m³]. 비동결 현열 모형의 대표 물리식이며 실제 층별 저장·저항 풀이와는 다릅니다. / Cᵥ: volumetric heat capacity [J/(m³·K)]; kₜ: conductivity [W/(m·K)]; T [°C]; z [m]; t [s]; Sₜ [W/m³]. Representative non-freezing sensible-heat physics; distinguish actual layer storage/resistance solves.

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

### 워밍업·초기상태 안정화 / Warm-up & initial-state stabilization

**구현 완료 / Implemented**

목표 초기유량과 모의 유량의 차이를 이용하여 초기 저장상태를 조정합니다. 반복 횟수 및 종료조건 충족 여부를 함께 확인합니다.

Adjust initial storage using target versus simulated discharge; check iteration limits and convergence conditions.

입력 / Inputs: 초기 저장·유량, 목표지점 유량, 반복·종료 조건. / Initial storage/flow, target-site flow and iteration/stopping conditions.

산출물 / Outputs: 본 모의에 사용할 토양·유출·적설의 초기 상태와 목표 초기유량 대비 차이 / Prepare the soil, runoff and snow states before the simulation. If a target initial discharge is specified, also check the difference between simulated and target discharge.

적용 조건 / Check: 목표유량, 관측 시점과 모의 시작시각의 의미를 맞추고, 준비기간 결과를 분석기간 통계와 구분합니다. / Align target-flow timing with initialization and separate warm-up outputs from analysis-period statistics.

대표 관계식 / Representative relationship:

`eQ = Qinitial − Qtarget`

eQ·Qinitial·Qtarget: 초기유량 오차·모의유량·목표유량 [m³/s]. / eQ/Qinitial/Qtarget: initial-flow error, simulated flow and target [m³/s].

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

### 상태 저장·재시작 (HotStart) / State save & restart (HotStart)

**구현 완료 / Implemented**

저장 시각·격자·하천망·해법·상태 형식의 호환성을 확인하고 지원되는 수문·수리·열·염분 상태를 복원합니다.

Check time, grid, network, solver and state-format compatibility before restoring supported hydrologic, hydraulic and thermohaline states.

입력 / Inputs: 상태 파일, 격자·하천·시간 정보, 모형·상태 형식의 호환성. / Saved state, grid/network/time identity and model/state-format compatibility.

산출물 / Outputs: 복원한 모의 상태와 연속 실행 결과의 비교 / Restored states and resumed results that can be compared with an uninterrupted run.

적용 조건 / Check: 연속 실행과 재시작 결과를 비교할 때는 저장 형식과 초기 상태, 재개 시각을 맞춰야 합니다. 계산 방식과 유역이 달라지면 다시 점검합니다. / Match the saved-state format, initial conditions and restart time when comparing continuous and resumed runs. Repeat the check for each basin and execution mode.

대표 관계식 / Representative relationship:

`Xrestart(t₀) = Xsaved(t₀)`

X: 저장된 상태 벡터(항목별 단위), t₀: 재시작 시각. 방정식 풀이가 아니라, 저장한 상태와 복원한 상태가 같아야 한다는 조건입니다. / X: saved state vector (units per variable); t₀: restart time. A state-identity condition, not a numerical solver.

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

### D층 지하수 저장·장기유출 / D-layer groundwater storage & long-term runoff

**구현 완료 / Implemented**

D층에서 C층으로 돌아오는 양은 유효 복귀계수(k_eff), 유출에 기여할 수 있는 저장량과 저장 비율로 구합니다. 각 계산 단계에서 복귀량의 상한을 적용합니다. 하류 격자의 D층으로 이동한 물과 모의 영역 밖으로 빠져나간 심부 손실량은 따로 계산합니다.

Compute return using effective rate k_eff, active storage and storage ratio, then limit per-step return. Distinguish optional deep loss.

입력 / Inputs: D층 저장, 상부층 유입, 지연 복귀·심부손실 설정, 하류 수위 조건. / D-layer storage, inflow from upper layers, delayed-return/deep-loss settings and downstream-stage conditions.

산출물 / Outputs: D층 저장량 변화, C층을 거쳐 하천으로 유출되는 양과 선택한 조건에 따른 심부 손실량 / Deep-storage change, delayed return/baseflow contribution and deep loss.

적용 조건 / Check: 강우가 그친 뒤 관측유량과 모의유량이 감소하는 속도를 비교합니다. D층 계수를 조정할 때는 장기 물수지도 함께 확인합니다. / The D layer itself is not new. Assess basin-specific response using recession curves and long-term balance.

대표 관계식 / Representative relationship:

`q_r = k_eff S_active (S_D/S_max)^m`

q_r [m/s], k_eff [1/s], S_active·S_D·S_max [m], m [무차원]. 시간당 계수를 사용할 때 초 단위로 환산합니다. / q_r [m/s]; k_eff [1/s]; S_active/S_D/S_max [m]; m dimensionless. Convert hourly coefficients to seconds.

[K-DRUM: long-term snowmelt application (2013)](https://doi.org/10.12652/Ksce.2013.33.6.2237)

## 유출전달·하천지형 / Routing & river terrain

### 사면·하도 경사 개별 적용 / Separate hillslope & channel slopes

**구현 완료 / Implemented**

격자 지표경사와 하도 종단경사를 구분해 각각의 유출 추적에 사용합니다.

Use separate terrain and channel-bed slopes in the corresponding routing calculations.

입력 / Inputs: 사면 경사, 하도 종단경사, 흐름방향과 하도 길이. / Hillslope gradient, longitudinal channel slope, flow direction and reach length.

산출물 / Outputs: 사면과 하도에 서로 다른 경사를 적용했을 때의 유출·전달 특성 / Domain-specific slopes and corresponding routing responses.

적용 조건 / Check: 경사를 표고차÷거리의 무차원 값으로 입력했는지, 각도나 백분율로 입력했는지 확인합니다. / Check whether slope was entered as a dimensionless drop/distance ratio or as degrees or percent.

대표 관계식 / Representative relationship:

`S = Δz / L`

S: 경사 [m/m], Δz: 표고차 [m], L: 경로 길이 [m]. / S: slope [m/m]; Δz: elevation difference [m]; L: path length [m].

[USACE HEC-HMS: Kinematic-wave channel routing](https://www.hec.usace.army.mil/confluence/hmsdocs/hmstrm/channel-flow/kinematic-wave-channel-routing-model)

### 사면 운동파 추적 / Hillslope kinematic routing

**확립된 기능 / Established**

단위폭 유량 q와 유효 공급률 r로 저장 깊이 h의 보존 잔차를 구성합니다. 비음수 깊이와 구간 제한을 적용해 반복 풀이합니다.

Form a storage-depth residual from unit-width flow q and supply rate r. Iterate with nonnegative depth and bracket safeguards.

입력 / Inputs: 사면 유출, 격자 연결, 경사·길이·조도와 저장상태. / Generated runoff, connectivity, slope, length, roughness and storage.

산출물 / Outputs: 사면 격자의 저류량과 유출량, 하천으로 들어가는 측방유입량 / Cell hillslope outflow/storage and lateral river contributions.

적용 조건 / Check: 침투 계산으로 결정되는 유출 발생과 운동파에 의한 전달을 구분합니다. 완경사로 배수위 영향을 받는 구간은 수리해석이 필요한지 검토합니다. / Separate runoff generation from routing and assess whether backwater-affected areas require a hydraulic solver.

대표 관계식 / Representative relationship:

`hⁿ⁺¹ − hⁿ + Δt/Δx [q(hⁿ⁺¹) − q_up] − Δt r = 0`

h [m], q·q_up: 단위폭 유량 [m²/s], r: 공급률 [m/s], Δx [m], Δt [s]. / h [m]; q/q_up: unit-width discharge [m²/s]; r: supply rate [m/s]; Δx [m]; Δt [s].

[USACE HEC-HMS: Kinematic-wave channel routing](https://www.hec.usace.army.mil/confluence/hmsdocs/hmstrm/channel-flow/kinematic-wave-channel-routing-model) · [K-DRUM: radar rainfall and GIS-based runoff (2012)](https://doi.org/10.1016/j.jher.2011.05.005)

### 하도 운동파 추적 / Channel kinematic routing

**확립된 기능 / Established**

하도 운동파는 중력·마찰 균형에 기반한 유량–단면 관계와 연속식을 결합합니다. 하천망 방향을 따라 상류·측방 유입을 전달합니다.

Channel kinematic-wave routing couples continuity to a gravity/friction discharge–area relation and routes upstream/lateral inputs along the network.

입력 / Inputs: 상류 유량·측방유입, 하도 폭·길이·경사·조도, 흐름방향. / Upstream/lateral inflows, channel width, length, slope, roughness and routing direction.

산출물 / Outputs: 하도 구간별 유량과 저류량, 소유역·전체 유역 출구의 유량수문곡선 / Channel flow/storage and outlet or subbasin hydrographs.

적용 조건 / Check: 하류 수위가 상류 흐름에 영향을 주는 배수위 영향 구간에서는 유량이 같아도 수위가 달라질 수 있습니다. 이 구간의 수위를 해석할 때는 하류 경계조건을 반영할 수 있는지 확인합니다. / Do not use a single kinematic rating to explain backwater reaches where the same discharge can occur at different stages.

대표 관계식 / Representative relationship:

`Q = (1/n) A R^(2/3) S₀^(1/2)`

Q [m³/s], A [m²], R: 경심 [m], n: Manning 조도 [s/m^(1/3)], S₀ [m/m]. / Q [m³/s]; A [m²]; R: hydraulic radius [m]; n: Manning roughness [s/m^(1/3)]; S₀ [m/m].

[USACE HEC-HMS: Kinematic-wave channel routing](https://www.hec.usace.army.mil/confluence/hmsdocs/hmstrm/channel-flow/kinematic-wave-channel-routing-model) · [K-DRUM: radar rainfall and GIS-based runoff (2012)](https://doi.org/10.1016/j.jher.2011.05.005)

### 하천 침투·심부저장 연계 / River infiltration to deeper storage

**구현 완료 / Implemented**

하천에서 침투한 물 중 모의 영역 안에 저장된 양은 하천의 유출과 지하수층의 유입에 각각 반영합니다. 침투량은 하천에서 공급할 수 있는 양과 하상의 침투능, 지하수층의 남은 저장 공간을 넘지 않도록 제한합니다.

Limit exchange by river-water availability, infiltration capacity and deep-storage capacity, accounting for internal transfer in the water balance.

입력 / Inputs: 하천 수량·하상 침투특성, D층 상태와 저장여유, 시간간격. / River water, bed infiltration properties, D-layer storage capacity and timestep.

산출물 / Outputs: 하천에서 지하로 침투한 양과 D층 저장량 변화, 교환 과정의 물수지 / River infiltration, D-layer storage gain and transfer balance.

적용 조건 / Check: 모의영역에 남아 있는 물과 영역 밖 손실을 구분하고, 내부 이동을 유역 전체 손실에 다시 더하지 않습니다. / Separate retained internal transfer from loss outside the domain to avoid double counting.

대표 관계식 / Representative relationship:

`Vexchange ≤ min(Vriver, Vinfiltration, Vcapacity)`

각 V: 동일 단계의 교환·하천 가용량·침투 가능량·저장여유 [m³]. / V terms: exchange, river water available, infiltration capacity and remaining storage for one step [m³].

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

### 수리해석 지형·하상 보완(ChannelBed) / Hydraulic terrain & channel-bed representation (ChannelBed)

**구현 · 조건부 적용 / Implemented · conditional use**

실측 단면과 종단 하상고, 주변 DEM을 정합시키는 지형 보완입니다. 관측되지 않은 하상 형상까지 실제대로 재현하지는 않습니다.

Reconcile measured sections, longitudinal bed elevations and surrounding DEM; do not treat inferred bathymetry as observation.

입력 / Inputs: DEM, 하천 중심선, 실측·설계 횡단면, 하상고·좌우안 위치·표고 기준. / DEM, centerline, measured/design sections, bed elevations, bank positions and vertical datum.

산출물 / Outputs: 하상 지형을 보완한 수리 해석용 지형자료와 단면·수치표고모형의 정합성 점검 결과 / Supplemented hydraulic terrain and cross-section/DEM consistency information.

적용 조건 / Check: 수위·단면·DEM의 수직기준을 맞추고 실제 측량자료와 보완·가정 구간을 구분해 기록합니다. / Align vertical datums and distinguish measured from supplemented or assumed geometry.

대표 관계식 / Representative relationship:

`η = zbed + h`

η: 수위, zbed: 하상고, h: 수심 [모두 m]. 수위와 하상고의 수직기준을 맞춥니다. / η: stage; zbed: bed elevation; h: depth [all m]. Match stage and bed vertical datums.

[USACE: 1D unsteady-flow hydrodynamics](https://www.hec.usace.army.mil/confluence/rasdocs/ras1dtechref/6.5/theoretical-basis-for-one-dimensional-and-two-dimensional-hydrodynamic-calculations/1d-unsteady-flow-hydrodynamics)

## 물수지·보정·결과검증 / Water balance, calibration & result checks

### 유역 물수지 분석 / Basin water-balance analysis

**구현 완료 / Implemented**

강우·외부유입·출구유출·외부손실과 최종 저장 변화로 유역 잔차를 계산하고 내부 교환의 중복 계상을 방지합니다.

Calculate basin residual from external fluxes and storage change; prevent double counting internal exchange.

입력 / Inputs: 강우·외부유입·출구유출·증발산·심부손실, 초기·최종 저장. / Rainfall, external inflow, outlet flow, ET, deep loss and initial/final storage.

산출물 / Outputs: 유입량·유출량·증발산량과 저장량 변화, 물수지 잔차와 상대오차 / Balance terms in volume/equivalent depth, residuals, relative error and internal-transfer interpretation.

적용 조건 / Check: 유량은 기간에 걸쳐 적분하고, 수심은 해당 면적을 곱해 체적으로 환산합니다. 상대오차를 비교할 때는 분모와 저장량에 포함된 영역이 같은지 확인합니다. / Integrate flow over time and multiply depth by area; check the relative-error denominator and hydrologic/hydraulic storage domain.

대표 관계식 / Representative relationship:

`εV = Vin − Vout − Vloss − (Sfinal − Sinitial)`

εV·V·S: 같은 영역·기간의 잔차·누적 체적·저장량 [m³]. / εV/V/S: residual, cumulative volume and storage for one domain/period [m³].

[Hodges (2019): conservative finite-volume Saint-Venant forms](https://hess.copernicus.org/articles/23/1281/2019/)

### 1D-2D 교환 물수지 / 1D–2D exchange water balance

**개발 완료 / Development complete**

동일 경계에서 수락한 교환 체적을 반대 부호로 기록하고 시험 교환과 최종 반영을 분리합니다.

Record accepted interface volumes with opposite signs and distinguish trial exchange from committed exchange.

입력 / Inputs: 확정된 계산구간의 교환유량·체적, 하천·범람원 저장, 교환 연결정보. / Accepted-interval exchange fluxes/volumes, domain storage and interface mapping.

산출물 / Outputs: 누적 월류량과 복귀량, 순교환량과 두 영역의 물수지 오차 / Cumulative volumes in each direction, net exchange and inter-domain transfer residual.

적용 조건 / Check: 같은 기간의 교환량을 같은 체적 단위로 비교하고, 한쪽의 유출이 다른 쪽의 유입으로 기록됐는지 확인합니다. 수위 재현성은 관측 수위와 별도로 비교합니다. / Match interval, sign and units; stage errors and exchange-balance errors are different quantities.

대표 관계식 / Representative relationship:

`ΔV₁D = −Vex,   ΔV₂D = +Vex;   ΔV₁D + ΔV₂D = 0`

1D→2D를 Vex>0으로 정의한 교환 보존식. 복귀 시 부호가 바뀝니다. / Positive Vex denotes 1D→2D; the signs reverse for return flow.

[Hodges (2019): conservative finite-volume Saint-Venant forms](https://hess.copernicus.org/articles/23/1281/2019/) · [Bates, Horritt & Fewtrell (2010): local-inertial formulation](https://doi.org/10.1016/j.jhydrol.2010.03.027)

### 통합 실행 결과요약 / Unified run summary

**구현 완료 / Implemented**

입력 검사·초기화·본계산·출력의 단계별 상태와 경과시간·경고를 집계하고 완료 여부를 판정합니다.

Aggregate status, elapsed time and warnings for input checks, initialization, computation and output; determine completion.

입력 / Inputs: 실행 모드·버전, 모의기간, 자료점검·초기화·계산·출력 상태. / Run mode/version, period, input checks, initialization, solver and output status.

산출물 / Outputs: 계산 완료 여부, 입력 경고, 결과 저장 상태, 물수지 오차와 실행시간 / Run summaries combining balance, input quality, output state and timing.

적용 조건 / Check: 실행 전체의 소요시간은 시작부터 종료까지 걸린 시간입니다. 계산 모듈별 누적시간에는 반복 계산과 실패 후 재시도에 쓴 시간도 포함될 수 있습니다. / Do not equate end-to-end elapsed time with cumulative solver timings that may include repeated or rejected trials.

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

### 소유역 결과요약 / Subbasin result summary

**구현 완료 / Implemented**

소유역별 면적가중 집계와 하천망 누적 출구유량을 구분합니다.

Distinguish area-weighted local basin statistics from cumulative network outlet discharge.

입력 / Inputs: 소유역 구분·연결, 평가 지점, 강우·유출·저장 등 집계 결과. / Subbasin delineation/connectivity, target sites and rainfall/runoff/storage outputs.

산출물 / Outputs: 소유역별 강우량·유출량과 평가 지점 유량에 대한 상류 유역의 기여 / Subbasin summaries, target-site hydrographs and contribution comparisons.

적용 조건 / Check: 관측소의 집수면적과 집계한 소유역 범위를 맞추고, 상류 누적량을 국소 발생량과 중복 합산하지 않습니다. / Match gauge drainage area with the aggregation domain and avoid double counting upstream totals as local contributions.

대표 관계식 / Representative relationship:

`P̄basin = Σᵢ Aᵢ Pᵢ / Σᵢ Aᵢ`

P̄basin·Pᵢ: 같은 기간의 강우깊이 [mm], Aᵢ [m²]. / P̄basin/Pᵢ: rainfall depths for the same interval [mm]; Aᵢ [m²].

[K-DRUM: radar rainfall and GIS-based runoff (2012)](https://doi.org/10.1016/j.jher.2011.05.005)

### 목표지점 매개변수 보정·최적화 / Target-point parameter calibration & optimization

**구현 · 조건부 적용 / Implemented · conditional use**

후보 매개변수 조합을 모의하고 관측 유량과 비교합니다. NSE 등 평가 지표는 목적에 따라 구분하며 보정기간과 검증기간을 분리합니다.

Simulate candidate parameter sets and compare with observations. Use metrics such as NSE according to purpose; separate calibration and verification periods.

입력 / Inputs: 관측 유량·수위, 평가기간, 조정 매개변수 범위·조합, 목적지표. / Observed flow/stage, evaluation period, parameter ranges/combinations and objectives.

산출물 / Outputs: 매개변수 조합별 성능, 선정된 매개변수와 관측값·계산값의 비교 / Candidate performance, selected parameters and observation/simulation comparisons.

적용 조건 / Check: 단일 지표의 최대값만으로 첨두·도달시간·갈수량이 모두 개선됐다고 판단하지 않습니다. / A better single score does not imply improvement of peak, timing and low flow simultaneously.

대표 관계식 / Representative relationship:

`NSE = 1 − Σ(Qsim − Qobs)² / Σ(Qobs − Q̄obs)²`

Qsim·Qobs·Q̄obs [m³/s], NSE [무차원]. 관측 분산이 0인 구간에서는 정의되지 않습니다. / Qsim/Qobs/Q̄obs [m³/s]; NSE dimensionless. Undefined when observed variance is zero.

[Nash & Sutcliffe (1970): river-flow forecasting and model evaluation](https://www.sciencedirect.com/science/article/pii/0022169470902556)

### 소유역·목표지점 평가 및 보정 / Subbasin & target-site evaluation and calibration

**구현 · 조건부 적용 / Implemented · conditional use**

소유역·목표지점별 관측과 모의 반응을 비교해 후보 매개변수의 적용 영역과 연결 영향을 평가합니다.

Compare observed and simulated responses at subbasins/targets, accounting for parameter regions and network dependencies.

입력 / Inputs: 소유역·목표지점 연결, 관측자료, 후보 매개변수와 지역별 결과. / Subbasin/target-site mapping, observations, parameter candidates and spatial diagnostics.

산출물 / Outputs: 지점별 보정 전후의 유량수문곡선과 매개변수 범위별 적합도 / Site-wise performance, spatial response before/after calibration and parameter application scope.

적용 조건 / Check: 보정할 소유역이 평가 지점의 상류에 있는지 먼저 확인합니다. 한 지점에서 선정한 매개변수를 다른 지점에 적용할 때는 그 지점의 관측유량으로 다시 평가합니다. / Subbasin reporting, selected-site calibration and simultaneous all-site optimization are different capabilities.

대표 관계식 / Representative relationship:

`RMSE = √[Σ(Qsim−Qobs)²/N]`

Qsim·Qobs·RMSE [m³/s], N: 유효 비교 쌍 수. / Qsim/Qobs/RMSE [m³/s]; N: number of valid paired observations.

[Nash & Sutcliffe (1970): river-flow forecasting and model evaluation](https://www.sciencedirect.com/science/article/pii/0022169470902556)

### 출력 파일 무결성·생성상태 점검 / Output-file integrity & completion checks

**구현 완료 / Implemented**

필수 변수·차원·시간 범위·유효값·완료 상태를 확인합니다. 파일 생성 여부만으로 정상 완료를 판정하지 않습니다.

Check required variables, dimensions, time coverage, valid values and completion state; file existence alone is insufficient.

입력 / Inputs: 출력 파일·메타데이터, 요구 변수, 마지막 저장시각과 종료상태. / Output files/metadata, required variables, last stored timestamp and completion state.

산출물 / Outputs: 결과 파일별 마지막 기록 시각, 누락 항목과 분석 가능한 기간 / Output readiness, missing/incomplete records and the available analysis period.

적용 조건 / Check: 마지막 기록시각, 단위·좌표·시간 기준, 비정상 값과 정상 마감 여부를 함께 확인합니다. / Inspect final timestamp, units, spatial/time reference, invalid values and finalization together.

[Unidata: NetCDF data model](https://docs.unidata.ucar.edu/netcdf-c/current/netcdf_data_model.html)

## 1D 하천수리·구조물·댐 / 1D river hydraulics, structures & dams

### 1D 하천망 수리 해석 / 1D river-network hydraulics

**개발 완료 / Development complete**

실측 단면에서 수리량을 구하고, 동역학파는 이류 운동량까지 포함한 유한체적 공간해법과 HLLE 계열 플럭스를 사용합니다. 선택형 음해 시간적분과 비선형 반복을 구분합니다. 유역 운동파와 선택 하천의 국부관성파·동역학파를 하천망에서 연결하고 수락 경계 교환을 전달합니다. 각 해법의 적용 구간을 구분합니다. 후방 오일러법과 TR-BDF2의 각 단계에서 보존 잔차를 구성하고 Newton 반복으로 상태를 보정합니다. 잔차와 선형계 풀이의 수렴을 검사하며 시간간격 민감도와 관측 정확도는 따로 확인합니다.

Derive hydraulic metrics from measured sections; dynamic waves retain advective momentum, using finite-volume spatial discretization and HLLE-family fluxes. Distinguish selectable implicit time integration and nonlinear iteration. Backward Euler and TR-BDF2 form conservation residuals at each stage and correct the state with Newton iterations. Residual and linear-solve convergence are checked separately from timestep sensitivity and observational accuracy.

입력 / Inputs: 횡단면 X–Z, 종단 하상고·하천 연결, 조도, 상류·측방 유입과 하류 수위·구조물. / X–Z sections, longitudinal bed elevations/connectivity, roughness, upstream/lateral flows and downstream stage/structures.

산출물 / Outputs: 하천망의 수위·유량·유속과 저류량, 종단·횡단면별 수리 특성 / Network stage, discharge, velocity, section profiles and hydraulic storage.

적용 조건 / Check: 선형계·비선형 반복해의 수렴 여부와 물수지 오차를 먼저 점검합니다. 수위와 유량의 정확도는 관측 시계열과 비교해 평가합니다. / Check solver convergence and water balance first. Assess stage and discharge accuracy against observed time series.

대표 관계식 / Representative relationship:

`∂A/∂t + ∂Q/∂x = ql;   ∂Q/∂t + ∂(Q²/A + gI₁)/∂x = Sgeom − g A Sf + Slat`

A [m²], Q [m³/s], ql [m²/s], I₁: 정수압 단면 모멘트 [m³], g [m/s²], Sf [m/m], Sgeom·Slat [m³/s²], x [m], t [s]. 대표 보존식이며 실제 기하·경계 소스는 해법별로 구분합니다. / A [m²]; Q [m³/s]; ql [m²/s]; I₁: hydrostatic section moment [m³]; g [m/s²]; Sf [m/m]; Sgeom/Slat [m³/s²]; x [m]; t [s]. Representative conservation; geometric/boundary sources are solver dependent.

[USACE: 1D unsteady-flow hydrodynamics](https://www.hec.usace.army.mil/confluence/rasdocs/ras1dtechref/6.5/theoretical-basis-for-one-dimensional-and-two-dimensional-hydrodynamic-calculations/1d-unsteady-flow-hydrodynamics) · [Hodges (2019): conservative finite-volume Saint-Venant forms](https://hess.copernicus.org/articles/23/1281/2019/)

### 하천 분기·합류 수리해석 / Branch & confluence hydraulics

**개발 완료 / Development complete**

접합부 유입·유출 방향과 저장량, 연결 경계의 수량을 일관되게 처리합니다. 해법별 운동량 표현과 단순 유량 합을 구분합니다.

Reconcile junction flow directions, storage and shared interface fluxes; distinguish solver-specific momentum from simple discharge summation.

입력 / Inputs: 하천망 위상, 접합부 연결·기하, 연결 하도의 수위·유량과 외부 유입. / Network topology, junction connections/geometry, adjoining states and external inflow.

산출물 / Outputs: 분기·합류부의 수위와 저류량, 연결 구간별 유량 / Junction stage/storage, branch flows and connected-reach hydraulic response.

적용 조건 / Check: 접합부의 연결 방향·표고·저장 기하가 맞는지 확인하고, 역류가 가능한 조건에서는 부호를 포함해 비교합니다. / Check connectivity, elevation and storage geometry; include discharge signs when reversals are possible.

대표 관계식 / Representative relationship:

`dVj/dt = Σ Qin − Σ Qout + Qexternal`

Vj: 접합부 저장 [m³], Q [m³/s], t [s]. 저장 접합부의 대표 관계이며 모든 접합부가 같은 저장모형은 아닙니다. / Vj: junction storage [m³]; Q [m³/s]; t [s]. Representative storage-junction relation, not one storage model for every junction.

[USACE: 1D unsteady-flow hydrodynamics](https://www.hec.usace.army.mil/confluence/rasdocs/ras1dtechref/6.5/theoretical-basis-for-one-dimensional-and-two-dimensional-hydrodynamic-calculations/1d-unsteady-flow-hydrodynamics) · [Hodges (2019): conservative finite-volume Saint-Venant forms](https://hess.copernicus.org/articles/23/1281/2019/)

### 수리구조물 / Hydraulic structures

**구현 완료 / Implemented**

위어·오리피스의 수두 관계와 잠수·역류 조건을 구분하며 구조물 수리 계산과 운영 규칙을 분리합니다.

Distinguish weir/orifice head laws, submerged/reverse-flow conditions and hydraulic evaluation from operating rules.

입력 / Inputs: 구조물 위치·형상·마루고·개구, 상하류 수위와 방류 관계. / Structure location, geometry, crest/opening, upstream/downstream stage and discharge relationships.

산출물 / Outputs: 구조물 통과유량, 상·하류 수위 변화와 물수지 항목 / Structure discharge, upstream/downstream response and corresponding balance terms.

적용 조건 / Check: 마루고·저수위의 표고 기준과 자유/잠수 조건, 역방향 지원 범위를 실제 선택 방식에 맞춥니다. / Align crest/stage datum and check free/submerged flow and directional support for the selected structure law.

대표 관계식 / Representative relationship:

`Qweir ∝ L H³ᐟ²;   Qorifice ∝ Aopening √(2gΔH)`

Q [m³/s], L·H·ΔH [m], Aopening [m²], g [m/s²]. 비례식은 일반 수리 관계이며 계수 정의·잠수보정·역류 허용은 경로별로 다릅니다. / Q [m³/s]; L/H/ΔH [m]; Aopening [m²]; g [m/s²]. General proportional relationships; coefficient definitions, submergence and reverse-flow support vary by path.

[USACE: hydraulic structures and flow equations](https://www.hec.usace.army.mil/confluence/rasdocs/ras1dtechref/6.5)

### 댐·저수지 운영 / Dam & reservoir operation

**구현 완료 / Implemented**

유입·방류로 저수량을 갱신하고 설정된 수위–저수량 관계를 역산합니다. 수문 수·개도·개폐속도와 방류능력을 반영하고 환경유량, 하류 허용유량 및 방류 변화율을 선택적으로 적용합니다. 비상 수위에서는 일반 방류 제한과 적용 우선순위가 달라지므로 모든 제약이 동시에 충족되지 않을 수 있습니다.

Update storage from inflow/release and invert the configured storage–stage relation. Account for gate count, opening, movement rate and release capacity, with selectable environmental-flow, downstream-flow and ramp constraints. Emergency-stage handling has a different priority from ordinary release limits; simultaneous satisfaction of every constraint is not guaranteed.

입력 / Inputs: 유입량, 초기 수위·저류량, H–V 관계, 방류능력·운영규칙·환경유량. / Inflow, initial stage/storage, H–V relationship, release capacity/rules and minimum flows.

산출물 / Outputs: 저수위·저류량·방류량 시계열, 운영 제약 충족 여부와 하류 영향 / Stage, storage, release, constraint compliance and downstream effects.

적용 조건 / Check: 방류 변화율의 단위 (m³/s)/h를 계산시간 간격과 맞춰야 합니다. 운영 모의 결과는 실제 시설의 자동 제어 명령으로 사용할 수 없습니다. / Align release-ramp units [(m³/s)/h] with timestep; simulated operations are not direct control commands to real infrastructure.

대표 관계식 / Representative relationship:

`dV/dt = Qin − Qrelease − Qloss,   H = H(V)`

V [m³], Q [m³/s], H [m]. 초기 수위와 초기 저장량의 대응이 물수지 기준이 됩니다. / V [m³], Q [m³/s], H [m]. Consistent initial stage/storage is required for the balance reference.

[USACE HEC-HMS: reservoir routing](https://www.hec.usace.army.mil/confluence/hmsdocs/hmstrm/reservoir-modeling/reservoir-modeling-concepts-and-equations)

### 예측 기반 사전방류·하류 제약 검토 / Forecast-based pre-release & downstream constraints

**구현 · 조건부 적용 / Implemented · conditional use**

최근 일정 기간의 유입량을 이용하는 방식(rolling)과 미리 계산한 예측 유입량을 이용하는 방식(prepass)이 있습니다. 목표 저수량과 계획 기간을 바탕으로 방류 대안을 만들고, 수위 기준과 방류 준비 시간, 방류량 변화율을 반영합니다. 최근 유입량만 사용한 대안에는 이후의 예측 유입량이 반영되지 않습니다.

Rolling estimates based on accumulated inflow differ from estimates that use future inflows computed in a preliminary pass. Form release candidates from target storage and planning horizon, then apply level rules, lead time and ramp constraints. Rolling calculations without future inflows are not a full forecast optimization.

입력 / Inputs: 현재 저수상태, 예측 유입기간, 방류능력·목표수위, 하류 허용조건. / Current reservoir state, forecast horizon/inflow, release capacity/targets and downstream limits.

산출물 / Outputs: 사전방류 대안별 저수위와 하류 유량 변화, 운영 제약 충족 여부 / Pre-release candidates, reservoir/downstream response and constraint evaluations.

적용 조건 / Check: 같은 초기 저수량과 예측 기간으로 대안을 비교하세요. 유입량 예측이 바뀌면 방류 대안도 다시 평가해야 합니다. / Compare alternatives from the same initial state/horizon and reassess when forecasts change.

대표 관계식 / Representative relationship:

`Vⁿ⁺¹ = Vⁿ + Δt(Qin−Qrelease−Qloss)`

V [m³], Q [m³/s], Δt [s]. 저수량 수지의 대표식입니다. 내부 저장 단위 변환과 실제 운영 제약은 별도로 다룹니다. / V [m³]; Q [m³/s]; Δt [s]. Representative storage balance; distinguish internal unit conversions and actual operating constraints.

[USACE HEC-HMS: reservoir routing](https://www.hec.usace.army.mil/confluence/hmsdocs/hmstrm/reservoir-modeling/reservoir-modeling-concepts-and-equations)

### 다수 댐 운영 시나리오 비교 / Multi-reservoir operating scenarios

**구현 · 조건부 적용 / Implemented · conditional use**

여러 댐에서 방류한 물이 합류부와 하류 관리 지점에 도달하는 시각, 유량의 감쇠와 저수량 변화를 추적합니다. 대안별로 기준 유량 초과량과 방류량 변화, 저수량을 비교합니다. 결과는 선택한 추적 방식에 따라 달라지며, 비교한 대안 중 가장 나은 안이 전역 최적해는 아닙니다. 실제 운영 규칙과 목적함수 가중치는 공개하지 않습니다.

Represent dams, junctions and downstream control points as a network and route alternative releases. Evaluate travel time, attenuation, storage change and downstream flow, and compare exceedance, release-change and storage-related metrics. This is scenario evaluation under the selected routing path, not necessarily full dynamic-wave reruns of every alternative or a global optimum. Actual operating rules and objective weights are not published.

입력 / Inputs: 댐 네트워크, 기준·대안 운영규칙, 초기 저장, 유입과 평가 지점. / Reservoir network, baseline/alternative rules, initial storage, inflow and target sites.

산출물 / Outputs: 대안별 방류량·저수위·목표 지점 유량과 운영 제약 비교 / Scenario releases, stages, target flows, constraints and comparison metrics.

적용 조건 / Check: 동일한 기간에 대해 기준안과 각 대안의 결과를 비교하세요. 원래의 계산 결과를 보존하려면 대안마다 결과 파일을 분리해 저장하세요. / Keep baseline/scenario inputs, files and periods distinct so alternatives do not overwrite source results.

대표 관계식 / Representative relationship:

`s* = argminₛ J(s)`

대안 비교를 위한 일반 개념식입니다. J의 실제 가중치·제약은 비공개이며, 전역 최적해를 보장하지 않습니다. / General scenario-selection concept; actual operational weights/constraints are not disclosed and global optimality is not implied.

[USACE HEC-HMS: reservoir routing](https://www.hec.usace.army.mil/confluence/hmsdocs/hmstrm/reservoir-modeling/reservoir-modeling-concepts-and-equations) · [USACE HEC-HMS: Kinematic-wave channel routing](https://www.hec.usace.army.mil/confluence/hmsdocs/hmstrm/channel-flow/kinematic-wave-channel-routing-model)

## 1D–2D 연계·홍수범람 / 1D–2D coupling & floodplain

### 양방향 1D-2D 연계 / Bidirectional 1D–2D coupling

**개발 완료 / Development complete**

지원되는 1D 하천–수평 2D 국부관성파 조합에서 수위차에 따른 월류·복귀를 계산하고 확정된 교환체적을 양쪽에 반대 부호로 반영합니다. 1D 동역학파–Full SWE 양방향 연계는 현재 지원 조합에 포함되지 않습니다.

For supported 1D river–horizontal 2D local-inertial combinations, evaluate overflow/return from head differences and apply the accepted volume with opposite signs. Latest 1D dynamic-wave–Full SWE two-way coupling is not among the currently supported combinations.

입력 / Inputs: 1D 하천 수리상태, 2D 지형·수심, 제방·연결경계, 교환 시간구간. / 1D hydraulic state, 2D terrain/depth, banks/interface geometry and exchange interval.

산출물 / Outputs: 하천과 범람원 사이의 월류량·복귀량, 하천 수위와 침수 범위의 변화 / Overflow/return discharge, river-stage feedback, inundation development and exchange balance.

적용 조건 / Check: 연결 위치·제방고·단면·DEM 수직기준이 맞아야 합니다. 교환 체적이 보존되더라도 두 영역의 운동량까지 완전히 보존되는 것은 아닙니다. 1D 동역학파–Full SWE 양방향 연계는 향후 확장 범위입니다. / Match interface location, crest and section/DEM datums. Equal exchanged water volume does not imply complete coupled momentum conservation. Latest 1D dynamic-wave–Full SWE two-way coupling remains a future extension.

대표 관계식 / Representative relationship:

`Vex = ∫ Qex dt;   ΔVriver = −Vex;   ΔVflood = +Vex`

Qex [m³/s], Vex [m³]. 월류를 양, 복귀를 음으로 둔 예시입니다. / Qex [m³/s], Vex [m³]; positive for overflow and negative for return in this convention.

[Bates, Horritt & Fewtrell (2010): local-inertial formulation](https://doi.org/10.1016/j.jhydrol.2010.03.027) · [Hodges (2019): conservative finite-volume Saint-Venant forms](https://hess.copernicus.org/articles/23/1281/2019/)

### 2D 국부관성(Local Inertia) 범람 / 2D local-inertial floodplain analysis

**개발 완료 / Development complete**

국부가속도, 수면경사, 마찰을 고려하고 이류 운동량은 생략합니다. 마찰항을 반음해적으로 처리해 면 유량을 갱신하며 저장량을 보존합니다.

Retain local acceleration, surface slope and friction but omit advective momentum. Update face flow with semi-implicit friction and conserve storage.

입력 / Inputs: 수리 지형·격자, 조도, 초기 수심, 경계·교환유입·강우·배수. / Hydraulic terrain/grid, roughness, initial depth, boundary/exchange inflows, rainfall and drainage.

산출물 / Outputs: 시간별 수심·수면표고·유속과 침수 범위, 모의 기간 중 최대 수심 분포 / Depth, water-surface elevation, velocity, inundation evolution and maxima.

적용 조건 / Check: 유속과 급변류 영향이 큰 구간은 국부관성 가정이 적합한지 검토해야 합니다. 최소수심·조도·시간간격에 대한 민감도와 물수지를 함께 확인합니다. / Assess local-inertial assumptions where advection or rapid transitions matter, together with wet/dry, roughness, timestep sensitivity and balance.

대표 관계식 / Representative relationship:

`∂q/∂t + gh ∂η/∂x + g n² q|q|/h⁷ᐟ³ = 0`

q [m²/s], h·η·x [m], t [s], g [m/s²], n [s/m^(1/3)]. h=0에 이 식을 그대로 적용하지 않습니다. / q [m²/s]; h/η/x [m]; t [s]; g [m/s²]; n [s/m^(1/3)]. Do not apply the expression directly at h=0.

[Bates, Horritt & Fewtrell (2010): local-inertial formulation](https://doi.org/10.1016/j.jhydrol.2010.03.027)

### 2D 완전 천수방정식(Full SWE) / 2D full shallow-water equations (Full SWE)

**개발 완료 · 선택 적용 / Complete · selected configurations**

수심과 두 수평 방향의 운동량을 보존하는 형태로 계산합니다. 격자 경계의 플럭스에는 정수압과 흐름에 의한 운동량 수송을 포함하고, 지형과 마찰의 영향은 별도로 반영합니다. HLL, HLLC 또는 격자 경계의 상태에 따라 두 방법을 선택하는 HLLC-Hybrid를 사용합니다. 마름과 젖음의 전환, 공간 차분과 시간 적분은 지원하는 설정을 따릅니다.

Conservatively advance depth and both momentum components using HLL-family fluxes, terrain/friction sources, wet/dry treatment and selectable space/time methods. Directional fluxes include hydrostatic pressure and advective momentum, with separate terrain, friction and external sources. HLL, HLLC and HLLC-Hybrid flux paths are implemented. The hybrid selects HLL or HLLC according to interface conditions; only certain grid, boundary and coupling combinations are supported.

입력 / Inputs: 지원되는 수리격자·지형, 수심·두 방향 유량, 조도, 경계·소스. / Supported hydraulic grid/terrain, depth and directional discharge, roughness, boundaries and sources.

산출물 / Outputs: 수심, 유속의 크기와 방향, 운동량과 침수 범위의 변화 / Depth, velocity vectors, momentum response, flow transitions and inundation.

적용 조건 / Check: 격자가 작고 유속이 빠를수록 계산 간격에 제약이 커집니다. 국부관성 해법과 비교할 때는 입력자료와 경계조건, 격자 해상도를 일치시키세요. 이 버전은 Full SWE와 1차원 동역학파의 양방향 연계를 지원하지 않습니다. / Smaller cells and faster flows constrain the time step. Match inputs, boundary conditions and grid spacing when comparing with local inertia. This version does not support two-way coupling between Full SWE and the 1D dynamic-wave solver.

대표 관계식 / Representative relationship:

`∂U/∂t + ∂F(U)/∂x + ∂G(U)/∂y = S;   U = (h, hu, hv)ᵀ`

h [m], u·v [m/s]. F·G는 질량·운동량 플럭스, S는 지형·마찰·외부 소스입니다. / h [m], u/v [m/s]; F/G are mass and momentum fluxes and S includes terrain, friction and external sources.

[Clawpack Riemann book: shallow-water equations](https://www.clawpack.org/riemann_book/html/Shallow_water.html) · [Hodges (2019): conservative finite-volume Saint-Venant forms](https://hess.copernicus.org/articles/23/1281/2019/)

### 다중해상도·관심영역(Patch) 2D / Multi-resolution & local-area (Patch) 2D

**구현 · 조건부 적용 / Implemented · conditional use**

배경 격자와 세밀한 관심영역의 수위–저장 관계 및 공유 경계 교환을 연결합니다. 지원하는 구성은 해법별로 확인해야 합니다.

Connect stage–storage relationships and shared interface volumes across background and fine patches; verify supported solver configurations.

입력 / Inputs: 원지형 격자, 관심영역 지정·추천, 병합 규칙과 수리 연결. / Source terrain, selected/recommended patches, aggregation rules and hydraulic connectivity.

산출물 / Outputs: 관심 구간의 상세 격자와 주변의 통합 격자, 해상도에 따른 결과와 계산량 비교 / Multi-resolution mesh, patch results and cost/resolution comparisons.

적용 조건 / Check: 관심영역 경계의 저장·교환량 보존과 주요 지형 연결을 확인하고 원해상도 결과와 민감도를 비교합니다. / Check patch-interface conservation and terrain connectivity and compare sensitivity with source-resolution results.

대표 관계식 / Representative relationship:

`Vcell(η) = Σk max(η − zk, 0) Ak`

Vcell [m³], η·zk [m], Ak: 세부 영역 면적 [m²]. / Vcell [m³]; η/zk [m]; Ak: subarea [m²].

[Hodges (2019): conservative finite-volume Saint-Venant forms](https://hess.copernicus.org/articles/23/1281/2019/)

### 2D 직접강우·배수·구조물·물질추적 / 2D rainfall, drainage, structures & material tracking

**구현 · 조건부 적용 / Implemented · conditional use**

선택한 2D 경로에 직접강우·배수·구조물·추적자를 연결합니다. Full SWE 계산에는 입자의 시간간격 제한, 이동, 출력 기능이 구현돼 있습니다. 다만 온라인 연계 실행 전 과정에서 입자 상태가 전달되는지는 확인되지 않아, 일반적인 통합 실행 지원에는 포함하지 않습니다. 입자 위치·개수는 반응성 수질 농도가 아닙니다.

Connect direct rainfall, drainage, structures and tracers to the selected 2D path. The Full SWE solver includes particle time-step limiting, advection and output. Particle tracking has not been confirmed to work in all current coupled runs, so it is not yet a general integrated-run feature. Particle locations/counts are not reactive water-quality concentrations.

입력 / Inputs: 직접강우·배수조건, 구조물 형상·개구, 추적자 주입·입자 초기 위치. / Direct rainfall/drainage, structure geometry/opening, tracer injection and particle starting positions.

산출물 / Outputs: 직접강우·배수에 따른 수심 변화, 구조물 통과유량과 선택한 해법에 따른 농도 또는 입자 위치 / For the selected solver and coupling path, inspect how rainfall and drainage affect depth and how much flow crosses a structure. Depending on the supported tracking method, read tracer results as concentration fields or particle positions.

적용 조건 / Check: 하천을 통한 유입에 포함된 강우를 2D에 중복 투입하지 않아야 합니다. 입자 개수·위치는 수질 반응 농도로 해석할 수 없습니다. / Avoid double counting water already entering via the river; particle positions/counts are not reactive water-quality concentrations.

대표 관계식 / Representative relationship:

`∂h/∂t + ∂qx/∂x + ∂qy/∂y = rain − drainage + sources`

h [m], q [m²/s]이며 우변을 [m/s]로 환산한 수심 연속식입니다. / Depth h [m], unit-width q [m²/s], and source/sink rates [m/s].

[Clawpack Riemann book: shallow-water equations](https://www.clawpack.org/riemann_book/html/Shallow_water.html) · [Unidata: NetCDF data model](https://docs.unidata.ucar.edu/netcdf-c/current/netcdf_data_model.html)

## 물질이동·하구 해석 / Transport & estuary hydraulics

### 사면 유사·침식·퇴적 / Hillslope sediment, erosion & deposition

**구현 · 조건부 적용 / Implemented · conditional use**

Govers 계열의 대표 운반능 관계입니다. Everaert 계열의 별도 계산 경로와 침강 계산도 있습니다. 입경·단위·적용 조건이 서로 다르며, 적용 범위는 기존 운동파 유사 계산입니다.

Representative Govers-family capacity relation; a separate Everaert-family path and settling calculation also exist. Check grain-size units and applicability. This applies only to the legacy kinematic-wave sediment path.

입력 / Inputs: 토양 침식특성, 경사, 유출량·유속, 유사 공급·저장. / Soil erodibility, slope, runoff/velocity and sediment supply/storage.

산출물 / Outputs: 운동파 유사 해석에서 계산한 사면의 침식량·퇴적량과 하천 유입 유사량 / Within the supported kinematic-wave sediment path, assess hillslope erosion, deposition and sediment delivered to channels.

적용 조건 / Check: 기존 운동파 유사 계산의 지원 범위입니다. 최신 LI/DW 자체 유사 계산과 완전한 하상변동 해석은 아직 지원 완료 단계가 아닙니다. 관측자료 검보정과 독립적인 유사 질량수지 검증도 별도로 필요합니다. / Supported scope: legacy kinematic-wave sediment. Sediment transport for the local-inertial and dynamic-wave solvers and complete morphodynamics are not completed features. Calibration against observations and an independent sediment mass balance are separate tasks.

대표 관계식 / Representative relationship:

`C_cap = α (ω−ω_c)^β (ω > ω_c)`

ω·ω_c: 단위수류력과 임계값(계산 경로의 단위계), α·β: 입경 등에 의존하는 경험계수. C_cap 단위는 선택식에 따르므로 SI 단위식과 임의로 섞어 쓸 수 없습니다. / ω/ω_c: unit stream power and threshold in the selected law’s units; α/β: empirical grain-dependent coefficients. C_cap units follow that law; do not mix legacy and SI conventions.

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

### 하천 유사이송 / River sediment transport

**구현 · 조건부 적용 / Implemented · conditional use**

하도 유사 경로는 유속·경사·입경에 의한 운반능과 유사 공급·퇴적을 연결합니다. LI/DW 자체 유사 계산은 아직 지원 완료 단계가 아닙니다.

The channel sediment calculation links velocity/slope/grain-size-dependent capacity to supply and deposition. Sediment transport for the local-inertial and dynamic-wave solvers is not a completed feature.

입력 / Inputs: 상류·측방 유사 공급, 유량·단면·경사, 운반 특성과 저장량. / Upstream/lateral sediment supply, flow, section, slope and transport/storage properties.

산출물 / Outputs: 상류·측방 유입 유사량, 하상과의 교환량과 하류로 유출된 유사량 / For a channel reach, track upstream and lateral sediment inputs, exchange with the bed and downstream export.

적용 조건 / Check: 기존 운동파 유사 계산의 지원 범위입니다. 최신 LI/DW 자체 유사 계산과 완전한 하상변동 해석은 아직 지원 완료 단계가 아닙니다. 관측자료 검보정과 독립적인 유사 질량수지 검증도 별도로 필요합니다. / Supported scope: legacy kinematic-wave sediment. Sediment transport for the local-inertial and dynamic-wave solvers and complete morphodynamics are not completed features. Calibration against observations and an independent sediment mass balance are separate tasks.

대표 관계식 / Representative relationship:

`dM_s/dt = F_in − F_out + E − D`

M_s: 유사질량 [kg], F_in·F_out·E·D: 유입·유출·발생·퇴적률 [kg/s], t [s]. 일반 수지식이며, LI/DW 자체 유사 계산의 지원 여부와는 별개입니다. / M_s: sediment mass [kg]; F_in/F_out/E/D: input/output/entrainment/deposition rates [kg/s]; t [s]. This is a general balance; it does not indicate sediment support in the local-inertial or dynamic-wave solvers.

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

### 보존성 물질·염료 추적 / Conservative material & dye tracking

**구현 완료 / Implemented**

수리계산에서 확정된 물의 이동량을 이용하여 보존성 물질의 질량을 수송하고 농도를 계산합니다. 사면·토양을 포함한 반응성 수질 해석이나 다중입도 유사 해석은 아닙니다.

Transport conservative mass using accepted river water transfers to compute concentration. This does not cover full soil/hillslope transport, reactive water quality or multi-size sediment.

입력 / Inputs: 주입 위치·시각·질량, 하천 저장량·상하류 유량, 초기 농도. / Injection location/time/mass, river storage, connecting flow and initial concentration.

산출물 / Outputs: 지점별 농도 시계열, 도달 시각과 최고 농도, 물질의 유입·유출·저장 질량 / Concentration series, transported mass and remaining mass.

적용 조건 / Check: 주입량과 유입량의 합을 구간별 저장량 변화와 유출량의 합과 비교합니다. 농도는 관측자료로 별도 평가합니다. / Compare the injected and incoming mass with the change in storage plus exported mass. Evaluate concentrations separately against observations.

대표 관계식 / Representative relationship:

`C = M/V;   ΔM = Min + Minjection − Mout`

M·ΔM [kg], V [m³], C [kg/m³]로 나타낸 보존성 물질의 질량수지입니다. 실제 입력 농도는 단위 변환을 확인해야 합니다. / Conservative mass balance illustrated with M/ΔM [kg], V [m³], C [kg/m³]. Check actual input concentration conversions.

[Clawpack Riemann book: shallow-water equations](https://www.clawpack.org/riemann_book/html/Shallow_water.html)

### 수질 과정 모듈 / Water-quality process module

**비활성 · 재개발 대상 / Disabled · redevelopment**

반응성 수질 모의에는 물질의 생성·소멸을 나타내는 반응식과 매개변수가 필요합니다. 현재 지원하는 보존성 물질 추적과 수온·염분 수송은 이러한 수질 반응을 계산하지 않습니다.

Reactive water quality requires equations and parameters for sources and sinks. The supported conservative tracer and temperature and salinity calculations do not simulate these reactions.

입력 / Inputs: 재개발에는 수질 경계조건, 반응계수, 수온 등의 자료가 필요하며 과거 구현도 함께 검토합니다. / For redevelopment: historical implementations, water-quality boundary conditions, reaction parameters and temperature.

산출물 / Outputs: 현재 지원하는 물질 이동 해석은 보존성 물질 추적과 수온·염분 수송입니다. / Available transport calculations cover conservative tracers, temperature and salinity.

적용 조건 / Check: 염료의 농도 변화를 질소·인 농도나 생화학적 산소요구량(BOD)의 변화로 해석할 수 없습니다. / Dye concentrations cannot be interpreted as nitrogen, phosphorus or biochemical oxygen demand (BOD).

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

### Estuary2DV 종·연직 2차원 하구 해석 / Estuary2DV longitudinal–vertical estuary hydraulics

**구현 완료 · 정식 배포 예정 / Implemented · official distribution planned**

실측 단면 폭과 고정 표고층의 부분 셀로 습윤 체적을 계산합니다. 정수압·Boussinesq 근사, 선택형 EOS-80 밀도와 경압력, 보존형 열·염분 수송을 사용합니다. 선택형 염분 FCT는 보정 플럭스를 제한하며 Richardson 수 기반 혼합은 지원 조건에서 적용합니다. 반음해 자유수면 및 분산 GMRES 경로를 구분하고 실행 방식에 맞는 출력·재시작을 사용합니다. 1D 계산 결과를 경계조건으로 사용하는 순차 해석이며 2DV 계산 결과는 1D 수리 계산에 반영하지 않습니다.

Compute wet volumes using measured section widths and fixed-elevation partial cells. Use hydrostatic/Boussinesq assumptions, selectable EOS-80 density/baroclinic pressure and conservative heat/salt transport. Optional salt FCT limits correction fluxes; Richardson-number mixing is configuration dependent. Semi-implicit free-surface and distributed GMRES are separate paths; use the output/restart support that matches the chosen path. Sequential 2DV uses completed 1D results as boundary conditions; 2DV results do not feed back into 1D hydraulics.

입력 / Inputs: 실측 횡단면, 고정 표고층, 상류 유량·수위·수온, 하류 조위·염분 및 초기상태. / Measured sections, fixed-elevation layers, upstream flow/stage/temperature, downstream tide/salinity and initial state.

산출물 / Outputs: 하구의 수위와 종·연직 유속·수온·염분·밀도 분포, 성층과 보존수지 / Longitudinal–vertical stage, velocity, temperature, salinity, density, stratification and conservation balances.

적용 조건 / Check: 하천의 유량과 외해의 조위·수온·염분에 같은 시간 기준을 적용합니다. 계산한 연직 분포는 수심별 관측값과 비교해 평가합니다. / Align the time references for river discharge, tide, temperature and salinity at the open boundary. Check profiles against observations at corresponding depths.

대표 관계식 / Representative relationship:

`d(VC)/dt = ΣF_in − ΣF_out + S_C`

V [m³], C: 수온 또는 염분 등 상태량, F: 체적유량×공여측 상태량 [m³·C/s], S_C: 같은 단위의 소스. 열량은 ρc 환산을 별도로 적용합니다. / V [m³]; C: temperature, salinity or another state; F: volume flow × donor state [m³·C/s]; S_C: matching source units. Heat requires separate ρc conversion.

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

## 입력·실행·결과도구 / Input, execution & result tools

### 단일·병렬계산(OpenMP·MPI) / Serial & parallel execution (OpenMP/MPI)

**구현 · 성능 개선 / Implemented · performance refinement**

공유메모리 OpenMP와 프로세스 분할 MPI에서 상하류 의존성·경계 동기화·출력 집계를 고려합니다. 시간과 결과 재현성은 동일 조건으로 비교합니다.

Account for routing dependencies, interface synchronization and output aggregation under shared-memory OpenMP and distributed MPI. Compare timing/reproducibility under matched conditions.

입력 / Inputs: 유역 규모·흐름 연결, 실행파일 종류, CPU·메모리와 병렬 설정. / Domain size/connectivity, executable type, CPU/memory and parallel settings.

산출물 / Outputs: 실행 방식별 계산시간과 병렬 효율, 유량·저장량·물수지 비교 / Timing, parallel efficiency and comparisons of flow, storage and balance between modes.

적용 조건 / Check: 동일 조건에서 계산시간과 물리량 재현성을 비교합니다. 짧은 시험 결과를 장기 모의 성능으로 환산하지 않습니다. / Compare runtime and physical-field reproducibility under matched conditions; do not extrapolate short tests to long-duration performance.

대표 관계식 / Representative relationship:

`Speedup = T₁/Tp;   Efficiency = T₁/(p Tp)`

T₁·Tp: 동일 작업의 단일·p개 처리자 경과시간 [s], p: 처리자 수. 두 지표는 무차원이며 성능 측정 정의입니다. / T₁/Tp: elapsed time for the same workload with one/p workers [s]; p: worker count. Dimensionless measurement definitions.

[K-DRUM: MPI distributed rainfall–runoff (2011)](https://doi.org/10.1007/s12205-011-1194-9) · [OpenMP: specifications](https://www.openmp.org/specifications/)

### NetCDF 통합 결과 출력 / Integrated NetCDF output

**구현 완료 / Implemented**

격자·시간·변수·단위·결측값의 의미를 명시하고 계산 결과와 후처리의 좌표·시간 연결을 검사합니다.

Define grid, time, variables, units and missing values; check coordinate/time correspondence between engine output and postprocessing.

입력 / Inputs: 계산된 격자·하천·범람 상태, 저장 변수·간격, 좌표·시간 기준. / Computed cell/river/flood states, selected variables/intervals and spatial/time reference.

산출물 / Outputs: 변수별 단위·좌표·시각과 함께 기록한 지점 시계열과 공간 분포 / Self-describing result files for temporal/spatial analysis and viewer integration.

적용 조건 / Check: 파일 확장자만 보고 격자·시간이 같다고 가정하지 않고 차원·단위·결측값·최종 저장시각을 확인합니다. / Check dimensions, units, missing values and final timestamp rather than inferring alignment from the extension.

[Unidata: NetCDF data model](https://docs.unidata.ucar.edu/netcdf-c/current/netcdf_data_model.html)

### Flood Viewer 범람 결과 분석 / Flood Viewer · flood results

**공개 준비 중 / Release candidate**

공간 분포, 침수심, 시계열을 계산 시각과 연계해 조회하며 평면 수리해석 결과를 분석합니다. Viewer의 화면 표시는 수치해석과 별개입니다.

Analyze horizontal hydraulic outputs through spatial fields, inundation depth and synchronized time-series views; visualization is not a solver.

입력 / Inputs: 지원 결과파일, 공간좌표·시간축·변수, 관심지점·영역. / Supported results, coordinates, time axis, variables and selected points/areas.

산출물 / Outputs: 침수 범위와 최대 수심 분포, 관심 지점의 수심 시계열 / Maps, series, maxima and selected-location comparisons.

적용 조건 / Check: Flood Viewer rc2.21에는 VWorld 지도 관련 수정 사항과 Windows용 포터블 패키지가 반영됐습니다. 사용할 PC에서 위성·하이브리드 지도가 표시되고 결과 파일이 올바르게 열리는지 확인하세요. / Flood Viewer rc2.21 includes VWorld map fixes and a portable Windows package. Check satellite and hybrid map display and result-file compatibility on your computer.

[Unidata: NetCDF data model](https://docs.unidata.ucar.edu/netcdf-c/current/netcdf_data_model.html)

### K-DRUM Studio

**도구 개발 중 / Tool in development**

지형, 하천 단면, 관측 시계열을 프로젝트에 연결합니다. 입력자료의 일관성을 점검한 뒤 K-DRUM Core로 모의를 실행합니다.

Link terrain, river cross sections and observed time series to a project. Check the inputs for consistency before running K-DRUM Core.

입력 / Inputs: DEM·토지피복·토양·토심, 강우·기상, 하천·단면·구조물·경계. / Terrain, land cover, soil/depth, forcing, rivers, sections, structures and boundaries.

산출물 / Outputs: 모의 프로젝트, 입력자료 점검 결과와 Core 실행용 파일 / Authored projects, diagnostics and engine-compatible inputs.

적용 조건 / Check: 모의 기간과 입력자료의 시간 범위가 맞는지 확인하세요. 사용 가능한 기능은 K-DRUM Studio의 버전과 배포 문서에서 확인할 수 있습니다. / Check that the input data cover the simulation period. Consult the release notes for the features available in your version of K-DRUM Studio.

[K-DRUM: current capability status and scope](https://github.com/YoungTeckHUR/KDRUM-Public/blob/main/DEVELOPMENT_STATUS.md)

### River Viewer 하천 결과 분석 / River Viewer · river results

**개발 완료 · 정식 배포 예정 / Complete · official distribution planned**

하천 단면 번호와 계산 시각을 기준으로 종단면, 횡단면, 시계열을 연결합니다. 하구 결과를 볼 때는 사용 중인 버전에서 지원하는 연직 자료 형식을 확인하세요.

Link longitudinal, cross-section and time-series views by section identity and simulation time; check supported vertical-profile output formats and distribution status.

입력 / Inputs: 1D 하천망·단면 결과, 수위·유량 시계열, 관측자료와 표시 설정. / 1D network/section results, stage/flow series, observations and display settings.

산출물 / Outputs: 하천 종·횡단면의 수위와 지점별 수문곡선 / Longitudinal/cross-section levels, site hydrographs and synchronized comparisons.

적용 조건 / Check: River Viewer v3.5.2는 VWorld 배경지도와 Windows용 포터블 패키지를 지원합니다. 사용할 PC에서 결과 파일과 배경지도가 함께 표시되는지 확인하세요. / River Viewer v3.5.2 includes VWorld basemaps and a portable Windows package. Check result-file and map compatibility on your computer.

[Unidata: NetCDF data model](https://docs.unidata.ucar.edu/netcdf-c/current/netcdf_data_model.html) · [USACE: 1D unsteady-flow hydrodynamics](https://www.hec.usace.army.mil/confluence/rasdocs/ras1dtechref/6.5/theoretical-basis-for-one-dimensional-and-two-dimensional-hydrodynamic-calculations/1d-unsteady-flow-hydrodynamics)
