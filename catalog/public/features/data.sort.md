# Sorting categories

ChartKit: **native**

Sort bars/categories by value or custom order

Matrix status: `native`. Verification: `dts-path` (strong).

sort by a field or by value, ascending or descending

Source: chartkit:packages/core/src/sort.ts:1

## ChartKit spec

```json
{
  "version": "1",
  "type": "bar",
  "data": [
    {
      "lane": "A",
      "stops": 12
    },
    {
      "lane": "C",
      "stops": 15
    }
  ],
  "encoding": {
    "x": "lane",
    "y": "stops"
  },
  "a11y": {
    "alt": "Lane C has more."
  },
  "size": {
    "width": 640,
    "height": 260
  },
  "sort": {
    "by": "value",
    "order": "descending"
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | none | — | probe-review (absence) | — Hits are internal dataset-meta ordering. |
| Recharts | partial | Sankey.sort | dts-path (strong) | recharts/types/chart/Sankey.d.ts:228 Sankey node sorting only. Cartesian charts draw data in the order given. |
| Apache ECharts | native | dataset.transform | dts-path (strong) | echarts/types/dist/shared.d.ts:5304 sort transform |
| Highcharts | native | Highcharts.PlotColumnOptions.dataSorting | dts-path (strong) | highcharts/options/column.d.ts:860 dataSorting.enabled |
| Plotly.js | native | layout.xaxis.categoryorder | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.categoryorder |
| Nivo | partial | Pie.sortByValue | dts-path (strong) | @nivo/pie/dist/types/types.d.ts:56 Pie sortByValue and node sorting on icicle, sunburst and treemap. No sort option on Bar. |
| Victory | native | VictoryBar.sortKey, VictoryBar.sortOrder | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:13, victory-core/dist/victory-util/common-props.d.cts:14 |
| visx | partial | Sankey.nodeSort | dts-path (strong) | @visx/sankey/lib/Sankey.d.ts:37 Sankey node and link order only; Pie has pieSort. No category sort for bar shapes. |
| ApexCharts | partial | plotOptions.icicle.sort | dts-path (strong) | apexcharts/types/apexcharts.d.ts:4598 Sibling order in partition charts only (none, value, name). No category sort for bar charts. |
| Tremor (npm) | partial | BarList.sortOrder | dts-path (strong) | @tremor/react/dist/index.d.ts:634 BarList only (ascending, descending, none). The chart components have no sort option. |
| Observable Plot | native | MarkOptions.sort | dts-path (strong) | @observablehq/plot/src/mark.d.ts:130 mark sort option + scale domain sort |
| Vega-Lite | native | PositionFieldDef.sort | dts-path (strong) | vega-lite/build/channeldef.d.ts:218 |
| AG Charts | none | — | probe-review (absence) | — Hits are internal sort-order tracking in the data model; no sort option in ag-charts-types. Hits not read one by one. |
| amCharts 5 | partial | Chord.sort | dts-path (strong) | @amcharts/amcharts5/.internal/charts/flow/Chord.d.ts:54 Chord and Sankey node order only. No sort setting on CategoryAxis or series; the assessed sortBy and sortAsc do not exist in 5.24.1. |
| Google Charts | native | google.visualization.DataTable.sort | dts-path (strong) | @types/google.visualization/index.d.ts:202 |
| uPlot | none | — | probe-review (absence) | — Hits are the Sorted hint that says whether a series' data is already ordered. |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | partial (pro) | SankeyChart.series.nodeOptions.sort | dts-path (strong) | @mui/x-charts-pro/SankeyChart/sankey.types.d.ts:89 Sankey node and link order only (Pro). No category sort on bar charts; the tooltip sort option orders tooltip rows. |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/diagrams/xychart/chartBuilder/interfaces.d.ts:48 No sort option on xychart or pie. Hits are layout node sorting. |
| AntV G2 | native | ~sortX | dts-grep (weak) | @antv/g2/lib/index.d.ts:45 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
