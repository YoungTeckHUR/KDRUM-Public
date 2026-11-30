# 기능별 방정식·수치기법 검토표 / Numerical-method review

검토일: 2026-11-30. 47개 기존 기능과 세부 기능을 보존합니다. 소스의 계산기법·조건을 검토했으며 모든 분기 조합을 형식적으로 증명하거나 모델을 새로 실행한 검증은 아닙니다. 외부 도구 저장소, 정식 설치본 포함 여부와 실유역 관측 정확도는 미검증입니다.

일반 이론·대표 관계식은 실제 소스 전체의 등식으로 해석하지 않습니다. 지원 도구에는 불필요한 지배방정식을 부여하지 않습니다. 정확한 내부 소스 식별자와 제어값은 공개하지 않습니다.

## rain-spatial · 공간 강우 입력 / Spatial rainfall forcing

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Not a governing-equation solver / 지배방정식 풀이 아님 |
| time | Not applicable; time/data alignment still checked / 해당 없음, 자료 시간 정합 검사 |
| flux | Not applicable / 해당 없음 |
| solve | Validation, mapping, state handling, optimization or reporting workflow / 검사·매핑·상태·보정·보고 절차 |
| stability | Input validity and completion checks, not CFL / 입력 유효성·완료 검사 |
| wetdry | Not independently applicable / 독립 적용 없음 |
| conservation | Preserve units, domains, time and ledger meaning / 단위·영역·시간·수지 의미 보존 |
| parallel | Tool-specific; not inferred from Core parallel build / 도구별, Core 빌드에서 추정하지 않음 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

관측·예측 강우를 모의 시간구간과 정렬하고 누적 깊이를 계산격자에 배분합니다. 입력 시각과 누적구간을 일치시켜 중복 또는 누락을 피합니다. 관측·예측 구간을 모의 시간축에 연결하고 누락·중복을 검사합니다.

Align observed/forecast rainfall with simulation intervals and map accumulated depths to cells. Match timestamp and accumulation conventions to avoid omissions or duplication. Link observed and forecast intervals to the simulation timeline and check gaps/overlaps.

## rain-methods · 강우 공간배분 (IDW) / Rainfall mapping (IDW)

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Not a governing-equation solver / 지배방정식 풀이 아님 |
| time | Not applicable; time/data alignment still checked / 해당 없음, 자료 시간 정합 검사 |
| flux | Not applicable / 해당 없음 |
| solve | Validation, mapping, state handling, optimization or reporting workflow / 검사·매핑·상태·보정·보고 절차 |
| stability | Input validity and completion checks, not CFL / 입력 유효성·완료 검사 |
| wetdry | Not independently applicable / 독립 적용 없음 |
| conservation | Preserve units, domains, time and ledger meaning / 단위·영역·시간·수지 의미 보존 |
| parallel | Tool-specific; not inferred from Core parallel build / 도구별, Core 빌드에서 추정하지 않음 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

선택형 관측소 공간배분에는 Thiessen, IDW 및 고도보정 IDW 경로가 있습니다. 유효한 관측점의 거리 가중치를 정규화하며 관측소와 격자 위치가 일치하는 경우를 구분합니다.

Selectable station mapping includes Thiessen, IDW and elevation-corrected IDW. Normalize weights of valid stations and handle coincident grid/station locations separately.

## rain-qc · 강우 고도보정·품질점검 (QC) / Elevation correction & rainfall quality checks

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | representative-relationship |
| space | Not a governing-equation solver / 지배방정식 풀이 아님 |
| time | Not applicable; time/data alignment still checked / 해당 없음, 자료 시간 정합 검사 |
| flux | Not applicable / 해당 없음 |
| solve | Validation, mapping, state handling, optimization or reporting workflow / 검사·매핑·상태·보정·보고 절차 |
| stability | Input validity and completion checks, not CFL / 입력 유효성·완료 검사 |
| wetdry | Not independently applicable / 독립 적용 없음 |
| conservation | Preserve units, domains, time and ledger meaning / 단위·영역·시간·수지 의미 보존 |
| parallel | Tool-specific; not inferred from Core parallel build / 도구별, Core 빌드에서 추정하지 않음 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

인접 관측소의 강우와 표고를 거리 가중 선형회귀로 적합한 뒤 잔차를 IDW로 보간합니다. 유효 관측소 또는 표고 범위가 충분하지 않거나 회귀가 불안정하면 기본 IDW로 전환합니다.

Fit nearby rainfall and elevation using distance-weighted linear regression, then interpolate residuals using IDW. Revert to ordinary IDW when valid stations or elevation variation are insufficient, or the regression is ill-conditioned.

## rain-summary · 강우자료 완전성 점검 / Rainfall data completeness check

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Not a governing-equation solver / 지배방정식 풀이 아님 |
| time | Not applicable; time/data alignment still checked / 해당 없음, 자료 시간 정합 검사 |
| flux | Not applicable / 해당 없음 |
| solve | Validation, mapping, state handling, optimization or reporting workflow / 검사·매핑·상태·보정·보고 절차 |
| stability | Input validity and completion checks, not CFL / 입력 유효성·완료 검사 |
| wetdry | Not independently applicable / 독립 적용 없음 |
| conservation | Preserve units, domains, time and ledger meaning / 단위·영역·시간·수지 의미 보존 |
| parallel | Tool-specific; not inferred from Core parallel build / 도구별, Core 빌드에서 추정하지 않음 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

기대 시간축을 기준으로 유효·결측·관측·예측 자료를 구분해 집계합니다. 결측은 정상적인 무강우와 동일시하지 않습니다.

Count valid, missing, observed and forecast records against the expected timeline; distinguish missing records from valid zero rainfall.

## input-precheck · 입력자료 사전점검·정합성 / Input precheck & consistency

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | not-applicable |
| space | Not a governing-equation solver / 지배방정식 풀이 아님 |
| time | Not applicable; time/data alignment still checked / 해당 없음, 자료 시간 정합 검사 |
| flux | Not applicable / 해당 없음 |
| solve | Validation, mapping, state handling, optimization or reporting workflow / 검사·매핑·상태·보정·보고 절차 |
| stability | Input validity and completion checks, not CFL / 입력 유효성·완료 검사 |
| wetdry | Not independently applicable / 독립 적용 없음 |
| conservation | Preserve units, domains, time and ledger meaning / 단위·영역·시간·수지 의미 보존 |
| parallel | Tool-specific; not inferred from Core parallel build / 도구별, Core 빌드에서 추정하지 않음 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

격자 크기·좌표·식별자·시간 범위·필수 입력을 단계적으로 검사합니다. 물리적 타당성 평가와 파일 형식 검사를 구분합니다.

Check grid dimensions, coordinates, identifiers, time coverage and required inputs in stages; distinguish file validity from physical plausibility.

## ga · Green-Ampt 침투 / Green-Ampt infiltration

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Cell stores and flow-direction links / 격자 저장·흐름방향 연결 |
| time | Interval storage updates; availability-limited transfers / 시간구간 저장 갱신·가용량 제한 |
| flux | Water-depth or discharge exchange, not a universal Riemann flux / 깊이·유량 교환 |
| solve | Process-specific algebraic or bounded scalar solve / 과정별 대수·제한 스칼라 풀이 |
| stability | Nonnegative storage, supply/capacity and finite-step checks / 비음수·공급·용량·시간 검사 |
| wetdry | Available storage and capacity constraints / 저장량·용량 제한 |
| conservation | Water ledger; internal transfers cancel only when consistently recorded / 물수지·내부 교환 대응 |
| parallel | Core ownership/synchronization; no per-feature speedup claim / 소유권·동기화, 성능 보장 아님 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

습윤전선의 흡인과 포화투수계수를 이용해 침투능을 구하고, 공급 가능한 물과 토양 저장여유를 고려해 실제 침투를 제한합니다. 사건 기반 선택 경로와 기존 경로를 구분합니다.

