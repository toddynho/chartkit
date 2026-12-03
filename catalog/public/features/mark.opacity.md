# Opacity / fill opacity

ChartKit: **native**

Transparency of marks and area fills

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:871, chartkit:packages/core/src/generated/schema.ts:823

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
    "opacity": 0.7
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | partial | — | doc-cited (weak) | — Colors page lists the accepted colour string notations (hex, RGB/RGBA, HSL/HSLA) each with a transparency example; the types only say Color = string. |
| Recharts | native | Area.fillOpacity | dts-path (strong) | @types/react/index.d.ts:3807 |
| Apache ECharts | native | series.itemStyle.opacity, series.areaStyle.opacity | dts-path (strong) | echarts/types/dist/shared.d.ts:7769, echarts/types/dist/shared.d.ts:7794 |
| Highcharts | native | plotOptions.series.opacity, plotOptions.area.fillOpacity | dts-path (strong) | highcharts/options/series.d.ts:1107, highcharts/options/area.d.ts:894 |
| Plotly.js | native | trace.opacity | dts-path (strong) | plot-schema.json#traces.{bar,barpolar,box,candlestick,carpet,cone,…}.attributes.opacity |
| Nivo | native | Line.areaOpacity | dts-path (strong) | @nivo/line/dist/types/types.d.ts:147 |
| Victory | native | VictoryArea.style | dts-path (strong) | victory-area/dist/victory-area.d.cts:8 |
| visx | native | AreaClosed.fillOpacity | dts-path (strong) | @types/react/index.d.ts:3807 |
| ApexCharts | native | fill.opacity | dts-path (strong) | apexcharts/types/apexcharts.d.ts:4894 |
| Tremor (npm) | partial | ScatterChart.showOpacity | dts-path (strong) | @tremor/react/dist/index.d.ts:146 On or off for scatter bubbles only. |
| Observable Plot | native | MarkOptions.fillOpacity | dts-path (strong) | @observablehq/plot/src/mark.d.ts:344 |
| Vega-Lite | native | MarkConfig.opacity | dts-path (strong) | vega-lite/build/mark.d.ts:180 |
| AG Charts | native | series.fillOpacity | dts-path (strong) | ag-charts-types/dist/types/src/series/cartesian/commonOptions.d.ts:38 |
| amCharts 5 | native | IGraphicsSettings.fillOpacity | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Graphics.d.ts:61 |
| Google Charts | native | AreaChartOptions.areaOpacity | dts-path (strong) | @types/google.visualization/index.d.ts:921 |
| uPlot | partial | uPlot.Series.alpha | dts-path (strong) | uplot/dist/uPlot.d.ts:947 rgba |
| TradingView Lightweight Charts | partial | AreaStyleOptions.topColor | dts-indirect (weak) | lightweight-charts/dist/typings.d.ts:434 rgba. Indirect source: colour options are strings that accept rgba(); there is no opacity option. |
| MUI X Charts | partial | LineChart.slotProps.area | dts-path (strong) | @mui/x-charts/LineChart/AreaElement.d.ts:36 |
| Mermaid (chart-ish diagrams only) | partial | ~pieOpacity | dts-grep (weak) | mermaid/dist/diagrams/pie/pieTypes.d.ts:32 Pie only, through the pieOpacity theme variable. No opacity option on xychart. |
| AntV G2 | native | — | doc-cited (weak) | — Interval mark style table documents fillOpacity, strokeOpacity and opacity; style is untyped |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
