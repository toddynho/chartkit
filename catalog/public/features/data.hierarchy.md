# Hierarchical data input

ChartKit: **native**

Nested/parent-child data for tree types

Matrix status: `native`. Verification: `dts-path` (strong).

Nested children, encoding.path, or encoding.id plus encoding.parent. A missing parent value is the sum of its leaves.

Source: chartkit:packages/core/src/hierarchy.ts:1

## ChartKit spec

```json
{
  "version": "1",
  "type": "treemap",
  "data": [
    {
      "name": "Ads",
      "value": 40,
      "children": [
        {
          "name": "Search",
          "value": 25
        },
        {
          "name": "Social",
          "value": 15
        }
      ]
    }
  ],
  "encoding": {
    "x": "name",
    "y": "value"
  },
  "a11y": {
    "alt": "Search is most of Ads."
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
| Chart.js | none | — | dts-absence (absence) | — |
| Recharts | native | Treemap.data, ~children | dts-path (strong) | recharts/types/chart/Treemap.d.ts:69, recharts/types/zIndex/ZIndexPortal.d.ts:2 |
| Apache ECharts | native | series.data, ~children | dts-path (strong) | echarts/types/dist/shared.d.ts:11188, echarts/types/src/util/states.d.ts treemap/sunburst/tree nested children |
| Highcharts | native | ~parent | dts-grep (weak) | highcharts/highcharts.src.d.ts point.parent ids |
| Plotly.js | native | trace.parents, trace.ids | dts-path (strong) | plot-schema.json#traces.{icicle,sunburst,treemap}.attributes.parents, plot-schema.json#traces.{bar,barpolar,box,candlestick,carpet,choropleth,…}.attributes.ids |
| Nivo | native | TreeMap.data, ~children | dts-path (strong) | @nivo/treemap/dist/types/types.d.ts:84, @nivo/tree/dist/types/types.d.ts:17 |
| Victory | none | — | probe-review (absence) | — Hits are React children helpers. Hits not read one by one. |
| visx | native | ~hierarchy | dts-grep (weak) | @visx/visx/package.json:54 d3-hierarchy |
| ApexCharts | native | ApexHierarchyNode.children | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2731 Nested children for treemap, sunburst and icicle. |
| Tremor (npm) | none | — | probe-review (absence) | — All hits are React children props. Hits not read one by one. |
| Observable Plot | native | ~stratify\|treeNode | dts-grep (weak) | @observablehq/plot/src/transforms/tree.d.ts:86 tree() transform from path strings |
| Vega-Lite | none | — | probe-review (absence) | — Hits are the compiler's model and dataflow tree. No nested data input. |
| AG Charts | native | series.childrenKey | dts-path (strong) | ag-charts-types/dist/types/src/series/standalone/treemapOptions.d.ts:168 |
| amCharts 5 | native | ~childDataField | dts-grep (weak) | @amcharts/amcharts5/examples/hierarchy-sunburst/config.json:7 |
| Google Charts | native | ~parent | dts-grep (weak) | @types/google.visualization/index.d.ts TreeMap parent column |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | probe-review (absence) | — Hits are React children props. Hits not read one by one. |
| Mermaid (chart-ish diagrams only) | native | MermaidConfig.treeView | dts-path (strong) | mermaid/dist/config.type.d.ts:373 |
| AntV G2 | native | ~children | dts-grep (weak) | @antv/g2/lib/composition/view.d.ts |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
