# Technical indicators

ChartKit: **none**

SMA, EMA, MACD, RSI, Bollinger etc.

Matrix status: `none`. Verification: `dts-absence` (absence).

No spec snippet. ChartKit does not support this feature.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | none | — | dts-absence (absence) | — |
| Apache ECharts | none | — | dts-absence (absence) | — |
| Highcharts | native | series.type=sma, series.type=macd | dts-path (strong) | highcharts/options/sma.d.ts:1372, highcharts/options/macd.d.ts:1454 |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | none | — | dts-absence (absence) | — |
| visx | none | — | dts-absence (absence) | — |
| ApexCharts | none | — | dts-absence (absence) | — |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | bollingerY, windowY | dts-path (strong) | @observablehq/plot/src/marks/bollinger.d.ts:79, @observablehq/plot/src/transforms/window.d.ts:126 window transforms + bollinger mark |
| Vega-Lite | partial | WindowTransform.window | dts-path (strong) | vega-lite/build/transform.d.ts:156 window transform for moving averages |
| AG Charts | unknown | — | unverified (unknown) | — Not decided: no line in the 14.3.0 types and no docs page shows this (pointer review, 2026-12-03). No technical indicator option (SMA, EMA, MACD, RSI, Bollinger, moving average, indicator) is declared in ag-charts-types, and the financial-charts-configuration docs page does not mention any; the financial toolbar offers chart type selection and drawing annotations only. |
| amCharts 5 | native | MovingAverage | dts-path (strong) | @amcharts/amcharts5/.internal/charts/stock/indicators/MovingAverage.d.ts:35 StockChart indicators |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | plugin | ~ISeriesPrimitive | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:4806 plugins/primitives; indicators are user code |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | none | — | dts-absence (absence) | — |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
