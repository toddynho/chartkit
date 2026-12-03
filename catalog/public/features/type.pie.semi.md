# Semi-circle / partial arc pie

ChartKit: **native**

Pie or donut over a partial angle range

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:883, chartkit:packages/core/src/generated/schema.ts:887

## ChartKit spec

```json
{
  "version": "1",
  "type": "donut",
  "data": [
    {
      "x": "Oak",
      "y": 8
    },
    {
      "x": "Pine",
      "y": 5
    }
  ],
  "encoding": {
    "x": "x",
    "y": "y"
  },
  "a11y": {
    "alt": "Oak is larger."
  },
  "size": {
    "width": 640,
    "height": 260
  },
  "mark": {
    "startAngle": 0
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | DoughnutControllerChartOptions.circumference | dts-path (strong) | chart.js/dist/types/index.d.ts:317 circumference + rotation |
| Recharts | native | Pie.startAngle, Pie.endAngle | dts-path (strong) | recharts/types/polar/Pie.d.ts:29, recharts/types/polar/Pie.d.ts:33 |
| Apache ECharts | native | series.startAngle, series.endAngle | dts-path (strong) | echarts/types/dist/shared.d.ts:11626, echarts/types/dist/shared.d.ts:11627 |
| Highcharts | native | plotOptions.pie.startAngle, plotOptions.pie.endAngle | dts-path (strong) | highcharts/options/pie.d.ts:684, highcharts/options/pie.d.ts:443 |
| Plotly.js | partial | trace.rotation | dts-path (strong) | plot-schema.json#traces.{pie,sunburst}.attributes.rotation rotation + transparent slice workaround |
| Nivo | native | Pie.startAngle, Pie.endAngle | dts-path (strong) | @nivo/pie/dist/types/types.d.ts:60, @nivo/pie/dist/types/types.d.ts:61 |
| Victory | native | VictoryPie.startAngle, VictoryPie.endAngle | dts-path (strong) | victory-pie/dist/victory-pie.d.cts:19, victory-pie/dist/victory-pie.d.cts:6 |
| visx | native | Pie.startAngle, Pie.endAngle | dts-path (strong) | @visx/shape/lib/types/D3ShapeConfig.d.ts:52, @visx/shape/lib/types/D3ShapeConfig.d.ts:54 |
| ApexCharts | native | plotOptions.pie.startAngle, plotOptions.pie.endAngle | dts-path (strong) | apexcharts/types/apexcharts.d.ts:4400, apexcharts/types/apexcharts.d.ts:4401 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | native | MarkConfig.theta2 | dts-path (strong) | vega-lite/build/mark.d.ts:96 theta/theta2 or scale range |
| AG Charts | partial | AgPieSeriesOptions.rotation | dts-path (strong) | ag-charts-types/dist/types/src/series/polar/pieOptions.d.ts:75 Rotation only: pie and donut series declare no start, end or sweep angle (those exist only on the angle axes), so a pie can be rotated but not limited to a partial arc. Scored like Google Charts and Plotly. Was native on sectorSpacing, which does not show it. |
| amCharts 5 | native | PieChart.startAngle, PieChart.endAngle | dts-path (strong) | @amcharts/amcharts5/.internal/charts/pie/PieChart.d.ts:31, @amcharts/amcharts5/.internal/charts/pie/PieChart.d.ts:39 |
| Google Charts | partial | PieChartOptions.pieStartAngle | dts-path (strong) | @types/google.visualization/index.d.ts:1065 Start angle only: the pie can be rotated but not limited to a partial arc. A half pie needs an invisible slice. Downgraded from native in the 2026-11-28 sample audit, in line with Plotly's rotation-only cell. |
| uPlot | none | — | probe-review (absence) | — Both hits are arc path-builder callback types. No pie chart. |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native | PieChart.series.startAngle, PieChart.series.endAngle | dts-path (strong) | @mui/x-charts/models/seriesType/pie.d.mts:62, @mui/x-charts/models/seriesType/pie.d.mts:67 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/config.type.d.ts:1338 PieDiagramConfig has no start or end angle. The one hit is a generic circle-point helper. |
| AntV G2 | native | ThetaCoordinate.startAngle | dts-path (strong) | @antv/g2/lib/spec/coordinate.d.ts:31 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
