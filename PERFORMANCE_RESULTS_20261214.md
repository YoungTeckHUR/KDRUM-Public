# K-DRUM measured performance / 대표 실유역 모의 성능

**Measured 2026-12-13 · Core v3.0.5.20 development line / 개발 계열**

| 시험유역 / Test case | 면적 / Modeled area (km²) | 수문 격자 / Grid | 활성 격자 / Active cells | 모의기간 / Simulated hours | DT | 전체 실행시간 / Wall time |
|---|---:|---:|---:|---:|---:|---:|
| 남강댐 / Namgang Dam | 2,286.75 | 500 m | 9,147 | 168 h | 1,200 s | 23.36 s |
| 섬진강 전체 시험유역 / Seomjin full test basin | 4,913.6875 | 250 m | 78,619 | 335 h | 1,200 s | 125.06 s |

## 측정 조건 / Scope

Windows laptop · Intel Fortran Release x64 · OpenMP 4 threads · hourly outputs. End-to-end wall time includes setup, initialization, simulation and output. Three-run medians: Namgang 23.20–24.33 s; Seomjin 124.61–125.11 s. Areas are active cell count × cell area.

공간 강우 배분, 초기화, 분포형 수문, 운동파 사면·하도 추적, 저수지 운영, 물수지 및 NetCDF 출력을 포함한다. 실제 증발산은 0이며 수온·용질·1D/2D 수리 계산은 포함하지 않는다. 이후 등록된 개발 정본과 별도 빌드로 측정한 값이다.

Spatial rainfall mapping, initialization, distributed hydrology, kinematic hillslope/channel routing, reservoir operation, balance and NetCDF output were included. Actual ET was zero; heat, solute and 1D/2D hydraulic solvers were excluded. These are measurements of the earlier development build, not the later registered executable.

## 고해상도·하구 적용사례 / Additional representative domains

- Namgang Dam 250 m: 36,508 active DEM cells, 2,281.75 km² modeled area. This is a separate high-resolution test input; 500 m results and timings must not be attributed to it.
- Nakdong River estuary: longitudinal–vertical 2DV. Distinguish full-section analysis from archived research runs with approximate geometry. Their output and timing conditions are not interchangeable.

## 실제 결과 / Actual results

Both full-basin kinematic-wave runs passed the water-balance check. The Seomjin 335 h physical-interval integrated balance is rainfall 2853656434.50 m³, outlet 2758188800.02 m³, storage change 95467870.41 m³, ET/loss 0 m³, residual -235.94 m³ (-0.00000827% of rainfall). Hourly hydrographs are archived simulated values, not observations.

## 적용 한계 / Interpretation limits

계산성능, 수치 보존성, 재현성과 관측 정확도는 별개의 평가 항목이다. 서로 다른 유역·해상도·기능·실행파일의 결과를 합치지 않는다. 공개 자료에는 제한된 원본 입력, 운영 규칙, 관측 원자료와 내부 식별정보를 포함하지 않는다.

Performance, conservation, reproducibility and observational accuracy are separate. Do not combine runs with different domains, grids, functions or executable identities.
