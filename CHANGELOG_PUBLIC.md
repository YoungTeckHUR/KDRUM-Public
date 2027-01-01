# K-DRUM Public Information Changelog

## 2026-12-30 — Core v3.0.5.29 development update

- Added a bilingual [development and validation update](DEVELOPMENT_UPDATE_20261230.md) moving the public baseline from Core v3.0.5.20 to v3.0.5.29 and summarizing new optional paths (stored-result flood screening, junction and dam replays, optimization corrections, 2D diagnostics).
- Recorded timings by condition rather than as one headline number: the published 125.06 s kinematic-wave result, a v3.0.5.29 coupled 1D dynamic-wave run, and a **pre-release** kinematic-wave parallel candidate (49.5% lower median at equal threads), each limited to one basin and one event.
- Stated validation limits: earlier-than-observed simulated peaks at the checked gauges, no accuracy claim, no new installer announcement.
- Excluded commit identifiers, internal paths, machine names and solver tuning values per the publication policy.

## 2026-11-13 — Core v3.0.5.18, Viewer and Studio readiness synchronization

- Added a bilingual, public-level [November development and validation snapshot](DEVELOPMENT_UPDATE_20261113.md) covering the canonical Core, 1D/2D result viewers, separate Studio draft and experimental Estuary2DV.
- Updated 47 Korean/English capability records and seven theory chapters without changing feature identities, disabled functions or existing implementation-completion labels.
- Clarified that the selected 335-hour coupled Seomjin run completed with a **reported 2.416% water-balance warning**; observed-temperature accuracy and official MyWater distribution remain separate.
- Recorded a controlled six-hour/4-core Razer performance result (30.7% lower median elapsed time) strictly as a case-specific benchmark, not a general prediction.
- Preserved original 2026-11-05 thermal sensitivity evidence, adding a dated follow-up rather than rewriting measured data.
- Corrected program-level labels: 1D Viewer v3.5.2 development-complete, 2D FloodViewer rc2.21 release candidate and P11.10.11-dev Studio an **unmerged draft**.

## 2026-10-28 — Full implementation and methodology review

- Corrected completed 1D river/2D flood capabilities and distinguished implementation from application validation and official release.
- Rewrote all 46 bilingual capability descriptions with inputs, mechanisms, representative relationships/units, outputs, checks and references.
- Added six substantive methodology chapters and aligned current status documents, FAQ, search summaries and historical-media annotations.
- Preserved original media and feature identity; current readiness is tested against the explicit new review matrix rather than frozen old labels.

## 2026-10-27 — Content, usability and opening-video refresh

- Reviewed current Core, InputStudio and Viewer main lines without promoting unmerged or experimental features.
- Clarified the developing K-DRUM Studio integration direction, preserving the roles of InputStudio and separate result viewers.
- Added 2024 Jeju surface/groundwater and 2026 Namgang wildfire/extreme-rainfall public research examples while keeping the historical research record.
- Corrected FAQ dates, MyWater official-distribution wording and HotStart versus warm-up-state reuse explanations.
- Balanced the six mobile navigation labels; prepared a versioned K-DRUM opening-title video without overwriting September media.


## 2026-10-01 — Core/InputStudio public-description synchronization

Reviewed the current K-DRUM Core and InputStudio development lines against the public website and synchronized only changes that are already integrated in the current main development paths.

Updated:

- expanded InputStudio from a generic input editor description to a spatial-input and project-authoring environment covering DEM preprocessing, basin/flow-direction/stream-network construction, K-DRUM calculation-grid generation, land-cover/soil/depth preparation, guided project completion checks and controlled engine-input generation
- clarified that parseable or provisional project objects are not automatically treated as completed physical basin data, and that workspace state is distinguished from materialized engine inputs
- clarified one-dimensional river hydraulics so measured cross-section relative shape is preserved while vertical placement follows the longitudinal hydraulic bed reference
- updated the bidirectional coupling description to reflect integration of the dynamic-wave 1D–local-inertial 2D development path and controlled verification of actual two-way exchange and transfer accounting
- retained the public maturity labels: one-dimensional dynamic-wave hydraulics and InputStudio remain **ACTIVE DEVELOPMENT**, and bidirectional one-dimensional/two-dimensional coupling remains **VALIDATED DEVELOPMENT**
- kept the public capability inventory at 46 items; no new capability was created only to represent implementation refinements
- excluded still-open/draft expert hydraulic Review diagnostics and Studio-native unified Result & Review viewer work from the current-capability wording

