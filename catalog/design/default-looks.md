# Default looks

Soft is the default theme. Omit `theme` or set it to `"auto"` or `"soft"` to use it. The colours follow the page scheme through `light-dark()`. Set `color-scheme` on an ancestor to choose a scheme for one chart. `"refined"` and `"editorial"` are built-in names. `"midnight"` stays an opt-in dark card. Any other name still falls through to midnight until that preset is imported.

The original pictures are in `/opt/cursor/artifacts/design/`. The Soft series live in `packages/core/src/themes/soft-colors.ts`. Both the renderer in `theme.ts` and the comparison sheets in `packages/core/src/themes/candidates.ts` read those arrays. The optional stylesheet in `packages/core/themes/candidates.css` exposes the colours as CSS custom properties.

## What the reference defaults do well

The original study covered the defaults in Tremor, shadcn/ui charts, Observable Plot, Nivo, Apple Stocks and Health, Stripe and Linear dashboards, and Vercel analytics. Chart.js 4.5, ECharts 6.1, and Recharts 3.10 were rendered from the versions in the benchmark harness.

**Palette.** The ones that look finished have a real categorical palette on the first paint. shadcn uses five `oklch` chart colours (orange, teal, blue, yellow, amber) and lets the host override `--chart-1`. Observable’s `observable10` is saturated and slightly dusty. Stripe’s marketing charts lean on one blurple (`#635bff`) and then a short saturated set. Tremor’s documented multi-series examples use Tailwind 500s (blue `#3b82f6`, emerald `#10b981`, violet `#8b5cf6`), but the component default for `colors` is a single `"blue"`, so an untouched multi-series Tremor chart is monochrome. Vercel analytics is often one blue (`#0070f3`) on white. Apple Health uses a few saturated rings (pink, green, blue), not a long rainbow. Nivo’s default scheme is pastel and several of those pastels miss 3:1 on white.

**Saturation.** Refined products keep chroma in a middle band. On a white card, neon colours can overwhelm the chart while very pale colours disappear. Dark mode uses lighter variants of the same hues.

**Contrast.** Gridlines are the quiet layer. shadcn and Vercel use a hairline at about 5–8% ink. Ticks are a muted gray that still clears roughly 4.5:1 as text (`#71717a` on white is 4.8:1). The first study used darker `--ck-line-*` colours for thin strokes when a vivid fill fell below 3:1. Soft uses the same colours for strokes and fills. Legends, direct labels and differences in lightness help readers distinguish adjacent series.

**Type.** System sans, 12–14px titles, 11px ticks, tabular numerals so columns of ticks align. Vercel, Stripe, and Linear use that stack (Inter or SF when the OS has it). Apple Stocks puts the number huge and the axis almost away. Titles are one weight heavier than subtitles, and the subtitle is the muted colour, not a second black line.

**Grid and axes.** No box around the plot. No heavy axis rule. Horizontal grid only, or none (Apple). Ticks sit in the margin with a few pixels of air, not on the spine. ECharts 6 still draws an axis line and a stronger split line (`neutral15`), which is why its defaults feel more like a desktop tool than a dashboard card.

**Padding.** Dashboard cards are about 320×220, not a full-bleed 640×360. Title and subtitle sit inside the card, left aligned with the plot, with more air above the first gridline than below the last tick.

**Bars.** shadcn and Tremor round the top of the bar (about 4–8px) and leave the base square, with a clear gap between groups. Observable often uses square caps. A radius past 8px on a narrow bar turns the mark into a capsule and should stay on the “soft” look only. The renderer now rounds only the end away from the baseline.

**Lines and areas.** Stroke around 1.75–2.25px, round caps and joins. Area fill is a vertical fade to transparent, not a flat 30% slab. Point markers are off or hover-only on dashboard lines (shadcn, Vercel, Apple). Observable and Chart.js keep small dots. Dots on every vertex fight a smooth curve at this size, so only the editorial candidate turns them on.

**Legend.** A small rounded swatch and a 12px label, in a row under the title or under the plot. No framed legend box. Hidden when there is only one series. Donut legends reserve a column on the right for the percentage so long names on the left stay clear of the numbers.

**Empty and edge.** Empty is a track, not an illustration and not a fake zero series. Heatmap cells with no value use the surface colour. Gauge and ring tracks use `--ck-track`, falling back to the theme track colour. A missing point breaks the line (it is not dropped into a neighbour). The renderer reserves extra room for wide tick labels on the y axis. A single series does not grow a legend. The default curve is monotone-x, so a spike stays inside the data range. A stroke centered on the top gridline would still be clipped by the plot, so the y domain grows by extra air (about half the stroke plus 14px on a full chart, less on a sparkline) and the peak sits inside the plot. The plot clip still applies.

## Candidates

