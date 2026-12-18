# Density (KDE)

ChartKit: **native**

Kernel density estimate curve

Matrix status: `native`. Verification: `dts-path` (strong).

1D Gaussian KDE. Groups overlay. 2D is CK3109.

Source: chartkit:packages/core/src/charts/density.ts

No spec snippet. This row is not a single option that `validate()` can show.
## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | none | — | dts-absence (absence) | — |
| Highcharts | partial | series.type=bellcurve | dts-path (strong) | highcharts/options/bellcurve.d.ts:1385 normal fit, not KDE |
| Plotly.js | partial | trace.type=violin | dts-path (strong) | plot-schema.json#traces.violin |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | partial | plotOptions.violin.kde | dts-path (strong) | apexcharts/types/apexcharts.d.ts:3557 KDE is computed for violin and raincloud charts, and histogram has normalize: density. No standalone density curve type. |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | density | dts-path (strong) | @observablehq/plot/src/marks/density.d.ts:51 2D contours; 1D via d3 / areaY |
| Vega-Lite | native | DensityTransform.density | dts-path (strong) | vega-lite/build/transform.d.ts:363 density transform |
| AG Charts | none | — | dts-absence (absence) | — |
| amCharts 5 | none | — | probe-review (absence) | — The one hit is the grain pattern density setting. |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | probe-review (absence) | — The one hit is tickMarkDensity on the time scale. |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | MarkTypes=density | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:13 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
