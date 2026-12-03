# Tick label wrapping / truncation

ChartKit: **native**

Wrap or ellipsize long labels

Matrix status: `native`. Verification: `runtime-probe` (strong).

labelWidth and labelLines wrap tick labels on x, y, and y2, then ellipsize. Drawn on createRenderer([line]).

Source: packages/core/src/generated/schema.ts:1044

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
  "axes": {
    "x": {
      "labelWidth": 48
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | partial | TickOptions.callback | dts-path (strong) | chart.js/dist/types/index.d.ts:3136 return arrays for multi-line |
| Recharts | partial | XAxis.tick | dts-path (strong) | recharts/types/cartesian/XAxis.d.ts:107 custom tick component |
| Apache ECharts | native | xAxis.axisLabel.overflow, xAxis.axisLabel.width | dts-path (strong) | echarts/types/dist/shared.d.ts:7917, echarts/types/dist/shared.d.ts:7845 |
| Highcharts | native | xAxis.labels.style | dts-path (strong) | highcharts/highcharts.d.ts:108063 textOverflow ellipsis |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | partial | AxisProps.truncateTickAt | dts-path (strong) | @nivo/axes/dist/types/types.d.ts:20 |
| Victory | partial | VictoryAxis.tickLabelComponent | dts-path (strong) | victory-core/dist/victory-theme/types.d.cts:50 |
| visx | partial | TextProps.width | dts-path (strong) | @visx/text/lib/types.d.ts:40 @visx/text width wrapping |
| ApexCharts | native | xaxis.labels.trim, xaxis.labels.maxHeight | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5305, apexcharts/types/apexcharts.d.ts:5307 |
| Tremor (npm) | none | — | probe-review (absence) | — Both hits are layout wrapper types. rotateLabelX rotates labels but nothing wraps or truncates them. |
| Observable Plot | native | AxisOptions.textOverflow | dts-path (strong) | @observablehq/plot/src/marks/text.d.ts:50 |
| Vega-Lite | native | ~labelLimit | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:1443 |
| AG Charts | native | AgBaseCartesianAxisLabelOptions.wrapping | dts-path (strong) | ag-charts-types/dist/types/src/chart/cartesianOptions.d.ts:97 |
| amCharts 5 | native | IAxisLabelSettings.oversizedBehavior | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Label.d.ts:105 |
| Google Charts | native | ~maxTextLines | dts-grep (weak) | @types/google.visualization/index.d.ts:542 |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | probe-review (absence) | — Both hits are primitive wrapper interfaces. |
| MUI X Charts | partial | — | doc-cited (weak) | — The axis docs show only line breaks inserted by the axis valueFormatter; no wrap or truncate option is declared. Scored like Chart.js. Was native on tickLabelStyle (reviewer's read of the page, 2026-12-03). |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/config.type.d.ts:1502 No wrap or truncate option on xychart axis labels. Hits are text wrapping for flowchart, sequence and markdown labels. Hits not read one by one. |
| AntV G2 | native | — | doc-cited (weak) | — Axis page documents labelAutoEllipsis and labelAutoWrap; not in the public types |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
