# K-DRUM 개요 / Overview

## 한 격자에서 하구까지

K-DRUM은 지형과 토양, 토지 이용 특성을 격자별로 반영합니다. 빗물과 눈 녹은 물 가운데 토양에 스며드는 양을 구하고, 토양과 식생을 통한 증발산량도 계산합니다. 하천으로 흘러든 물은 운동파 기법으로 하류까지 추적합니다.

하천 수위와 유량이 필요하면 실측 또는 가상 횡단면과 구조물 정보를 이용해 1차원 동역학파 해석을 수행합니다. 하천과 범람원을 함께 계산할 때는 월류하거나 하천으로 되돌아온 물의 양을 양쪽 물수지에 반영합니다.

하구에서는 선택 기능인 Estuary2DV가 1차원 하천 계산 결과를 경계조건으로 받아 흐름과 수온·염분 분포를 하천 길이 방향과 수심 방향으로 계산합니다. 하구 계산 결과는 1차원 하천 계산에 다시 전달하지 않습니다.

[그림으로 보는 해석 과정](https://youngteckhur.github.io/KDRUM-Public/ko/flow.html) · [모형과 기능](https://youngteckhur.github.io/KDRUM-Public/ko/#overview) · [공식 배포 안내](https://youngteckhur.github.io/KDRUM-Public/ko/#download)

## From a grid cell to the estuary

K-DRUM calculates infiltration, evapotranspiration, snow accumulation and melt for individual cells. Kinematic-wave routing traces runoff through the river network. Where stage and discharge are needed, the 1D dynamic-wave calculation uses surveyed or synthetic cross sections and hydraulic structures.

The coupled river and floodplain calculation accounts for water that overtops the banks and water that returns to the channel. The optional Estuary2DV module uses completed 1D river results to calculate flow, temperature and salinity along the estuary and with depth. The estuary results do not feed back into the river calculation.

[Illustrated guide](https://youngteckhur.github.io/KDRUM-Public/flow.html) · [Model and capabilities](https://youngteckhur.github.io/KDRUM-Public/#overview) · [Official distribution](https://youngteckhur.github.io/KDRUM-Public/#download)
