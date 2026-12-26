# Publishing this matrix on chartkit.dev

`matrix.json` in this directory is the source the site publishes. Bundle bytes on the compare pages and in `features.json` come from `catalog/data/measured-sizes.json`. From the repo root:

```bash
npm run sizes:capture
npm run matrix:refresh
```

`sizes:capture` runs `node scripts/size.mjs` and `node bench/run.mjs --skip-browser --skip-ssr --skip-agent`, then writes the JSON. Run it when main’s line chart or the pinned bench packages change. Do not type gzip figures into the compare pages.

That writes `catalog/public/features.json` and one Markdown file per feature at `catalog/public/features/<id>.md`. `npm run build:web` does not run this script. The Astro site reads the committed files. Do not hand-edit the generated JSON or the per-feature Markdown.

Refresh monthly, or when a scored library ships a release you want reflected:

1. Replace `matrix.json`, `matrix.csv`, `features.md`, `conflicts.md`, and `popularity.json` with a new extract. Keep feature ids stable.
2. Re-check the ChartKit column against current main. A cell is native only when a runtime probe shows the SVG changing. If the schema accepts an option and the renderer ignores it, leave the status at none (or partial) and say so. Update `libraries` for ChartKit to the commit you probed.
3. Run `npm run matrix:refresh`. A spec snippet is published only when `validate()` (or `validatePhase4()` for gantt, timeline, quadrant, venn, and journey) returns ok and `render()` does not emit `ck-chart-error`. Warnings with code CK3012 drop the snippet.
4. Commit this directory and the generated `catalog/public/features.json` and `catalog/public/features/*.md`.

Other libraries were first checked on 2026-10-18 and re-checked on 2026-11-28 against the latest npm release of each (versions are in `libraries[].version`), from shipped types, schemas and bundles, npm, and docs pages fetched that day. Nothing was rendered. ChartKit was rechecked on 2026-10-19 against main `116d0af`. The extract pipeline below is how the matrix was first produced; this repo stores the result, not the option-tree dumps.

## Re-checking the other libraries

Three scripts keep the rival data honest without the original extractor. From the repo root:

```bash
npm run matrix:verify              # install the latest releases outside the repo, write verify-report.json
npm run matrix:verify -- --check   # the same, and exit 1 if matrix.json disagrees with what it finds
npm run matrix:verify -- --fix     # also rewrite versions, check dates and file:line pointers
npm run matrix:verify -- --pinned --skip-web --check   # CI: the versions matrix.json records, not @latest
node catalog/scripts/matrix-resolve.mjs <pkgs dir> <file> <Type.member>   # resolve one type path with the TypeScript checker
npm run matrix:derive              # rebuild coverage, matrix.csv, features.md and conflicts.md from matrix.json
npm run matrix:refresh:rivals      # republish features.json and the per-feature Markdown for the other libraries only
```

`matrix:verify` installs every scored library at `@latest` with `--ignore-scripts` into a temporary directory and reads the packages as text. It runs no package code. When a library has moved on from the version in `matrix.json` it installs the recorded version too and diffs each cited file, so a pointer on an unchanged line follows the diff exactly. It checks:

- the version checked against the version recorded, per library
- every file:line pointer: the file exists and the cited name is on the cited line. A moved name gets its new line. A name that several lines declare, with nothing to single one out, becomes a file-only pointer. A name that is gone is flagged.
- every `dts-grep` pointer: the line shows the identifier as a name, not inside a comment and not as a fragment of a longer name
- every `none` cell: the row's absence probe is run again over the shipped declaration files (case-insensitive, identifier and literal contexts, as the extractor did). A hit is a candidate for a person to read, never an automatic upgrade.
- every `plot-schema.json` path, every plugin package on npm, and every cited docs URL

`--pinned` installs exactly the versions in `libraries[].version` and the companion versions in `verify-report.json`, so `--pinned --check` asks whether the committed matrix is true of the releases it names. It does not go red when a library ships a release. `.github/workflows/matrix.yml` runs it on pull requests that touch the matrix or these scripts. Without `--pinned`, the check also reports every library that has moved on, which is the monthly job.

What it cannot establish: that an option does what the feature says (nothing is rendered or type-checked), that a probe hit is real support, or anything about features that live outside the package, such as llms.txt, MCP servers and wrappers. Those were checked by hand on 2026-11-28 and need checking by hand again.

`--fix` changes versions, dates and pointers only. It never changes a status. Statuses are edited in `matrix.json` by hand, with evidence, and the 2026-11-28 edits are listed in `resolutions.md`.

