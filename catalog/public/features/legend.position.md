# Legend position

ChartKit: **native**

Top/right/bottom/left/inside placement

Matrix status: `native`. Verification: `dts-path` (strong).

top, right, bottom, left, and inside. A funnel draws it when legend is set.

Source: chartkit:packages/core/src/generated/schema.ts:173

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
  "legend": {
    "position": "bottom"
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ChartOptions.plugins.legend.position | dts-path (strong) | chart.js/dist/types/index.d.ts:2437 plugins.legend.position |
| Recharts | native | Legend.verticalAlign, Legend.align | dts-path (strong) | recharts/types/component/Legend.d.ts:87, recharts/types/component/DefaultLegendContent.d.ts:101 |
| Apache ECharts | native | legend.orient, legend.left | dts-path (strong) | echarts/types/dist/shared.d.ts:4343, echarts/types/dist/shared.d.ts:7606 |
| Highcharts | native | legend.align, legend.verticalAlign | dts-path (strong) | highcharts/highcharts.d.ts:13400, highcharts/highcharts.d.ts:13669 |
| Plotly.js | native | layout.legend.x, layout.legend.orientation | dts-path (strong) | plot-schema.json#layout.layoutAttributes.legend.x, plot-schema.json#layout.layoutAttributes.legend.orientation |
| Nivo | native | LegendProps.anchor | dts-path (strong) | @nivo/legends/dist/types/types.d.ts:58 legends[].anchor / direction / translateX |
| Victory | native | VictoryLegend.x, VictoryLegend.orientation | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:15, victory-legend/dist/victory-legend.d.cts:18 |
| visx | partial | LegendOrdinal.direction | dts-path (strong) | @visx/legend/lib/legends/Legend/index.d.ts:31 placement is manual layout |
| ApexCharts | native | legend.position, legend.horizontalAlign | dts-path (strong) | apexcharts/types/apexcharts.d.ts:4931, apexcharts/types/apexcharts.d.ts:4932 |
| Tremor (npm) | none | — | probe-review (absence) | — BaseChartProps has showLegend and enableLegendSlider only. |
| Observable Plot | partial | Plot.legend | dts-path (strong) | @observablehq/plot/src/plot.d.ts:423 rendered as separate element |
| Vega-Lite | native | Legend.orient | dts-path (strong) | vega-lite/build/legend.d.ts:120 |
| AG Charts | native | AgChartLegendOptions.position | dts-path (strong) | ag-charts-types/dist/types/src/chart/legendOptions.d.ts:211 |
| amCharts 5 | native | ILegendSettings.centerX | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Sprite.d.ts:132 |
| Google Charts | native | google.visualization.ChartLegend.position | dts-path (strong) | @types/google.visualization/index.d.ts:513 |
| uPlot | partial | Options.legend | dts-path (strong) | uplot/dist/uPlot.d.ts:388 below chart only |
| TradingView Lightweight Charts | none | — | probe-review (absence) | — No legend. Hits are marker positions and crosshair positions. |
| MUI X Charts | native | ChartsLegendPosition.position | dts-path (strong) | @mui/x-charts/ChartsLegend/legend.types.d.ts:8 slotProps.legend.position |
| Mermaid (chart-ish diagrams only) | partial | MermaidConfig.pie.legendPosition | dts-path (strong) | mermaid/dist/config.type.d.ts:1353 Pie only (top, bottom, left, right, center). The xychart legend has no position option. |
| AntV G2 | native | LegendComponent.position | dts-path (strong) | @antv/g2/lib/spec/component.d.ts:42 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
