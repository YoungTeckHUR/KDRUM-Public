# 국·영문 홈페이지 그림 전수 대조

2026-12-02 · main f4b93159. 공개 HTML 7개를 내려받아 저장소의 같은 파일과 바이트 단위로 대조했다. 아래는 47개 기능의 국·영문 상세 비교다. 그림 수는 상세 영역 안의 img 수이며, 수식·본문·동적 확대창과 별개다.

| 기능 | 국문 / 영문 그림 수 | 판정 | 관찰 및 반영 방향 |
|---|---:|---|---|
| [공간 강우 입력](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-rain-spatial) | 1 / 1 | 유지 | 관측소 보간과 레이더 격자 정합을 나눈 두 패널이 본문과 맞는다. |
| [강우 공간배분 (IDW)](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-rain-methods) | 1 / 1 | 보완 | A/B/C와 대상 격자는 있으나 거리별 기여도가 드러나지 않는다. 같은 격자로 향하는 선 두께에 정규화 가중치 범례를 붙인다. |
| [강우 고도보정·품질점검 (QC)](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-rain-qc) | 0 / 0 | 기등록 12종 | 직전 검토 브랜치의 국·영문 교체·추가 도식과 인계문을 사용한다. |
| [강우자료 완전성 점검](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-rain-summary) | 1 / 1 | 보완 | 관측·예측·결측 기간은 표시한다. 유효한 0 mm와 자료 없음이 같은 시간축에서 다르게 집계되는 예를 추가한다. |
| [입력자료 사전점검·정합성](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-input-precheck) | 1 / 1 | 보완 | 원자료→검사→결과가 모두 문구 중심이다. 좌표가 어긋난 격자나 누락 시각 중 한 사례에 원인과 수정 위치를 표시한다. |
| [Green-Ampt 침투](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-ga) | 1 / 1 | 유지 | 토양 단면의 전선 깊이와 함수율 차이를 다른 축으로 읽을 수 있다. |
| [지표·지표하 유출](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-runoff) | 1 / 1 | 기등록 12종 | 직전 검토 브랜치의 국·영문 교체·추가 도식과 인계문을 사용한다. |
| [연속·장기모의](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-continuous) | 1 / 1 | 보완 | 무강우 기간의 저장량 감소를 글로 설명한다. 같은 시간축에 강우와 토양저장 변화를 배치하고 두 사상 사이의 연속성을 보여준다. |
| [증발산·토양수분](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-et) | 1 / 1 | 유지 | 토양 증발과 식생 증산, 뿌리층의 가용수 제한이 구분된다. |
| [적설·융설](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-snow) | 2 / 2 | 보완 | 개념 일러스트와 계산 모식도가 모두 있다. 좁은 화면에서는 모식도에 강수 분리·적설수량·융설수만 남기고 경험계수 설명은 캡션으로 이동한다. |
| [토양온도·하천수온 연계 모의](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-temperature) | 3 / 3 | 기등록 검토 | 토양 연직 열전도와 하천 종방향 현열수송의 구별은 기존 후속 교정본을 우선 확인한다. |
| [워밍업·초기상태 안정화](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-warmup) | 1 / 1 | 우선 | 그림은 목표유량 오차 반복 조정을 중심에 두고 적설을 표시하지 않는다. 토양·적설 준비운전과 선택적인 초기유량 조정을 분리하고 현행 Core 적용 조건을 확인한다. |
| [상태 저장·재시작 (HotStart)](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-hotstart) | 1 / 1 | 보완 | 세 카드에 상태 저장·복원이 글로 제시된다. 재시작 시각 전후의 입력 구간과 복원 상태를 같은 시간축에 둬 연속모의 그림과 구분한다. |
| [D층 지하수 저장·장기유출](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-dlayer) | 1 / 1 | 기등록 12종 | 직전 검토 브랜치의 국·영문 교체·추가 도식과 인계문을 사용한다. |
| [사면·하도 경사 개별 적용](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-slope-separate) | 1 / 1 | 기등록 12종 | 직전 검토 브랜치의 국·영문 교체·추가 도식과 인계문을 사용한다. |
| [사면 운동파 추적](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-kw-hill) | 1 / 1 | 기등록 12종 | 직전 검토 브랜치의 국·영문 교체·추가 도식과 인계문을 사용한다. |
| [하도 운동파 추적](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-kw-river) | 1 / 1 | 기등록 12종 | 직전 검토 브랜치의 국·영문 교체·추가 도식과 인계문을 사용한다. |
| [하천 침투·심부저장 연계](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-river-infil) | 1 / 1 | 기등록 12종 | 직전 검토 브랜치의 국·영문 교체·추가 도식과 인계문을 사용한다. |
| [수리해석 지형·하상 보완(ChannelBed)](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-channelbed) | 1 / 1 | 유지 | DEM과 보완 단면을 구분하며 수중 지형을 보완하는 이유를 보여준다. |
| [유역 물수지 분석](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-wb) | 2 / 2 | 보완 | 유역 경계 수지와 결과 막대가 있다. 내부 이동과 경계 유출 항목에 같은 색을 반복하지 않도록 범례를 맞추고 폐합오차 확인 순서를 캡션에서 안내한다. |
| [1D-2D 교환 물수지](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-wb-1d2d) | 1 / 1 | 유지 | 같은 교환 체적을 두 영역에 반대 부호로 기록하는 표가 있다. 교환 방향에 관한 새 단면도와 상호 참조한다. |
| [통합 실행 결과요약](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-run-report) | 0 / 0 | 기등록 12종 | 직전 검토 브랜치의 국·영문 교체·추가 도식과 인계문을 사용한다. |
| [소유역 결과요약](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-subbasin-report) | 1 / 1 | 기등록 12종 | 직전 검토 브랜치의 국·영문 교체·추가 도식과 인계문을 사용한다. |
| [목표지점 매개변수 보정·최적화](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-optimization) | 1 / 1 | 보완 | 조합별 평가지표는 있지만 보정기간과 검증기간 구분이 그림에 없다. 동일 관측지점의 두 기간을 시계열 띠로 표시한다. |
| [소유역·목표지점 평가 및 보정](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-subcal) | 0 / 0 | 우선 | 국·영문 상세 모두 전용 img가 없다. 상류 기여구역·대상 관측지점·후보 매개변수 적용범위를 지도에 구분하고 별도 기간 재검증을 붙인다. |
| [출력 파일 무결성·생성상태 점검](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-output-integrity) | 1 / 1 | 보완 | 출력 요건을 주로 항목명으로 표시한다. 파일 생성·시간축 확인·필수 변수 확인 예를 배치하고 수문 타당성 평가는 별도 단계로 표시한다. |
| [1D 하천망 수리 해석](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-dwnet) | 3 / 3 | 보완 | 종단·횡단 화면이 1D Viewer에도 반복된다. 계산 기능에서는 경계조건과 수위 영향 범위, Viewer에서는 선택 단면·시각을 캡션에 표시한다. |
| [하천 분기·합류 수리해석](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-junction) | 1 / 1 | 기등록 검토 | 현재 첫 이미지는 네트워크 화면이다. 등록된 분기·합류 교정본을 먼저 배치하고 화면은 결과 예시로 둔다. |
| [수리구조물](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-structures) | 2 / 2 | 유지 | 위어와 개구부를 나란히 제시하며 구조물 실계산 그림을 함께 제공한다. |
| [댐·저수지 운영](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-dam-operation) | 1 / 1 | 유지 | 유입·저수량·방류와 수위–저수량 관계 및 체적 단위가 표시된다. |
| [예측 기반 사전방류·하류 제약 검토](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-dam-forecast) | 1 / 1 | 보완 | 대안과 하류 제약은 항목명 위주다. 같은 예측유입에 대해 가상 방류안 두 개와 제약 수위의 비교 지점을 표시한다. |
| [다수 댐 운영 시나리오 비교](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-dam-scenario) | 1 / 1 | 기등록 검토 | 두 댐의 방류와 하류 도달 구간이 있다. 기존 후속 교정본의 중첩 음영을 확인한다. |
| [양방향 1D-2D 연계](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-coupling) | 1 / 1 | 기등록 12종 | 직전 검토 브랜치의 국·영문 교체·추가 도식과 인계문을 사용한다. |
| [2D 국부관성(Local Inertia) 범람](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-local-inertia) | 2 / 2 | 기등록 12종 | 직전 검토 브랜치의 국·영문 교체·추가 도식과 인계문을 사용한다. |
| [2D 완전 천수방정식(Full SWE)](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-fullswe) | 1 / 1 | 기등록 12종 | 직전 검토 브랜치의 국·영문 교체·추가 도식과 인계문을 사용한다. |
| [다중해상도·관심영역(Patch) 2D](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-multires) | 1 / 1 | 유지 | 관심영역의 원해상도 유지와 배경격자 병합이 공간적으로 구분된다. |
| [2D 직접강우·배수·구조물·물질추적](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-flood-extras) | 1 / 1 | 우선 | 대표 그림은 Domain Mask와 Face Mask에 집중한다. 본문의 직접강우·배수는 셀의 유입·유출, 구조물은 면 통과량, 추적은 별도 경로로 나눈다. 지원 조건을 각 패널에 붙인다. |
| [사면 유사·침식·퇴적](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-sed-hill) | 1 / 1 | 보완 | 지형은 사면이지만 침식·재부유, 퇴적, 입자 이송 라벨이 하천 그림과 같다. 사면에서 침식된 입자가 하도 경계에 도달하는 경로를 강조한다. |
| [하천 유사이송](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-sed-river) | 1 / 1 | 보완 | 하상 형상은 구분되지만 두 그림의 핵심 문구가 같다. 상류·측방 공급, 하상 교환 및 하류 유출을 한 하천 구간의 질량수지로 제시한다. |
| [보존성 물질·염료 추적](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-dye) | 1 / 1 | 기등록 검토 | 현재 그림의 수지식에 구간 내 주입 항이 없다. 주입을 포함한 기존 교정본과 본문 식을 함께 맞춘다. |
| [수질 과정 모듈](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-wq) | 0 / 0 | 유지 | 비활성 기능으로 소개하고 전용 img가 없다. 반응성 수질 결과로 오해할 모의 예시를 추가할 필요가 낮다. |
| [단일·병렬계산(OpenMP·MPI)](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-parallel) | 1 / 1 | 보완 | 그림은 MPI 영역 구분을 중심에 둔다. 단일·OpenMP의 공유메모리와 MPI 경계 교환을 같은 작은 격자로 비교한다. |
| [NetCDF 통합 결과 출력](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-netcdf) | 1 / 1 | 보완 | 현재 그림은 파일 간 좌표·시간축 비교에 집중한다. 통합 출력 기능 설명에 rank별 결과와 최종 KDRUM_GRID.nc의 관계를 추가한다. |
| [FloodViewer 결과 분석](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-viewer) | 2 / 2 | 보완 | 공간·시간 그래프와 실제 화면을 함께 제공한다. 선택 격자와 해당 시계열을 같은 기호로 표시한 확대 보기를 둔다. |
| [InputStudio 입력자료 작성·점검](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-inputstudio) | 2 / 2 | 보완 | 한 그림에 입력 목록, 단계 번호, 두 저장 경로가 집중된다. 모바일 첫 그림은 작업공간 저장과 엔진 입력 생성의 구분에 집중하고 세부 단계는 본문에 둔다. |
| [Estuary2DV 종·연직 2차원 하구 해석](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-estuary) | 3 / 3 | 보완 | 염분 단면과 염분·유속 결과가 있고 염분 상세 보기도 있다. 결과 두 종류의 단위·시각·육측/해측 방향을 축 옆에서 바로 읽도록 통일한다. |
| [1D 하천수리 결과 분석 Viewer](https://youngteckhur.github.io/KDRUM-Public/ko/#cap-river-viewer) | 3 / 3 | 유지 | 종단·횡단·시계열의 공통 지점과 공통 시각이 표시된다. 실화면의 해당 위치에만 간단한 표지를 더할 수 있다. |