Compute infiltration capacity from wetting-front suction and saturated conductivity; limit actual infiltration by available water and soil storage. Distinguish optional event-based and legacy paths.

## runoff · 지표·지표하 유출 / Surface & subsurface runoff

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Cell stores and flow-direction links / 격자 저장·흐름방향 연결 |
| time | Interval storage updates; availability-limited transfers / 시간구간 저장 갱신·가용량 제한 |
| flux | Water-depth or discharge exchange, not a universal Riemann flux / 깊이·유량 교환 |
| solve | Process-specific algebraic or bounded scalar solve / 과정별 대수·제한 스칼라 풀이 |
| stability | Nonnegative storage, supply/capacity and finite-step checks / 비음수·공급·용량·시간 검사 |
| wetdry | Available storage and capacity constraints / 저장량·용량 제한 |
| conservation | Water ledger; internal transfers cancel only when consistently recorded / 물수지·내부 교환 대응 |
| parallel | Core ownership/synchronization; no per-feature speedup claim / 소유권·동기화, 성능 보장 아님 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

A/B/C/D층의 저장량과 층간 전달을 연결합니다. B/C층은 저장 상태에 따른 전달과 용량 초과량을 처리하고, 사면의 포화·지표 흐름은 비선형 유량 관계로 계산합니다. 식생의 저장용량과 강우 공급량으로 차단량을 제한하고 차단수 증발을 계산합니다. 선택형 지연 배수는 보유량을 초과한 물을 시간에 따라 지표로 전달합니다. 선택형 지표 요지저류와 투수·불투수 분리를 통해 침투 공급 및 지표유출을 구분합니다. 세부 활성 조건은 적용 설정에 따릅니다.

Connect A/B/C/D-layer storage and transfers. B/C layers account for storage-dependent transfer and capacity overflow; hillslope saturated and surface flows use nonlinear discharge relations. Limit interception by canopy capacity and rainfall supply, evaporate intercepted water and optionally drain excess canopy storage over time. Selectable surface depression storage and pervious/impervious partition distinguish infiltration supply from surface runoff; applicability depends on settings.

## continuous · 연속·장기모의 / Continuous / long-term simulation

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Cell stores and flow-direction links / 격자 저장·흐름방향 연결 |
| time | Interval storage updates; availability-limited transfers / 시간구간 저장 갱신·가용량 제한 |
| flux | Water-depth or discharge exchange, not a universal Riemann flux / 깊이·유량 교환 |
| solve | Process-specific algebraic or bounded scalar solve / 과정별 대수·제한 스칼라 풀이 |
| stability | Nonnegative storage, supply/capacity and finite-step checks / 비음수·공급·용량·시간 검사 |
| wetdry | Available storage and capacity constraints / 저장량·용량 제한 |
| conservation | Water ledger; internal transfers cancel only when consistently recorded / 물수지·내부 교환 대응 |
| parallel | Core ownership/synchronization; no per-feature speedup claim / 소유권·동기화, 성능 보장 아님 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

매 시간구간의 강우·융설·증발산·유출·저장을 이어 계산합니다. 준비운전, 상태 저장, 연속모의의 역할을 구분합니다.

Advance rainfall, melt, ET, runoff and storage through consecutive intervals; distinguish initialization, checkpointing and continuous simulation.

## et · 증발산·토양수분 / Evapotranspiration & soil water

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | representative-relationship |
| space | Cell stores and flow-direction links / 격자 저장·흐름방향 연결 |
| time | Interval storage updates; availability-limited transfers / 시간구간 저장 갱신·가용량 제한 |
| flux | Water-depth or discharge exchange, not a universal Riemann flux / 깊이·유량 교환 |
| solve | Process-specific algebraic or bounded scalar solve / 과정별 대수·제한 스칼라 풀이 |
| stability | Nonnegative storage, supply/capacity and finite-step checks / 비음수·공급·용량·시간 검사 |
| wetdry | Available storage and capacity constraints / 저장량·용량 제한 |
| conservation | Water ledger; internal transfers cancel only when consistently recorded / 물수지·내부 교환 대응 |
| parallel | Core ownership/synchronization; no per-feature speedup claim / 소유권·동기화, 성능 보장 아님 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

기상 입력을 공간배분하고 기온 등의 고도 차이를 보정한 뒤 FAO-56 Penman–Monteith 계산 경로를 사용합니다. 시간·일 단위 계산과 실제 증발산의 가용수량 제한을 구분합니다.

Map meteorological inputs, account for elevation effects on temperature and use the FAO-56 Penman–Monteith calculation path. Distinguish hourly/daily demand from water-limited actual ET.

## snow · 적설·융설 / Snow accumulation & melt

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | source-checked-representative |
| space | Cell stores and flow-direction links / 격자 저장·흐름방향 연결 |
| time | Interval storage updates; availability-limited transfers / 시간구간 저장 갱신·가용량 제한 |
| flux | Water-depth or discharge exchange, not a universal Riemann flux / 깊이·유량 교환 |
| solve | Process-specific algebraic or bounded scalar solve / 과정별 대수·제한 스칼라 풀이 |
| stability | Nonnegative storage, supply/capacity and finite-step checks / 비음수·공급·용량·시간 검사 |
| wetdry | Available storage and capacity constraints / 저장량·용량 제한 |
| conservation | Water ledger; internal transfers cancel only when consistently recorded / 물수지·내부 교환 대응 |
| parallel | Core ownership/synchronization; no per-feature speedup claim / 소유권·동기화, 성능 보장 아님 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

현재 경로는 기온 지수계수의 계절 및 시간구간 보정과 액체 강우에 의한 경험적 융설 증가를 적용합니다. 풍속을 직접 곱하지 않으며 적설수량으로 융설을 제한합니다.

The current path applies seasonal and interval adjustment of the temperature-index coefficient and empirical rain-on-snow enhancement. Wind speed is not multiplied directly; melt is limited by available SWE.

## temperature · 토양온도·하천수온 연계 모의 / Coupled soil & river temperature

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | representative-relationship |
| space | Layer heat resistance/capacity and accepted river water transfers / 층별 열저항·열용량·수락 유량 |
| time | Implicit soil conduction; river transport follows accepted steps / 음해 토양 전도·수락 하천 시간단계 |
| flux | Conduction and donor sensible heat / 전도·공여측 현열 |
| solve | Tridiagonal soil solve; selected river transport solve / 토양 삼대각·하천 수송 풀이 |
| stability | Positive capacity, finite temperature, accepted volume / 양의 열용량·유한 온도·수락 체적 |
| wetdry | Water availability and dry-cell handling / 가용 수량·건조 처리 |
| conservation | Separate physical heat residual from numerical corrections / 물리 열잔차·수치보정 구분 |
| parallel | Column work and owned water/heat exchange / 토양열·소유 수량/열 교환 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

토양의 열전도와 하천의 수량 기반 현열수송을 구분합니다. 기상·수분·적설 조건과 대기 열교환을 반영하며 선택한 1D 결과는 2DV 경계로 전달할 수 있습니다. 토양층 열전도와 수리계산의 물 이동에 따른 현열이동을 구분하고 대기 열교환을 적용합니다. 토양층의 수분 상태에 따른 열물성을 사용하고 적설층 및 토양층의 열저항을 연결하여 대기–토양 경계의 열전달을 계산합니다. 운동파·국부관성파·동역학파의 수락된 물 이동량을 이용해 현열 재고와 유입·유출을 연결합니다. 대기와의 선형 열교환을 포함하며 완전한 복사·잠열 수지와 구분합니다.