Patch-level solver settings, internal tuning values, private validation identifiers and development-only diagnostics remain outside the public-information boundary.

See [HOMEPAGE_GITHUB_UPDATE_REVIEW_20261001.md](HOMEPAGE_GITHUB_UPDATE_REVIEW_20261001.md) for the review boundary.

## 2026-09-28 — Hydrology terminology and unit-cell mechanism clarification

Reviewed the current public copy against the latest K-DRUM Core development notes and updated wording without changing capability IDs or maturity labels.

Updated:

- replaced user-facing `건습` with `마름·젖음` and retained *wetting and drying* in English
- replaced accounting metaphors with `물수지` / *water balance* where the text describes hydrologic closure or exchange
- changed forecast comparison wording from `잔여 저수량` to `모의 종료 시 저수량` / *ending reservoir storage*
- clarified that the D layer is an existing groundwater layer in the multilayer runoff structure; delayed baseflow, deep-loss and downstream-stage responses are the long-term runoff extensions under development
- added bilingual unit-cell mechanism diagrams showing hillslope, channel and A/B/C/D layers with rainfall, infiltration, vertical transfer, subsurface flow, delayed baseflow and channel routing

This is a terminology, explanation and visual-reference update. It does not promote capability maturity or constitute new numerical validation.

## 2026-09-21 — Korean public-copy and terminology review

Reviewed the Korean public website capability-by-capability, including all 46 capability labels and explanations, homepage guidance, FAQ copy, visual-guide annotations and reusable SVG diagrams.

Updated:

- replaced internal development wording with visitor-facing Korean where it was not a required technical term or product name
- corrected snow terminology to distinguish rainfall/snowfall partition, snow storage and snowmelt; removed awkward expressions such as `융적설` and `적설 축적`
- aligned the public snow explanation with the current calculation concept, including empirical slope/D8-direction/time-of-day melt-factor adjustment and the distinction from direct radiation-energy-balance or snow-transport modeling
- replaced ambiguous D-layer `복류` wording with delayed return to the upper soil-layer pathway
- standardized public wording for run summaries, result-analysis readiness, multi-resolution local patches, InputStudio and viewer roles
- removed raw maturity codes and internal audit language from visible Korean copy while preserving machine-readable status metadata
- synchronized affected Korean SVG labels and added a 46-item review record in `HOMEPAGE_KOREAN_COPY_REVIEW_20260921.md`

Original p18 PDF, video and JPEG assets remain preserved as their historical source versions; current website labels and explanatory notes use the reviewed terminology.

This is a public-copy and terminology review. It does not promote capability maturity or constitute new numerical validation.

## 2026-09-21 — Capability information architecture and explanation review

Reorganized the bilingual public homepage so visitors can understand K-DRUM through four primary workflows before entering detailed capabilities: watershed hydrology, continuous hydrology and water balance, river hydraulics and flooding, and input/result analysis.

Updated:

- reorganized the eight detailed capability groups around user tasks while preserving the existing capability inventory and maturity boundaries
- strengthened basin water-balance wording as system-level accounting across rainfall, evapotranspiration, runoff, storage change and internal transfers
- expanded InputStudio as the project-authoring and input-consistency workflow and FloodViewer as the map/time-series result-analysis workflow
- moved Estuary2DV into the research/extension context so it is not presented as a standard Core support tool
- revised public-facing Korean and English feature names and simplified visible maturity labels without promoting technical maturity
- synchronized Korean/English generated pages, public capability documents, FAQ/SEO status references and sitemap dates
- retained the numerical-method guide linking kinematic, diffusion/local-inertia and full dynamic/SWE concepts with discretization, time stepping, boundaries and wet/dry interpretation

This update is an information-architecture and explanatory-content revision. It does not constitute new numerical validation, production certification or expansion of the public-source boundary.

## 2026-08-22 — Light, image-led homepage experience

Rebuilt the English and Korean public homepage after reviewing the deployed page from a first-time user perspective. The redesign focuses on immediate comprehension, clear click affordances, visible download actions and concept imagery rather than a dark text-heavy catalogue.

Updated:

