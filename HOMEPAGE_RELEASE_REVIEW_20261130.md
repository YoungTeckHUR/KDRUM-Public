# 홈페이지 공개 전 통합 검토 — 2026-11-30

검토 대상은 Draft PR #98과 `draft/technical-content-image-separation-20261130` 브랜치입니다. 작업 착수 시 Core main 정본을 확인했으며 최종 확인에서도 동일했습니다. main 병합과 정식 홈페이지 배포는 수행하지 않았습니다.

## 주요 변경

- 기존 디자인·색상·메뉴·47개 기능 ID와 검색·그림 확대·원본 미디어를 유지했습니다.
- 기능 대장에 32개 세부 설명을 연결했습니다. 수관 차단·요지저류·불투수면·층별 이동, 혼합형 수문·수리, 댐 운영, 수온, 연직 2DV와 입자추적의 적용 조건을 보완했습니다.
- 1D 국부관성 계열의 수평 1D–2D 양방향 지원과 최신 1D–Full SWE 양방향 확장 계획을 구분했습니다. 1D→연직 2DV는 완료 결과를 경계로 읽는 순차 연결이며 Core로 되먹임하지 않습니다.
- 위어·오리피스의 잠수·역류, 수문 개도, 수위–저수량, 방류 제약·예외, 예측 입력·과거 유입 기반 추정의 차이, 다수 댐 시나리오와 목적 평가를 명시했습니다. 2DV 내부 수문은 완전 잠수 개구의 층별 교환 조건을 명시했습니다.
- BE/TR-BDF2·Newton은 해당 1D 해법의 활성 경로에 한정했습니다. Full SWE 차수·플럭스·선택 기능 제약, 비동결 토양 열전도, 2DV EOS-80·FCT·혼합·분산 GMRES의 적용 조건을 보완했습니다.
- 83개 공통 수식 원본을 네이티브 MathML로 컴파일했습니다. 각 언어 홈페이지의 수식 84개가 동일하며 변수·단위와 식의 성격을 인접 설명에 둡니다. 좁은 화면에서는 줄바꿈 또는 키보드 접근 가능한 수식 내부 스크롤을 사용합니다.
- 해석 체계도를 수정하고 기존 SVG의 잘림·범례·과거 상태 문구를 정리했습니다. 미승인 시험의 구체 수치와 빈 그림 자리표시는 파일럿 페이지에서 제거했습니다.

## 산출물

| 자료 | 위치 |
|---|---|
| 기능별 기술 대장 | [technical-method-register.json](docs/assets/technical-method-register.json) |
| 기능별 활성 조건·물리 설명 | [capability-review.json](docs/assets/capability-review.json) |
| 방정식·수치기법 검토표 | [NUMERICAL_REVIEW_20261130.md](NUMERICAL_REVIEW_20261130.md), [기계 판독 원본](docs/assets/numerical-review.json) |
| 누락·보완 세부 항목 | [FEATURE_REVIEW_CHANGES_20261130.md](FEATURE_REVIEW_CHANGES_20261130.md) |
| 수식 원본·컴파일 결과 | [equations.json](docs/assets/equations.json), [equations-mathml.json](docs/assets/equations-mathml.json) |
| 이미지 관리 대장 | [manifest.json](docs/visual-assets/manifest.json), [교체 안내](docs/visual-assets/REVIEW_20261130.md) |
| 브라우저·데이터 검사 결과 | [review/20261130](review/20261130) |

고해상도 원본 PNG, 전·후 비교 HTML/PNG, 전체 홈페이지 소스 ZIP은 사용자 검토용 로컬 패키지에 별도로 제공했습니다. 내부 소스 경로·리비전·시험자료는 공개 저장소와 해당 공개 소스 ZIP에 넣지 않았습니다.

## 검증 결과