Distinguish soil heat conduction from accepted-water-volume river heat transport. Account for meteorology, moisture, snow and atmospheric exchange; selected 1D results can drive 2DV boundaries. Separate soil-layer conduction from water-borne heat transport and atmospheric exchange. Moisture-dependent thermal properties and combined snow/soil thermal resistances determine atmospheric–soil heat transfer. Accepted water transfers from kinematic, local-inertial and dynamic-wave routes link sensible-heat inventories to inflows/outflows. Linear atmospheric exchange is distinct from a complete radiative/latent heat budget.

## warmup · 워밍업·초기상태 안정화 / Warm-up & initial-state stabilization

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Not a governing-equation solver / 지배방정식 풀이 아님 |
| time | Not applicable; time/data alignment still checked / 해당 없음, 자료 시간 정합 검사 |
| flux | Not applicable / 해당 없음 |
| solve | Validation, mapping, state handling, optimization or reporting workflow / 검사·매핑·상태·보정·보고 절차 |
| stability | Input validity and completion checks, not CFL / 입력 유효성·완료 검사 |
| wetdry | Not independently applicable / 독립 적용 없음 |
| conservation | Preserve units, domains, time and ledger meaning / 단위·영역·시간·수지 의미 보존 |
| parallel | Tool-specific; not inferred from Core parallel build / 도구별, Core 빌드에서 추정하지 않음 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

목표 초기유량과 모의 유량의 차이를 이용하여 초기 저장상태를 조정합니다. 반복 횟수 및 종료조건 충족 여부를 함께 확인합니다.

Adjust initial storage using target versus simulated discharge; check iteration limits and convergence conditions.

## hotstart · 상태 저장·재시작 (HotStart) / State save & restart (HotStart)

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Not a governing-equation solver / 지배방정식 풀이 아님 |
| time | Not applicable; time/data alignment still checked / 해당 없음, 자료 시간 정합 검사 |
| flux | Not applicable / 해당 없음 |
| solve | Validation, mapping, state handling, optimization or reporting workflow / 검사·매핑·상태·보정·보고 절차 |
| stability | Input validity and completion checks, not CFL / 입력 유효성·완료 검사 |
| wetdry | Not independently applicable / 독립 적용 없음 |
| conservation | Preserve units, domains, time and ledger meaning / 단위·영역·시간·수지 의미 보존 |
| parallel | Tool-specific; not inferred from Core parallel build / 도구별, Core 빌드에서 추정하지 않음 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

저장 시각·격자·하천망·해법·상태 형식의 호환성을 확인하고 지원되는 수문·수리·열·염분 상태를 복원합니다.

Check time, grid, network, solver and state-format compatibility before restoring supported hydrologic, hydraulic and thermohaline states.

## dlayer · D층 지하수 저장·장기유출 / D-layer groundwater storage & long-term runoff

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | source-checked-representative |
| space | Cell stores and flow-direction links / 격자 저장·흐름방향 연결 |
| time | Interval storage updates; availability-limited transfers / 시간구간 저장 갱신·가용량 제한 |
| flux | Water-depth or discharge exchange, not a universal Riemann flux / 깊이·유량 교환 |
| solve | Process-specific algebraic or bounded scalar solve / 과정별 대수·제한 스칼라 풀이 |
| stability | Nonnegative storage, supply/capacity and finite-step checks / 비음수·공급·용량·시간 검사 |
| wetdry | Available storage and capacity constraints / 저장량·용량 제한 |
| conservation | Water ledger; internal transfers cancel only when consistently recorded / 물수지·내부 교환 대응 |
| parallel | Core ownership/synchronization; no per-feature speedup claim / 소유권·동기화, 성능 보장 아님 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

유효 복귀계수 k_eff, 활성 저장량 및 저장비에 따라 계산하고 단계별 최대 복귀량을 제한합니다. 선택형 심부손실과 구분합니다.

Compute return using effective rate k_eff, active storage and storage ratio, then limit per-step return. Distinguish optional deep loss.

## slope-separate · 사면·하도 경사 개별 적용 / Separate hillslope & channel slopes

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Not a governing-equation solver / 지배방정식 풀이 아님 |
| time | Not applicable; time/data alignment still checked / 해당 없음, 자료 시간 정합 검사 |
| flux | Not applicable / 해당 없음 |
| solve | Validation, mapping, state handling, optimization or reporting workflow / 검사·매핑·상태·보정·보고 절차 |
| stability | Input validity and completion checks, not CFL / 입력 유효성·완료 검사 |
| wetdry | Not independently applicable / 독립 적용 없음 |
| conservation | Preserve units, domains, time and ledger meaning / 단위·영역·시간·수지 의미 보존 |
| parallel | Tool-specific; not inferred from Core parallel build / 도구별, Core 빌드에서 추정하지 않음 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

격자 지표경사와 하도 종단경사를 구분해 각각의 유출 추적에 사용합니다.

Use separate terrain and channel-bed slopes in the corresponding routing calculations.

## kw-hill · 사면 운동파 추적 / Hillslope kinematic routing

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | source-checked-representative |
| space | Cell stores and flow-direction links / 격자 저장·흐름방향 연결 |
| time | Implicit storage-depth residual / 음해 저장깊이 잔차 |
| flux | Water-depth or discharge exchange, not a universal Riemann flux / 깊이·유량 교환 |
| solve | Safeguarded nonlinear scalar residual / 보호된 비선형 스칼라 잔차 |
| stability | Nonnegative storage, supply/capacity and finite-step checks / 비음수·공급·용량·시간 검사 |
| wetdry | Available storage and capacity constraints / 저장량·용량 제한 |
| conservation | Water ledger; internal transfers cancel only when consistently recorded / 물수지·내부 교환 대응 |
| parallel | Core ownership/synchronization; no per-feature speedup claim / 소유권·동기화, 성능 보장 아님 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

단위폭 유량 q와 유효 공급률 r로 저장 깊이 h의 보존 잔차를 구성합니다. 비음수 깊이와 구간 제한을 적용해 반복 풀이합니다.

Form a storage-depth residual from unit-width flow q and supply rate r. Iterate with nonnegative depth and bracket safeguards.

## kw-river · 하도 운동파 추적 / Channel kinematic routing

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | representative-relationship |
| space | Cell stores and flow-direction links / 격자 저장·흐름방향 연결 |
| time | Interval storage updates; availability-limited transfers / 시간구간 저장 갱신·가용량 제한 |
| flux | Water-depth or discharge exchange, not a universal Riemann flux / 깊이·유량 교환 |
| solve | Process-specific algebraic or bounded scalar solve / 과정별 대수·제한 스칼라 풀이 |
| stability | Nonnegative storage, supply/capacity and finite-step checks / 비음수·공급·용량·시간 검사 |
| wetdry | Available storage and capacity constraints / 저장량·용량 제한 |
| conservation | Water ledger; internal transfers cancel only when consistently recorded / 물수지·내부 교환 대응 |
| parallel | Core ownership/synchronization; no per-feature speedup claim / 소유권·동기화, 성능 보장 아님 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

하도 운동파는 중력·마찰 균형에 기반한 유량–단면 관계와 연속식을 결합합니다. 하천망 방향을 따라 상류·측방 유입을 전달합니다.

Channel kinematic-wave routing couples continuity to a gravity/friction discharge–area relation and routes upstream/lateral inputs along the network.

## river-infil · 하천 침투·심부저장 연계 / River infiltration to deeper storage

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Cell stores and flow-direction links / 격자 저장·흐름방향 연결 |
| time | Interval storage updates; availability-limited transfers / 시간구간 저장 갱신·가용량 제한 |
| flux | Water-depth or discharge exchange, not a universal Riemann flux / 깊이·유량 교환 |
| solve | Process-specific algebraic or bounded scalar solve / 과정별 대수·제한 스칼라 풀이 |
| stability | Nonnegative storage, supply/capacity and finite-step checks / 비음수·공급·용량·시간 검사 |
| wetdry | Available storage and capacity constraints / 저장량·용량 제한 |
| conservation | Water ledger; internal transfers cancel only when consistently recorded / 물수지·내부 교환 대응 |
| parallel | Core ownership/synchronization; no per-feature speedup claim / 소유권·동기화, 성능 보장 아님 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

