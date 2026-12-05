# Respects prefers-reduced-motion

ChartKit: **native**

Auto-disable animation for users who prefer reduced motion

Matrix status: `native`. Verification: `dts-grep` (weak).

Source: chartkit:packages/core/src/interact.ts:222

No spec snippet. This row is not a single option that `validate()` can show.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | native | Line.isAnimationActive=auto | dts-path (strong) | recharts/types/cartesian/Line.d.ts:170 isAnimationActive: auto follows prefers-reduced-motion (doc comment in Line.d.ts). |
| Apache ECharts | none | — | dts-absence (absence) | — |
| Highcharts | unknown | — | unverified (unknown) | — Not decided: no line in the 13.1.1 types and no docs page shows this (pointer review, 2026-12-03). Nothing in the 13.1.1 package reads prefers-reduced-motion: no match for reduced-motion, prefers- or matchMedia in highcharts.d.ts, modules/*.d.ts, highcharts.src.js, es-modules or css, and the accessibility docs pages do not mention it. |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | none | — | dts-absence (absence) | — No reduced-motion identifier in any @nivo/* 0.99.0 types or bundles; the animate prop is set by hand. |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | native | chart.animations.respectReducedMotion | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2607 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | none | — | probe-review (absence) | — The one hit is DEFAULT_REDUCED_OPACITY. |
| AG Charts | none | — | probe-review (absence) | — prefers-reduced-motion does not appear in the ag-charts-community, ag-charts-enterprise or ag-charts-core 14.3.0 bundles. The two hits are data-model reducers. |
| amCharts 5 | none | — | dts-absence (absence) | — |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | ChartsContainer.skipAnimation | dts-path (strong) | @mui/x-charts/internals/plugins/corePlugins/useChartAnimation/useChartAnimation.types.d.ts:8 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | none | — | dts-absence (absence) | — |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
