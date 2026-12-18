# Tooltip on hover

ChartKit: **native**

Show a tooltip with values on hover

Matrix status: `native`. Verification: `dts-path` (strong).

drawn by @chartkitdev/core/interact (client)

Source: chartkit:packages/core/src/generated/schema.ts:192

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
    "show": true
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ChartOptions.plugins.tooltip | dts-path (strong) | chart.js/dist/types/index.d.ts:3042 plugins.tooltip |
| Recharts | native | Tooltip | dts-path (strong) | recharts/types/component/Tooltip.d.ts:250 |
| Apache ECharts | native | tooltip.show | dts-path (strong) | echarts/types/dist/shared.d.ts:8062 |
| Highcharts | native | tooltip.enabled | dts-path (strong) | highcharts/highcharts.d.ts:107302 |
| Plotly.js | native | layout.hovermode | dts-path (strong) | plot-schema.json#layout.layoutAttributes.hovermode |
| Nivo | native | Line.enableSlices, Line.tooltip | dts-path (strong) | @nivo/line/dist/types/types.d.ts:181, @nivo/line/dist/types/types.d.ts:165 |
| Victory | native | VictoryTooltip | dts-path (strong) | victory-tooltip/dist/victory-tooltip.d.cts:66 |
| visx | native | Tooltip, TooltipWithBounds | dts-path (strong) | @visx/tooltip/lib/tooltips/Tooltip.d.ts:32, @visx/tooltip/lib/tooltips/TooltipWithBounds.d.ts:8 |
| ApexCharts | native | tooltip.enabled | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5198 |
| Tremor (npm) | native | LineChart.showTooltip | dts-path (strong) | @tremor/react/dist/index.d.ts:66 |
| Observable Plot | native | tip | dts-path (strong) | @observablehq/plot/src/marks/tip.d.ts:110 tip mark / tip:true |
| Vega-Lite | native | MarkConfig.tooltip | dts-path (strong) | vega-lite/build/mark.d.ts:117 |
| AG Charts | native | AgBaseThemeableChartOptions.tooltip | dts-path (strong) | ag-charts-types/dist/types/src/chart/chartOptions.d.ts:262 |
| amCharts 5 | native | Tooltip | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Tooltip.d.ts:135 |
| Google Charts | native | google.visualization.LineChartOptions.tooltip | dts-path (strong) | @types/google.visualization/index.d.ts:816 |
| uPlot | partial | Options.legend.live | dts-path (strong) | uplot/dist/uPlot.d.ts:279 cursor + live legend; tooltip is a plugin demo |
| TradingView Lightweight Charts | plugin | ~subscribeCrosshairMove | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:1723 tooltip built in user code (official example) |
| MUI X Charts | native | ChartsTooltip | dts-path (strong) | @mui/x-charts/ChartsTooltip/ChartsTooltip.d.mts:21 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — No hover tooltip with values on charts. Hits are click tooltips on flowchart, class and agentflow nodes. |
| AntV G2 | native | ~tooltip | dts-grep (weak) | @antv/g2/lib/index.d.ts:142 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
