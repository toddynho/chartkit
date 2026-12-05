# Line caps / joins

ChartKit: **native**

Stroke cap and join styles

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:891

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
  "mark": {
    "linecap": "round"
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ChartConfiguration.data.datasets.borderCapStyle, ChartConfiguration.data.datasets.borderJoinStyle | dts-path (strong) | chart.js/dist/types/index.d.ts:1964, chart.js/dist/types/index.d.ts:1979 |
| Recharts | native | Line.strokeLinecap | dts-path (strong) | @types/react/index.d.ts:3933 |
| Apache ECharts | native | series.lineStyle.cap, series.lineStyle.join | dts-path (strong) | echarts/types/dist/shared.d.ts:7783, echarts/types/dist/shared.d.ts:7784 |
| Highcharts | native | plotOptions.series.linecap | dts-path (strong) | highcharts/options/series.d.ts:1039 |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | native | VictoryLine.style | dts-path (strong) | victory-line/dist/victory-line.d.cts:80 |
| visx | native | LinePath.strokeLinecap | dts-path (strong) | @types/react/index.d.ts:3933 |
| ApexCharts | native | stroke.lineCap | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2886 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | MarkOptions.strokeLinecap | dts-path (strong) | @observablehq/plot/src/mark.d.ts:380 |
| Vega-Lite | native | ~strokeCap | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:17481 |
| AG Charts | none | — | probe-review (absence) | — Hits are internal scene nodes (measurer, line shape); no lineCap or lineJoin option in ag-charts-types. |
| amCharts 5 | native | IGraphicsSettings.lineJoin | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Graphics.d.ts:142 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | native | Options.series.cap | dts-path (strong) | uplot/dist/uPlot.d.ts:944 |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | partial | LineChart.slotProps.line | dts-path (strong) | @mui/x-charts/LineChart/LineElement.d.ts:38 via sx |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | — | doc-cited (weak) | — Line mark style table documents lineJoin (miter, round, bevel); lineCap is not listed on the docs pages read and neither is in the public types |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