하천 물 공급과 침투 가능량 및 심부층 수용능을 함께 제한하고 내부 교환을 물수지에 대응시킵니다.

Limit exchange by river-water availability, infiltration capacity and deep-storage capacity, accounting for internal transfer in the water balance.

## channelbed · 수리해석 지형·하상 보완(ChannelBed) / Hydraulic terrain & channel-bed representation (ChannelBed)

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Not a governing-equation solver / 지배방정식 풀이 아님 |
| time | Not applicable; time/data alignment still checked / 해당 없음, 자료 시간 정합 검사 |
| flux | Not applicable / 해당 없음 |
| solve | Validation, mapping, state handling, optimization or reporting workflow / 검사·매핑·상태·보정·보고 절차 |
| stability | Input validity and completion checks, not CFL / 입력 유효성·완료 검사 |
| wetdry | Not independently applicable / 독립 적용 없음 |
| conservation | Preserve units, domains, time and ledger meaning / 단위·영역·시간·수지 의미 보존 |
| parallel | Tool-specific; not inferred from Core parallel build / 도구별, Core 빌드에서 추정하지 않음 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

실측 단면과 종단 하상고, 주변 DEM을 정합시키는 지형 보완입니다. 관측되지 않은 하상 형상을 자동으로 사실화하지 않습니다.

Reconcile measured sections, longitudinal bed elevations and surrounding DEM; do not treat inferred bathymetry as observation.

## wb · 유역 물수지 분석 / Basin water-balance analysis

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Not a governing-equation solver / 지배방정식 풀이 아님 |
| time | Not applicable; time/data alignment still checked / 해당 없음, 자료 시간 정합 검사 |
| flux | Not applicable / 해당 없음 |
| solve | Validation, mapping, state handling, optimization or reporting workflow / 검사·매핑·상태·보정·보고 절차 |
| stability | Input validity and completion checks, not CFL / 입력 유효성·완료 검사 |
| wetdry | Not independently applicable / 독립 적용 없음 |
| conservation | Preserve units, domains, time and ledger meaning / 단위·영역·시간·수지 의미 보존 |
| parallel | Tool-specific; not inferred from Core parallel build / 도구별, Core 빌드에서 추정하지 않음 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

강우·외부유입·출구유출·외부손실과 최종 저장 변화로 유역 잔차를 계산하고 내부 교환의 중복 계상을 방지합니다.

Calculate basin residual from external fluxes and storage change; prevent double counting internal exchange.

## wb-1d2d · 1D-2D 교환 물수지 / 1D-2D exchange water balance

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Cell volume and face unit-discharge / 셀 체적·격자면 단위폭 유량 |
| time | Local acceleration update with semi-implicit friction / 국부가속도·반음해 마찰 |
| flux | Head-gradient face discharge; no advective momentum flux / 수면경사 면유량 |
| solve | Local face updates; coupled reconciliation is separate / 면 갱신·연계 조정 구분 |
| stability | Wave/transport step limits and donor-volume restriction / 파속·가용체적 시간 제한 |
| wetdry | Wet face depth, dry cutoff and available volume / 습윤면 수심·마름·가용량 |
| conservation | Shared face water volume; coupled budget checked separately / 공유 면체적·연계수지 별도 |
| parallel | Domain/ownership synchronization; configuration dependent / 영역·소유권 동기화 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

동일 경계에서 수락한 교환 체적을 반대 부호로 기록하고 시험 교환과 최종 반영을 분리합니다.

Record accepted interface volumes with opposite signs and distinguish trial exchange from committed exchange.

## run-report · 통합 실행 결과요약 / Unified run summary

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | not-applicable |
| space | Not a governing-equation solver / 지배방정식 풀이 아님 |
| time | Not applicable; time/data alignment still checked / 해당 없음, 자료 시간 정합 검사 |
| flux | Not applicable / 해당 없음 |
| solve | Validation, mapping, state handling, optimization or reporting workflow / 검사·매핑·상태·보정·보고 절차 |
| stability | Input validity and completion checks, not CFL / 입력 유효성·완료 검사 |
| wetdry | Not independently applicable / 독립 적용 없음 |
| conservation | Preserve units, domains, time and ledger meaning / 단위·영역·시간·수지 의미 보존 |
| parallel | Tool-specific; not inferred from Core parallel build / 도구별, Core 빌드에서 추정하지 않음 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

입력 검사·초기화·본계산·출력의 단계별 상태와 경과시간·경고를 집계하고 완료 여부를 판정합니다.

Aggregate status, elapsed time and warnings for input checks, initialization, computation and output; determine completion.

## subbasin-report · 소유역 결과요약 / Subbasin result summary

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Not a governing-equation solver / 지배방정식 풀이 아님 |
| time | Not applicable; time/data alignment still checked / 해당 없음, 자료 시간 정합 검사 |
| flux | Not applicable / 해당 없음 |
| solve | Validation, mapping, state handling, optimization or reporting workflow / 검사·매핑·상태·보정·보고 절차 |
| stability | Input validity and completion checks, not CFL / 입력 유효성·완료 검사 |
| wetdry | Not independently applicable / 독립 적용 없음 |
| conservation | Preserve units, domains, time and ledger meaning / 단위·영역·시간·수지 의미 보존 |
| parallel | Tool-specific; not inferred from Core parallel build / 도구별, Core 빌드에서 추정하지 않음 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

소유역별 면적가중 집계와 하천망 누적 출구유량을 구분합니다.

Distinguish area-weighted local basin statistics from cumulative network outlet discharge.

## optimization · 목표지점 매개변수 보정·최적화 / Target-point parameter calibration & optimization

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Not a governing-equation solver / 지배방정식 풀이 아님 |
| time | Not applicable; time/data alignment still checked / 해당 없음, 자료 시간 정합 검사 |
| flux | Not applicable / 해당 없음 |
| solve | Validation, mapping, state handling, optimization or reporting workflow / 검사·매핑·상태·보정·보고 절차 |
| stability | Input validity and completion checks, not CFL / 입력 유효성·완료 검사 |
| wetdry | Not independently applicable / 독립 적용 없음 |
| conservation | Preserve units, domains, time and ledger meaning / 단위·영역·시간·수지 의미 보존 |
| parallel | Tool-specific; not inferred from Core parallel build / 도구별, Core 빌드에서 추정하지 않음 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

후보 매개변수 조합을 모의하고 관측 유량과 비교합니다. NSE 등 평가 지표는 목적에 따라 구분하며 보정기간과 검증기간을 분리합니다.

Simulate candidate parameter sets and compare with observations. Use metrics such as NSE according to purpose; separate calibration and verification periods.

## subcal · 소유역·목표지점 평가 및 보정 / Subbasin & target-site evaluation and calibration

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | representative-relationship |
| space | Not a governing-equation solver / 지배방정식 풀이 아님 |
| time | Not applicable; time/data alignment still checked / 해당 없음, 자료 시간 정합 검사 |
| flux | Not applicable / 해당 없음 |
| solve | Validation, mapping, state handling, optimization or reporting workflow / 검사·매핑·상태·보정·보고 절차 |
| stability | Input validity and completion checks, not CFL / 입력 유효성·완료 검사 |
| wetdry | Not independently applicable / 독립 적용 없음 |
| conservation | Preserve units, domains, time and ledger meaning / 단위·영역·시간·수지 의미 보존 |
| parallel | Tool-specific; not inferred from Core parallel build / 도구별, Core 빌드에서 추정하지 않음 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

소유역·목표지점별 관측과 모의 반응을 비교해 후보 매개변수의 적용 영역과 연결 영향을 평가합니다.