Each look defines light and dark tokens for the background, surface, text, muted labels, grid, axes, accent and positive and negative values. Each includes eight series, a six-stop sequential scale and a seven-stop diverging scale. The first series uses `--ck-series-1`.

The host stylesheet can set `--ck-line-width`, `--ck-bar-radius` (outer end of a bar only), `--ck-area-opacity` (including the gradient midpoint), `--ck-track` and `--ck-line-dots` on the painted SVG. The renderer uses the theme’s gap when it places the bars. To change that spacing, set `mark.gap` before rendering. The spec can also override `mark.strokeWidth`, `mark.cornerRadius`, `mark.fillOpacity` and `mark.points`. Soft and refined hide the point markers by default. Use `--ck-line-dots: inline` to show them. Editorial draws them. Midnight keeps the previous geometry (radius 3, gap 0.25, hover-only markers).

| | A Refined neutral | B Vivid editorial | C Soft modern |
|---|---|---|---|
| Reference | shadcn, Vercel | Stripe, Observable | Tremor, Apple |
| Light card | `#ffffff` | `#ffffff` | `#f5f5f7` (plot stays transparent) |
| Dark background | `#09090b` | `#0b1020` | `#1c1c1e` |
| Line | 1.75px, no dots | 2.25px, small dots | 2.35px, no dots |
| Bar radius / gap | 4 / 0.22 | 2 / 0.18 | 8 / 0.34 |
| Area fade | 0.18 at the top, then 35% of that, then clear | 0.28 at the top, same falloff | 0.15 at the top, same falloff |
| Type | system sans, tabular nums | same, ink titles (`#0a2540`) | inherited font, tabular numbers, neutral grey ticks |

KPI deltas and candle bodies have separate positive and negative colours. Both clear 3:1 against the card in each scheme.

### A. Refined neutral

Zinc text (`#18181b` / `#fafafa`), muted `#71717a` (4.83:1 on white) and `#a1a1aa` (7.76:1 on `#09090b`). The light grid uses 5% ink. Blue (`#3b82f6`) leads, followed by rose, amber, emerald, violet, cyan, orange and pink. The thinner strokes use darker variants of several fills.

### B. Vivid editorial

Indigo (`#4f46e5`) leads, in the same family as Stripe’s `#635bff`, followed by orange, emerald, amber, rose, cyan, purple and pink. Titles use Stripe’s ink `#0a2540`. The default 2.25px line uses the fill colour. Dots stay on. Bars are almost square, with the radius only on the outer end.

### C. Soft modern

Soft starts with blue, coral and mint. Blue lightens to sky blue in dark mode. The same series keeps its position across strokes, solid fills and map markers. Import `softLight` and `softDark` from `@chartkitdev/core/themes/soft` to reuse these colours in a custom legend.

| Series | Light | Dark |
|---:|---|---|
| 1 | `#2386fe` | `#58a9ff` |
| 2 | `#fa4c62` | `#fa6e72` |
| 3 | `#229b80` | `#45dbb7` |
| 4 | `#8568de` | `#ba8de2` |
| 5 | `#dd6e18` | `#fca540` |
| 6 | `#3280b2` | `#98d0ef` |
| 7 | `#c7237f` | `#f376c0` |
| 8 | `#584fb9` | `#8c6def` |

Soft heatmaps use a blue gradient for numeric data. Higher values deepen from `#518beb` to `#153d91` in light mode and brighten from `#4685d3` to `#cde8ff` in dark mode. Both gradients give the highest values the most contrast against the card. A diverging scale uses blue below the midpoint, neutral grey at the midpoint and orange above it. Specify `encoding.color.scale.scheme` to choose a named palette or `encoding.color.range` to supply continuous stops.

Lines use a 2.35px stroke, with 2px strokes on sparklines and mini areas. Round legend keys match the markers that appear on hover. An area starts at 15% opacity, falls to 5.25% at the middle stop and fades to transparent. Bars have an 8px radius at the outer end.

The grid uses black at 8% opacity in light mode and white at 11% in dark mode. Cartesian tick labels use 11px type, increasing to 11.5px when the chart is at least 480px wide and 240px tall. The tooltip separates its heading from the rows and aligns values using tabular figures.

## Colour-vision and contrast checks

The contrast columns give the lowest WCAG relative-luminance ratio for any solid fill or line token against the corresponding card. Each Soft series clears 3:1 on both the card and the surface in its scheme. These ratios cover solid series colours and exclude area fades and heatmap gradients.

The first four numeric columns give the smallest pairwise OKLab distance (ΔE) across all eight series. The simulations use the Machado, Oliveira and Fernandes 2009 matrices in linear sRGB at full severity. The three simulated columns cover protanopia, deuteranopia and tritanopia. A larger distance means the two closest colours are further apart.

