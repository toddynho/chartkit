# Keyframe / timeline animation

ChartKit: **none**

Animate through frames or a time dimension

Matrix status: `none`. Verification: `dts-absence` (absence).

No spec snippet. ChartKit does not support this feature.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | native | timeline | dts-path (strong) | echarts/types/dist/shared.d.ts:12587 timeline component with play controls |
| Highcharts | none | — | probe-review (absence) | — Both hits are 3D frame options. The assessed Motion plugin is not in highcharts 13.1.1 and highcharts-motion is not on npm (checked 2026-11-28). |
| Plotly.js | native | ~frames\|updatemenus\|sliders | dts-grep (weak) | @types/plotly.js/index.d.ts |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | native | Scale.framesPerSecond | dts-path (strong) | vega-lite/build/scale.d.ts:280 The time encoding channel animates through a field's values; the scale sets framesPerSecond and animationDuration. |
| AG Charts | none | — | probe-review (absence) | — The one hit is isSkippingFrames() on the internal animation manager. |
| amCharts 5 | manual | Graphics | dts-mechanism (weak) | @amcharts/amcharts5/.internal/core/render/Graphics.d.ts:162 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — Both hits are layout helpers (group frames). |
| AntV G2 | native | ~timingKeyframe | dts-grep (weak) | @antv/g2/lib/index.d.ts:164 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