Compare observed and simulated responses at subbasins/targets, accounting for parameter regions and network dependencies.

## output-integrity · 출력 파일 무결성·생성상태 점검 / Output-file integrity & completion checks

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | not-applicable |
| space | Not a governing-equation solver / 지배방정식 풀이 아님 |
| time | Not applicable; time/data alignment still checked / 해당 없음, 자료 시간 정합 검사 |
| flux | Not applicable / 해당 없음 |
| solve | Validation, mapping, state handling, optimization or reporting workflow / 검사·매핑·상태·보정·보고 절차 |
| stability | Input validity and completion checks, not CFL / 입력 유효성·완료 검사 |
| wetdry | Not independently applicable / 독립 적용 없음 |
| conservation | Preserve units, domains, time and ledger meaning / 단위·영역·시간·수지 의미 보존 |
| parallel | Tool-specific; not inferred from Core parallel build / 도구별, Core 빌드에서 추정하지 않음 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

필수 변수·차원·시간 범위·유효값·완료 상태를 확인합니다. 파일 생성 여부만으로 정상 완료를 판정하지 않습니다.

Check required variables, dimensions, time coverage, valid values and completion state; file existence alone is insufficient.

## dwnet · 1D 하천망 수리 해석 / 1D river-network hydraulics

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Network finite volumes and section geometry / 하천망 유한체적·횡단면 |
| time | vNext Backward Euler or TR-BDF2; other 1D paths differ / vNext 음해 적분, 다른 경로 별도 |
| flux | vNext HLLE; not a claim for every legacy/Project path / vNext HLLE |
| solve | Newton iteration and sparse linear solve / Newton·희소 선형계 |
| stability | CFL/step selection, residual acceptance and retry depend on path / CFL·잔차·재시도 경로별 |
| wetdry | Wet/dry geometry and nonnegative admissible state / 습윤 기하·비음수 상태 |
| conservation | Accepted storage/flux ledger; junction and external terms / 수락 저장·유량·접합부 수지 |
| parallel | Selected network ownership with MPI/OpenMP synchronization / 선택 망 소유권·동기화 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

실측 단면에서 수리량을 구하고, 동역학파는 이류 운동량까지 포함한 유한체적 공간해법과 HLLE 계열 플럭스를 사용합니다. 선택형 음해 시간적분과 비선형 반복을 구분합니다. 유역 운동파와 선택 하천의 국부관성파·동역학파를 하천망에서 연결하고 수락 경계 교환을 전달합니다. 각 해법의 적용 구간을 구분합니다. 후방 오일러법과 TR-BDF2의 각 단계에서 보존 잔차를 구성하고 Newton 반복으로 상태를 보정합니다. 잔차와 선형계 풀이의 수렴을 검사하며 시간간격 민감도와 관측 정확도는 별도입니다.

Derive hydraulic metrics from measured sections; dynamic waves retain advective momentum, using finite-volume spatial discretization and HLLE-family fluxes. Distinguish selectable implicit time integration and nonlinear iteration. Connect basin kinematic routing with selected local-inertial/dynamic-wave river reaches and transfer accepted boundary exchange; distinguish solver domains. Backward Euler and TR-BDF2 form conservation residuals at each stage and correct the state with Newton iterations. Residual and linear-solve convergence are checked separately from timestep sensitivity and observational accuracy.

## junction · 하천 분기·합류 수리해석 / Branch & confluence hydraulics

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Network finite volumes and section geometry / 하천망 유한체적·횡단면 |
| time | vNext Backward Euler or TR-BDF2; other 1D paths differ / vNext 음해 적분, 다른 경로 별도 |
| flux | vNext HLLE; not a claim for every legacy/Project path / vNext HLLE |
| solve | Newton iteration and sparse linear solve / Newton·희소 선형계 |
| stability | CFL/step selection, residual acceptance and retry depend on path / CFL·잔차·재시도 경로별 |
| wetdry | Wet/dry geometry and nonnegative admissible state / 습윤 기하·비음수 상태 |
| conservation | Accepted storage/flux ledger; junction and external terms / 수락 저장·유량·접합부 수지 |
| parallel | Selected network ownership with MPI/OpenMP synchronization / 선택 망 소유권·동기화 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

접합부 유입·유출 방향과 저장량, 연결 경계의 수량을 일관되게 처리합니다. 해법별 운동량 표현과 단순 유량 합을 구분합니다.

Reconcile junction flow directions, storage and shared interface fluxes; distinguish solver-specific momentum from simple discharge summation.

## structures · 수리구조물 / Hydraulic structures

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Reservoir lumped storage / structure interfaces / routing network / 저수지·구조물·연결망 |
| time | Stepwise release/storage update; selected forecast horizon / 단계별 방류·저류·선택 예측기간 |
| flux | Structure discharge or routed scenario flow / 구조물·시나리오 유량 |
| solve | Stage inversion, hydraulic laws and candidate evaluation / 수위 역산·수리식·대안 평가 |
| stability | Capacity, ramp, downstream limits and emergency priority / 능력·변화율·하류 제한·비상 우선순위 |
| wetdry | Head/opening validity; reverse support differs by law / 수두·개구 유효성·경로별 역류 |
| conservation | Inflow-storage-release; candidate and accepted release distinct / 유입·저류·방류·수락 구분 |
| parallel | Routing/scenario coordination, not universal parallel optimization / 경로·대안 조정, 보편적 병렬 최적화 아님 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

위어·오리피스의 수두 관계와 잠수·역류 조건을 구분하며 구조물 수리 계산과 운영 규칙을 분리합니다.

Distinguish weir/orifice head laws, submerged/reverse-flow conditions and hydraulic evaluation from operating rules.

## dam-operation · 댐·저수지 운영 / Dam & reservoir operation

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Reservoir lumped storage / structure interfaces / routing network / 저수지·구조물·연결망 |
| time | Stepwise release/storage update; selected forecast horizon / 단계별 방류·저류·선택 예측기간 |
| flux | Structure discharge or routed scenario flow / 구조물·시나리오 유량 |
| solve | Stage inversion, hydraulic laws and candidate evaluation / 수위 역산·수리식·대안 평가 |
| stability | Capacity, ramp, downstream limits and emergency priority / 능력·변화율·하류 제한·비상 우선순위 |
| wetdry | Head/opening validity; reverse support differs by law / 수두·개구 유효성·경로별 역류 |
| conservation | Inflow-storage-release; candidate and accepted release distinct / 유입·저류·방류·수락 구분 |
| parallel | Routing/scenario coordination, not universal parallel optimization / 경로·대안 조정, 보편적 병렬 최적화 아님 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

유입·방류로 저수량을 갱신하고 설정된 수위–저수량 관계를 역산합니다. 수문 수·개도·개폐속도와 방류능력을 반영하고 환경유량, 하류 허용유량 및 방류 변화율을 선택적으로 적용합니다. 비상 수위 조건은 일반 방류 제한과 적용 우선순위가 다르므로 모든 제약이 항상 동시에 충족된다고 해석하지 않습니다.

Update storage from inflow/release and invert the configured storage–stage relation. Account for gate count, opening, movement rate and release capacity, with selectable environmental-flow, downstream-flow and ramp constraints. Emergency-stage handling has a different priority from ordinary release limits; simultaneous satisfaction of every constraint is not guaranteed.

