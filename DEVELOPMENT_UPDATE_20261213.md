# K-DRUM 개발·검증 현황 / Development and validation update

**2026-12-13 · Core v3.0.5.20 (development baseline / 개발 정본)**

## 개발 현황

- Core v3.0.5.20 개발 정본에서 유역 수문·1D 하천수리·2D 국부관성 범람의 연계 모의와 단일·병렬 실행 결과의 일관성을 점검했습니다. 검증은 지정된 시험 조건의 결과이며 유역별 관측 검보정을 대신하지 않습니다.
- 종·연직 2DV는 Core 통합 기능으로 단일 유지관리합니다. 1D 계산 결과를 2DV 경계로 전달하는 순차 해석이며, 수평 1D–2D 양방향 범람 연계와 구분합니다. 수온·염분의 관측 검증, 유사 기능 고도화와 가변 시간간격의 검증은 별도 과제입니다. MyWater 공식 배포본의 버전과 포함 기능은 별도로 확인해야 합니다.

구현 완료, 지정 시험 조건에서의 실행 검증, 관측자료를 이용한 정확도 검증 및 공식 배포는 별개의 단계입니다. 본 기술자료는 신규 설치파일 배포를 의미하지 않습니다.

## Development and validation

- Development baseline Core v3.0.5.20 has been checked for coupled watershed hydrology, 1D river hydraulics and 2D local-inertial inundation, including consistency across serial and parallel execution. These checks apply to the tested configurations and do not replace basin-specific observation-based calibration.
- Longitudinal–vertical 2DV is maintained within Core. It uses completed 1D results as sequential 2DV boundaries and is distinct from bidirectional horizontal 1D–2D inundation coupling. Observation-based thermal/salinity validation, sediment refinement and variable-timestep validation remain separate tasks. Check the actual MyWater package version and included functions separately.

Implementation, verification under specified test conditions, observational accuracy and official distribution are distinct. This technical update is not an announcement of a new installer.

## 관련 공개자료 / Related public information

- [기능 및 적용 범위 / Capabilities and scope](DEVELOPMENT_STATUS.md)
- [이전 개발 현황 / Previous development snapshot (2026-11-13)](DEVELOPMENT_UPDATE_20261113.md)
- [수온 시험 범위 / Thermal trial scope](THERMAL_VALIDATION.md)
- [MyWater K-Series](https://www.water.or.kr/kor/board/index.do?bid=BD_00026&menuId=15_126_128&mode=list)