| 검사 | 최종 결과와 범위 |
|---|---|
| 정적 경로·데이터·자산·기능 ID | 통과: 국·영문 47개와 이론 8개 장 |
| 수식·세부 설명 정합 | 통과: 수식 원본 83개, 언어별 MathML 84개, 32개 세부 항목 |
| 기능 조작 | 통과: 47개 × 2개 언어 × 2개 너비 = 188개 상세 검사, 검색·선택·설명 펼침·접기·관련 기능·그림 확대/닫기·초점 복원 |
| 메뉴·회귀·대비 | 통과: 1440/768/390/320px, 국·영문 8개 구성; JS 비활성 fallback 2개; 핵심 텍스트 대비 4.5:1 이상 |
| 수식·방법론·체계도 | 통과: 84개 브라우저 사례, 68개 국·영문 기능 SVG 텍스트 경계 |
| 미디어 | 통과: 6개 구성에서 각 18개 이미지, 총 108회 확대, PDF 링크·바이트·영상 재생/탐색·언어 전환 |
| 최종 화면 | 전·후 원본 PNG 270장과 홈 비교 PNG 6장. DPR 2, PC 1440·태블릿 768·모바일 390 CSS px, 국·영문 전·후 대응 캡처. 주 메뉴·기능·수식·그림 팝업·보조 페이지 포함 |
| JS·가로 넘침·깨진 활성 이미지 | 최종 126개 검사 기록에서 오류 없음; 추가 화면 캡처 별도 포함 |
| 로딩 | 로컬 정적 서버 Chromium 측정: loadEventEnd 13–201ms. 실제 원격 배포·저속 네트워크 성능 보증 아님 |
| 외부 링크 | 39개 중 36개 HTTP 성공. 인증서 검증 실패 1개, 자동 접근 403 차단 2개는 미확인. HEAD 실패 후 GET 성공한 링크를 깨진 링크로 오판하지 않음 |
| 이미지 전체 파일 | 169개 목록화, 164개 디코드, 5개 손상·비활성 파일 재사용 금지 표시. 활성 참조 113개에서 손상 파일 사용 없음 |
| 공개정보 안전 | 통과: 289개 공개 파일. 저장소 정책의 파일 형식·민감 패턴·승인 자산 검사를 별도 깨끗한 소스 트리에서 실행 |

Playwright Chromium 기반 크기별 에뮬레이션입니다. 실제 iOS Safari·Firefox·실기기·스크린리더 전체 감사는 수행하지 않았습니다. 대비 검사는 핵심 UI 표본이며 모든 픽셀 조합의 WCAG 인증이 아닙니다. 상세 화면은 47개 전체 자동 검사를 수행했고, 직접 시각 검토는 주요 화면·수식·체계도와 전체 이미지 접촉 시트에 적용했습니다.

## 미검증 및 공개 전 확인

1. 계산 소스·제어 조건·호출 경로를 방법군 단위로 대조했습니다. 모든 옵션 조합의 형식적 증명, Core 재빌드·수치시험 재실행, 새로운 실유역 관측 검증은 수행하지 않았습니다. 보존·안정성·병렬 정확도의 보편적 합격을 주장하지 않습니다.
2. 입자추적 내부 호출은 확인했으나 모든 온라인 실행 경로에서 상태 전달·출력이 완결되는지는 미검증입니다. 홈페이지에 선택·연구 범위로 한정했습니다.
3. 외부 InputStudio·Viewer 저장소 구현과 최신 공식 설치본 포함 여부는 별도 확인이 필요합니다. 구현 완료와 정식 배포를 동일시하지 않습니다.
4. 기존 공개 수온·물수지 그림은 출처를 유지했으나 원본 수치시험을 재실행하지 않았습니다. 신규 실제 모의 결과·프로그램 화면 후보 4건은 `public:false`로 유지했습니다. 승인 전 공개 자료로 사용하지 않습니다.
5. 비활성 손상 파일 5개는 기존 파일 보존을 위해 남겨 두되 현재 페이지에서 제외했습니다. 재사용 전 원본 복구와 디코드·시각 검사가 필요합니다.
6. 최종 사용자 검토 후에만 main 병합·정식 배포를 진행합니다. 배포 후 실제 Pages 환경의 경로·미디어·성능 점검은 아직 수행할 수 없으므로 별도 최종 확인 사항입니다.

## 재현

Node.js와 pnpm을 준비한 뒤 저장소 루트에서 실행합니다. 사이트 빌드는 체크인된 MathML을 사용하므로 설치된 브라우저나 수식 라이브러리를 요구하지 않습니다. 수식 원본을 수정한 경우에만 `compile:math` 후 다시 빌드합니다.

```powershell
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm run compile:math
pnpm run build
pnpm run check
node .github/scripts/review-contract.cjs
node .github/scripts/visual-inventory.cjs
node .github/scripts/pages-preview.cjs
# 다른 터미널
$env:BASE_URL='http://127.0.0.1:8000/KDRUM-Public'
node .github/scripts/homepage-v4-audit.cjs
node .github/scripts/capability-detail-audit.cjs
node .github/scripts/methodology-browser-audit.cjs
node .github/scripts/media-p18-audit.cjs
node .github/scripts/release-review-browser.cjs
```

브라우저 출력은 gitignore 경로에 저장합니다. `REVIEW_DIR`로 고해상도 캡처 경로, `REVIEW_VERSIONS=after`로 수정본만 재캡처할 수 있습니다. 이전 날짜의 정적 검토 문서보다 이 통합 보고서를 우선합니다.
