# Show / hide axis

ChartKit: **native**

Toggle an axis entirely

Matrix status: `native`. Verification: `dts-path` (strong).

axes.x:false hides

Source: chartkit:packages/core/src/generated/schema.ts:936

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
      "title": "Quarter"
    }
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | CoreScaleOptions.display | dts-path (strong) | chart.js/dist/types/index.d.ts:1210 scales.x.display |
| Recharts | native | XAxis.hide | dts-path (strong) | recharts/types/util/types.d.ts:762 |
| Apache ECharts | native | xAxis.show | dts-path (strong) | echarts/types/dist/shared.d.ts:2573 |
| Highcharts | native | xAxis.visible | dts-path (strong) | highcharts/highcharts.d.ts:108812 |
| Plotly.js | native | layout.xaxis.visible | dts-path (strong) | plot-schema.json#layout.layoutAttributes.xaxis.visible |
| Nivo | native | Line.axisBottom | dts-path (strong) | @nivo/line/dist/types/types.d.ts:178 null hides |
| Victory | native | VictoryAxis | dts-path (strong) | victory-axis/dist/victory-axis.d.cts:238 omit or style |
| visx | native | AxisBottom | dts-path (strong) | @visx/axis/lib/axis/AxisBottom.d.ts:9 compose or omit |
| ApexCharts | native | xaxis.labels.show, yaxis.show | dts-path (strong) | apexcharts/types/apexcharts.d.ts:5293, apexcharts/types/apexcharts.d.ts:5424 |
| Tremor (npm) | native | LineChart.showXAxis, LineChart.showYAxis | dts-path (strong) | @tremor/react/dist/index.d.ts:62, @tremor/react/dist/index.d.ts:63 |
| Observable Plot | native | ScaleOptions.axis | dts-path (strong) | @observablehq/plot/src/scales.d.ts:314 axis: null |
| Vega-Lite | native | PositionFieldDef.axis | dts-path (strong) | vega-lite/build/channeldef.d.ts:325 axis: null |
| AG Charts | unknown | — | unverified (unknown) | — Not decided: axis title, line, label and gridLine each have enabled, but no option hiding a whole axis was found in ag-charts-types 14.3.0 axisOptions.d.ts; the docs were not checked. |
| amCharts 5 | native | IAxisSettings.visible | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Sprite.d.ts:161 |
| Google Charts | native | ~textPosition | dts-grep (weak) | @types/google.visualization/index.d.ts:533 hAxis.textPosition:'none' |
| uPlot | native | Options.axes.show | dts-path (strong) | uplot/dist/uPlot.d.ts:1060 |
| TradingView Lightweight Charts | native | PriceScaleOptions.visible | dts-path (strong) | lightweight-charts/dist/typings.d.ts:3809 priceScale/timeScale visible |
| MUI X Charts | native | LineChart.xAxis, XAxis.position | dts-path (strong) | @mui/x-charts/internals/plugins/featurePlugins/useChartCartesianAxis/useChartCartesianAxis.types.d.mts:25, @mui/x-charts/models/axis.d.ts:166 position:'none' |
| Mermaid (chart-ish diagrams only) | native | XYChartAxisConfig.showLabel | dts-path (strong) | mermaid/dist/config.type.d.ts:1506 xyChart.xAxis.showLabel etc. |
| AntV G2 | native | BaseMark.axis | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:57 axis: false |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