`matrix:refresh:rivals` exists because `npm run matrix:refresh` on main no longer reproduces the committed `features.json`: it would rewrite 133 ChartKit spec snippets, the verification fields of 5 ChartKit cells, `chartkitRechecked`, and the bundle bytes of 19 libraries. The rivals-only mode republishes the other libraries' cells, versions and check dates and leaves all of that as published.

# Charting library feature matrix

This is a normalized, source-verified map of what can be configured in 21 charting libraries: ChartKit plus 20 others. It was built for ChartKit roadmap planning and for agents that need to answer "which library can do X, and what is the option path?"

Other libraries checked 2026-11-28 (first extract 2026-10-18). ChartKit cells re-checked 2026-10-19 against main 116d0af (v0.5.0, PR #17 merged). The column arrived reflecting main 1b9b869 (PR #16). Notes for axis options that now draw on `createRenderer([line])`, and for `mark.labels` on line, area, and scatter, are updated in `chartkit-recheck.md`. Statuses were not upgraded.

## Files

| File | What it is |
|---|---|
| `matrix.json` | Main deliverable. Contains `schema` (statuses, verification kinds, cell fields), `libraries` (version, licence, npm downloads, GitHub stars, bundle size, escape hatch, docs URL), `notScored`, `taxonomy` (23 categories), `features` (263 rows with stable dotted ids), and `coverage`. |
| `matrix.csv` | One row per feature × library (5,523 data rows, plus a header). Columns: id, category, label, relevance, library, version, status, assessed, tier, api_paths, source (d.ts file:line or URL), verified, strength, note. |
| `features.md` | Human-readable grid by category, plus the library table (versions, licences, popularity, bundle sizes). The gzip columns in that table are the 2026-10-18 extract. Current bundle figures are `libraries[].bundleGzip` in `catalog/public/features.json`, from `catalog/data/measured-sizes.json`. |
| `conflicts.md` | The cells that are still unknown, each with a note saying what was checked. Written by `matrix:derive`. |
| `resolutions.md` | Every rival cell changed by hand on 2026-11-28: old status, new status, evidence and note. |
| `verify-report.json` | The last `matrix:verify` run: versions checked, counts, npm and URL results, and any disagreements. |
| `chartkit-recheck.md` | ChartKit cells rechecked on 2026-10-19 against main `116d0af`. |
| `popularity.json` | npm weekly downloads and GitHub stars. `fetched` is 2026-10-19. The download window in `features.md` is 2026-10-10..16. |

`chartkit-gaps.md`, `option-trees/`, `bundle/sizes.json`, and `meta/popularity.json` are not in this repository. The option-tree dumps were about 7.9M lines and 569 MB in the extract workspace. This directory stores the result.

## Statuses

| Status | Meaning |
|---|---|
| `native` | A first-class option, type or component exists. |
| `partial` | Possible with limits: a subset, only some chart types, or a workaround option. |
| `plugin` | Needs a separate package. The evidence names it, and its existence on npm was checked. |
| `manual` | Only possible through the library's escape hatch (custom render, SVG or canvas code). Each library's hatch is listed in `libraries[].escapeHatch`. |
| `none` | Not supported. |
| `unknown` | Not verified. When the author had a claim, it is in `assessed`. |

`tier` is `ent` (AG Enterprise), `pro` or `premium` (MUI X), or null (free).

## Method

1. **Install** every library's current npm release into `pkgs/` with `--legacy-peer-deps`. Plotly is checked against the official `plot-schema.json` for the installed version, because `@types/plotly.js` lags (no icicle, no `line.shape`). Google Charts is checked against `@types/google.visualization`, since the library itself is not on npm.
2. **Extract** (`extract/core.mjs`, `dump.mjs`): the TypeScript compiler API walks every exported type.
   - Generic roots are instantiated.
   - Companion types (`XProps`, `IXSettings`, `XOptions`) are merged.
   - Unions and arrays are transparent, and index signatures are tracked.
   - The result is the `option-trees/` dumps.
3. **Claims** (`rows/*.txt`, a small DSL): each row is a feature with an id, label, description and an absence-probe regex. Each library cell is a status plus evidence:
   - an option path such as `xAxis.axisLabel.rotate` or `series.type=sankey`
   - `~regex`, an identifier grep over the library's shipped `.d.ts` and JS
   - `pkg:name`, a plugin on npm
   - `url:`, a doc citation
   - `probe:`, a ChartKit runtime probe
4. **Verify** (`extract/verify.mjs`):
   - Every path is resolved with the type checker, and `=literal` must appear in the literal union.
   - Every regex must match.
   - Every package must exist on npm.
   - Every `none` claim is tested against the row's absence probe, limited to identifier and literal contexts.
   - A failed path is a hard error (`fails.txt` must be empty).
   - A `none` whose probe matches becomes a **conflict**, and so status unknown.
5. **ChartKit** is held to a higher bar. The schema says what is accepted, so spec variants were rendered and their SVGs diffed (`tmp/probe*.ts`, `tmp/chartkit-runtime-probes.txt`). Options that change nothing are recorded as none, with a note. ChartKit probe conflicts were read by hand (`source-review`).
6. **Build** (`build/build.mjs`, `build/gaps-doc.mjs`) writes all the outputs.

### Verification strength

| Kind | Strength | Meaning |
|---|---|---|
| `dts-path`, `schema-path`, `dts-index` | strong | Option path type-checks against shipped types or schema. File:line is in `evidence[].loc`. |
| `runtime-probe`, `source-review` | strong | ChartKit only: rendered and diffed, or read in source. |
| `pkg-license` | strong | Licence read from package.json or LICENSE. |
| `dts-absence` | moderate | A `none` where no identifier or literal matched the row probe in the library's types and sources. |
| `probe-review` | moderate | A `none` where the row probe matches something in the current release, or a row with no probe. A person read the hits, or the declaration cited in the evidence, and found no support. `evidence[].hits` is the count that was reviewed; `evidence[].reviewed` is `all` when every hit was read and `sample` when the claim rests on the cited declaration plus a sample of the hits. `matrix:verify` flags the cell again when the count changes. |
| `dts-grep` | weak | The cited line declares the identifier in the library's public types. A reviewer read it; nothing machine-checks the meaning. |
| `dts-indirect` | weak | A type-checked declaration that supports the claim without naming the feature. The note says how. |
| `dts-mechanism` | weak | A `manual` claim where only the escape hatch was verified to exist. |
| `npm` | weak | The plugin package exists. It was not tested. |
| `doc-cited` | weak | Taken from a docs or site URL fetched on the check date. Only the URL answering is machine-checked. |
| `conflict`, `unverified` | none | Forced to `unknown`. |

A source in `evidence[].loc` is `file:line`. A pointer with no line carries `fileOnly: true`: the status and the file stand, and a page should link to the file. 7 of the 3,445 type-file pointers in the other libraries are file-only, all on `dts-path` cells. A name-matched (`dts-grep`) pointer is never file-only: it cites a line and stores that line's text in `evidence[].text`, so the claim can be checked without installing anything. An evidence entry marked `noSource: true` has no pointer because no line shows that name; the cell's other evidence carries the claim (none exist after the 2026-12-03 pass, but the mark is supported). The published cell repeats both marks as `fileOnly` and `noSource`.

### Name-matched pointers and type paths (2026-12-03)

All 1,328 name-matched pointers were graded and read against the recorded releases. 747 did not even declare the name on the cited line (336 had no line, 161 were in internal files, 74 were re-exports, 40 were import lines, the rest comments, mentions and non-type files). After the pass: 980 are type paths resolved with the TypeScript checker, 220 were kept because the line shows the feature, 33 moved to another declaring line, 61 cite a page on the library's own docs site, and 34 were removed because nothing shows the feature, which set 32 cells to unknown. Details are in `resolutions.md` and `pointer-review-2026-12-03.tsv`.

A pointer is `dts-path` (strong) only when `catalog/scripts/matrix-resolve.mjs` resolves the path with the TypeScript checker in the declaration file named in `evidence[].entry`: the root is a declared type, interface, class, namespace, function or component in that file, each further segment is a member, and `=literal` must be in the member's type. `loc` is where the checker says the member is declared. This is the same bar as the original extract, with one difference: the original walked from each library's root options type, and these paths start at the interface that declares the option (`XYChartConfig.showLegend`, not `MermaidConfig.xyChart.showLegend`). It shows the option exists with that name and type. It does not show the option does what the feature says; a reviewer read each one for that, once.

144 cells cite a real declaration that supports the claim only indirectly: SVG output cited for high-DPI rendering, a chart component cited for server rendering, the function you call on mount cited for a framework with no wrapper, a formatter callback cited for compact numbers. Those cells are `dts-indirect`, weak, with `evidence[].indirect: true` and a note that says how. They are not counted as strong. A `manual` cell is `dts-mechanism` only when the library's escape hatch is how you would build the feature (a custom mark for a lollipop); when the route is an ordinary API instead, it is `dts-indirect` on that API. The 2026-12-07 pass applied this to the escape-hatch pointers of G2, Observable Plot and Lightweight Charts and to the framework, number-format and palette rows everywhere; 318 other `dts-mechanism` cells were not re-read (`resolutions.md`).

`catalog/scripts/matrix-grep-grade.mjs` grades the 253 pointers that remain name-matched. A line passes when it declares the name (a member, option key, type, class, function, registry key or literal value) in a file on the library's public option surface. Import lines, re-exports, comments, private members, parameters that mention the name, internal files and, for Mermaid, diagrams that are not charts all fail. `npm test` runs this over the stored line text (`matrix-pointers.test.mjs`), and `matrix:verify` runs it over the installed files and checks the stored text still matches.

**Coverage of 5,523 cells** (`coverage` in `matrix.json`, recomputed 2026-12-07 by `matrix:derive`): 50.5% strong (2,788), 17.3% weak (957), 31.3% absence or review-verified none (1,726), 0.9% unknown (49: 47 in the other libraries, listed in `conflicts.md`). `coverage.perLibrary` has the per-library numbers.

## How to update

The extract toolchain below is not in this repository. The commands are the original workspace, kept so a later extract has the steps. They do not run from a chartkit checkout.

```bash
cd /workspace/chart-matrix/pkgs && npm i --legacy-peer-deps <pkg>@latest   # bump libraries
curl -sL https://unpkg.com/plotly.js@<ver>/dist/plot-schema.json -o plot-schema.json
cd ../extract && node --max-old-space-size=14000 dump.mjs     # refresh option-trees (slow, ~1.5M lines/root cap)
node --max-old-space-size=14000 verify.mjs                     # must end "fails 0"; fix rows/*.txt otherwise
cd ../meta && node fetch-meta.mjs                              # npm downloads + stars
cd ../bundle && node measure.mjs                               # bundle sizes
cd .. && node build/build.mjs && node build/gaps-doc.mjs       # outputs
```

**Adding a feature.** Append a block to the right `rows/*.txt` file:

```
@axis.ticks.rotate|Tick label rotation|Rotate category labels|rotat|angle
 ck -
 cj options.scales.x.ticks.maxRotation
 ...
```

A cell is `[n|p|x|m|e|-|?] evidence[, evidence] [{ent|pro|premium}] [# note]`. The status codes are n native, p partial, x plugin, m manual, - none and ? unknown; omitting the code means native. Ids must stay stable. Rename only by adding a row and removing the old one.

**Adding a library.** Add an entry to `extract/libs.mjs` (modules plus default root prefixes), a code in `verify.mjs`, metadata in `build/build.mjs`, then a cell on every row.

**Working down `conflicts.md`.** Read the note and open the probe hit in the release named in `libraries[].version`. If the hits are incidental, set the cell to `none` with a `probe-review` evidence entry (the probe, the hit count, and a note naming what the hits are). If it is real support, set the status and cite the declaration. Then run `matrix:verify -- --check` and `matrix:derive`.

## Caveats

- Cells are verified against **types and schemas, not rendering**, except ChartKit's. A typed option can be partly implemented, which favours the other libraries in comparisons.
- Grep evidence (`dts-grep`) shows the name is declared on the cited line. 208 rival cells still rest on it, down from 1,161: those are registry keys, JSON schema definitions, literals and lines a reviewer kept. Each was read once, on 2026-12-03, by a model reviewer working from the installed files; seeded samples of 20 repaired and 20 kept pointers were then opened by hand and all 40 showed the feature (`audit-2026-11-28.md`).
- Absence probes look only at identifiers and literals. They can miss support that has an unusual name; those cells are recorded as `none` with strength `absence`.
- Doc URLs are library-level bases in `libraries[].docs`. Plotly cells link to reference anchors. Individual doc pages were not fetched per cell; the `.d.ts` file:line is the per-cell source.
- Nivo `@nivo/parallel-coordinates` ships no types, so its parallel row is unknown.
- Mermaid is scored only on chart-like diagrams (pie, xychart, sankey, quadrant, gantt, timeline, venn, journey). Its internal sources match generic probes, so most of its `none` cells are `probe-review` rather than `dts-absence`.
- A `none` is true for the release named in `libraries[].version` and no longer. Between 2026-10-18 and 2026-11-28, 12 of the 20 libraries shipped a release, and ApexCharts, Recharts and Mermaid each added options that turned earlier `none` cells into real support.
- The bundle sizes come from esbuild tree-shaking with one documented entry per library. Mermaid's figure is an upper bound because its CDN build lazy-loads diagram code. Google Charts is CDN-only and was not measured.
- GitHub stars for MUI X cover the whole mui-x monorepo.
