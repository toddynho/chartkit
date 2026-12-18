# Show / hide legend

ChartKit: **native**

Toggle the legend

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:169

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
    "show": true
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ChartOptions.plugins.legend.display | dts-path (strong) | chart.js/dist/types/index.d.ts:2432 plugins.legend.display |
| Recharts | native | Legend | dts-path (strong) | recharts/types/component/Legend.d.ts:120 |
| Apache ECharts | native | legend.show | dts-path (strong) | echarts/types/dist/shared.d.ts:4342 |
| Highcharts | native | legend.enabled | dts-path (strong) | highcharts/highcharts.d.ts:13447 |
| Plotly.js | native | layout.showlegend | dts-path (strong) | plot-schema.json#layout.layoutAttributes.showlegend |
| Nivo | native | Line.legends | dts-path (strong) | @nivo/line/dist/types/types.d.ts:152 |
| Victory | native | VictoryLegend | dts-path (strong) | victory-legend/dist/victory-legend.d.cts:54 |
| visx | native | LegendOrdinal | dts-path (strong) | @visx/legend/lib/legends/Ordinal.d.ts:6 |
| ApexCharts | native | legend.show | dts-path (strong) | apexcharts/types/apexcharts.d.ts:4925 |
| Tremor (npm) | native | LineChart.showLegend | dts-path (strong) | @tremor/react/dist/index.d.ts:67 |
| Observable Plot | native | ScaleOptions.legend | dts-path (strong) | @observablehq/plot/src/scales.d.ts:335 color: {legend: true} |
| Vega-Lite | native | LegendMixins.legend | dts-path (strong) | vega-lite/build/channeldef.d.ts:372 |
| AG Charts | native | AgChartOptions.legend | dts-path (strong) | ag-charts-types/dist/types/src/chart/chartOptions.d.ts:264 |
| amCharts 5 | native | Legend | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Legend.d.ts:127 |
| Google Charts | native | google.visualization.LineChartOptions.legend | dts-path (strong) | @types/google.visualization/index.d.ts:798 legend: 'none' \| {position} |
| uPlot | native | Options.legend.show | dts-path (strong) | uplot/dist/uPlot.d.ts:277 |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — no legend |
| MUI X Charts | native | LineChart.hideLegend | dts-path (strong) | @mui/x-charts/LineChart/LineChart.d.mts:40 |
| Mermaid (chart-ish diagrams only) | native | MermaidConfig.xyChart.showLegend | dts-path (strong) | mermaid/dist/config.type.d.ts:1476 xychart showLegend for named plots. |
| AntV G2 | native | BaseMark.legend | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:58 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
