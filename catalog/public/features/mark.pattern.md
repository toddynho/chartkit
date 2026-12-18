# Pattern / hatch fills

ChartKit: **none**

Texture fills for accessibility or print

Matrix status: `none`. Verification: `source-review` (strong).

probe hit reviewed: match is JSON-Schema "pattern" keyword on id

No spec snippet. ChartKit does not support this feature.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — |
| Recharts | partial | pattern | dts-path (strong) | recharts/types/fill/fillDefinitions.d.ts:24 fill accepts a RechartsFill whose definition component renders an SVG pattern (3.11). You write the pattern; there is no preset. |
| Apache ECharts | native | aria.decal | dts-path (strong) | echarts/types/dist/shared.d.ts:8472 decal patterns |
| Highcharts | plugin | PatternObject.pattern | dts-path (strong) | highcharts/highcharts.d.ts:94080 pattern-fill module |
| Plotly.js | native | trace.marker.pattern | dts-path (strong) | plot-schema.json#traces.{bar,barpolar,funnelarea,histogram,icicle,pie,…}.attributes.marker.pattern |
| Nivo | native | Bar.defs, Bar.fill | dts-path (strong) | @nivo/core/index.d.ts:71, @nivo/core/index.d.ts:75 patternDotsDef / patternLinesDef helpers |
| Victory | manual | VictoryBarProps.dataComponent | dts-mechanism (weak) | victory-core/dist/victory-util/common-props.d.cts:9 |
| visx | native | PatternLines, PatternCircles | dts-path (strong) | @visx/pattern/lib/patterns/Lines.d.ts:30, @visx/pattern/lib/patterns/Circles.d.ts:25 |
| ApexCharts | native | fill.pattern | dts-path (strong) | apexcharts/types/apexcharts.d.ts:4912 |
| Tremor (npm) | none | — | probe-review (absence) | — Both hits are the TextInput pattern attribute. |
| Observable Plot | manual | ~render | dts-mechanism (weak) | @observablehq/plot/src/mark.d.ts:139 |
| Vega-Lite | none | — | dts-absence (absence) | — |
| AG Charts | native | ~pattern | dts-grep (weak) | ag-charts-types/dist/types/src/series/cartesian/commonOptions.d.ts:95 fill pattern options (v11+) |
| amCharts 5 | native | IGraphicsSettings.fillPattern | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Graphics.d.ts:25 |
| Google Charts | none | — | probe-review (absence) | — All 10 hits are number and date format patterns, not fill patterns. |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | manual | ChartsContainer | dts-mechanism (weak) | @mui/x-charts/ChartsContainer/ChartsContainer.d.mts:34 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — Hits are block-diagram edge patterns and text patterns, not fill patterns. |
| AntV G2 | unknown | ~pattern | unverified (unknown) | — Not decided: no pattern identifier in the @antv/g2 5.4.8 types or lib. Pattern fills would come from the @antv/g renderer, which was not verified. |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
