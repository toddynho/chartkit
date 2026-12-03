# Sankey

ChartKit: **native**

Flows between nodes with width as value

Matrix status: `native`. Verification: `dts-path` (strong).

Source: chartkit:packages/core/src/generated/schema.ts:24

## ChartKit spec

```json
{
  "version": "1",
  "type": "sankey",
  "data": [
    {
      "s": "A",
      "t": "B",
      "y": 10
    },
    {
      "s": "B",
      "t": "C",
      "y": 6
    }
  ],
  "encoding": {
    "source": "s",
    "target": "t",
    "y": "y"
  },
  "a11y": {
    "alt": "Flow leaves B."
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
| Chart.js | plugin | — | npm (weak) | — |
| Recharts | native | Sankey | dts-path (strong) | recharts/types/chart/Sankey.d.ts:285 |
| Apache ECharts | native | series.type=sankey | dts-path (strong) | echarts/types/src/chart/sankey/SankeySeries.d.ts:42 |
| Highcharts | native | series.type=sankey | dts-path (strong) | highcharts/options/sankey.d.ts:1072 |
| Plotly.js | native | trace.type=sankey | dts-path (strong) | plot-schema.json#traces.sankey |
| Nivo | native | Sankey | dts-path (strong) | @nivo/sankey/dist/types/Sankey.d.ts:3 |
| Victory | none | — | dts-absence (absence) | — |
| visx | native | Sankey | dts-path (strong) | @visx/sankey/lib/Sankey.d.ts:52 |
| ApexCharts | plugin | — | npm (weak) | — separate ApexSankey product |
| Tremor (npm) | none | — | dts-absence (absence) | — |
| Observable Plot | manual | ~render | dts-mechanism (weak) | @observablehq/plot/src/mark.d.ts:139 |
| Vega-Lite | manual | TopLevelSpec.layer | dts-mechanism (weak) | vega-lite/build/spec/layer.d.ts:27 |
| AG Charts | native (ent) | series.type=sankey | dts-path (strong) | ag-charts-types/dist/types/src/series/standalone/sankeyOptions.d.ts:9 |
| amCharts 5 | native | Sankey | dts-path (strong) | @amcharts/amcharts5/.internal/charts/flow/Sankey.d.ts:74 |
| Google Charts | native | Sankey | dts-path (strong) | @types/google.visualization/index.d.ts:1783 |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | native (pro) | SankeyChart | dts-path (strong) | @mui/x-charts-pro/SankeyChart/SankeyChart.d.mts:31 |
| Mermaid (chart-ish diagrams only) | native | MermaidConfig.sankey | dts-path (strong) | mermaid/dist/config.type.d.ts:369 |
| AntV G2 | native | MarkTypes=sankey | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:13 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
