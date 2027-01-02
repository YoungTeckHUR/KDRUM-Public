# K-DRUM 개발·검증 현황 / Development and validation update

**2026-12-30 · Core v3.0.5.29 (development baseline / 개발 정본)**

이전 기준은 2026-12-13의 Core v3.0.5.20입니다. / The previous baseline was Core v3.0.5.20 (2026-12-13).

## 개발 현황

- 개발 정본이 **v3.0.5.29**로 갱신되었고 해당 OMP 실행파일이 정본으로 등록되었습니다. 두 기본 예제의 기동, 섬진강 335시간 선택 재생의 수치·보존 검사를 통과했습니다. 핫스타트와 MPI 호환 형식은 유지됩니다.
- **저장 결과 범람 선별**: 저장된 1D·2D 결과를 읽어 범람 후보 면적과 지도를 만드는 선택 기능이 추가되었습니다. 제방 구획이 확인되지 않은 구간은 미확정으로 남기며, 수심·유속·배수를 새로 계산하는 기능이 아닙니다.
- **합류부와 댐**: 합류부 단면·길이를 바꿔 다시 실행하는 선택 재생과, 댐 수위를 혼합 유입과 분리해 다루는 방식을 시험했습니다. 운영 기본 단면·길이는 바꾸지 않았습니다.
- **최적화 보정**: 매개변수 최적화의 계산 영역, 시료 검증, 병렬 실행 중 상태 복원을 정리했습니다.
- **2D 신속 진단**: 선택형 2D 경로의 실행 전 점검과 제한된 실행시간 진단을 추가했습니다.

## 계산시간 (조건을 구분하여 읽으십시오)

계산시간은 장비, 스레드 수, 계산 범위와 출력 설정에 따라 달라지므로 아래 값을 서로 직접 비교하지 마십시오. 모두 단일 유역·단일 사상의 경과시간이며 정확도나 다른 유역의 성능을 보증하지 않습니다.

| 시험 / Test | 조건 / Conditions | 결과 / Result |
|---|---|---|
| 운동파 유출 (공개, 2026-12-14) | 섬진강 250 m, 78,619셀, 335 h, 1,200 s, 노트북 OMP 4스레드, 3회 | 중앙값 125.06 s ([상세](PERFORMANCE_RESULTS_20261214.md)) |
| 1D 동역학파 결합, v3.0.5.29 | 섬진강 335 h, 동일 실행파일·OMP 4스레드, 형상·경계 조건이 다른 3개 설정을 각 1회 | 382 s와 381 s (모의 하루당 약 27.3 s). 구간 길이를 줄인 설정은 656 s (47.0 s) |
| **시험 중인 개선, 정식 배포 전** 운동파 병렬·재배분 | 섬진강 335 h, 출력·댐 4개·가상저수지 7개·강우 품질검토 포함, 노트북 OMP 1·2·4·6, 정본과 후보 각 3회씩 교차 실행 | 같은 스레드에서 정본 대비 본 모의 시간 중앙값 **49.5% 단축**(OMP 6, 145.6 s). 60회 모두 1,005단계 완료·물수지 통과·정본과 결과 일치 |

- 세 번째 항목은 **승격·배포 전 후보**의 결과이며 공개 정본과 배포판의 성능이 아닙니다. 정본 중 가장 빠른 설정(OMP 4)과 비교하면 36.8% 짧았습니다. 병렬화 기여율은 분리하지 않았고, 부하 재배분 기능의 효과는 관측되지 않았습니다.
- 첫째 항목과 셋째 항목은 장비와 출력 조건이 다르므로 125.06 s와 145.6 s의 대소를 비교할 수 없습니다.
- 저장 결과 범람 선별은 50 m 격자의 섬진강 335 h 결과에서 약 4–5 s가 걸렸습니다. 선별 결과는 범람 후보이며 실제 침수 범위나 제방 월류량의 판정이 아닙니다.

## 검증 범위와 한계

