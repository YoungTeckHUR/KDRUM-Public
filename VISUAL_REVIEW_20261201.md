# K-DRUM visual review integration — 2026-12-01

The main watershed image, all 47 capability identities, technical equations, existing original result images, program screenshots and presentation media are retained. The user-approved review supplies nine pairs of bilingual technical diagrams, two responsive sizes of one AI-created snowmelt illustration, and a salinity result explorer.

## Changes / 개선 내용

- Rainfall: IDW and elevation-corrected IDW for station mapping, spatial alignment for gridded radar rainfall. No unsupported mapping-method claim in current public text.
- Hydrology: overview and D-layer return diagrams distinguish C-to-D recharge, conditional intercell D transfer, D-to-C return and C-to-river lateral discharge. Green–Ampt wetting-front depth and volumetric-moisture difference use distinct axes; ET and runoff illustrations are bilingual.
- Reservoir: storage, stage and controlled release; distinguish upstream effective head for gated release from river-side head differences.
- Backwater: schematic of mild-slope subcritical flow with downstream flow retained.
- 2DV: fixed-elevation grid limited to the wetted cross section; choose 24/48/72 hours and whole-domain/estuary detail from the existing research image. Original research conditions and calibration limits remain visible; no new simulation.
- Responsive display: reviewed figures use intrinsic aspect ratios, detail-height limits removed for primary capability illustrations, original zoom retained. Mobile hydrology cards use one column.

Independent SVGs are preferred to duplicate raster copies; the supplied ZIP retains high-resolution PNG alternatives. The existing hero, presentation PDF/video and existing original result images are unchanged. The new image source metadata is maintained under `docs/visual-assets` and the generation step applies the reviewed mappings. Browser regressions and public-safety checks are separate from scientific model validation; actual iPad Safari is not part of the automated Chromium test.
