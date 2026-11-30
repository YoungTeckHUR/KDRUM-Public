# 누락 기능 및 기술 보완 내역 — 2026-11-30

기존 기능 ID를 유지하고 관련 기능의 세부 항목으로 통합했습니다. 다음 32개 항목은 기존 설명과 이번 추가 설명을 함께 정리한 최종 목록입니다. 기능 수를 별도 제품 수로 해석하지 않습니다.

| 기존 기능 | 세부 항목 | 구현·지원 범위 |
|---|---|---|
| rain-spatial | 관측·예측강우 시간 연계 / Observed-to-forecast rainfall timing | 관측·예측 구간을 모의 시간축에 연결하고 누락·중복을 검사합니다. |
| runoff | 수관 차단·지연 배수 / Canopy interception and delayed drainage | 식생의 저장용량과 강우 공급량으로 차단량을 제한하고 차단수 증발을 계산합니다. 선택형 지연 배수는 보유량을 초과한 물을 시간에 따라 지표로 전달합니다. 잠재 차단량은 지수함수 관계로 산정하고 실제 차단량은 남은 저장용량과 강우량 이내로 제한합니다. |
| runoff | 지표 요지저류·불투수면 / Surface depression storage and impervious runoff | 선택형 지표 요지저류와 투수·불투수 분리를 통해 침투 공급 및 지표유출을 구분합니다. 세부 활성 조건은 적용 설정에 따릅니다. |
| runoff | 지표 요지저류·배수 / Surface depression storage and drainage | 선택형 지표저류는 유입을 저장한 뒤 용량 초과량을 넘기고 가용량 안에서 증발과 시간 지연 배수를 처리합니다. 고정 저류깊이와 동일한 물이 중복 배수되지 않도록 수지를 확인합니다. |
| runoff | 층별 연직·측방 이동 / Layer-wise vertical and lateral transfer | B/C층은 저장 상태와 층별 수리특성으로 연직 전달 및 사면 방향 측방유출을 계산합니다. 포화용량 초과량과 정상 전달량을 구분하고 D층 함양·복귀는 별도 저장으로 기록합니다. |
| temperature | 토양 열전도와 하천 현열수송 / Soil conduction and river sensible-heat transport | 토양층 열전도와 수리계산의 물 이동에 따른 현열이동을 구분하고 대기 열교환을 적용합니다. |
| temperature | 토양층 열저항과 적설 단열 / Soil-layer resistance and snow insulation | 토양층의 수분 상태에 따른 열물성을 사용하고 적설층 및 토양층의 열저항을 연결하여 대기–토양 경계의 열전달을 계산합니다. |
| temperature | 하천의 보존형 현열수송 / Conservative river sensible-heat transport | 운동파·국부관성파·동역학파의 수락된 물 이동량을 이용해 현열 재고와 유입·유출을 연결합니다. 대기와의 선형 열교환을 포함하며 완전한 복사·잠열 수지와 구분합니다. |
| temperature | 비동결 열전도와 수량 연계 / Non-freezing conduction and water coupling | 토양층의 열용량과 층 사이 열저항으로 음해 삼대각 계를 풀고 수락된 물 이동의 현열을 반영합니다. 얼음·물 상변화의 잠열을 해석하는 동토 모형으로 소개하지 않습니다. 수량 보정에 따른 열 변화와 물리 열수지 잔차를 구분합니다. |
| dwnet | 혼합형 수문·수리 해석 / Mixed hydrologic–hydraulic routing | 유역 운동파와 선택 하천의 국부관성파·동역학파를 하천망에서 연결하고 수락 경계 교환을 전달합니다. 각 해법의 적용 구간을 구분합니다. |
| dwnet | 음해 시간적분과 비선형 수렴 / Implicit integration and nonlinear convergence | 후방 오일러법과 TR-BDF2의 각 단계에서 보존 잔차를 구성하고 Newton 반복으로 상태를 보정합니다. 잔차와 선형계 풀이의 수렴을 검사하며 시간간격 민감도와 관측 정확도는 별도입니다. |
| dwnet | 혼합형 수문·수리 구간 선택 / Mixed hydrologic and hydraulic routing | 유역 물순환·운동파 흐름추적에 선택된 상세 1D 수리 구간을 연결합니다. 구간별 해법과 연결 경계를 명시하고 유입·저류·수락 유량을 일관되게 전달합니다. 모든 구간이 동역학파 또는 모든 모듈이 동시 실행되는 구성이 아닙니다. |
| dwnet | 1D 해법별 활성 경로 / Active paths for each 1D solver | HLLE·Backward Euler·TR-BDF2 설명은 선택된 vNext 동역학파 경로에 해당합니다. 별도 Project 경로의 시간 갱신이나 국부관성·운동파 해법에 같은 음해 조합이 적용된다고 일반화하지 않습니다. 시간간격, 잔차 수렴과 하천망 연결조건을 함께 확인합니다. |
| structures | 위어·오리피스와 역류 / Weirs, orifices and reverse flow | 월류는 마루 위 수두, 개구부는 유효 면적과 수두차로 평가합니다. 자유·잠수·역류 처리는 구조물 경로별로 다르며 유량계수의 정의도 동일하지 않습니다. 아래 식은 차원과 물리 관계를 설명하는 일반식으로, 모든 경로에 적용하는 단일 구현식이 아닙니다. |
| dam-operation | 수문 개도·수위–저수량 / Gate opening and stage–storage inversion | 저수지 수문 방류는 수문 수·폭·개도와 유효 수두를 이용하며 개폐속도로 한 시간단계의 개도 변화를 제한합니다. 저장량에서 수위를 역산하는 관계는 입력 형식에 따릅니다. 저수지 수문의 상류 수두식과 양측 수위를 사용하는 하천 구조물식을 혼용하지 않습니다. |
| dam-forecast | 규칙 기반 방류·간략화 운영 계산 / Rule-based release and reduced-order operations | 저수지 상태와 방류 후보에 대한 간략화 계산 경로를 포함합니다. 실제 운영 정책·최적화 가중치는 공개하지 않고 지원 범위와 검증은 별도로 판단합니다. |
| dam-forecast | 하류 제약 및 예측 구분 / Downstream constraints and forecast scope | 하류 관리지점에 도달하는 유량과 허용량을 비교하여 방류 후보를 제한합니다. 준비시간과 비상 수위 등 조건에 따른 예외·우선순위를 확인합니다. 시나리오 추천은 실제 시설의 자동운영 인증이나 운영 지시가 아닙니다. |
| dam-scenario | 다수 댐 연계·목적 평가 / Multi-dam routing and objective evaluation | 같은 초기상태·유입·평가기간으로 대안을 구성하고 관리지점 유량, 방류 변화, 저류 및 제약 초과를 비교합니다. 목적함수는 평가 기준을 조합하는 역할이며 실제 가중치·시설별 규칙은 공개하지 않습니다. 후보 선택식은 개념 관계입니다. |
| fullswe | 수평 방향별 질량·운동량 플럭스 / Directional mass and momentum fluxes | 수심과 두 방향 운동량을 보존변수로 사용합니다. 정수압과 이류 운동량을 각 방향 플럭스에 포함하고 지형·마찰·외부 소스를 별도로 처리합니다. |
| fullswe | 선택형 Riemann 경계 해법 / Selectable Riemann interface solvers | HLL, HLLC 및 HLLC-Hybrid 계산 경로가 구현되어 있습니다. Hybrid는 면 상태에 따라 HLL 또는 HLLC를 선택합니다. 실제 지원 격자·경계·연계 조합은 별도 확인합니다. |
| fullswe | 공간·시간 차수의 적용 조건 / Conditions for spatial and temporal order | 지원되는 경로에서 1차 또는 제한된 선형 재구성과 Euler 또는 2단계 RK2를 선택합니다. 2차 공간 재구성은 2차 시간적분과 함께 사용하며, 세부격자 수리·일부 블록 및 추적자 경로에는 1차 공간·시간 제한이 있습니다. 모든 옵션 조합을 2차 해법으로 설명하지 않습니다. |
| flood-extras | 입자 추적 / Particle tracking | Full SWE 계열의 선택형 입자 상태·이동 구현이 존재합니다. 활성 호출 경로 및 실유역 검증은 아직 별도 확인 대상이며 일반적인 지원 완료로 표시하지 않습니다. |
| flood-extras | 입자추적과 농도 수송 / Particle tracking versus concentration transport | 입자 모듈은 유속 보간과 중간점 이동, 마름·젖음에 따른 정지·재이동 등 선택 조건을 처리합니다. 입자 계산 루프의 존재와 통합 launcher 활성화를 구분하며 실유역 정확도는 미검증입니다. |
| estuary | 밀도류·성층 및 연직 혼합 / Density currents, stratification and vertical mixing | 수온·염분에 따른 밀도차와 경압력, 선택형 연직 혼합을 반영합니다. 밀도 관계와 정수압은 대표 물리식으로 설명합니다. |
| estuary | 층별 수문·측방 교환 / Layer-wise gate and lateral exchange | 개구부와 습윤 층의 겹침에 따라 층별 유량 및 열·염분을 전달합니다. 실유역 운영 정확도는 별도 검증합니다. |
| estuary | 공간·시간 수치기법 / Spatial and temporal methods | 고정 표고 부분 셀, 보존형 수송, 선택형 플럭스 보정과 반복 선형계 풀이를 적용할 수 있습니다. 실제 해법 선택 및 장기 성능을 구분합니다. |
| estuary | EOS-80 밀도와 경압력 / EOS-80 density and baroclinic pressure | 수온·염분을 이용하는 EOS-80 선택 경로와 다른 밀도 근사 경로가 존재합니다. 밀도 피드백을 활성화한 경우 정수압 적분과 밀도 차에 의한 압력경사를 수리계산에 연결합니다. |
| estuary | 종·연직 수리 지배방정식 / Longitudinal–vertical governing relations | 폭평균 흐름의 대표식은 연속성과 종방향 운동량 보존, 연직 정수압 관계로 구성됩니다. 실제 계산에서는 단면 폭과 습윤 체적을 사용하는 부분 셀 및 계면 교환으로 이산화합니다. |
| estuary | 염분 FCT와 선택형 연직 혼합 / Salt FCT and selectable vertical mixing | 염분 수송의 선택형 FCT(Flux-Corrected Transport)는 저차 보존형 결과에 제한된 보정 플럭스를 적용하고 농도 범위·질량보존을 검사합니다. Richardson 수 기반 혼합 경로는 지원 조건에서 선택합니다. |
| estuary | 반음해 수위계산과 분산 GMRES / Semi-implicit surface calculation and distributed GMRES | 선택형 반음해 자유수면 계산과 분산 GMRES(Generalized Minimal Residual) 선형계 풀이를 지원하는 계산 경로가 포함됩니다. Owned 방식은 영역별 상태를 유지하고 인접 영역 자료를 교환합니다. 출력·재시작 및 실제 장기 성능은 별도 검증합니다. |
| estuary | 완전 잠수 개구의 층별 교환 / Layer exchange through fully submerged openings | 개구부와 고정 표고층이 겹치는 면적에서 층별 유량을 계산하고 수량·열·염분 이동을 기록합니다. 밀도 압력수두 또는 지정 수두·유량 경로를 구분합니다. 현재 native 수문은 완전 잠수 개구를 요구하며 비잠수 개구는 거부하므로 자유 월류까지 지원한다고 설명하지 않습니다. |
| estuary | 1D→2DV 순차 연결 범위 / Sequential 1D-to-2DV connection scope | 1D 전 구간을 먼저 완료한 뒤 지정한 구간의 결과로 독립 2DV 영역을 구동합니다. 여러 독립 영역과 영역별 측방 유입·취수는 구분해 설정합니다. 한 영역 안의 분기·합류망 동시 해석 또는 Core로의 수위·수온·염분 피드백을 뜻하지 않습니다. |