- 섬진강 합류부 시험에서 모의 수위 첨두가 점검 지점의 관측보다 이르게 나타났고, 이를 바로잡기 위해 운영 기본 단면·길이·관측 시각을 바꿀 근거는 확인되지 않았습니다.
- 모든 시험 사례에서 음수심, NaN, 발산과 미복구 소단계는 없었고 물수지 잔차는 작았습니다. 이는 수치 건전성 확인이며 관측 정확도 검증이 아닙니다.
- 새 단면의 범람면적과 상세 2D 정확도는 판정하지 않았습니다.
- 관측 기반 정확도, 실유역별 검보정, 공식 배포는 별개입니다. 본 기술자료는 신규 설치파일 배포를 의미하지 않습니다. MyWater 배포본의 버전과 포함 기능은 별도로 확인하십시오.

## Development and validation (English)

- The development baseline is now **Core v3.0.5.29**, and its OMP executable is registered. Startup of the two base samples and numerical and conservation checks of a selected 335-hour Seomjin replay passed. HotStart and MPI compatibility formats are unchanged.
- New or refined optional paths: screening of stored 1D/2D results for flood candidates (areas and offline maps; unconfirmed levee zones stay unresolved and no new depth, velocity or drainage is calculated); replays with altered junction sections and lengths and with dam stage separated from mixed inflow (operational defaults unchanged); corrections to parameter-optimization domain, sample validation and state restoration; and bounded pre-run diagnostics for the optional 2D path.

**Timing. Read by condition; do not compare rows directly.** All values are elapsed times for one basin and one event and do not establish accuracy or performance elsewhere.

| Test | Conditions | Result |
|---|---|---|
| Kinematic-wave runoff (published 2026-12-14) | Seomjin, 250 m, 78,619 cells, 335 h, 1,200 s, laptop, OpenMP 4 threads, three runs | Median 125.06 s ([details](PERFORMANCE_RESULTS_20261214.md)) |
| Coupled 1D dynamic wave, v3.0.5.29 | Seomjin, 335 h, same executable, OpenMP 4 threads; three configurations with different geometry/boundaries, one run each | 382 s and 381 s (about 27.3 s per simulated day); 656 s (47.0 s per day) with shortened cell lengths |
| **Under test, not yet released** kinematic-wave parallel and load redistribution | Seomjin, 335 h, with outputs, 4 dams and 7 virtual reservoirs and rainfall QC, laptop, OpenMP 1/2/4/6, three interleaved runs each | Median reduction of 49.5% versus the registered build at equal threads (OpenMP 6, 145.6 s). All 60 runs completed 1,005 steps, passed the water balance and matched the registered results |

The third row is a pre-promotion candidate, not the registered or distributed build; compared with the fastest registered setting (OpenMP 4) it was 36.8% shorter. The independent contribution of parallelism was not separated, and no load-redistribution effect was observed. The first and third rows differ in machine and output settings, so 125.06 s and 145.6 s must not be compared. Flood screening of the 50 m, 335-hour result took about 4–5 s; it identifies candidates only and does not determine actual inundation or levee overtopping.

**Limits.** In the Seomjin junction tests the simulated peaks arrived earlier than observations at the checked gauges; no basis was found to change the operational default sections, lengths or observation times. No negative depth, NaN, divergence or unrecovered substep occurred and water-balance residuals were small; this is numerical soundness, not observational accuracy. Inundation area for the new sections and detailed 2D accuracy were not assessed. Implementation, verification under specified conditions, observational accuracy and official distribution remain distinct. This update is not an announcement of a new installer; check the actual MyWater package version and included functions separately.

## 관련 공개자료 / Related public information

- [이전 개발 현황 / Previous update (2026-12-13, Core v3.0.5.20)](DEVELOPMENT_UPDATE_20261213.md)
- [기능 및 적용 범위 / Capabilities and scope](DEVELOPMENT_STATUS.md)
- [운동파 계산시간 / Kinematic-wave timing](PERFORMANCE_RESULTS_20261214.md)
- [수온 시험 범위 / Thermal trial scope](THERMAL_VALIDATION.md)
- [MyWater K-Series](https://www.water.or.kr/kor/board/index.do?bid=BD_00026&menuId=15_126_128&mode=list)
