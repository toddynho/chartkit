# Built-in data transforms

ChartKit: **native**

Filter, aggregate, bin, fold, pivot, window inside the spec

Matrix status: `native`. Verification: `dts-path` (strong).

filter, window (rolling mean), and aggregate (sum, mean, count) in transform

Source: chartkit:packages/core/src/transform.ts:1

## ChartKit spec

```json
{
  "version": "1",
  "type": "line",
  "data": [
    {
      "day": "2026-02-01",
      "units": 10
    },
    {
      "day": "2026-02-02",
      "units": 14
    },
    {
      "day": "2026-02-03",
      "units": 12
    },
    {
      "day": "2026-02-04",
      "units": 18
    }
  ],
  "encoding": {
    "x": {
      "field": "day",
      "type": "temporal"
    },
    "y": [
      "units",
      "roll"
    ]
  },
  "a11y": {
    "alt": "Units with a two-day rolling mean."
  },
  "size": {
    "width": 640,
    "height": 260
  },
  "transform": [
    {
      "type": "window",
      "field": "units",
      "size": 2,
      "op": "mean",
      "as": "roll"
    }
  ]
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | partial | ChartConfiguration.options.parsing | dts-path (strong) | chart.js/dist/types/index.d.ts:54 |
| Recharts | none | — | probe-review (absence) | — Hits are CSS and SVG transform helpers. |
| Apache ECharts | native | dataset.transform | dts-path (strong) | echarts/types/dist/shared.d.ts:5304 filter, sort, + registerTransform (ecStat) |
| Highcharts | partial | Highcharts.PlotLineOptions.dataGrouping | dts-path (strong) | highcharts/options/line.d.ts:788 Stock dataGrouping only |
| Plotly.js | partial | trace.histfunc | dts-path (strong) | plot-schema.json#traces.histogram.attributes.histfunc Only histogram binning and aggregation (histfunc, histnorm). The transforms attribute is no longer in the 4.3.1 schema. |
| Nivo | none | — | probe-review (absence) | — Hits are CSS and SVG transform strings. Hits not read one by one. |
| Victory | none | — | probe-review (absence) | — Hits are SVG transform props. |
| visx | none | — | probe-review (absence) | — Hits are SVG transform props and label transform helpers. Hits not read one by one. |
| ApexCharts | none | — | probe-review (absence) | — Hits are comments about internal series transforms for waterfall, dumbbell and streamgraph. |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | binX, groupX | dts-path (strong) | @observablehq/plot/src/transforms/bin.d.ts:201, @observablehq/plot/src/transforms/group.d.ts:122 rich transform library |
| Vega-Lite | native | TopLevelSpec.transform | dts-path (strong) | vega-lite/build/spec/base.d.ts:34 |
| AG Charts | none | — | probe-review (absence) | — Hits are internal data-processing types; no transform option in ag-charts-types. |
| amCharts 5 | native | DataProcessor | dts-path (strong) | @amcharts/amcharts5/.internal/core/util/DataProcessor.d.ts:45 data processor for dates/numbers only |
| Google Charts | native | google.visualization.data.group | dts-path (strong) | @types/google.visualization/index.d.ts:121 google.visualization.data.group / DataView |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | probe-review (absence) | — Hits are SVG transform attributes and label transform helpers. Hits not read one by one. |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/mermaidAPI.d.ts:82 No data transforms. Hits are layout and label transform helpers. |
| AntV G2 | native | BaseMark.transform | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:46 sortX, groupX, binX, stackY, normalizeY... |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
