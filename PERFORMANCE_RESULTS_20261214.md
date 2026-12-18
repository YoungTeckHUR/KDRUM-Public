# 운동파 강우유출 계산시간 / Kinematic-wave runoff timing

개발 버전으로 강우유출 계산에 걸린 시간을 측정했습니다. 실제 홍수의 재현 여부와 예측 정확도는 이 시험으로 평가할 수 없습니다.

This development-build test measures elapsed time. It cannot establish flood reconstruction or forecast accuracy.

| 측정 항목 / Test condition | 값 / Value |
|---|---|
| 격자 간격 / Grid spacing | 250 m |
| 활성 격자 / Active cells | 78,619 |
| 모의 기간 / Simulated duration | 335 h |
| 계산 간격 / Time step | 1,200 s |
| 실행 환경 / Environment | Windows laptop, Intel Fortran x64 Release, OpenMP 4 threads |
| 3회 실행시간 범위 / Range across three runs | 124.61–125.11 s |
| 전체 실행시간 중앙값 / Median elapsed time | **125.06 s** |

초기화, 강우 공간배분, 사면·하도 운동파 계산, 저수지 운영, 물수지 계산과 시간별 NetCDF 출력을 포함했습니다. 실제 증발산량은 0으로 설정했습니다. 수온·용질 및 1차원·2차원 수리 해석은 제외했습니다. 전체 연계 계산시간이나 MPI 성능은 별도로 측정해야 합니다.

The timed workload included setup, rainfall mapping, hillslope and channel routing, reservoir operation, water balance and hourly NetCDF output. Actual evapotranspiration was zero. The workload excluded thermal, solute, 1D and 2D hydraulic calculations. Fully coupled performance and MPI scaling require separate tests.

[계산 성능과 공개 연구](https://youngteckhur.github.io/KDRUM-Public/ko/#research) · [Timing and publications](https://youngteckhur.github.io/KDRUM-Public/#research)
