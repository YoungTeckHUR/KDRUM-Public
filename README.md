# K-DRUM

**K-water Distributed Rainfall-runoff Model**

K-DRUM is K-water’s physically based grid-distributed rainfall–runoff model. The current engine includes completed 1D river hydraulics, 2D inundation and bidirectional coupling, alongside established hydrology, implemented balance/output functions, separately developed tools and clearly identified research modules.

K-DRUM은 K-water의 물리적 기반 격자단위 분포형 강우유출모형입니다. 1D 하천수리·2D 범람·양방향 연계는 개발 완료 기능이며, 기존 수문·물수지·출력 기능과 함께 유역–하천–범람원을 연결합니다. 도구 개발·연구 기능·공식 배포 여부는 별도로 안내합니다.

- Public website: https://youngteckhur.github.io/KDRUM-Public/
- Korean page: https://youngteckhur.github.io/KDRUM-Public/ko/

## What K-DRUM is

K-DRUM represents watershed rainfall-runoff response on computational grid cells. Its established hydrologic foundation includes spatial rainfall, Green-Ampt infiltration, surface and subsurface runoff, evapotranspiration-related water balance, snow processes, and kinematic-wave runoff routing.

The model family has been applied in public research to flood runoff with radar/grid rainfall, parallel computation, long-term runoff and snowmelt, drought and water-balance analysis, surface-water/groundwater coupling, and wildfire/extreme-rainfall runoff studies.

## Established foundation

Public K-DRUM research supports the following high-level capabilities:

- physically based, grid-based distributed rainfall-runoff simulation
- spatial rainfall forcing, including radar/grid rainfall applications
- Green-Ampt infiltration
- surface and subsurface runoff representation
- kinematic-wave runoff routing
- long-term runoff and evapotranspiration-related water balance
- snow accumulation and snowmelt applications
- MPI-based parallel-computation lineage

## Current v3.x analysis workflow and support programs

The current generation builds on the established rainfall-runoff core and organizes K-DRUM as a connected analysis environment:

- **K-DRUM Core** — distributed rainfall-runoff, river-hydraulic and flood-inundation simulation engine
- **K-DRUM Studio (in development)** — separate new integrated project/control/run/analysis development, not simply a renamed InputStudio or an official consolidated release.
- **K-DRUM InputStudio** — spatial-input construction, guided project authoring, time series, terrain/river geometry, hydraulic structures, scenarios, consistency checks, and controlled engine-input generation
- **K-DRUM FloodViewer** — integrated map and time-series analysis of hydrologic and hydraulic simulation results
- **1D River Hydraulics Results Viewer** — development complete; links network, longitudinal/cross-section and time-series results. Official distribution is planned.
- **K-DRUM ChannelBed** — reusable high-resolution terrain, river-geometry, and virtual channel-bed processing

Current hydraulic capabilities include completed 1D networks, branch/confluence hydraulics, 2D local-inertial inundation and bidirectional dynamic-wave 1D/local-inertial 2D exchange, plus Full SWE within supported configurations. Structure, reservoir, state/output and water-balance functions are implemented. See [current implementation scope](DEVELOPMENT_STATUS.md) and [theory/methods](TECHNICAL_METHODS.md).

## Integrated extension

- **K-DRUM Estuary2DV** — optional longitudinal–vertical estuary hydraulics and thermohaline module maintained within Core; application validation and official distribution remain separate

## Publicly documented application themes

The selected public record includes:

- flood-runoff simulation using spatial and radar rainfall
- parallel computation for distributed rainfall-runoff modeling
- long-term runoff, snow accumulation, and snowmelt
- drought and watershed water-balance analysis
- surface-water/groundwater model coupling
- wildfire and extreme-rainfall runoff response

See [PUBLICATIONS.md](PUBLICATIONS.md) for the selected bibliography.

## How to interpret this repository

This repository is a **public technical-information repository**, not a distribution of the production source code.

The homepage presents K-DRUM's established rainfall-runoff foundation, completed hydraulic capabilities, analysis/support programs, and public research evidence. Detailed readiness claims are kept separately in:

- [DEVELOPMENT_STATUS.md](DEVELOPMENT_STATUS.md)
- [CAPABILITIES.md](CAPABILITIES.md)
- [CAPABILITY_ATLAS.md](CAPABILITY_ATLAS.md)
- [MODEL_CARD.md](MODEL_CARD.md)
- [ROADMAP.md](ROADMAP.md)

Production source code, restricted model inputs, internal validation datasets, sensitive operational data, private diagnostics, and unpublished implementation details are not published here.

## Visual-material rule

Public images are limited to reviewed K-DRUM materials, independently created neutral technical diagrams, verified QR codes, and appropriately sourced official institutional assets. AI-generated or look-alike K-DRUM, K-water, or MyWater brand symbols are not used.

## MyWater K-Series public access

K-DRUM is listed in K-water's MyWater **K-Series** technical-software program. MyWater describes K-Series as K-water technical know-how implemented as a strategic software package for integrated water-management analysis and control. MyWater also states that K-Series software made available on the website may be used free of charge by individuals outside K-water subject to the published terms of use.

K-DRUM은 **K-water 기술 SW 대국민 개방정책에 따라 MyWater 물정보포털 K-Series에서 무료로 내려받아 사용할 수 있습니다.** 다만 실제 다운로드 버전과 사용조건은 MyWater에 게시된 최신 K-Series 안내 및 이용약관을 확인해야 합니다.

- MyWater K-Series: https://www.water.or.kr/kor/board/index.do?bid=BD_00026&menuId=15_126_128&mode=list
- K-Series technical-software terms: https://www.water.or.kr/kor/menu/sub.do?menuId=15_126_127
- K-water Research Institute: https://www.kwater.or.kr/kiwe/main.do

## Naming note

The current canonical expansion used by this public site is **K-water Distributed Rainfall-runoff Model**. Historical publications used several expanded English forms of the acronym; original publication titles and source wording are preserved rather than rewritten.

---

**Canonical model name:** K-DRUM  
**Current development baseline:** Core v3.0.5.20 / 2026-12-13. Implementation, validation and distribution are tracked separately. [Development update](DEVELOPMENT_UPDATE_20261213.md).

## Soil and river temperature / 토양온도·하천수온

Optional coupled A/B/C/D soil and 1D river-temperature calculations are implemented in canonical development Core v3.0.5.18. The 335-hour coupled Seomjin run completed with a documented 2.416% water-balance warning; observation-based thermal accuracy and inclusion in the MyWater installer are not established. Official distribution is planned. [Trial evidence and limitations](THERMAL_VALIDATION.md) · [Earlier development status](DEVELOPMENT_UPDATE_20261113.md).

## 2026-11-30 release review

Draft PR #98 retains the existing interface and adds source-scoped bilingual technical descriptions, MathML, image inventory, and browser evidence. See [the integrated review](HOMEPAGE_RELEASE_REVIEW_20261130.md) for changes, reproducible checks and unverified release conditions. No merge or official publication is authorized by this review.