| Look | Scheme | Normal | Protan | Deutan | Tritan | Weakest fill | Weakest line |
|---|---|---:|---:|---:|---:|---:|---:|
| Refined | light | 0.101 | 0.035 | 0.018 | 0.022 | 3.03 | 3.19 |
| Refined | dark | 0.071 | 0.074 | 0.071 | 0.032 | 4.70 | 4.70 |
| Editorial | light | 0.113 | 0.041 | 0.022 | 0.031 | 3.03 | 3.19 |
| Editorial | dark | 0.123 | 0.077 | 0.044 | 0.063 | 5.14 | 5.14 |
| Soft | light | 0.111 | 0.066 | 0.052 | 0.052 | 3.05 | 3.05 |
| Soft | dark | 0.107 | 0.052 | 0.052 | 0.057 | 4.50 | 4.50 |

The Soft tests require at least 0.10 between any two series under normal vision and 0.05 in each simulation. Adjacent colours, including the last and first slices of a ring, must stay at least 0.09 apart in each simulation. Use direct labels or distinct markers when readers need to distinguish similar colours.

| Closest Soft series | Light | Dark |
|---|---|---|
| Protanopia | 1 and 4 | 4 and 7 |
| Deuteranopia | 1 and 4 | 1 and 4 |
| Tritanopia | 3 and 6 | 3 and 6 |

Orange (`#dd6e18`) has the lowest series contrast in light mode at 3.05:1 on the light grey card and 3.32:1 on white. In dark mode the eighth colour (`#8c6def`) has the lowest contrast at 4.496:1 on the dark card and 3.68:1 on the graphite surface. The table rounds contrast ratios to two decimal places.

Soft uses separate green and red for positive and negative values. The light pair (`#087950`, `#ce334e`), the dark pair (`#45d38a`, `#ff737c`) and the muted labels all clear 4.5:1 on the card and surface in their respective schemes.

## Plot and card

Soft keeps the plot transparent so the host page shows through. The optional card uses `#f5f5f7` in light mode and `#1c1c1e` in dark mode. Set `--ck-background: light-dark(#f5f5f7, #1c1c1e)` to paint the plot itself. To place the card behind the plot, apply this CSS to its wrapper.

```css
.ck-card { background: light-dark(#f5f5f7, #1c1c1e); border-radius: 12px; }
```

With `themes/candidates.css` loaded, an ancestor with `data-ck-theme="soft"` and `data-ck-scheme="light"` or `"dark"` supplies the matching background and colour tokens. KPI cards and tooltips use the neutral `--ck-surface` colour, white (`#ffffff`) in light mode and graphite (`#2c2c2e`) in dark mode. Check contrast again if the host supplies its own background.

## Theme API

Formatting stays presets only. No formatter functions.

| Name | Role |
|---|---|
| `auto`, `soft` | Default. Both names select Soft and follow the page scheme. The plot is transparent. |
| `refined` | Built in. Hairline grid, thinner line, radius 4. |
| `editorial` | Built in. Heavier line, dots on, radius 2. |
| `midnight` | Opt-in dark card. |
| anything else | Midnight, until `@chartkitdev/core/themes/<name>` is imported. |

A `tokens` object on the theme still replaces any colour, including `series`. Host `--ck-*` and `--chart-N` win over the fallbacks. The stylesheet can set a scheme on an individual chart without changing the page.

```html
<div data-ck-theme="refined" data-ck-scheme="light">
  <!-- chart svg -->
</div>
```

**Brand in one call.** `paletteFromBrand` derives eight categorical colours from one hex, or from a short list. The first colour keeps the brand hue and is only shifted enough to clear 3:1 on white (light) or `#09090b` (dark). The line bundle omits the OKLCH calculations. Pass the array through the tokens override to use the generated colours with any renderer.

```ts
import { paletteFromBrand } from "@chartkitdev/core/themes/brand";

const series = paletteFromBrand("#635bff");
render({ ...spec, theme: { preset: "soft", tokens: { series } } });
```

Overriding `series` also replaces the thin-line fallback, so the brand colours are used for both fills and strokes unless `tokens.lines` is set too.

## Size

`paletteFromBrand` stays a separate `themes/brand` entry. It is not an import of `line`, `all`, or `validate`. `candidates.css` is not imported by any JavaScript bundle.

The following historical measurements come from `npm run size` (gzip -9) after Soft, refined, and editorial moved into `theme.ts`.

| Bundle | Bytes | Budget |
|---|---:|---:|
| line | 13966 | 15083 |
| all | 25371 | 27401 |
| validate | 16658 | 17594 |

Line and all passed the previous caps (13074 and 24788). The new caps are 8 percent above the measurement, recorded in `scripts/size-budget.json` on 2026-10-17. Validate and the adapters stayed inside their budgets. `candidates.css` is 8,323 bytes raw and 1,897 bytes gzipped. `paletteFromBrand` remains about 1.9 KB gzipped on its own entry, which is more than the line headroom, so it is not imported there.
