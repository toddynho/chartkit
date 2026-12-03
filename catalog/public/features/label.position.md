# Data label position

ChartKit: **native**

Inside/outside/top/center placement

Matrix status: `native`. Verification: `runtime-probe` (strong).

top, bottom, left, right, center, inside, or outside. inside and outside suit bar and donut. Setting it turns labels on.

Source: packages/core/src/generated/schema.ts:891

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
  "mark": {
    "labelPosition": "top"
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | plugin | — | npm (weak) | — anchor / align |
| Recharts | native | LabelList.position | dts-path (strong) | recharts/types/component/LabelList.d.ts:97 |
| Apache ECharts | native | series.label.position | dts-path (strong) | echarts/types/dist/shared.d.ts:7876 |
| Highcharts | native | plotOptions.series.dataLabels.align, plotOptions.series.dataLabels.inside | dts-path (strong) | highcharts/options/series.d.ts:127, highcharts/options/series.d.ts:260 |
| Plotly.js | native | trace.textposition | dts-path (strong) | plot-schema.json#traces.{bar,funnel,funnelarea,histogram,icicle,pie,…}.attributes.textposition |
| Nivo | native | Bar.labelPosition | dts-path (strong) | @nivo/bar/dist/types/types.d.ts:156 |
| Victory | native | VictoryBar.labelComponent | dts-path (strong) | victory-core/dist/types/prop-types.d.cts:114 |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | native | plotOptions.bar.dataLabels.position | dts-path (strong) | apexcharts/types/apexcharts.d.ts:3426 |
| Tremor (npm) | none | — | probe-review (absence) | — All 9 hits are icon positions on Button and inputs. |
| Observable Plot | native | TextOptions.dy | dts-path (strong) | @observablehq/plot/src/mark.d.ts:324 |
| Vega-Lite | native | MarkConfig.align | dts-path (strong) | vega-lite/build/mark.d.ts:198 |
| AG Charts | native | AgBarSeriesLabelOptions.placement | dts-path (strong) | ag-charts-types/dist/types/src/series/cartesian/barOptions.d.ts:16 |
| amCharts 5 | native | IBulletSettings.locationY | dts-path (strong) | @amcharts/amcharts5/.internal/core/render/Bullet.d.ts:19 |
| Google Charts | partial | ChartAnnotations.alwaysOutside | dts-path (strong) | @types/google.visualization/index.d.ts:413 Bar and column annotations inside or always outside; pie has pieSliceText. No general position option. |
| uPlot | none | — | probe-review (absence) | — No data labels. Hits are cursor position comments and methods. |
| TradingView Lightweight Charts | none | — | probe-review (absence) | — Hits are series-marker positions (aboveBar, belowBar, inBar), which are scored as annotations, and crosshair positions. |
| MUI X Charts | native | BarSeriesType.barLabelPlacement | dts-path (strong) | @mui/x-charts/models/seriesType/bar.d.ts:63 |
| Mermaid (chart-ish diagrams only) | native | MermaidConfig.pie.textPosition | dts-path (strong) | mermaid/dist/config.type.d.ts:1343 |
| AntV G2 | native | — | doc-cited (weak) | — Label page documents the position option (top, inside, outside, spider, surround ...); labels is untyped |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
