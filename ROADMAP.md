# K-DRUM 개선·확장 계획 / Refinement and extension roadmap

**Reviewed: 2026-11-30**

## Completed calculation foundation / 완료된 계산 기능

1D river-network hydraulics, 2D local-inertial inundation and two-way exchange are complete; they are not future milestones. Full SWE is complete within supported configurations. Existing watershed hydrology, state/output and conservation functions provide the foundation.

1D 하천수리·2D 국부관성 범람·양방향 연계는 완료 기능이며 향후 개발 예정 항목으로 다시 표시하지 않습니다. Full SWE는 지원 구성 안에서 선택합니다.

## Development snapshot / 개발 현황

See [development and validation update](DEVELOPMENT_UPDATE_20261113.md) for the separately scoped Core, Viewer, Studio and 2DV results.

11월 13일 Core·Viewer·Studio·2DV의 구현과 조건부 검증 기록은 [최신 개발·검증 현황](DEVELOPMENT_UPDATE_20261113.md)에서 확인합니다.

## Further work / 후속 개선

Refine computational performance and diagnostics without conflating speed with numerical accuracy. Expand basin-specific application evidence through measured geometry, observed stage/flow and inundation comparisons. Improve user-facing setup, error recovery and result interpretation in the new K-DRUM Studio, keeping prior InputStudio and separate Viewer provenance clear.

계산 효율·진단·사용성을 개선하고 유역별 단면·관측자료·침수 비교 사례를 확충합니다. 새 K-DRUM Studio의 프로젝트·제어·실행·분석 연결은 별도 도구 개발 과제입니다.

## Research / 연구 기능

Sediment and conservative tracer calculation paths are implemented; basin-specific sediment/tracer conservation and observation validation remain scoped. Estuary2DV is integrated in the current Core source for selectable sequential 1D-to-2DV analysis. Prioritize field calibration, geometry/datum verification, long-duration performance, supported coupling and release validation. Reactive water quality remains inactive pending redevelopment.

유사·보존성 물질이동과 종·연직 2차원 모듈은 구현 기능으로 구분합니다. 향후 개발은 관측 검보정, 지형·표고기준 확인, 장기 성능 개선, 지원 결합 조합 검증 및 정식 배포에 집중합니다. 반응성 수질 과정은 비활성으로 유지합니다.

## Publication / 공개

Update implementation, validation and distribution independently. Official installation packages and licensing follow [MyWater](https://www.water.or.kr/kor/board/index.do?bid=BD_00026&menuId=15_126_128&mode=list); technical pages should not imply that every current option is bundled in an older official release.
