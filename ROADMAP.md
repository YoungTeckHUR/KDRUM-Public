# K-DRUM 개선·확장 계획 / Refinement and extension roadmap

**Reviewed: 2026-11-30**

## Completed calculation foundation / 완료된 계산 기능

1D river-network hydraulics, 2D local-inertial inundation and two-way exchange are complete; they are not future milestones. Full SWE is complete within supported configurations. Existing watershed hydrology, state/output and conservation functions provide the foundation.

1D 하천수리·2D 국부관성 범람·양방향 연계는 완료 기능이며 향후 개발 예정 항목으로 다시 표시하지 않습니다. Full SWE는 지원 구성 안에서 선택합니다.

## 2026-12-30 development snapshot / 최신 개발 현황

See the [current Core development and validation update](DEVELOPMENT_UPDATE_20261230.md); the [previous snapshots](DEVELOPMENT_UPDATE_20261213.md) and [2026-11-13](DEVELOPMENT_UPDATE_20261113.md) retain their historical scope.

[최신 Core 개발·검증 현황](DEVELOPMENT_UPDATE_20261230.md)과 이전 개발 기록([12-13](DEVELOPMENT_UPDATE_20261213.md), [11-13](DEVELOPMENT_UPDATE_20261113.md))을 구분합니다.

## Further work / 후속 개선

Refine computational performance and diagnostics without conflating speed with numerical accuracy. Expand basin-specific application evidence through measured geometry, observed stage/flow and inundation comparisons. Improve user-facing setup, error recovery and result interpretation in K-DRUM Studio and keep the two viewers available as separate applications.

계산 효율·진단·사용성을 개선하고 유역별 단면·관측자료·침수 비교 사례를 확충합니다. K-DRUM Studio에서 프로젝트 작성부터 모의 실행과 결과 확인까지 이어지는 과정을 개선합니다.

## Research / 연구 기능

Sediment is conditionally supported in the existing kinematic-wave path; conservative tracer transport is implemented; the optional Core-integrated 2DV module is implemented, with observation-based validation and official distribution assessed separately. The inactive water-quality process module requires separate redevelopment before it is described as available.

## Publication / 공개

Update implementation, validation and distribution independently. Official installation packages and licensing follow [MyWater](https://www.water.or.kr/kor/board/index.do?bid=BD_00026&menuId=15_126_128&mode=list); technical pages should not imply that every current option is bundled in an older official release.