- changed the page-wide presentation to predominantly light surfaces with K-water blue reserved for primary actions and selected states
- retained the watershed hero image while adding a prominent MyWater free-download action and clearer secondary paths
- added a four-card **what users obtain** section for watershed runoff, river water level/discharge, flood inundation and water-balance reporting
- added a four-panel result-concept gallery for spatial maps, hydrographs/time series, water-balance summaries and one-dimensional river-hydraulics results
- explicitly labelled those result graphics as concept illustrations rather than numerical results from a specific basin
- added a capability-specific concept illustration, technical code and **View details / 상세 보기** action to all 46 interactive capability cards
- added concept illustrations to all seven program cards and six research/application cards while keeping those cards visibly static and non-clickable
- rebuilt navigation around capabilities, model workflow, result concepts, research, programs and free download
- rebuilt resource cards as clear links with visible action labels and strengthened the MyWater K-Series primary download card
- kept the mobile header non-sticky, retained two-column capability navigation and prevented horizontal overflow
- corrected the capability-dialog header and close-button contrast after direct mobile screenshot review
- added dedicated Chromium checks for light surfaces, concept-image coverage, click/static distinction, target sizes and dialog-header contrast
- replaced post-merge verification with an exact-commit EN/KO desktop/mobile test of the deployed light homepage

The public boundary remains unchanged: no production model source, restricted basin data, operational reservoir rules, unpublished numerical settings, private validation data or viewer binaries are published.

## 2026-08-22 — Homepage visual-system and responsive-layout review

Re-audited the rendered English and Korean homepage as a complete visual system on desktop and mobile, rather than relying only on functional smoke tests.

Updated:

- replaced the nearly uniform navy/cyan presentation with a restrained K-water-aligned palette using blue, teal, green, amber and violet accents to distinguish functional groups and public maturity states
- converted the eight capability-group controls from a horizontally scrolling strip into a four-column desktop and two-column mobile navigation grid
- replaced generic three-bar capability decorations with compact, capability-specific technical symbols and status-colored top rules
- strengthened section hierarchy through alternating surfaces, clearer separators, consistent spacing, and improved title/body contrast
- numbered the five model-workflow stages and simplified the mobile workflow presentation
- reorganized the seven analysis/support programs from an unbalanced 3+3+1 layout into a balanced 3+4 desktop composition, while retaining a single-column mobile reading order
- redesigned research cards and converted the desktop research history into a horizontal timeline
- elevated the MyWater K-Series area into a clear official distribution/download callout, with a shorter mobile summary and more prominent K-DRUM access button
- refined capability dialogs with a stronger header, numbered process steps, differentiated status/caution panels and improved mobile sizing
- removed the sticky mobile header to prevent content overlap and aligned the K-DRUM and K-water marks on one mobile hero row
- added a dedicated Chromium visual-design audit that captures full-page and section screenshots, checks color/layout hooks, verifies all 46 capability symbols, enforces the balanced program grid, and detects mobile overflow or excessive MyWater height
- expanded post-merge GitHub Pages verification to check the deployed English/Korean desktop and mobile visual system for the exact merge commit

No production source code, restricted model inputs, operational rules or unpublished numerical details were added.

## 2026-08-21 — Water-resources terminology, MyWater guidance and 1D results viewer

Refined the public homepage terminology and program inventory so that public-facing Korean wording follows commonly used water-resources and civil-engineering terminology rather than internal development shorthand.

Updated:

- standardized the primary Korean model description as **물리적 기반의 격자단위 분포형 강우유출모형**, consistent with the MyWater K-Series description
- replaced developer-oriented Korean wording such as 1D/2D, QA, report, tracer and patch with one-dimensional/two-dimensional, quality/verification, result reporting, material tracking and locally refined analysis wording where appropriate
- retained established product names such as FloodViewer, InputStudio and NetCDF without partial translation
- added the separately developed **1차원 하천수리 결과 뷰어** to the public program inventory and capability interface, while clearly stating that it is not yet published to the public GitHub repositories
- expanded the visible capability count from 45 repository-tracked items to **46 public-facing capabilities**, including the separate 1D results viewer
- strengthened the MyWater section to explain that K-DRUM is available through K-water's K-Series technical-software public-access program and may be downloaded/used free of charge subject to the current MyWater terms of use
- corrected the K-Series terms link to the current MyWater technical-software terms page
- removed DOM-observer-based copy synchronization from consideration; dynamic terminology updates are limited to the capability tab/card interaction path
- extended local and deployed Chromium QA to verify the 46-item inventory, the 1D viewer detail, MyWater/free-use guidance, canonical Korean model terminology, and preservation of product names

