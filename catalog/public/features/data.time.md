# Time values (Date/ISO/epoch)

ChartKit: **native**

Accepts dates as Date objects, ISO strings or epoch numbers

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:428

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
    "x": {
      "field": "quarter",
      "type": "temporal"
    },
    "y": "units"
  },
  "a11y": {
    "alt": "Units rose in Q2."
  },
  "size": {
    "width": 640,
    "height": 260
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — time scale needs a date adapter |
| Recharts | partial | XAxis.scale=time | dts-path (strong) | recharts/types/cartesian/XAxis.d.ts:90 |
| Apache ECharts | native | xAxis.type=time | dts-path (strong) | echarts/types/dist/shared.d.ts:2729 |
| Highcharts | native | xAxis.type=datetime | dts-path (strong) | highcharts/highcharts.d.ts:108788 |
| Plotly.js | native | layout.xaxis.type=date | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.type |
| Nivo | native | Line.xScale, ~time | dts-path (strong) | @nivo/line/dist/types/types.d.ts:130, @nivo/tree/dist/types/Nodes.d.ts xScale type time with format |
| Victory | native | VictoryChart.scale, ~time | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:42, victory-shared-events/dist/victory-shared-events.d.cts |
| visx | native | ~scaleTime\|scaleUtc | dts-grep (weak) | @visx/vendor/node_modules/@types/d3-scale/index.d.ts:993 |
| ApexCharts | native | xaxis.type=datetime | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5282 |
| Tremor (npm) | none | — | probe-review (absence) | @tremor/react/dist/index.d.ts:58 index names a string field and the x axis is categorical; dates must be formatted before they are passed in. This row has no absence probe. |
| Observable Plot | native | ~utc\|time | dts-grep (weak) | @observablehq/plot/src/symbol.d.ts scale type utc/time |
| Vega-Lite | native | ~temporal | dts-grep (weak) | vega-lite/build/vega-lite-schema.json:1184 |
| AG Charts | native | ~time-axis\|"time" | dts-grep (weak) | ag-charts-community/dist/types/src/chart/axis/timeAxis.d.ts:13 axis type 'time' |
| amCharts 5 | native | DateAxis | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/axes/DateAxis.d.ts:223 |
| Google Charts | native | ~addColumn | dts-grep (weak) | @types/google.visualization/index.d.ts:143 DataTable column types date, datetime and timeofday (type names are strings and are not in the types); axis options accept Date values. |
| uPlot | native | Options.scales, ~time | dts-path (strong) | uplot/dist/uPlot.d.ts:379, uplot/dist/uPlot.d.ts:627 scales.x.time (default true for x) |
| TradingView Lightweight Charts | native | ~UTCTimestamp\|BusinessDay | dts-grep (weak) | lightweight-charts/dist/typings.d.ts |
| MUI X Charts | native | LineChart.xAxis.scaleType=time | dts-path (strong) | @mui/x-charts/models/axis.d.mts:380 |
| Mermaid (chart-ish diagrams only) | native | ~dateFormat | dts-grep (weak) | mermaid/dist/diagrams/gantt/ganttDb.d.ts:9 gantt only |
| AntV G2 | native | ~time | dts-grep (weak) | @antv/g2/lib/index.d.ts |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
