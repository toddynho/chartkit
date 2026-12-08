# Responsive width (fill container)

ChartKit: **native**

Auto-resize to the container

Matrix status: `native`. Verification: `dts-path` (strong).

'auto' fills container and follows resizes

Source: chartkit:packages/core/src/generated/schema.ts:1097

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
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ~responsive\|maintainAspectRatio | dts-grep (weak) | chart.js/dist/types/index.d.ts:1685 |
| Recharts | native | ResponsiveContainer | dts-path (strong) | recharts/types/component/ResponsiveContainer.d.ts:83 |
| Apache ECharts | native | ECharts.resize | dts-path (strong) | echarts/types/dist/echarts.d.ts:9197 chart.resize() on window resize (manual hook) |
| Highcharts | native | chart.reflow | dts-path (strong) | highcharts/highcharts.d.ts:6538 |
| Plotly.js | native | config.responsive | dts-path (strong) | plot-schema.json#config.responsive |
| Nivo | native | ResponsiveLine | dts-path (strong) | @nivo/line/dist/types/ResponsiveLine.d.ts:4 |
| Victory | native | VictoryChart.width | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:55 responsive via viewBox by default |
| visx | native | ParentSize, ScaleSVG | dts-path (strong) | @visx/responsive/lib/components/ParentSize.d.ts:20, @visx/responsive/lib/components/ScaleSVG.d.ts:18 |
| ApexCharts | native | chart.width | dts-path (strong) | apexcharts/types/apexcharts.d.ts:1982 '100%' |
| Tremor (npm) | native | LineChart | dts-indirect (weak) | @tremor/react/dist/index.d.ts:130 fills parent by default. Indirect source: the chart component itself; this follows from it being a React component that renders SVG, and nothing in the types names it. |
| Observable Plot | manual | PlotOptions.width | dts-indirect (weak) | @observablehq/plot/src/plot.d.ts:19 fixed width; re-render on resize. Indirect source: width is fixed per render; measure the container and call plot() again on resize. |
| Vega-Lite | native | LayoutSizeMixins.width=container | dts-path (strong) | vega-lite/build/spec/base.d.ts:76 width: 'container' |
| AG Charts | native | — | doc-cited (weak) | — Page says the chart auto-sizes by default, taking the size of the container element and resizing dynamically; width/height fix the size and minWidth/minHeight set the floor. |
| amCharts 5 | native | Root.autoResize | dts-path (strong) | @amcharts/amcharts5/.internal/core/Root.d.ts:453 root autoResize |
| Google Charts | manual | LineChart.draw | dts-mechanism (weak) | @types/google.visualization/index.d.ts:751 No auto-resize option; call draw() again on a resize event. |
| uPlot | manual | Options.hooks | dts-mechanism (weak) | uplot/dist/uPlot.d.ts:394 setSize() on resize |
| TradingView Lightweight Charts | native | ~autoSize | dts-grep (weak) | lightweight-charts/dist/typings.d.ts:948 |
| MUI X Charts | native | LineChart.width | dts-path (strong) | @mui/x-charts/internals/plugins/corePlugins/useChartDimensions/useChartDimensions.types.d.mts:25 fills parent when omitted |
| Mermaid (chart-ish diagrams only) | native | XYChartConfig.useMaxWidth | dts-path (strong) | mermaid/dist/config.type.d.ts:598 |
| AntV G2 | native | G2Spec.autoFit | dts-path (strong) | @antv/g2/lib/spec/index.d.ts:8 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
