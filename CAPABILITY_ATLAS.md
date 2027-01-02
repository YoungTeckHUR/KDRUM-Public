# K-DRUM 기능별 현재 설명 / Current capability reference

**검토일 / Reviewed: 2026-11-30**

1D 하천망 수리, 분기·합류, 2D 국부관성 범람과 양방향 1D–2D 연계는 **개발 완료** 기능입니다. Full SWE는 독립·선택형 경로의 격자·경계 조건에 맞춰 사용하는 **개발 완료·선택 적용** 기능입니다. 기능 개선이나 새로운 유역 검증이 계속된다는 이유로 완료된 기능을 개발 중으로 되돌리지 않습니다.

**1D river-network hydraulics, junctions, 2D local-inertial inundation and two-way 1D–2D exchange are development-complete.** Full SWE is complete for supported standalone/selectable configurations; latest 1D–Full SWE bilateral coupling remains a future extension. Continued refinement and basin-specific evaluation do not change implementation completion into an unfinished capability.

구현 완료, 유역별 적용·관측 검증, 공식 배포는 별개의 정보입니다. 개발 완료는 모든 유역의 무조건적 정확도 인증이나 모든 공식 배포본에 포함되었다는 뜻이 아닙니다. 공식 설치파일·이용조건은 [MyWater K-Series](https://www.water.or.kr/kor/board/index.do?bid=BD_00026&menuId=15_126_128&mode=list)에서 확인합니다.

Implementation completion, application/observation-based validation and official distribution are distinct. Consult MyWater for actual package versions and terms; do not infer universal accuracy or distribution from implementation alone.

## 강우 입력·품질관리 / Rainfall input & quality checks

| 기능 | 현재 구현 | 핵심 역할 |
|---|---|---|
| [공간 강우 입력](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-rain-spatial) / [Spatial rainfall forcing](https://youngteckhur.github.io/KDRUM-Public/#cap-rain-spatial) | 확립된 기능 / Established | 관측소·레이더·격자 강우자료를 이용해 각 계산 격자의 시간별 강우량을 구합니다. / Maps the spatial and temporal distribution of gauge, radar and gridded rainfall to watershed cells. |
| [강우 공간배분 (IDW)](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-rain-methods) / [Rainfall mapping (IDW)](https://youngteckhur.github.io/KDRUM-Public/#cap-rain-methods) | 구현 완료 / Implemented | 역거리가중기법(IDW)으로 여러 관측소의 강우를 계산격자에 배분합니다. / Distributes station rainfall to computational cells with inverse-distance weighting (IDW). |
| [강우 고도보정·품질점검 (QC)](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-rain-qc) / [Elevation correction & rainfall quality checks](https://youngteckhur.github.io/KDRUM-Public/#cap-rain-qc) | 구현 완료 / Implemented | 관측 강우자료의 품질을 점검하고, 관측소와 계산 격자의 표고 차이를 고려해 격자 강우량을 보정합니다. / Separately assesses elevation effects and observation quality when preparing gridded rainfall. |
| [강우자료 완전성 점검](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-rain-summary) / [Rainfall data completeness check](https://youngteckhur.github.io/KDRUM-Public/#cap-rain-summary) | 구현 완료 / Implemented | 모의 기간에 사용한 관측 강우와 예측 강우의 비중, 자료가 빠진 구간을 확인합니다. / Summarizes observed, forecast and missing intervals over the simulation period. |
| [입력자료 사전점검·정합성](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-input-precheck) / [Input precheck & consistency](https://youngteckhur.github.io/KDRUM-Public/#cap-input-precheck) | 구현 완료 / Implemented | 계산 전에 입력자료의 시간 범위와 격자 위치, 하천망 연결에 오류가 있는지 점검합니다. / Checks spatial, temporal, connectivity and value-range consistency before a run. |

## 유역 수문·연속모의 / Watershed hydrology & state

| 기능 | 현재 구현 | 핵심 역할 |
|---|---|---|
| [Green-Ampt 침투](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-ga) / [Green–Ampt infiltration](https://youngteckhur.github.io/KDRUM-Public/#cap-ga) | 확립된 기능 / Established | Green-Ampt 침투식으로 토양에 스며드는 물의 양을 구하고, 침투하지 못한 물은 지표유출 계산에 반영합니다. / Uses Green–Ampt infiltration to partition soil entry and surface rainfall excess. |
| [지표·지표하 유출](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-runoff) / [Surface & subsurface runoff](https://youngteckhur.github.io/KDRUM-Public/#cap-runoff) | 확립된 기능 / Established | 사면에 내린 비가 지표를 따라 흐르거나 얕은 토양층을 거쳐 하도로 모이는 과정을 계산합니다. / Generates runoff through surface/soil storage, vertical transfer and lateral flow in each cell. |
| [연속·장기모의](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-continuous) / [Continuous / long-term simulation](https://youngteckhur.github.io/KDRUM-Public/#cap-continuous) | 확립된 기능 / Established | 토양수분·적설·심부 저장의 이력을 이어받아 장기간 유역 반응을 계산합니다. / Carries soil water, snow and deep-storage history through continuous long-term simulation. |
| [증발산·토양수분](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-et) / [Evapotranspiration & soil water](https://youngteckhur.github.io/KDRUM-Public/#cap-et) | 확립된 기능 / Established | 기상 조건과 식생, 토양에 남은 물의 양에 따라 증발산량이 달라집니다. / Combines atmospheric evaporative demand with vegetation/root distribution and available soil water. |
| [적설·융설](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-snow) / [Snow accumulation & melt](https://youngteckhur.github.io/KDRUM-Public/#cap-snow) | 확립된 기능 / Established | 강수를 비와 눈으로 나누고, 쌓인 눈의 양과 녹은 물의 양을 계산해 유출 모의에 반영합니다. / Connects precipitation phase, snow-water storage and empirical melt to hydrologic forcing. |
| [토양온도·하천수온 연계 모의](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-temperature) / [Coupled soil & river temperature](https://youngteckhur.github.io/KDRUM-Public/#cap-temperature) | 구현 완료 · 정식 배포 예정 / Implemented · official distribution planned | 기온·토양수분·적설과 물의 이동을 연결해 A/B/C/D층 온도와 1D 하천수온을 모의합니다. / Links meteorology, soil moisture, snow and water movement to A/B/C/D soil temperatures and 1D river temperature. |
| [워밍업·초기상태 안정화](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-warmup) / [Warm-up & initial-state stabilization](https://youngteckhur.github.io/KDRUM-Public/#cap-warmup) | 구현 완료 / Implemented | 본 모의에 앞서 준비 기간을 반복 계산해 초기 토양수분과 적설 상태를 안정화합니다. / Iteratively adjusts initial soil/runoff states to reduce initialization imbalance. |
| [상태 저장·재시작 (HotStart)](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-hotstart) / [State save & restart (HotStart)](https://youngteckhur.github.io/KDRUM-Public/#cap-hotstart) | 구현 완료 / Implemented | 저장된 상태를 복원해 계산을 재시작하며, 수문 초기상태 캐시와 구분합니다. / Restores saved state for restart, distinguishing full restart from hydrologic initialization caches. |
| [D층 지하수 저장·장기유출](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-dlayer) / [D-layer groundwater storage & long-term runoff](https://youngteckhur.github.io/KDRUM-Public/#cap-dlayer) | 구현 완료 / Implemented | D층의 물은 설정에 따라 하류 격자의 D층으로 이동하거나 C층으로 서서히 돌아옵니다. 하천에는 C층을 거쳐 유입됩니다. / Depending on the settings, groundwater moves to the D layer of a downstream cell or returns gradually to layer C. It reaches the channel through layer C. |

## 유출전달·하천지형 / Routing & river terrain

| 기능 | 현재 구현 | 핵심 역할 |
|---|---|---|
| [사면·하도 경사 개별 적용](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-slope-separate) / [Separate hillslope & channel slopes](https://youngteckhur.github.io/KDRUM-Public/#cap-slope-separate) | 구현 완료 / Implemented | 사면 유출과 하도 흐름에 서로 다른 경사를 적용하여 이동 경로를 구분합니다. / Uses distinct hillslope and channel slopes for their respective flow paths. |
| [사면 운동파 추적](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-kw-hill) / [Hillslope kinematic routing](https://youngteckhur.github.io/KDRUM-Public/#cap-kw-hill) | 확립된 기능 / Established | 사면에서 생성된 유출을 연결 격자를 따라 운동파 방식으로 전달합니다. / Routes generated hillslope runoff along connected cells using a kinematic-wave approach. |
| [하도 운동파 추적](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-kw-river) / [Channel kinematic routing](https://youngteckhur.github.io/KDRUM-Public/#cap-kw-river) | 확립된 기능 / Established | 상류에서 내려온 유량과 주변 사면에서 들어온 유량을 합쳐 하류로 전달합니다. / Conservatively routes upstream and lateral inflows through the channel network. |
| [하천 침투·심부저장 연계](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-river-infil) / [River infiltration to deeper storage](https://youngteckhur.github.io/KDRUM-Public/#cap-river-infil) | 구현 완료 / Implemented | 하천에서 침투할 수 있는 물의 양, 하상의 침투능, D층에 추가로 저장할 수 있는 양을 고려해 하상 침투량을 계산합니다. / Calculates river-to-D-layer exchange subject to available river water, infiltration capacity and deep-storage space. |
| [수리해석 지형·하상 보완(ChannelBed)](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-channelbed) / [Hydraulic terrain & channel-bed representation (ChannelBed)](https://youngteckhur.github.io/KDRUM-Public/#cap-channelbed) | 구현 · 조건부 적용 / Implemented · conditional use | 수치표고모형(DEM)에 충분히 나타나지 않는 물속 지형을 하천 단면과 중심선 자료로 보완합니다. / Supplements submerged channel terrain that a DEM alone cannot resolve using sections and centerline data. |

## 물수지·보정·결과검증 / Water balance, calibration & result checks

| 기능 | 현재 구현 | 핵심 역할 |
|---|---|---|
| [유역 물수지 분석](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-wb) / [Basin water-balance analysis](https://youngteckhur.github.io/KDRUM-Public/#cap-wb) | 구현 완료 / Implemented | 유역에 들어온 물과 유출·증발산으로 빠져나간 물의 차이를 저장량 변화와 비교해 물수지를 점검합니다. / Links inflow, outflow, evapotranspiration and storage changes to audit basin water balance. |
| [1D-2D 교환 물수지](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-wb-1d2d) / [1D–2D exchange water balance](https://youngteckhur.github.io/KDRUM-Public/#cap-wb-1d2d) | 개발 완료 / Development complete | 하천과 범람원이 주고받은 같은 물의 체적을 반대 부호로 대조합니다. / Matches the same exchanged water volume with opposite signs in river and floodplain balances. |
| [통합 실행 결과요약](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-run-report) / [Unified run summary](https://youngteckhur.github.io/KDRUM-Public/#cap-run-report) | 구현 완료 / Implemented | 한 번의 모의에 사용한 실행 조건과 초기화 내역, 물수지 오차, 경고 메시지, 계산 소요시간을 보고서에 정리합니다. / Summarizes configuration, initialization, balance, warnings and timing for one simulation. |
| [소유역 결과요약](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-subbasin-report) / [Subbasin result summary](https://youngteckhur.github.io/KDRUM-Public/#cap-subbasin-report) | 구현 완료 / Implemented | 소유역마다 발생한 유출량과 주요 지점의 유량 변화를 함께 비교합니다. / Compares contributions and model response by subbasin and target location. |
| [목표지점 매개변수 보정·최적화](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-optimization) / [Target-point parameter calibration & optimization](https://youngteckhur.github.io/KDRUM-Public/#cap-optimization) | 구현 · 조건부 적용 / Implemented · conditional use | 목표지점의 관측·계산 차이를 여러 성능지표로 비교해 매개변수를 보정합니다. / Calibrates target-site parameters by comparing observations and simulations with multiple performance metrics. |
| [소유역·목표지점 평가 및 보정](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-subcal) / [Subbasin & target-site evaluation and calibration](https://youngteckhur.github.io/KDRUM-Public/#cap-subcal) | 구현 · 조건부 적용 / Implemented · conditional use | 평가 지점 상류에서 보정할 소유역을 정하고, 매개변수 조정에 따라 해당 지점의 모의유량이 어떻게 달라지는지 확인합니다. / Links subbasin diagnostics and target-site calibration to assess spatial effects of parameter changes. |
| [출력 파일 무결성·생성상태 점검](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-output-integrity) / [Output-file integrity & completion checks](https://youngteckhur.github.io/KDRUM-Public/#cap-output-integrity) | 구현 완료 / Implemented | 결과 파일에 필요한 기간과 변수가 모두 기록되었는지, 파일 쓰기가 정상적으로 끝났는지 확인합니다. / Checks recorded periods, variables and finalization to identify usable output files. |

## 1D 하천수리·구조물·댐 / 1D river hydraulics, structures & dams

| 기능 | 현재 구현 | 핵심 역할 |
|---|---|---|
| [1D 하천망 수리 해석](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-dwnet) / [1D river-network hydraulics](https://youngteckhur.github.io/KDRUM-Public/#cap-dwnet) | 개발 완료 / Development complete | 실측·가상 횡단면과 하천망을 이용하여 1차원 수위·유량을 계산합니다. / Computes one-dimensional stage and discharge on a network of measured or virtual cross sections. |
| [하천 분기·합류 수리해석](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-junction) / [Branch & confluence hydraulics](https://youngteckhur.github.io/KDRUM-Public/#cap-junction) | 개발 완료 / Development complete | 하천이 갈라지거나 합쳐지는 지점에서 유입량과 유출량, 저장량 변화를 함께 계산합니다. / Connects storage and inflow/outflow at branches and confluences in a hydraulic network. |
| [수리구조물](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-structures) / [Hydraulic structures](https://youngteckhur.github.io/KDRUM-Public/#cap-structures) | 구현 완료 / Implemented | 보·수문 등 구조물의 수두·개구 조건에 따라 흐름을 계산해 하천망에 반영합니다. / Calculates weir/gate flows from heads and opening conditions and applies them to the river network. |
| [댐·저수지 운영](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-dam-operation) / [Dam & reservoir operation](https://youngteckhur.github.io/KDRUM-Public/#cap-dam-operation) | 구현 완료 / Implemented | 유입·저류·방류의 연속관계와 수위·방류 제약을 결합해 저수지 운영을 모의합니다. / Simulates reservoir operation using inflow–storage–release continuity and stage/release constraints. |
| [예측 기반 사전방류·하류 제약 검토](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-dam-forecast) / [Forecast-based pre-release & downstream constraints](https://youngteckhur.github.io/KDRUM-Public/#cap-dam-forecast) | 구현 · 조건부 적용 / Implemented · conditional use | 예측 유입과 하류 제약을 이용해 사전방류 대안을 비교합니다. / Compares pre-release options using forecast inflow and downstream constraints. |
| [다수 댐 운영 시나리오 비교](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-dam-scenario) / [Multi-reservoir operating scenarios](https://youngteckhur.github.io/KDRUM-Public/#cap-dam-scenario) | 구현 · 조건부 적용 / Implemented · conditional use | 댐별 방류 대안에 따라 하도 유량을 다시 계산하고, 상·하류 지점의 유량 변화를 비교합니다. / Compares multi-reservoir operation alternatives through replay and river routing. |

## 1D–2D 연계·홍수범람 / 1D–2D coupling & floodplain

| 기능 | 현재 구현 | 핵심 역할 |
|---|---|---|
| [양방향 1D-2D 연계](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-coupling) / [Bidirectional 1D–2D coupling](https://youngteckhur.github.io/KDRUM-Public/#cap-coupling) | 개발 완료 / Development complete | 하천수가 범람원으로 넘치거나 범람원의 물이 하천으로 되돌아갈 때, 한쪽에서 빠져나간 체적만큼 다른 쪽의 저장량을 늘립니다. / Connects river and floodplain domains through bidirectional overflow and return flow. |
| [2D 국부관성(Local Inertia) 범람](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-local-inertia) / [2D local-inertial floodplain analysis](https://youngteckhur.github.io/KDRUM-Public/#cap-local-inertia) | 개발 완료 / Development complete | 수면경사·국부가속도·마찰을 이용해 2차원 범람의 수심과 흐름을 계산합니다. / Computes 2D inundation depths and flow using surface gradients, local acceleration and friction. |
| [2D 완전 천수방정식(Full SWE)](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-fullswe) / [2D full shallow-water equations (Full SWE)](https://youngteckhur.github.io/KDRUM-Public/#cap-fullswe) | 개발 완료 · 선택 적용 / Complete · selected configurations | 완전 천수방정식으로 선택한 2차원 영역의 수심과 두 수평 방향의 운동량을 계산합니다. 흐름에 의한 운동량 수송도 반영합니다. / Solves the full shallow-water equations, including advective momentum, for supported 2D configurations. |
| [다중해상도·관심영역(Patch) 2D](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-multires) / [Multi-resolution & local-area (Patch) 2D](https://youngteckhur.github.io/KDRUM-Public/#cap-multires) | 구현 · 조건부 적용 / Implemented · conditional use | 관심 구간의 지형 해상도는 유지하고 주변 격자를 묶어 계산량을 줄입니다. 적용 범위는 해석 방식에 따라 달라집니다. / Retains original terrain resolution in selected patches while aggregating the background domain. |
| [2D 직접강우·배수·구조물·물질추적](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-flood-extras) / [2D rainfall, drainage, structures & material tracking](https://youngteckhur.github.io/KDRUM-Public/#cap-flood-extras) | 구현 · 조건부 적용 / Implemented · conditional use | 2D 계산에 직접강우·배수·구조물과 추적물질·입자 기능을 선택적으로 연결합니다. / Adds optional direct rainfall, drainage, structures, tracers and particles to supported 2D paths. |

## 물질이동·하구 해석 / Transport & estuary hydraulics

| 기능 | 현재 구현 | 핵심 역할 |
|---|---|---|
| [사면 유사·침식·퇴적](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-sed-hill) / [Hillslope sediment, erosion & deposition](https://youngteckhur.github.io/KDRUM-Public/#cap-sed-hill) | 구현 · 조건부 적용 / Implemented · conditional use | 사면의 토양조건·유출과 운반능을 이용해 침식·유사 이동·퇴적을 연구합니다. / Represents hillslope detachment, sediment transport and deposition using soil and runoff conditions. |
| [하천 유사이송](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-sed-river) / [River sediment transport](https://youngteckhur.github.io/KDRUM-Public/#cap-sed-river) | 구현 · 조건부 적용 / Implemented · conditional use | 하천으로 공급된 유사와 구간 운반능을 비교하여 이송·퇴적을 연구합니다. / Studies river sediment transport and deposition using upstream supply and reach transport capacity. |
| [보존성 물질·염료 추적](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-dye) / [Conservative material & dye tracking](https://youngteckhur.github.io/KDRUM-Public/#cap-dye) | 구현 완료 / Implemented | 주입한 보존성 물질의 질량이 흐름과 저장에 따라 이동하는 과정을 추적합니다. / Tracks injected conservative mass as it moves through flow and storage. |
| [수질 과정 모듈](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-wq) / [Water-quality process module](https://youngteckhur.github.io/KDRUM-Public/#cap-wq) | 비활성 · 재개발 대상 / Disabled · redevelopment | 현재 버전에서는 질소·인·생화학적 산소요구량(BOD) 등 반응성 수질 항목을 계산하거나 출력하지 않습니다. / Separates historical reactive nutrient/BOD processes from currently active calculations and outputs. |
| [Estuary2DV 종·연직 2차원 하구 해석](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-estuary) / [Estuary2DV longitudinal–vertical estuary hydraulics](https://youngteckhur.github.io/KDRUM-Public/#cap-estuary) | 구현 완료 · 정식 배포 예정 / Implemented · official distribution planned | 1차원 하천 계산 결과를 이용해 하구의 흐름과 수온·염분 분포를 하천 길이 방향과 수심 방향으로 해석합니다. / The optional longitudinal–vertical module uses completed 1D results to calculate flow, temperature and salinity along the estuary and through its depth. |

## 입력·실행·결과도구 / Input, execution & result tools

| 기능 | 현재 구현 | 핵심 역할 |
|---|---|---|
| [단일·병렬계산(OpenMP·MPI)](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-parallel) / [Serial & parallel execution (OpenMP/MPI)](https://youngteckhur.github.io/KDRUM-Public/#cap-parallel) | 구현 · 성능 개선 / Implemented · performance refinement | 계산 작업을 병렬 배분하고 실행 경로별 결과 일관성과 성능을 비교합니다. / Distributes computational work and compares consistency and performance across execution paths. |
| [NetCDF 통합 결과 출력](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-netcdf) / [Integrated NetCDF output](https://youngteckhur.github.io/KDRUM-Public/#cap-netcdf) | 구현 완료 / Implemented | 수문·수리 결과를 변수·단위·좌표·시간 정보와 함께 NetCDF로 기록합니다. / Stores hydrologic/hydraulic outputs in NetCDF with variables, units, coordinates and time metadata. |
| [Flood Viewer 범람 결과 분석](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-viewer) / [Flood Viewer · flood results](https://youngteckhur.github.io/KDRUM-Public/#cap-viewer) | 공개 준비 중 / Release candidate | Flood Viewer에서 계산 시각을 바꿔 가며 침수 범위와 수심, 유속의 변화를 살펴볼 수 있습니다. / Links result maps and time series to examine inundation, depth and velocity. |
| [K-DRUM Studio (한국어)](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-inputstudio) / [English](https://youngteckhur.github.io/KDRUM-Public/#cap-inputstudio) | 도구 개발 중 / Tool in development | K-DRUM Studio에서 유역과 하천 자료를 편집하고 계산 조건을 설정해 Core를 실행합니다. / Use K-DRUM Studio to edit basin data, configure and run simulations, and review results. |
| [River Viewer 하천 결과 분석](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-river-viewer) / [River Viewer · river results](https://youngteckhur.github.io/KDRUM-Public/#cap-river-viewer) | 개발 완료 · 정식 배포 예정 / Complete · official distribution planned | River Viewer에서 하천망의 지점을 선택하고 종단면과 횡단면, 시간별 수위와 유량을 함께 확인합니다. / Select a reach in River Viewer to compare longitudinal profiles, cross sections and time series of stage and discharge. |

## 함께 읽기 / Related information

[이론·방법론](TECHNICAL_METHODS.md) · [상태와 적용 범위](DEVELOPMENT_STATUS.md) · [공식 다운로드 목록](https://www.water.or.kr/kor/board/index.do?bid=BD_00026&menuId=15_126_128&mode=list)

K-DRUM Studio와 두 뷰어는 각각 실행할 수 있습니다. 공식 배포 여부는 프로그램별로 확인하세요.

K-DRUM Studio and the two viewers run independently. Check the release status of each program.

## Thermal extension / 수온 확장

See [trial evidence and limits](THERMAL_VALIDATION.md).
