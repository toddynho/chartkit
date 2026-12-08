# Range / band area

ChartKit: **native**

Area between a low and high value per x (confidence band)

Matrix status: `native`. Verification: `dts-path` (strong).

Band between lo and hi, with an optional centre line. A combo mark range paints the band under the other series.

Source: chartkit:packages/core/src/charts/area-range.ts:1

## ChartKit spec

```json
{
  "version": "1",
  "type": "area-range",
  "data": [
    {
      "month": "Jan",
      "y": 40,
      "lo": 36,
      "hi": 48
    },
    {
      "month": "Feb",
      "y": 55,
      "lo": 46,
      "hi": 66
    }
  ],
  "encoding": {
    "x": "month",
    "y": "y",
    "low": "lo",
    "high": "hi"
  },
  "a11y": {
    "alt": "It widens."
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
| Chart.js | manual | Plugin.afterDatasetsDraw | dts-mechanism (weak) | chart.js/dist/types/index.d.ts:1086 two datasets with fill:'-1' |
| Recharts | partial | Area.dataKey | dts-path (strong) | recharts/types/util/types.d.ts:1317 dataKey returning [low, high] |
| Apache ECharts | manual | series.type=custom | dts-mechanism (weak) | echarts/types/src/chart/custom/CustomSeries.d.ts:208 stacked transparent base series |
| Highcharts | native | series.type=arearange | dts-path (strong) | highcharts/options/arearange.d.ts:1294 |
| Plotly.js | partial | trace.fill=tonexty | dts-path (strong) | plot-schema.json#traces.{scatter,scattergl,scatterpolargl}.attributes.fill two traces |
| Nivo | manual | Line.layers | dts-mechanism (weak) | @nivo/line/dist/types/types.d.ts:171 |
| Victory | native | VictoryArea, VictoryAreaProps.y0 | dts-path (strong) | victory-area/dist/victory-area.d.cts:30, victory-core/dist/victory-util/common-props.d.cts:17 y0 accessor |
| visx | native | Area, AreaProps.y0 | dts-path (strong) | @visx/shape/lib/shapes/Area.d.ts:3, @visx/shape/lib/types/D3ShapeConfig.d.ts:35 Area with y0/y1 accessors |
| ApexCharts | native | chart.type=rangeArea | dts-path (strong) | apexcharts/types/apexcharts.d.ts:1984 |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | native | areaY, AreaYOptions.y1 | dts-path (strong) | @observablehq/plot/src/marks/area.d.ts:205, @observablehq/plot/src/marks/area.d.ts:30 areaY({y1, y2}) |
| Vega-Lite | native | mark=errorband, Encoding.y2 | dts-path (strong) | vega-lite/build/spec/unit.d.ts:19, vega-lite/build/encoding.d.ts:39 |
| AG Charts | native | series.type=range-area | dts-path (strong) | ag-charts-types/dist/types/src/series/cartesian/rangeAreaOptions.d.ts:127 |
| amCharts 5 | native | IXYSeriesSettings.openValueYField | dts-path (strong) | @amcharts/amcharts5/.internal/charts/xy/series/XYSeries.d.ts:292 area between openValueY and valueY |
| Google Charts | partial | google.visualization.Intervals.style=area | dts-path (strong) | @types/google.visualization/index.d.ts:769 intervals role style:'area' |
| uPlot | partial | Options.bands | dts-path (strong) | uplot/dist/uPlot.d.ts:377 |
| TradingView Lightweight Charts | manual | ICustomSeriesPaneView | dts-mechanism (weak) | lightweight-charts/dist/typings.d.ts:1862 |
| MUI X Charts | manual | ChartsContainer | dts-mechanism (weak) | @mui/x-charts/ChartsContainer/ChartsContainer.d.mts:34 |
| Mermaid (chart-ish diagrams only) | none | — | dts-absence (absence) | — |
| AntV G2 | native | MarkTypes=area, ChannelTypes=y1 | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:13, @antv/g2/lib/spec/mark.d.ts:14 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