## dam-forecast · 예측 기반 사전방류·하류 제약 검토 / Forecast-based pre-release & downstream constraints

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | representative-relationship |
| space | Reservoir lumped storage / structure interfaces / routing network / 저수지·구조물·연결망 |
| time | Stepwise release/storage update; selected forecast horizon / 단계별 방류·저류·선택 예측기간 |
| flux | Structure discharge or routed scenario flow / 구조물·시나리오 유량 |
| solve | Stage inversion, hydraulic laws and candidate evaluation / 수위 역산·수리식·대안 평가 |
| stability | Capacity, ramp, downstream limits and emergency priority / 능력·변화율·하류 제한·비상 우선순위 |
| wetdry | Head/opening validity; reverse support differs by law / 수두·개구 유효성·경로별 역류 |
| conservation | Inflow-storage-release; candidate and accepted release distinct / 유입·저류·방류·수락 구분 |
| parallel | Routing/scenario coordination, not universal parallel optimization / 경로·대안 조정, 보편적 병렬 최적화 아님 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

누적된 유입의 이동 구간을 이용하는 rolling 경로와 사전 계산한 미래 유입을 읽는 prepass 경로를 구분합니다. 목표 저류량과 계획 기간으로 방류 후보를 계산하고 수위 규칙·준비시간·방류 변화율을 반영합니다. 미래 유입이 없는 rolling 계산을 완전한 미래예측 최적화로 설명하지 않습니다.

Distinguish rolling estimates from accumulated inflow and prepass estimates using previously calculated future inflows. Form release candidates from target storage and planning horizon, then apply level rules, lead time and ramp constraints. Rolling calculations without future inflows are not a full forecast optimization.

## dam-scenario · 다수 댐 운영 시나리오 비교 / Multi-reservoir operating scenarios

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | representative-relationship |
| space | Reservoir lumped storage / structure interfaces / routing network / 저수지·구조물·연결망 |
| time | Stepwise release/storage update; selected forecast horizon / 단계별 방류·저류·선택 예측기간 |
| flux | Structure discharge or routed scenario flow / 구조물·시나리오 유량 |
| solve | Stage inversion, hydraulic laws and candidate evaluation / 수위 역산·수리식·대안 평가 |
| stability | Capacity, ramp, downstream limits and emergency priority / 능력·변화율·하류 제한·비상 우선순위 |
| wetdry | Head/opening validity; reverse support differs by law / 수두·개구 유효성·경로별 역류 |
| conservation | Inflow-storage-release; candidate and accepted release distinct / 유입·저류·방류·수락 구분 |
| parallel | Routing/scenario coordination, not universal parallel optimization / 경로·대안 조정, 보편적 병렬 최적화 아님 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

댐·합류·하류 관리지점을 네트워크로 구성해 복수 방류 대안을 추적합니다. 도달시간·감쇠·저류 변화와 하류 유량을 평가하며 후보별 초과량, 방류 변화 및 저류 관련 평가량을 비교합니다. 이는 선택된 추적 경로에 따른 시나리오 평가이며 모든 대안을 완전 동역학파로 재계산하거나 전역 최적해를 보장하는 것은 아닙니다. 실제 운영규칙·목적함수 가중치는 공개 대상이 아닙니다.

Represent dams, junctions and downstream control points as a network and route alternative releases. Evaluate travel time, attenuation, storage change and downstream flow, and compare exceedance, release-change and storage-related metrics. This is scenario evaluation under the selected routing path, not necessarily full dynamic-wave reruns of every alternative or a global optimum. Actual operating rules and objective weights are outside public scope.

## coupling · 양방향 1D-2D 연계 / Bidirectional 1D-2D coupling

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Cell volume and face unit-discharge / 셀 체적·격자면 단위폭 유량 |
| time | Local acceleration update with semi-implicit friction / 국부가속도·반음해 마찰 |
| flux | Head-gradient face discharge; no advective momentum flux / 수면경사 면유량 |
| solve | Local face updates; coupled reconciliation is separate / 면 갱신·연계 조정 구분 |
| stability | Wave/transport step limits and donor-volume restriction / 파속·가용체적 시간 제한 |
| wetdry | Wet face depth, dry cutoff and available volume / 습윤면 수심·마름·가용량 |
| conservation | Shared face water volume; coupled budget checked separately / 공유 면체적·연계수지 별도 |
| parallel | Domain/ownership synchronization; configuration dependent / 영역·소유권 동기화 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

지원되는 1D 하천–수평 2D 국부관성파 조합에서 수위차에 따른 월류·복귀를 계산하고 수락 교환체적을 양쪽에 반대 부호로 반영합니다. 최신 1D 동역학파–Full SWE 양방향 연계는 현행 승인 기준의 지원 조합에 포함하지 않습니다.

For supported 1D river–horizontal 2D local-inertial combinations, evaluate overflow/return from head differences and apply the accepted volume with opposite signs. Latest 1D dynamic-wave–Full SWE bilateral coupling is outside the currently approved supported combinations.

## local-inertia · 2D 국부관성(Local Inertia) 범람 / 2D Local-Inertia floodplain analysis

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Cell volume and face unit-discharge / 셀 체적·격자면 단위폭 유량 |
| time | Local acceleration update with semi-implicit friction / 국부가속도·반음해 마찰 |
| flux | Head-gradient face discharge; no advective momentum flux / 수면경사 면유량 |
| solve | Local face updates; coupled reconciliation is separate / 면 갱신·연계 조정 구분 |
| stability | Wave/transport step limits and donor-volume restriction / 파속·가용체적 시간 제한 |
| wetdry | Wet face depth, dry cutoff and available volume / 습윤면 수심·마름·가용량 |
| conservation | Shared face water volume; coupled budget checked separately / 공유 면체적·연계수지 별도 |
| parallel | Domain/ownership synchronization; configuration dependent / 영역·소유권 동기화 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

국부가속도와 수면경사·마찰을 유지하고 이류 운동량을 생략합니다. 면 유량을 반음해 마찰 처리와 함께 갱신하고 저장량을 보존합니다.

Retain local acceleration, surface slope and friction but omit advective momentum. Update face flow with semi-implicit friction and conserve storage.

## fullswe · 2D 완전 천수방정식(Full SWE) / 2D full shallow-water equations (Full SWE)

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Finite volume; selectable limited linear reconstruction / 유한체적·제한 선형 재구성 |
| time | Euler or two-stage RK2 where supported / 지원 경로 Euler·2단계 RK2 |
| flux | HLL / HLLC / HLLC-Hybrid |
| solve | Explicit flux update; not a global Newton solve / 명시적 플럭스 갱신 |
| stability | Wave-speed CFL plus source/boundary/output/transport limits / 파속 CFL·경계·수송 제한 |
| wetdry | Nonnegative depth, dry momentum reset and correction accounting / 비음수·마른 셀 운동량·보정량 기록 |
| conservation | Water and momentum fluxes; sources and positivity corrections reported / 수량·운동량 플럭스·소스·보정 |
| parallel | OpenMP kernels; online/static/patch scope differs / OpenMP, 실행 구성별 범위 상이 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

수심과 두 방향 운동량을 보존형으로 갱신하며 HLL 계열 플럭스, 지형·마찰 소스, 마름·젖음과 선택형 공간/시간 기법을 사용합니다. 수심과 두 방향 운동량을 보존변수로 사용합니다. 정수압과 이류 운동량을 각 방향 플럭스에 포함하고 지형·마찰·외부 소스를 별도로 처리합니다. HLL, HLLC 및 HLLC-Hybrid 계산 경로가 구현되어 있습니다. Hybrid는 면 상태에 따라 HLL 또는 HLLC를 선택합니다. 실제 지원 격자·경계·연계 조합은 별도 확인합니다.

Conservatively advance depth and both momentum components using HLL-family fluxes, terrain/friction sources, wet/dry treatment and selectable space/time methods. Use depth and both horizontal momenta as conserved variables. Directional fluxes include hydrostatic pressure and advective momentum, with separate terrain, friction and external sources. HLL, HLLC and HLLC-Hybrid flux paths are implemented. The hybrid selects HLL or HLLC according to interface conditions; supported grid, boundary and coupling combinations remain scoped.

