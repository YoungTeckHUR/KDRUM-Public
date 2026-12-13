# K-DRUM measured performance / 실유역 모의 성능

**Measured 2026-12-13 · Core v3.0.5.20 development line / 개발 계열**

| 시험유역 / Test case | 면적 / Modeled area (km²) | 수문 격자 / Hydrologic grid | 활성 수문격자 / Active cells | 모의기간 / Simulated hours | DT | 전체 실행시간 / Wall time |
|---|---:|---:|---:|---:|---:|---:|
| 남강댐 / Namgang Dam | 2,286.75 | 500 m | 9,147 | 168 h | 1,200 s | 23.36 s |
| 섬진강 전체 시험유역 / Seomjin full test basin | 4,913.6875 | 250 m | 78,619 | 335 h | 1,200 s | 125.06 s |
| 섬진강 국부 연계 / Seomjin local coupled trial | 133.24 | 200 m | 3,331 | 72 h | 1,200 s | 24.66 s |

## 시험 조건 / Scope

- 공통: Windows 노트북, Intel Fortran Release x64, OpenMP 4 threads, 시간별 결과 출력. 전체 실행시간은 입력 준비, 초기화, 본모의, 출력 포함. 면적은 활성 수문격자 수 × 격자면적.
- Common: Windows laptop, Intel Fortran Release x64, four OpenMP threads, hourly outputs. End-to-end wall time includes setup, initialization, simulation and output. Modeled area is active hydrologic cells times cell area.
- 남강·섬진강 전체 시험유역: 동일한 고정 DT 비교의 1,200 s 사례, 3회 중앙값. 남강 범위 23.20–24.33 s, 섬진강 124.61–125.11 s. 공간 강우, 초기화, 분포형 수문, 운동파 사면·하도 추적, 저수지 운영, 물수지 및 NetCDF. 실제 증발산 0, 수온·용질·1D/2D 수리 제외. 이후 등록된 개발 정본과는 별도 빌드.
- Full-basin cases: fixed 1,200 s runs in the same sensitivity experiment; three-run medians and ranges above. Spatial rainfall, initialization, distributed hydrology, kinematic hillslope/channel routing, reservoir operation, water balance and NetCDF. Actual ET was zero; heat, solute and 1D/2D hydraulic solvers were not active. Earlier development build than the later registered baseline.
- 국부 연계 시험: 200 m 수문격자 3,331개(전체 직사각형 배열 4,260), 50 m 범람 활성 셀 793개, 10 m DEM, 1D 하천 셀 105개·횡단면 107개, 216개 본모의 시간단계. 격자 수문, 운동파 유출, 증발산, 하천망 수리, 저수지 운영, 2D 국부관성 및 양방향 교환 포함. 등록된 개발 정본의 단일 측정값.
- Local coupled case: 3,331 active 200 m hydrologic cells (4,260 rectangular array entries), 793 active 50 m flood cells, 10 m DEM, 105 1D river cells, 107 sections and 216 main steps. Includes distributed hydrology, kinematic runoff, ET, 1D hydraulics, reservoir operation, 2D local inertia and bidirectional exchange. Single measured run of later registered development baseline.

## 실제 결과 / Actual results

72 h coupled trial: basin water-balance residual −0.0177% relative to rainfall volume; end-of-run cumulative 1D–2D exchange discrepancy 0 m³. ST, OMP, MPI with two/four ranks passed the test; saved physical results were consistent, with roundoff-level differences in MPI aggregate ledgers. Existing functions also passed eight scoped regressions. Hourly outlet and relative-stage charts were derived from actual archived modeled outputs, without smoothing. Negative flows are retained. The full-basin hydrographs are the fixed 1,200 s simulations, not observations.

## 적용 한계 / Interpretation limits

수치 보존성, 실행 재현성 및 계산시간은 관측 정확도와 별개입니다. 다른 유역, 하드웨어, 활성 모듈, 출력 설정 또는 공식 배포본에 이 성능을 그대로 적용하지 않습니다. 공개 그래프에는 제한된 원본 입력, 운영 규칙, 관측 원자료와 내부 식별정보를 포함하지 않습니다.

Numerical conservation, reproducibility and elapsed time are separate from observation-based accuracy. Do not extrapolate to other basins, hardware, active modules, output settings or the official public distribution. Public charts exclude restricted inputs, operating rules, raw observations and internal identifiers.
