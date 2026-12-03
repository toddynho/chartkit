# Animation on/off

ChartKit: **native**

Enable/disable animation

Matrix status: `native`. Verification: `dts-path` (strong).

client interact; disabled for >2000 points

Source: chartkit:packages/core/src/generated/schema.ts:73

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
  "animation": {
    "duration": 200
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | ChartOptions.animation | dts-path (strong) | chart.js/dist/types/index.d.ts:1803 options.animation |
| Recharts | native | Line.isAnimationActive | dts-path (strong) | recharts/types/cartesian/Line.d.ts:170 |
| Apache ECharts | native | animation | dts-path (strong) | echarts/types/dist/shared.d.ts:7659 |
| Highcharts | native | chart.animation, plotOptions.series.animation | dts-path (strong) | highcharts/highcharts.d.ts:6275, highcharts/options/series.d.ts:589 |
| Plotly.js | native | layout.transition | dts-path (strong) | plot-schema.json#layout.layoutAttributes.transition |
| Nivo | native | Line.animate | dts-path (strong) | @nivo/line/dist/types/types.d.ts:188 |
| Victory | native | VictoryChart.animate | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:20 |
| visx | native | AnimatedLineSeries | dts-path (strong) | @visx/xychart/lib/components/series/AnimatedLineSeries.d.ts:3 |
| ApexCharts | native | chart.animations.enabled | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2549 |
| Tremor (npm) | native | LineChart.showAnimation | dts-path (strong) | @tremor/react/dist/index.d.ts:38 |
| Observable Plot | none | — | dts-absence (absence) | — static output |
| Vega-Lite | none | — | probe-review (absence) | — Hits are messages and scale options for time-encoding animation, which is scored as frame animation. No on/off switch for transitions. |
| AG Charts | native | AgAnimationOptions.enabled | dts-path (strong) | ag-charts-types/dist/types/src/chart/animationOptions.d.ts:4 |
| amCharts 5 | native | Entity.animate | dts-indirect (weak) | @amcharts/amcharts5/.internal/core/util/Entity.d.ts:647 sprite.animate / series.appear(). Indirect source: the animate() method; animation is switched on by adding the Animated theme, whose class is marked @ignore in the types. |
| Google Charts | native | google.visualization.LineChartOptions.animation | dts-path (strong) | @types/google.visualization/index.d.ts:781 animation: {startup, duration} |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | partial | LineStyleOptions.lastPriceAnimation | dts-path (strong) | lightweight-charts/dist/typings.d.ts:531 Only the last-price marker animation can be switched (LastPriceAnimationMode). Series do not animate. |
| MUI X Charts | native | LineChart.skipAnimation | dts-path (strong) | @mui/x-charts/LineChart/LineChart.d.mts:71 |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | mermaid/dist/config.type.d.ts:1444 No animation option on xychart, pie or the other chart diagrams. Hits are flowchart edge animation. |
| AntV G2 | native | BaseMark.animate | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:54 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
