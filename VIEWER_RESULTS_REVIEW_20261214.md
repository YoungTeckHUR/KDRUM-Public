# Viewer result image review / Viewer 결과 이미지 검토

**2026-12-14**

| 구분 / Area | 기존 공개 자료 / Existing public material | 이번 개선 / Update |
|---|---|---|
| 1D | 초기 수위 종단면과 횡단면 / Initial-stage longitudinal and cross-section displays | 본류·지류의 모의수위 종단면 원본 추가, 횡단면 유지 / Added actual computed profiles; retained cross section |
| 2D | 전체 유역 지도 / Basin-scale overview | 범람 격자·수심·축척이 드러나는 확대 Viewer 원본 추가 / Added original zoomed depth canvas |
| 2DV | 72시간 염분 연구계산 / 72 h salinity research run | 기존 염분 및 유속 결과를 적용·연구에서 함께 제시 / Salinity and velocity shown together in research gallery |

추가된 PNG 2종은 2026년 9월 보관한 실제 Viewer 캡처이며, 동일한 섬진강 부분기간 시험에 해당합니다. 본류·지류 종단면은 35시간 시각, 범람 확대 화면은 마지막 완전한 2D 저장 시각인 71시간입니다. 해당 계산은 71시간 40분에서 중지됐습니다. 최신 72시간 완료 모의와 동일한 결과라고 표시하지 않습니다. 2DV 자료의 근사 형상·연구 경계 및 관측 검보정 한계도 기존과 같이 유지했습니다.

The two additional PNG files are original Viewer canvas captures archived in September 2026 from the same Seomjin partial-period trial: hour 35 for the longitudinal profiles and the last complete 2D saved time at hour 71 for the enlarged depth map. The run stopped at 71 h 40 min. These images are not from the later completed 72 h benchmark. Existing 2DV research-geometry, boundary and observational limitations are retained.

2026년 12월 11일의 12시간 연속 및 6+6시간 재시작 시험에서는 실제 Viewer에서 확인한 수위·유입량·수온 72개 값이 계산 원본과 정확히 일치했습니다. 최근 원본 화면에는 관측 시계열과 지점 정보가 표시되어 공개 대상에서 제외했습니다. 새 PNG에는 축·단위·범례·값을 수정하지 않았으며 공개 안전성 검사의 이미지별 SHA-256 제한을 적용합니다.

The 11 December 2026 native Viewer checks of the 12 h continuous and 6+6 h restart cases matched all 72 computed stage, inflow and temperature values. Recent screenshots containing observation series and site information are not published. New PNGs preserve the original axes, units, legends and values, with exact per-image SHA-256 restrictions in the public-content safety audit.

[Measured benchmarks / 계산성능](PERFORMANCE_RESULTS_20261214.md)