## 2026-08-21 — Comprehensive capability atlas redesign

Rebuilt the public homepage capability presentation after reviewing the current K-DRUM Core, public documentation and development history for functionality that was missing from the earlier four-feature summary.

Updated:

- replaced the narrow homepage feature summary with a bilingual **45-item capability atlas** organized into eight functional groups
- restored public-safe coverage of water-balance auditing, consolidated/subbasin reporting, warm-up, HotStart, continuous simulation, rainfall quality assessment, separate hillslope/channel slopes, river infiltration/deeper-storage exchange, target-point calibration/optimization, dam operation, sediment and dye/tracer functions
- separated established, implemented/QA, active-development, validated-development, research, release-candidate, experimental and disabled/redevelopment maturity states
- identified historical water-quality process code as **disabled / redevelopment candidate**, rather than presenting it as an active model capability
- added feature-specific explanatory compositions instead of reusing one generic popup: water-balance flux/storage, warm-up state loop, rainfall-QC pipeline, slope profile, river-infiltration section, calibration metrics, reservoir-operation concept, 1D-2D exchange, sediment transport, tracer concentration and parallel-domain views
- expanded `CAPABILITIES.md` and `DEVELOPMENT_STATUS.md` to use the same capability structure and conservative public interpretation boundary
- expanded rendered Chromium QA to traverse all eight capability groups, count the full 45-item inventory and interact with representative hydrology, QA, hydraulic, operation and transport functions on desktop/mobile
- updated live GitHub Pages verification to check the deployed capability atlas rather than the retired four-card feature interaction

Public-boundary safeguards remain unchanged: no production source, restricted inputs, operational reservoir rules, unpublished numerical tuning or internal development identifiers are published.

## 2026-08-21 — Homepage brand balance and rendered-browser QA

Refined the public K-DRUM symbol presentation after reviewing rendered English/Korean desktop and mobile pages in Chromium.

Updated:

- switched navigation and hero marks to the canonical reviewed branding assets
- reduced the oversized white plate around the hero symbol while enlarging the internal grid/river artwork within the frame
- preserved the full approved symbol artwork rather than modifying the source image
- added rendered Chromium checks for English/Korean desktop and mobile pages, popup opening, console errors, horizontal overflow and brand dimensions
- fixed a Korean technical-popup DOM timing error exposed by the real browser test
- removed a duplicated public-status badge row found during screenshot review

## 2026-08-21 — Bilingual homepage runtime and public-status review

Reviewed and repaired the public GitHub Pages presentation without publishing production source code or private engineering details.

Updated:

- connected the Korean homepage to the existing facts-first technical popup chain
- unified the Korean feature-card interaction so the earlier three-card popup path no longer overrides the common runtime
- added facts-first technical interaction to the English homepage
- reviewed public maturity labels as of 2026-08-21 without promoting ongoing development beyond supported public evidence
- refreshed homepage sitemap dates
- added an automated homepage runtime audit for local script wiring, bilingual explainer coverage, public-status date, and sitemap synchronization

Public maturity remains conservative:

- 1D dynamic-wave river-network hydraulics: **ACTIVE DEVELOPMENT**
- bidirectional 1D-2D coupling: **VALIDATED DEVELOPMENT**
- FloodViewer: **RELEASE CANDIDATE**
- Estuary2DV: **EXPERIMENTAL**

## 2026-08 — Initial public-information baseline

Created the public-information structure for K-DRUM without publishing production source code.

Publicly documented:

- established distributed rainfall-runoff background
- historical kinematic-wave and Green-Ampt basis
- MPI parallelization research lineage
- long-term hydrology and snow applications
- current 1D dynamic-wave development
- bidirectional 1D-2D coupling as validated development
- 2D flood-inundation development
- high-resolution ChannelBed development
- InputStudio active development
- FloodViewer release-candidate status
- Estuary2DV experimental status
- selected 2010-2026 public references

Not published:

- production source code
- internal validation datasets
- development branches/commit identifiers
- failure diagnostics
- sensitive operation data
- unpublished solver/optimization implementation details