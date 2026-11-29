# Tooltip value formatting

ChartKit: **native**

Format numbers/dates in tooltips

Matrix status: `native`. Verification: `render` (strong).

A format preset, or {specifier} for .2f, ,.0f, $,.0f, .1%, .2e, +.1f, and s. tooltip.fields[].unit and tooltip.template with {x}, {name}, {value}, {unit}, and data field names. A d3-style string repairs to {specifier}. An unknown pattern is CK3058. A missing template token is CK3059.

Source: chartkit:packages/core/src/format.ts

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
    "y": {
      "field": "units",
      "format": {
        "specifier": ",.0f"
      }
    }
  },
  "a11y": {
    "alt": "Units rose in Q2."
  },
  "size": {
    "width": 640,
    "height": 260
  },
  "tooltip": {
    "template": "{name} {value} {unit}",
    "fields": [
      {
        "field": "units",
        "format": {
          "specifier": ",.0f"
        },
        "unit": "u"
      }
    ]
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ~callbacks | dts-grep (weak) | chart.js/dist/types/index.d.ts:2732 tooltip.callbacks.label |
| Recharts | native | Tooltip.formatter, Tooltip.labelFormatter | dts-path (strong) | recharts/types/component/DefaultTooltipContent.d.ts:51, recharts/types/component/DefaultTooltipContent.d.ts:55 |
| Apache ECharts | native | tooltip.valueFormatter, tooltip.formatter | dts-path (strong) | echarts/types/dist/shared.d.ts:8078, echarts/types/dist/shared.d.ts:8072 |
| Highcharts | native | tooltip.valueDecimals, tooltip.valuePrefix | dts-path (strong) | highcharts/highcharts.d.ts:107591, highcharts/highcharts.d.ts:107596 |
| Plotly.js | native | trace.hovertemplate | dts-path (strong) | plot-schema.json#traces.{bar,barpolar,box,candlestick,choropleth,choroplethmap,…}.attributes.hovertemplate |
| Nivo | native | Line.yFormat, Line.xFormat | dts-path (strong) | @nivo/line/dist/types/types.d.ts:133, @nivo/line/dist/types/types.d.ts:131 |
| Victory | native | VictoryTooltip | dts-path (strong) | victory-tooltip/dist/victory-tooltip.d.cts:66 labels function |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 render your own content |
| ApexCharts | native | tooltip.y.formatter | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5184 |
| Tremor (npm) | native | LineChart.valueFormatter | dts-path (strong) | @tremor/react/dist/index.d.ts:60 |
| Observable Plot | native | ~format | dts-grep (weak) | @observablehq/plot/src/scales.d.ts tip format / channels |
| Vega-Lite | native | ~format | dts-grep (weak) | vega-lite/build/vega-lite-schema.json |
| AG Charts | native | ~renderer\|format | dts-grep (weak) | ag-charts-enterprise/dist/types/src/license/licenseManager.d.ts |
| amCharts 5 | native | ~labelText\|numberFormat | dts-grep (weak) | @amcharts/amcharts5/index.d.ts |
| Google Charts | native | ~format | dts-grep (weak) | @types/google.visualization/index.d.ts NumberFormat formatters on DataTable |
| uPlot | manual | Options.hooks | dts-mechanism (weak) | uplot/dist/uPlot.d.ts:394 |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | ~valueFormatter | dts-grep (weak) | @mui/x-charts/SparkLineChart/SparkLineChart.d.ts:46 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | ~items\|valueFormatter | dts-grep (weak) | @antv/g2/lib/runtime/transform.d.ts |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
