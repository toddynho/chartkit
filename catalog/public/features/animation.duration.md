# Duration and easing

ChartKit: **native**

Control animation length and curve

Matrix status: `native`. Verification: `render` (strong).

animation.duration is milliseconds. 0 disables the fade. animation.easing is linear, ease-out, ease-in-out, or spring, and the curve is applied. Reduced motion and series over 2000 points skip it. ease and easeOut repair to ease-out (CK3066).

Source: chartkit:packages/core/src/interact.ts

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
    "duration": 280,
    "easing": "spring"
  }
}
```

This snippet passed `validate()` (or `validatePhase4()` for phase 4) and `render()` did not return `ck-chart-error`.

## Other libraries

| Library | Status | Option | Verification | Source |
|---|---|---|---|---|
| Chart.js | native | AnimationSpec.duration | dts-path (strong) | chart.js/dist/types/index.d.ts:1751 |
| Recharts | native | Line.animationDuration, Line.animationEasing | dts-path (strong) | recharts/types/cartesian/Line.d.ts:75, recharts/types/cartesian/Line.d.ts:80 |
| Apache ECharts | native | animationDuration, animationEasing | dts-path (strong) | echarts/types/dist/shared.d.ts:7668, echarts/types/dist/shared.d.ts:7672 |
| Highcharts | native | chart.animation | dts-path (strong) | highcharts/highcharts.d.ts:6275 {duration, easing} |
| Plotly.js | native | layout.transition.duration, layout.transition.easing | dts-path (strong) | plot-schema.json#layout.layoutAttributes.transition.duration, plot-schema.json#layout.layoutAttributes.transition.easing |
| Nivo | native | Line.motionConfig | dts-path (strong) | @nivo/line/dist/types/types.d.ts:189 |
| Victory | native | VictoryChart.animate | dts-path (strong) | victory-core/dist/victory-util/common-props.d.cts:20 {duration, easing} |
| visx | manual | Group | dts-mechanism (weak) | @visx/group/lib/Group.d.ts:15 react-spring config |
| ApexCharts | native | chart.animations.speed, chart.animations.easing | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2551, apexcharts/types/apexcharts.d.ts:2558 |
| Tremor (npm) | native | LineChart.animationDuration | dts-path (strong) | @tremor/react/dist/index.d.ts:37 |
| Observable Plot | none | — | dts-absence (absence) | — |
| Vega-Lite | partial | Scale.animationDuration | dts-path (strong) | vega-lite/build/scale.d.ts:287 Duration of time-encoding animation only. No easing option. |
| AG Charts | native | AgAnimationOptions.duration | dts-path (strong) | ag-charts-types/dist/types/src/chart/animationOptions.d.ts:6 |
| amCharts 5 | native | AnimationOptions.duration | dts-path (strong) | @amcharts/amcharts5/.internal/core/util/Entity.d.ts:231 |
| Google Charts | native | ~easing\|duration | dts-grep (weak) | @types/google.visualization/index.d.ts:520 |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | probe-review (absence) | — Hits are updateVisibilityDuration for up/down markers. |
| MUI X Charts | none | — | probe-review (absence) | — Hits are the React media event onDurationChange in SVG prop types; only skipAnimation exists. |
| Mermaid (chart-ish diagrams only) | none | — | probe-review (absence) | — Hits are flowchart stepDuration, gantt task durations and a profiler. |
| AntV G2 | native | FadeInAnimation.duration | dts-path (strong) | @antv/g2/lib/spec/animate.d.ts:18 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
