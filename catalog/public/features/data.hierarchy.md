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
| Recharts | native | Treemap.data, Treemap.data.children | dts-path (strong) | recharts/types/chart/Treemap.d.ts:69, recharts/types/chart/Treemap.d.ts:11 |
| Apache ECharts | native | series.data, TreemapSeriesNodeItemOption.children | dts-path (strong) | echarts/types/dist/shared.d.ts:11188, echarts/types/dist/echarts.d.ts:11406 treemap/sunburst/tree nested children |
| Highcharts | native | PointOptionsObject.parent | dts-path (strong) | highcharts/highcharts.d.ts:97910 point.parent ids |
| Plotly.js | native | trace.parents, trace.ids | dts-path (strong) | plot-schema.json#traces.{icicle,sunburst,treemap}.attributes.parents, plot-schema.json#traces.{bar,barpolar,box,candlestick,carpet,choropleth,…}.attributes.ids |
| Nivo | native | TreeMap.data, DefaultTreeMapDatum.children | dts-path (strong) | @nivo/treemap/dist/types/types.d.ts:84, @nivo/treemap/dist/types/types.d.ts:10 |
| Victory | none | — | probe-review (absence) | — Hits are React children helpers. Hits not read one by one. |
| visx | native | TreeProps.root | dts-path (strong) | @visx/hierarchy/lib/hierarchies/Tree.d.ts:11 d3-hierarchy |
| ApexCharts | native | ApexHierarchyNode.children | dts-path (strong) | apexcharts/types/apexcharts.d.ts:2731 Nested children for treemap, sunburst and icicle. |
| Tremor (npm) | none | — | probe-review (absence) | — All hits are React children props. Hits not read one by one. |
| Observable Plot | native | TreeTransformOptions.path | dts-path (strong) | @observablehq/plot/src/transforms/tree.d.ts:11 tree() transform from path strings |
| Vega-Lite | none | — | probe-review (absence) | — Hits are the compiler's model and dataflow tree. No nested data input. |
| AG Charts | native | series.childrenKey | dts-path (strong) | ag-charts-types/dist/types/src/series/standalone/treemapOptions.d.ts:168 |
| amCharts 5 | native | IHierarchySettings.childDataField | dts-path (strong) | @amcharts/amcharts5/.internal/charts/hierarchy/Hierarchy.d.ts:118 |
| Google Charts | native | — | doc-cited (weak) | — TreeMap data format: column 1 is the ID of the parent node (blank for the root); column roles are not in the types |
| uPlot | none | — | dts-absence (absence) | — |
| TradingView Lightweight Charts | none | — | dts-absence (absence) | — |
| MUI X Charts | none | — | probe-review (absence) | — Hits are React children props. Hits not read one by one. |
| Mermaid (chart-ish diagrams only) | native | MermaidConfig.treeView | dts-path (strong) | mermaid/dist/config.type.d.ts:373 |
| AntV G2 | native | PartitionNode.children | dts-path (strong) | @antv/g2/lib/spec/mark.d.ts:218 |

Other libraries were checked on 2026-11-28 against types and schemas, not by rendering. ChartKit was rechecked on 2026-10-19 against 236653ac9462.

https://chartkit.dev/features.json
