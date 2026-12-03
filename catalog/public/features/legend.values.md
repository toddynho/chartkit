# Values in legend

ChartKit: **native**

Show the current/last value next to each series name

Matrix status: `native`. Verification: `runtime-probe` (strong).

last value (line) or slice value (donut); line values are drawn on createRenderer([line]) since PR #17 (main 116d0af)

Source: chartkit:packages/core/src/generated/schema.ts:181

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
  "legend": {
    "values": true
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | probe-review (absence) | — Both hits are the word lives in a comment. |
| Recharts | partial | Legend.formatter | dts-path (strong) | recharts/types/component/DefaultLegendContent.d.ts:129 |
| Apache ECharts | native | legend.formatter | dts-path (strong) | echarts/types/dist/shared.d.ts:4306 |
| Highcharts | native | legend.labelFormatter | dts-path (strong) | highcharts/highcharts.d.ts:13522 |
| Plotly.js | none | — | dts-absence (absence) | — |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | none | — | dts-absence (absence) | — |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | native | legend.formatter | dts-path (strong) | apexcharts/types/apexcharts.d.ts:4945 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | none | — | dts-absence (absence) | — |
| AG Charts | none | — | probe-review (absence) | — Hits are animation internals (lastLive). No legend value option in ag-charts-types. |
| amCharts 5 | native | ISeriesSettings.legendValueText | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Series.d.ts:266 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | native | Options.legend.live | dts-path (strong) | uplot/dist/uPlot.d.ts:279 live values on hover |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | dts-absence (absence) | — |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | — | doc-cited (weak) | — Legend page documents itemValue / itemValueText for a value next to each category legend item; not in the public types |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
