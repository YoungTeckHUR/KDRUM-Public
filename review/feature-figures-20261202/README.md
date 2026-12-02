# K-DRUM 기능별 모식도 검토본

국문 그림을 누르면 확대할 수 있습니다. 각 그림 아래에서 영문판을 열 수 있습니다. [홈페이지 반영 인계문](HANDOFF.md)


## 제방을 넘는 물과 되돌아오는 물

![제방을 넘는 물과 되돌아오는 물](assets/coupling-ko.svg)

같은 제방 단면에서 하천 수위가 높으면 하천에서 범람원으로, 범람원 수위가 높고 연결부가 잠겨 있으면 반대로 흐릅니다. 한 시간단계의 수락 체적 ΔV를 한쪽에서 빼고 다른 쪽에 더합니다. 수평 2D 국부관성 연계의 예입니다.

[영문 그림 · Water exchange across a levee](assets/coupling-en.svg)

## 국부관성으로 셀면 유량 갱신

![국부관성으로 셀면 유량 갱신](assets/local-inertia-ko.svg)

수면차와 이전 면 유량, 마찰을 이용해 면 유량을 갱신합니다. 화살표는 예시 흐름 방향입니다.

[영문 그림 · Local inertia updates face flow](assets/local-inertia-en.svg)

## 완전 천수방정식의 보존량 전달

![완전 천수방정식의 보존량 전달](assets/fullswe-ko.svg)

면 양측의 수심과 두 방향 운동량으로 수치 플럭스를 구하고, 지형·마찰 등 생성항과 함께 셀 상태를 갱신합니다.

[영문 그림 · Full SWE transports momentum](assets/fullswe-en.svg)

## 한 격자 안의 사면과 하천

![한 격자 안의 사면과 하천](assets/runoff-ko.svg)

A·B·C층은 물을 아래층으로 전달하면서 하천 측방유출에도 기여합니다. 화살표는 가능한 경로이며 유량 비율은 저장 상태에 따라 달라집니다.

[영문 그림 · Hillslope and stream in one cell](assets/runoff-en.svg)

## D층 물이 격자 사이를 이동하는 경로

![D층 물이 격자 사이를 이동하는 경로](assets/dlayer-ko.svg)

C→D 함양 후 흐름방향도가 지정하는 하류 이웃 D층으로 전달될 수 있습니다. 수위차와 설정이 전달을 제어하며 D→C 복류 후 C층에서 하천으로 유출됩니다.

[영문 그림 · How deep storage connects cells](assets/dlayer-en.svg)

## 하천수가 하상 아래로 침투할 때

![하천수가 하상 아래로 침투할 때](assets/river-infil-ko.svg)

하천수가 하상을 통해 심부 저장으로 이동합니다. 같은 체적을 하천에서 빼고 D층에 더하며 영역 밖 손실은 별도로 계산합니다.

[영문 그림 · When stream water infiltrates the bed](assets/river-infil-en.svg)

## 사면경사와 하도경사를 재는 방향

![사면경사와 하도경사를 재는 방향](assets/slope-separate-ko.svg)

위는 사면의 표고차와 대응 수평거리, 아래는 하도 종단의 하상고 차와 하천을 따른 평면거리입니다. 각각의 무차원 경사를 해당 추적에 적용합니다.

[영문 그림 · Hillslope and channel slopes](assets/slope-separate-en.svg)

## 사면 운동파  |  단위폭 흐름

![사면 운동파  |  단위폭 흐름](assets/kw-hill-ko.svg)

사면상의 폭 1 m 띠를 예시로 단위폭 유량 q와 저장 깊이의 관계를 보입니다. 공급수와 유입·유출의 차이로 저장이 변합니다.

[영문 그림 · Hillslope kinematic wave](assets/kw-hill-en.svg)

## 하도 운동파  |  단면 통과유량

![하도 운동파  |  단면 통과유량](assets/kw-river-ko.svg)

상류와 측방에서 유입한 물이 하천망을 따라 흐릅니다. 하도 운동파는 단면적 A와 단면 전체 유량 Q의 관계를 사용합니다.

[영문 그림 · Channel kinematic wave](assets/kw-river-en.svg)

## 통합 실행 결과요약 읽기

![통합 실행 결과요약 읽기](assets/run-report-ko.svg)

보고서 판독 안내도. 단계별 상태에서 완료 여부를 확인하고 경고와 물수지를 검토한 뒤 전체 경과시간을 읽습니다. 실제 실행 로그나 성공 사례를 재현한 화면이 아닙니다.

[영문 그림 · Reading the integrated run report](assets/run-report-en.svg)

## 소유역 집계와 출구 지점 비교

![소유역 집계와 출구 지점 비교](assets/subbasin-report-ko.svg)

각 소유역의 깊이 값은 면적가중으로 집계합니다. 출구 유량은 상류 기여를 포함하므로 집수면적과 시각을 맞춰 관측값과 비교하고 누적유량을 재합산하지 않습니다.

[영문 그림 · Subbasins and the outlet gauge](assets/subbasin-report-en.svg)

## 관측소 표고로 격자 강우 보정하기

![관측소 표고로 격자 강우 보정하기](assets/rain-elevation-ko.svg)

격자마다 인접 관측소의 유효 강우를 선별합니다. 거리 가중 회귀의 기울기를 제한한 뒤, 격자 표고의 추세값에 관측소 잔차의 거리 가중평균을 더합니다. 회귀 조건이 부족하면 같은 유효 관측소의 기본 IDW 값을 사용합니다.

[영문 그림 · Adjusting rainfall for grid elevation](assets/rain-elevation-en.svg)

