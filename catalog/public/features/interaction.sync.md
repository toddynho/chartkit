# Synchronised charts

ChartKit: **native**

Shared cursor/zoom across multiple charts

Matrix status: `native`. Verification: `runtime-probe` (strong).

interaction.sync is a group id. Charts with that id share the crosshair, tooltip, and x window, matched on the x value. The server SVG records data-ck-sync. An empty id warns CK3036.

Source: packages/core/src/sync-group.ts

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
  "interaction": {
    "sync": "sales"
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | manual | Plugin.afterDatasetsDraw | dts-mechanism (weak) | chart.js/dist/types/index.d.ts:1086 |
| Recharts | native | LineChart.syncId | dts-path (strong) | recharts/types/util/types.d.ts:1394 |
| Apache ECharts | native | connect | dts-path (strong) | echarts/types/dist/echarts.d.ts:9258 echarts.connect(group) |
| Highcharts | manual | SVGRenderer | dts-mechanism (weak) | highcharts/highcharts.d.ts:115777 documented synchronized charts demo |
| Plotly.js | manual | layout.shapes | dts-mechanism (weak) | plot-schema.json#layout.layoutAttributes.shapes |
| Nivo | none | — | dts-absence (absence) | — |
| Victory | manual | VictoryBarProps.dataComponent | dts-mechanism (weak) | victory-core/dist/victory-util/common-props.d.cts:9 |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | native | chart.group | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2328 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | native | IntervalSelectionConfig.resolve | dts-path (strong) | vega-lite/build/selection.d.ts:56 A selection is resolved across the views of a concatenated or repeated chart (resolve: global, union or intersect), and an interval selection bound to scales shares zoom. Was cited to concat, which only places views side by side. |
| AG Charts | native | AgBaseThemeableChartOptions.sync | dts-path (strong) | ag-charts-types/dist/types/src/chart/chartOptions.d.ts:315 sync options (enterprise) |
| amCharts 5 | manual | Graphics | dts-mechanism (weak) | @amcharts/amcharts5/.internal/core/render/Graphics.d.ts:162 |
| Google Charts | partial | Dashboard.bind | dts-path (strong) | @types/google.visualization/index.d.ts:1354 A Dashboard binds one control (for example ChartRangeFilter) to several charts, which shares the range. No shared cursor. |
| uPlot | native | Options.cursor.sync | dts-path (strong) | uplot/dist/uPlot.d.ts:592 |
| TradingView Lightweight Charts | manual | ITimeScaleApi.subscribeVisibleLogicalRangeChange | dts-indirect (weak) | lightweight-charts/dist/typings.d.ts:3021 documented sync example. Indirect source: subscribe to one chart's visible range and set it on the other; no sync option. |
| MUI X Charts | manual | ChartsContainer | dts-mechanism (weak) | @mui/x-charts/ChartsContainer/ChartsContainer.d.mts:34 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — Hits are icon loader types (Async, Sync). |
| AntV G2 | manual | Runtime.emit | dts-indirect (weak) | @antv/g2/lib/api/runtime.d.ts:51 Indirect source: listen with on() on one chart and emit() the event on the other; no sync option. |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