## multires · 다중해상도·관심영역(Patch) 2D / Multi-resolution & local-area (Patch) 2D

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Finite volume; selectable limited linear reconstruction / 유한체적·제한 선형 재구성 |
| time | Euler or two-stage RK2 where supported / 지원 경로 Euler·2단계 RK2 |
| flux | HLL / HLLC / HLLC-Hybrid |
| solve | Explicit flux update; not a global Newton solve / 명시적 플럭스 갱신 |
| stability | Wave-speed CFL plus source/boundary/output/transport limits / 파속 CFL·경계·수송 제한 |
| wetdry | Nonnegative depth, dry momentum reset and correction accounting / 비음수·마른 셀 운동량·보정량 기록 |
| conservation | Water and momentum fluxes; sources and positivity corrections reported / 수량·운동량 플럭스·소스·보정 |
| parallel | OpenMP kernels; online/static/patch scope differs / OpenMP, 실행 구성별 범위 상이 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

배경 격자와 세밀한 관심영역의 수위–저장 관계 및 공유 경계 교환을 연결합니다. 해법별 지원 구성을 확인합니다.

Connect stage–storage relationships and shared interface volumes across background and fine patches; verify supported solver configurations.

## flood-extras · 2D 직접강우·배수·구조물·물질추적 / 2D rainfall, drainage, structures & material tracking

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Finite volume; selectable limited linear reconstruction / 유한체적·제한 선형 재구성 |
| time | Euler or two-stage RK2 where supported / 지원 경로 Euler·2단계 RK2 |
| flux | HLL / HLLC / HLLC-Hybrid |
| solve | Explicit flux update; not a global Newton solve / 명시적 플럭스 갱신 |
| stability | Wave-speed CFL plus source/boundary/output/transport limits / 파속 CFL·경계·수송 제한 |
| wetdry | Nonnegative depth, dry momentum reset and correction accounting / 비음수·마른 셀 운동량·보정량 기록 |
| conservation | Water and momentum fluxes; sources and positivity corrections reported / 수량·운동량 플럭스·소스·보정 |
| parallel | OpenMP kernels; online/static/patch scope differs / OpenMP, 실행 구성별 범위 상이 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

선택한 2D 경로에 직접강우·배수·구조물·추적자를 연결합니다. Full SWE 계산 루프에는 입자 시간간격 제한, 이동 및 출력 호출이 존재합니다. 다만 현재 온라인 연계 호출 전체에서 입자 상태가 전달되는 것으로 확인되지 않아 일반적인 통합 실행 지원과 구분합니다. 입자 위치·개수는 반응성 수질농도가 아닙니다.

Connect direct rainfall, drainage, structures and tracers to the selected 2D path. The Full SWE loop contains particle timestep limiting, advancement and output calls. Particle state is not confirmed as passed through all current online coupling callers, so this is distinct from general integrated-run support. Particle locations/counts are not reactive water-quality concentrations.

## sed-hill · 사면 유사·침식·퇴적 / Hillslope sediment, erosion & deposition

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | source-checked-representative |
| space | Selected slope/channel stores and water interfaces / 선택 사면·하천 저장·물 교환 |
| time | Selected water step; not all hydraulic solvers support sediment / 수량 단계, 유사 지원 범위 별도 |
| flux | Capacity/settling for sediment; donor mass for conservative dye / 유사 운반능·침강, Dye 공여측 질량 |
| solve | Process-dependent mass update / 과정별 질량 갱신 |
| stability | Available mass/water, finite concentration / 가용 질량·수량·유한 농도 |
| wetdry | Dry water volume requires path-specific handling / 건조 체적 경로별 처리 |
| conservation | Supply/transport/deposition mass ledger / 공급·수송·퇴적 질량수지 |
| parallel | Accepted flow and mass synchronization where supported / 지원 경로 수락 유량·질량 동기화 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

Govers 계열의 대표 운반능 관계입니다. Everaert 계열의 별도 경로와 침강 계산도 존재합니다. 입경·단위·적용 조건을 구분하며 기존 운동파 유사 범위로 한정합니다.

Representative Govers-family capacity relation; a separate Everaert-family path and settling calculation also exist. Distinguish grain-size units and applicability; limited to legacy kinematic-wave sediment.

## sed-river · 하천 유사이송 / River sediment transport

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | source-checked-representative |
| space | Selected slope/channel stores and water interfaces / 선택 사면·하천 저장·물 교환 |
| time | Selected water step; not all hydraulic solvers support sediment / 수량 단계, 유사 지원 범위 별도 |
| flux | Capacity/settling for sediment; donor mass for conservative dye / 유사 운반능·침강, Dye 공여측 질량 |
| solve | Process-dependent mass update / 과정별 질량 갱신 |
| stability | Available mass/water, finite concentration / 가용 질량·수량·유한 농도 |
| wetdry | Dry water volume requires path-specific handling / 건조 체적 경로별 처리 |
| conservation | Supply/transport/deposition mass ledger / 공급·수송·퇴적 질량수지 |
| parallel | Accepted flow and mass synchronization where supported / 지원 경로 수락 유량·질량 동기화 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

하도 유사 경로는 유속·경사·입경에 의한 운반능과 유사 공급·퇴적을 연결합니다. LI/DW native 유사는 지원 완료로 안내하지 않습니다.

Channel sediment links velocity/slope/grain-size-dependent capacity to supply and deposition. Native LI/DW sediment is not advertised as completed.

## dye · 보존성 물질·염료 추적 / Conservative material & dye tracking

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Selected slope/channel stores and water interfaces / 선택 사면·하천 저장·물 교환 |
| time | Selected water step; not all hydraulic solvers support sediment / 수량 단계, 유사 지원 범위 별도 |
| flux | Capacity/settling for sediment; donor mass for conservative dye / 유사 운반능·침강, Dye 공여측 질량 |
| solve | Process-dependent mass update / 과정별 질량 갱신 |
| stability | Available mass/water, finite concentration / 가용 질량·수량·유한 농도 |
| wetdry | Dry water volume requires path-specific handling / 건조 체적 경로별 처리 |
| conservation | Supply/transport/deposition mass ledger / 공급·수송·퇴적 질량수지 |
| parallel | Accepted flow and mass synchronization where supported / 지원 경로 수락 유량·질량 동기화 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

하천의 수락 물량과 보존성 질량을 연결해 농도를 계산하는 수송 경로입니다. 사면·토양 전체 반응성 수질 및 다중입도 유사와 구분합니다.

Transport conservative mass using accepted river water transfers to compute concentration; distinguish full soil/slope transport, reactive water quality and multi-size sediment.

## wq · 수질 과정 모듈 / Water-quality process module

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | not-applicable |
| space | Not a governing-equation solver / 지배방정식 풀이 아님 |
| time | Not applicable; time/data alignment still checked / 해당 없음, 자료 시간 정합 검사 |
| flux | Not applicable / 해당 없음 |
| solve | Validation, mapping, state handling, optimization or reporting workflow / 검사·매핑·상태·보정·보고 절차 |
| stability | Input validity and completion checks, not CFL / 입력 유효성·완료 검사 |
| wetdry | Not independently applicable / 독립 적용 없음 |
| conservation | Preserve units, domains, time and ledger meaning / 단위·영역·시간·수지 의미 보존 |
| parallel | Tool-specific; not inferred from Core parallel build / 도구별, Core 빌드에서 추정하지 않음 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

비활성·재개발 대상; 활성 반응성 수질 지원 아님

Disabled/redevelopment; not active reactive water-quality support

## parallel · 단일·병렬계산(OpenMP·MPI) / Serial & parallel execution (OpenMP/MPI)

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Not a governing-equation solver / 지배방정식 풀이 아님 |
| time | Not applicable; time/data alignment still checked / 해당 없음, 자료 시간 정합 검사 |
| flux | Not applicable / 해당 없음 |
| solve | Validation, mapping, state handling, optimization or reporting workflow / 검사·매핑·상태·보정·보고 절차 |
| stability | Input validity and completion checks, not CFL / 입력 유효성·완료 검사 |
| wetdry | Not independently applicable / 독립 적용 없음 |
| conservation | Preserve units, domains, time and ledger meaning / 단위·영역·시간·수지 의미 보존 |
| parallel | Tool-specific; not inferred from Core parallel build / 도구별, Core 빌드에서 추정하지 않음 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

