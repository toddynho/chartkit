# Chart title and subtitle

ChartKit: **native**

Built-in title text

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:54, chartkit:packages/core/src/generated/schema.ts:58

## ChartKit spec

```json
{
  "version": "1",
  "type": "line",
  "data": [
    {
      "quarter": "Q1",
      "units": 40
    },
    {
      "quarter": "Q2",
      "units": 55
    }
  ],
  "encoding": {
    "x": "quarter",
    "y": "units"
  },
  "a11y": {
    "alt": "Units rose in Q2."
  },
  "size": {
    "width": 640,
    "height": 260
  },
  "title": "Units"
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ~title\|subtitle | dts-grep (weak) | chart.js/dist/types/index.d.ts plugins.title / plugins.subtitle |
| Recharts | none | — | probe-review (absence) | — title on Surface and Sankey is the SVG accessible title, not visible title text. |
| Apache ECharts | native | title.text, title.subtext | dts-path (strong) | echarts/types/dist/shared.d.ts:10516, echarts/types/dist/shared.d.ts:10522 |
| Highcharts | native | title.text, subtitle.text | dts-path (strong) | highcharts/highcharts.d.ts:107099, highcharts/highcharts.d.ts:106360 |
| Plotly.js | native | layout.title.text, layout.title.subtitle | dts-path (strong) | plot-schema.json#layout.layoutAttributes.title.text, plot-schema.json#layout.layoutAttributes.title.subtitle |
| Nivo | none | — | probe-review (absence) | — Hits are legend and axis titles. No chart title prop. Hits not read one by one. |
| Victory | partial | VictoryLabel | dts-path (strong) | victory-core/dist/victory-label/victory-label.d.cts:55 add a VictoryLabel |
| visx | none | — | probe-review (absence) | — Hits are annotation Label title and subtitle. No chart title component. Hits not read one by one. |
| ApexCharts | native | title.text, subtitle.text | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2674, apexcharts/types/apexcharts.d.ts:2674 |
| Tremor (npm) | none | — | probe-review (absence) | — Title and Subtitle are standalone text components, not chart options. Charts take xAxisLabel and yAxisLabel only. |
| Observable Plot | native | ~title\|subtitle\|caption | dts-grep (weak) | @observablehq/plot/src/plot.d.ts |
| Vega-Lite | native | ~title\|subtitle | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:1419 |
| AG Charts | native | AgChartOptions.title, AgChartOptions.subtitle | dts-path (strong) | ag-charts-types/dist/types/src/chart/chartOptions.d.ts:252, ag-charts-types/dist/types/src/chart/chartOptions.d.ts:254 |
| amCharts 5 | native | ~Label | dts-grep (weak) | @amcharts/amcharts5/stock.d.ts:55 root.container Label |
| Google Charts | native | ~title | dts-grep (weak) | @types/google.visualization/index.d.ts |
| uPlot | native | Options.title | dts-path (strong) | uplot/dist/uPlot.d.ts:343 |
| TradingView Lightweight Charts | none | — | probe-review (absence) | — The title hits are price-line and series titles in doc comments. No chart title option. |
| MUI X Charts | none | — | probe-review (absence) | — title and desc on the chart surface are the SVG accessible name and description, not visible title text. The other hits are slot prop titles. |
| Mermaid (chart-ish diagrams only) | native | ~title | dts-grep (weak) | mermaid/dist/utils.d.ts 'title' in diagram text |
| AntV G2 | native | ~title\|subtitle | dts-grep (weak) | @antv/g2/lib/index.d.ts:115 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
