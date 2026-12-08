# Line width

ChartKit: **native**

Stroke width of lines/borders

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:831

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
    "strokeWidth": 4
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ChartConfiguration.data.datasets.borderWidth | dts-path (strong) | chart.js/dist/types/index.d.ts:1861 |
| Recharts | native | Line.strokeWidth | dts-path (strong) | @types/react/index.d.ts:3937 |
| Apache ECharts | native | series.lineStyle.width | dts-path (strong) | echarts/types/dist/shared.d.ts:7779 |
| Highcharts | native | plotOptions.series.lineWidth | dts-path (strong) | highcharts/options/series.d.ts:1043 |
| Plotly.js | native | trace.line.width | dts-path (strong) | plot-schema.json#traces.{box,candlestick,contour,contourcarpet,histogram2dcontour,ohlc,…}.attributes.line.width |
| Nivo | native | Line.lineWidth | dts-path (strong) | @nivo/line/dist/types/types.d.ts:138 |
| Victory | native | VictoryLine.style | dts-path (strong) | victory-line/dist/victory-line.d.cts:80 |
| visx | native | LinePath.strokeWidth | dts-path (strong) | @types/react/index.d.ts:3937 |
| ApexCharts | native | stroke.width | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2888 |
| Tremor (npm) | partial | ProgressCircle.strokeWidth | dts-path (strong) | @tremor/react/dist/index.d.ts:690 ProgressCircle only. LineChart and AreaChart have no stroke width prop. |
| Observable Plot | native | MarkOptions.strokeWidth | dts-path (strong) | @observablehq/plot/src/mark.d.ts:413 |
| Vega-Lite | native | ~strokeWidth | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:17563 |
| AG Charts | native | series.strokeWidth | dts-path (strong) | ag-charts-types/dist/types/src/series/cartesian/commonOptions.d.ts:150 |
| amCharts 5 | native | IGraphicsSettings.strokeWidth | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Graphics.d.ts:72 |
| Google Charts | native | LineChartOptions.lineWidth | dts-path (strong) | @types/google.visualization/index.d.ts:799 |
| uPlot | native | Options.series.width | dts-path (strong) | uplot/dist/uPlot.d.ts:929 |
| TradingView Lightweight Charts | native | LineStyleOptions.lineWidth | dts-path (strong) | lightweight-charts/dist/typings.d.ts:3282 |
| MUI X Charts | native | LineChart.slotProps.line | dts-path (strong) | @mui/x-charts/LineChart/LineElement.d.ts:38 via sx / slotProps |
| Mermaid (chart-ish diagrams only) | native | MermaidConfig.xyChart | dts-indirect (weak) | mermaid/dist/config.type.d.ts:361 plotReservedSpacePercent etc; line width in theme. Indirect source: the xychart config section; the diagram text and theme carry this, and no config member names it. |
| AntV G2 | native | — | doc-cited (weak) | — Line mark style table and examples document style.lineWidth; style is Record<string, any> in the types |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