공유메모리 OpenMP와 프로세스 분할 MPI에서 상하류 의존성·경계 동기화·출력 집계를 고려합니다. 시간과 결과 재현성은 동일 조건으로 비교합니다.

Account for routing dependencies, interface synchronization and output aggregation under shared-memory OpenMP and distributed MPI. Compare timing/reproducibility under matched conditions.

## netcdf · NetCDF 통합 결과 출력 / Integrated NetCDF output

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | not-applicable |
| space | Not a governing-equation solver / 지배방정식 풀이 아님 |
| time | Not applicable; time/data alignment still checked / 해당 없음, 자료 시간 정합 검사 |
| flux | Not applicable / 해당 없음 |
| solve | Validation, mapping, state handling, optimization or reporting workflow / 검사·매핑·상태·보정·보고 절차 |
| stability | Input validity and completion checks, not CFL / 입력 유효성·완료 검사 |
| wetdry | Not independently applicable / 독립 적용 없음 |
| conservation | Preserve units, domains, time and ledger meaning / 단위·영역·시간·수지 의미 보존 |
| parallel | Tool-specific; not inferred from Core parallel build / 도구별, Core 빌드에서 추정하지 않음 |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

격자·시간·변수·단위·결측값의 의미를 명시하고 계산 결과와 후처리의 좌표·시간 연결을 검사합니다.

Define grid, time, variables, units and missing values; check coordinate/time correspondence between engine output and postprocessing.

## viewer · FloodViewer 결과 분석 / FloodViewer result analysis

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | not-applicable |
| space | Not a governing-equation solver / 지배방정식 풀이 아님 |
| time | Not applicable; time/data alignment still checked / 해당 없음, 자료 시간 정합 검사 |
| flux | Not applicable / 해당 없음 |
| solve | Validation, mapping, state handling, optimization or reporting workflow / 검사·매핑·상태·보정·보고 절차 |
| stability | Input validity and completion checks, not CFL / 입력 유효성·완료 검사 |
| wetdry | Not independently applicable / 독립 적용 없음 |
| conservation | Preserve units, domains, time and ledger meaning / 단위·영역·시간·수지 의미 보존 |
| parallel | Tool-specific; not inferred from Core parallel build / 도구별, Core 빌드에서 추정하지 않음 |
| reviewLevel | website description checked; external application source NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

공간 분포·침수심·시계열 조회 및 계산 시각 연계를 통해 수평 수리 결과를 분석합니다. Viewer 표시와 실제 수치해석은 구분합니다.

Analyze horizontal hydraulic outputs through spatial fields, inundation depth and synchronized time-series views; visualization is not a solver.

## inputstudio · InputStudio 입력자료 작성·점검 / InputStudio input authoring & checks

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | not-applicable |
| space | Not a governing-equation solver / 지배방정식 풀이 아님 |
| time | Not applicable; time/data alignment still checked / 해당 없음, 자료 시간 정합 검사 |
| flux | Not applicable / 해당 없음 |
| solve | Validation, mapping, state handling, optimization or reporting workflow / 검사·매핑·상태·보정·보고 절차 |
| stability | Input validity and completion checks, not CFL / 입력 유효성·완료 검사 |
| wetdry | Not independently applicable / 독립 적용 없음 |
| conservation | Preserve units, domains, time and ledger meaning / 단위·영역·시간·수지 의미 보존 |
| parallel | Tool-specific; not inferred from Core parallel build / 도구별, Core 빌드에서 추정하지 않음 |
| reviewLevel | website description checked; external application source NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

입력자료 탐색·편집·검사와 모의 실행·결과 연계를 지원하는 별도 도구입니다. 정식 배포 및 실제 통합시험 범위를 구분합니다.

Separate tool for input browsing, editing, validation, run launch and result linkage; distinguish official release and tested integration.

## estuary · Estuary2DV 종·연직 2차원 하구 해석 / Estuary2DV longitudinal–vertical estuary hydraulics

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | existing-relationship |
| space | Width-averaged fixed-z partial cells / 폭평균 고정 표고 부분 셀 |
| time | Selectable explicit/semi-implicit hydraulic paths / 선택형 수리 시간적분 |
| flux | Donor transport; optional limited salt FCT / 공여측 수송·선택형 염분 FCT |
| solve | Free-surface/transport solves; distributed GMRES in owned path / 자유수면·수송, owned 분산 GMRES |
| stability | Trial acceptance, transport bounds and supported Ri mixing / 시험단계 수락·수송 범위·Ri 혼합 |
| wetdry | Partial wet volume, valid apertures; fully submerged native gates / 부분 습윤·유효 개구·완전 잠수 수문 |
| conservation | Water, heat and salt ledgers including gate/lateral transfers / 수량·열·염분·수문·측방수지 |
| parallel | Owned MPI halo exchange and selected OpenMP loops / 소유영역 MPI 경계교환·선택 OpenMP |
| reviewLevel | method-family source review; exhaustive branch proof NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

실측 단면 폭과 고정 표고층의 부분 셀로 습윤 체적을 계산합니다. 정수압·Boussinesq 근사, 선택형 EOS-80 밀도와 경압력, 보존형 열·염분 수송을 사용합니다. 선택형 염분 FCT는 보정 플럭스를 제한하며 Richardson 수 기반 혼합은 지원 조건에서 적용합니다. 반음해 자유수면 및 분산 GMRES 경로를 구분하고 실행 방식에 맞는 출력·재시작을 사용합니다. 1D 완료 결과를 경계로 읽는 순차 해석이며 결과를 Core로 되돌리지 않습니다.

Compute wet volumes using measured section widths and fixed-elevation partial cells. Use hydrostatic/Boussinesq assumptions, selectable EOS-80 density/baroclinic pressure and conservative heat/salt transport. Optional salt FCT limits correction fluxes; Richardson-number mixing is configuration dependent. Distinguish semi-implicit free-surface and distributed GMRES paths and use matching output/restart support. Sequential domains read completed 1D results as boundaries without returning results to Core.

## river-viewer · 1D 하천수리 결과 분석 Viewer / 1D river-hydraulics results viewer

| 항목 / Item | 검토 / Review |
|---|---|
| 식의 성격 | not-applicable |
| space | Not a governing-equation solver / 지배방정식 풀이 아님 |
| time | Not applicable; time/data alignment still checked / 해당 없음, 자료 시간 정합 검사 |
| flux | Not applicable / 해당 없음 |
| solve | Validation, mapping, state handling, optimization or reporting workflow / 검사·매핑·상태·보정·보고 절차 |
| stability | Input validity and completion checks, not CFL / 입력 유효성·완료 검사 |
| wetdry | Not independently applicable / 독립 적용 없음 |
| conservation | Preserve units, domains, time and ledger meaning / 단위·영역·시간·수지 의미 보존 |
| parallel | Tool-specific; not inferred from Core parallel build / 도구별, Core 빌드에서 추정하지 않음 |
| reviewLevel | website description checked; external application source NOT VERIFIED |
| runtimeValidation | NOT RUN in this website audit; prior trials are not universal field validation |
| distribution | NOT VERIFIED against the current official installer |

종단·횡단·시계열을 단면 식별자와 계산 시각으로 연결하여 1D 결과를 확인합니다. 지원되는 연직 결과 형식과 배포 범위는 별도로 확인합니다.

Link longitudinal, cross-section and time-series views by section identity and simulation time; verify supported vertical-output formats and distribution separately.
