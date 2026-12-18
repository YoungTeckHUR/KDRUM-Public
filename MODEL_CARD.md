# K-DRUM Model Card — Current technical summary

**검토일 / Reviewed: 2026-11-30**

**2026-12-13 개발 현황 / Development update:** [Core 개발 정본 및 검증 범위 / Core baseline and validation scope](DEVELOPMENT_UPDATE_20261213.md).

K-DRUM은 1차원 하천망과 2차원 범람원 사이에서 오가는 물의 양을 양쪽 물수지에 반영합니다. 이 양방향 연계에는 2차원 국부관성 해법을 사용합니다. 전체 천수방정식(Full SWE) 해법은 지원하는 격자와 경계조건에서 별도로 선택합니다.

The coupled calculation accounts for the same exchange volume in both the 1D river and 2D floodplain balances. It uses the local-inertial solver on the floodplain. The full shallow-water equations (Full SWE) are available separately for supported grids and boundaries.

유역별 정확도는 관측자료와 비교해 평가합니다. 공식 배포판에 포함된 기능과 이용 조건은 [MyWater K-Series 배포 목록](https://www.water.or.kr/kor/board/index.do?bid=BD_00026&menuId=15_126_128&mode=list)에서 확인할 수 있습니다.

## Identity / 모형 구성

**K-DRUM (K-water Distributed Rainfall-runoff Model)**은 격자별로 계산한 유출량을 하천망 수리 해석과 범람원 해석에 활용하는 물리 기반 분포형 모형입니다.

K-DRUM is a physically based distributed model that connects runoff from individual cells to river and floodplain hydraulics.

## Main methods / 주요 방법론

Grid rainfall (station IDW and gridded/radar inputs), Green–Ampt infiltration, A/B/C/D storage and runoff, moisture-limited ET, snow accumulation/melt and kinematic routing form the hydrological foundation. Current 1D hydraulics distinguishes local-inertial and dynamic-wave paths. The dynamic-wave path uses conservative finite-volume fluxes, cross-section geometry and implicit Backward Euler/TR-BDF2 with nonlinear iteration. 2D local inertia uses previous face flow, surface-gradient forcing and semi-implicit friction; Full SWE includes advective momentum for supported configurations. Shared accepted exchange volumes connect river and floodplain balances.

## Data and results / 자료와 결과

Terrain, land cover, soil/depth, forcing and initial states define the hydrological project. Sections, boundaries, roughness, structures and exchange geometry define hydraulic applications. Outputs include discharge, stage, water storage, water-balance residuals, depth/velocity/inundation and NetCDF/time-series datasets. Coordinate, timestamp, domain and unit consistency are required when comparing products.

## Tools and research / 도구·연구 구분

Estuary2DV is an optional module in K-DRUM Core. It uses completed 1D river results as boundary conditions to calculate flow, water temperature and salinity along the estuary and through the water column. The estuary calculation does not feed back into the 1D solution.

K-DRUM includes conservative tracer transport. Sediment transport is available under specified kinematic-wave conditions. Reactive water-quality processes are disabled. The [program guide](https://youngteckhur.github.io/KDRUM-Public/#programs) explains what Studio and the river and floodplain viewers do. Check [official distribution](https://youngteckhur.github.io/KDRUM-Public/#download) for availability by release.

## Distribution / 배포

This public repository shares technical descriptions, not production source or executables. Use [MyWater K-Series](https://www.water.or.kr/kor/board/index.do?bid=BD_00026&menuId=15_126_128&mode=list) and its [terms](https://www.water.or.kr/kor/menu/sub.do?menuId=15_126_127). See [current capability scope](DEVELOPMENT_STATUS.md), [methods](TECHNICAL_METHODS.md) and [research references](PUBLICATIONS.md).
