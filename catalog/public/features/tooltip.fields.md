# Custom tooltip fields

ChartKit: **native**

Add extra data fields or reorder tooltip rows

Matrix status: `native`. Verification: `runtime-probe` (strong).

A string is a field name. An object sets title and format. The interaction runtime draws those rows in that order.

Source: packages/core/src/interact.ts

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
  "tooltip": {
    "fields": [
      "units"
    ]
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ChartOptions.plugins.tooltip.callbacks | dts-path (strong) | chart.js/dist/types/index.d.ts:2977 |
| Recharts | partial | Tooltip.content | dts-path (strong) | recharts/types/component/Tooltip.d.ts:74 |
| Apache ECharts | native | tooltip.formatter, series.encode | dts-path (strong) | echarts/types/dist/shared.d.ts:8072, echarts/types/dist/shared.d.ts:8429 |
| Highcharts | native | tooltip.pointFormat | dts-path (strong) | highcharts/highcharts.d.ts:107468 {point.custom} |
| Plotly.js | native | trace.customdata, trace.hovertemplate | dts-path (strong) | plot-schema.json#traces.{bar,barpolar,box,candlestick,carpet,choropleth,…}.attributes.customdata, plot-schema.json#traces.{bar,barpolar,box,candlestick,choropleth,choroplethmap,…}.attributes.hovertemplate |
| Nivo | partial | Line.tooltip | dts-path (strong) | @nivo/line/dist/types/types.d.ts:165 |
| Victory | partial | VictoryTooltip | dts-path (strong) | victory-tooltip/dist/victory-tooltip.d.cts:66 |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | native | tooltip.custom | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5237 |
| Tremor (npm) | partial | LineChart.customTooltip | dts-path (strong) | @tremor/react/dist/index.d.ts:80 |
| Observable Plot | native | MarkOptions.channels | dts-path (strong) | @observablehq/plot/src/mark.d.ts:480 extra channels shown in tip |
| Vega-Lite | native | Encoding.tooltip | dts-path (strong) | vega-lite/build/encoding.d.ts:175 array of field defs |
| AG Charts | native | AgTooltipRendererResult.data | dts-path (strong) | ag-charts-types/dist/types/src/chart/tooltipOptions.d.ts:98 |
| amCharts 5 | native | ITooltipSettings.labelText | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Tooltip.d.ts:19 |
| Google Charts | native | google.visualization.DataTableColumnDescription.role | dts-indirect (weak) | @types/google.visualization/index.d.ts:222 tooltip role column. Indirect source: the types show only that a column can have a role; the tooltip role name is a plain string. |
| uPlot | manual | Options.hooks | dts-mechanism (weak) | uplot/dist/uPlot.d.ts:394 |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | ChartsTooltipProps.sort | dts-path (strong) | @mui/x-charts/ChartsTooltip/ChartsTooltip.d.ts:10 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — No chart tooltip. Hits are parser field interfaces. |
| AntV G2 | native | TooltipComponent.items | dts-path (strong) | @antv/g2/lib/spec/component.d.ts:51 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
