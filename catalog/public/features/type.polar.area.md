# Polar area / rose / nightingale

ChartKit: **native**

Sectors of equal angle with radius as value

Matrix status: `native`. Verification: `dts-path` (strong).

Equal angles, radius from the value. Loaded from @chartkitdev/core/charts/rose. polar-area, nightingale, and rose-chart repair to rose.

Source: chartkit:packages/core/src/charts/rose.ts:1

## ChartKit spec

```json
{
  "version": "1",
  "type": "rose",
  "data": [
    {
      "place": "Hale",
      "listeners": 4200
    },
    {
      "place": "Mill",
      "listeners": 3100
    },
    {
      "place": "Quay",
      "listeners": 5600
    },
    {
      "place": "Ridge",
      "listeners": 1800
    }
  ],
  "encoding": {
    "x": "place",
    "y": "listeners"
  },
  "layout": {
    "coordinate": "polar"
  },
  "a11y": {
    "alt": "Quay is the largest share of the evening audience."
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
| Chart.js | native | ChartTypeRegistry.polarArea | dts-path (strong) | chart.js/dist/types/index.d.ts:3810 |
| Recharts | partial | RadialBarChart | dts-path (strong) | recharts/types/chart/RadialBarChart.d.ts:28 |
| Apache ECharts | native | series.roseType | dts-path (strong) | echarts/types/dist/shared.d.ts:11256 |
| Highcharts | native | chart.polar | dts-path (strong) | highcharts/highcharts.d.ts:6526 column series in polar chart |
| Plotly.js | native | trace.type=barpolar | dts-path (strong) | plot-schema.json#traces.barpolar |
| Nivo | native | PolarBar | dts-path (strong) | @nivo/polar-bar/dist/types/PolarBar.d.ts:3 |
| Victory | partial | VictoryChart.polar | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:40 |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 |
| ApexCharts | native | chart.type=polarArea | dts-path (strong) | apexcharts/types/apexcharts.d.ts:1984 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | manual | ~render | dts-mechanism (weak) | @observablehq/plot/src/mark.d.ts:139 |
| Vega-Lite | native | mark=arc, ~radius | dts-path (strong) | vega-lite/build/spec/unit.d.ts:19, vega-lite/build/vega-lite-schema.json:278 |
| AG Charts | native | series.type=nightingale | dts-path (strong) | ag-charts-types/dist/types/src/series/polar/nightingaleOptions.d.ts:8 |
| amCharts 5 | native | RadarColumnSeries | dts-path (strong) | @amcharts/amcharts5/.internal/charts/radar/RadarColumnSeries.d.ts:43 |
| Google Charts | none | — | dts-absence (absence) | — |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | manual | ChartsContainer | dts-mechanism (weak) | @mui/x-charts/ChartsContainer/ChartsContainer.d.mts:34 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | ~polar | dts-grep (weak) | @antv/g2/lib/index.d.ts:53 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
