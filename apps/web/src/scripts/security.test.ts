import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import {
  ALLOWED_RECHARTS_COMPONENTS,
  decodeCodeHash,
  isAllowedRechartsComponent,
  sanitizeEchartsOption,
  sanitizeRechartsProps,
} from "./convert-demo.ts";
import { remixCloud, safeCloudUrl } from "./race-save.ts";

function readRepoFile(relativeFromScripts: string): string {
  return readFileSync(fileURLToPath(new URL(relativeFromScripts, import.meta.url)), "utf8");
}

function loadPlaygroundToCsv(): (rows: Record<string, unknown>[]) => string {
  const src = readRepoFile("./playground.ts");
  const start = src.indexOf("function csvCell(");
  const end = src.indexOf("\nasync function paintSvg(");
  assert.ok(start >= 0 && end > start, "could not locate csvCell/toCsv in playground.ts");
  const js = src
    .slice(start, end)
    .replace("function csvCell(value: unknown): string", "function csvCell(value)")
    .replace("function toCsv(rows: Record<string, unknown>[]): string", "function toCsv(rows)");
  return new Function(`${js}\nreturn toCsv;`)() as (rows: Record<string, unknown>[]) => string;
}

test("isAllowedRechartsComponent allowlists safe own exports and blocks dangerous/inherited ones", () => {
  const Fake = () => null;
  const proto = { LineChart: Fake };
  const lib = Object.create(proto) as Record<string, unknown>;
  lib.ComposedChart = Fake;
  lib.Bar = Fake;
  lib.Surface = Fake;
  lib.Layer = Fake;
  lib.Text = Fake;
  lib.Label = Fake;

  assert.equal(ALLOWED_RECHARTS_COMPONENTS.has("ComposedChart"), true);
  assert.equal(isAllowedRechartsComponent("ComposedChart", lib), true);
  assert.equal(isAllowedRechartsComponent("Bar", lib), true);

  for (const blocked of ["Surface", "Layer", "Text", "Label", "constructor", "toString", "__proto__"]) {
    assert.equal(isAllowedRechartsComponent(blocked, lib), false, `${blocked} must be blocked`);
  }
  // Present only on prototype chain, not own property:
  assert.equal(isAllowedRechartsComponent("LineChart", lib), false);
});

test("sanitizeRechartsProps recursively strips dangerous, event, proto, and non-own keys", () => {
  const inherited = Object.create({ leaked: "nope", dataKey: "inheritedKey" }) as Record<string, unknown>;
  inherited.name = "Revenue";
  inherited.onClick = () => "boom";
  inherited.dangerouslySetInnerHTML = { __html: "<img src=x onerror=alert(1)>" };

  const nested = Object.create({ inheritedNested: true }) as Record<string, unknown>;
  nested.fill = "#3b6fd8";
  nested.href = "javascript:alert(1)";
  nested.xlinkHref = "javascript:alert(1)";
  nested.style = { color: "red" };
  nested.ref = "r";
  nested.onclick = "alert(1)";
  nested.onMouseEnter = "alert(1)";
  nested.dangerouslySetInnerHTML = { __html: "<svg onload=alert(1)>" };

  const input: Record<string, unknown> = {
    dataKey: "value",
    label: nested,
    nestedProp: inherited,
    dangerouslySetInnerHTML: { __html: "<script>alert(1)</script>" },
    ref: { current: null },
    style: { backgroundImage: "url(https://evil.example)" },
    href: "javascript:alert(1)",
    xlinkHref: "javascript:alert(1)",
    "xlink:href": "javascript:alert(1)",
    onClick: "alert(1)",
    onError: () => {},
    onmouseover: "x",
    dropped: { __dropped: true },
    data: [
      { month: "Jan", value: 10, onLoad: "bad", dangerouslySetInnerHTML: { __html: "x" } },
      { month: "Feb", value: 20 },
    ],
  };
  Object.defineProperty(input, "__proto__", { value: { pollutedRecharts: true }, enumerable: true });
  Object.defineProperty(input, "constructor", { value: { prototype: { pollutedRecharts2: true } }, enumerable: true });
  Object.defineProperty(input, "prototype", { value: { pollutedRecharts3: true }, enumerable: true });

  const clean = sanitizeRechartsProps(input);
  assert.deepEqual(clean, {
    dataKey: "value",
    label: { fill: "#3b6fd8" },
    nestedProp: { name: "Revenue" },
    data: [
      { month: "Jan", value: 10 },
      { month: "Feb", value: 20 },
    ],
  });
  assert.equal("pollutedRecharts" in ({} as Record<string, unknown>), false);
  assert.equal("pollutedRecharts2" in ({} as Record<string, unknown>), false);
  assert.equal("pollutedRecharts3" in ({} as Record<string, unknown>), false);
});

test("sanitizeEchartsOption strips unsafe keys recursively and forces richText tooltips", () => {
  const seriesTip = { renderMode: "html", formatter: "<img src=x onerror=alert(1)>", extraCssText: "position:fixed", trigger: "item" };
  const input: Record<string, unknown> = {
    title: { text: "Sales", link: "javascript:alert(1)", sublink: "https://evil.example", target: "self" },
    tooltip: { trigger: "axis", renderMode: "html", formatter: "<b>{b}</b>", extraCssText: "color:red" },
    xAxis: { type: "category", axisLabel: { formatter: "{value}%" } },
    series: [
      {
        name: "A",
        type: "line",
        data: [1, null, 3],
        tooltip: seriesTip,
        label: { formatter: "{c}" },
      },
    ],
  };
  Object.defineProperty(input, "__proto__", { value: { pollutedEcharts: true }, enumerable: true });
  Object.defineProperty(input, "constructor", { value: { bad: 1 }, enumerable: true });
  Object.defineProperty(input, "prototype", { value: { bad: 2 }, enumerable: true });

  const clean = sanitizeEchartsOption(input);
  assert.deepEqual(clean, {
    title: { text: "Sales" },
    tooltip: { trigger: "axis", renderMode: "richText" },
    xAxis: { type: "category", axisLabel: {} },
    series: [
      {
        name: "A",
        type: "line",
        data: [1, null, 3],
        tooltip: { renderMode: "richText", trigger: "item" },
        label: {},
      },
    ],
  });
  assert.equal("pollutedEcharts" in ({} as Record<string, unknown>), false);

  const arrayTooltip = sanitizeEchartsOption({ tooltip: [{ renderMode: "html", formatter: "x" }, { trigger: "item" }] });
  assert.deepEqual(arrayTooltip, {
    tooltip: [{ renderMode: "richText" }, { trigger: "item", renderMode: "richText" }],
  });
});

test("decodeCodeHash handles valid and malformed encodings safely", () => {
  assert.equal(decodeCodeHash(""), "");
  assert.equal(decodeCodeHash("#other=1"), "");
  assert.equal(decodeCodeHash("#code=%3CLineChart%20%2F%3E"), "<LineChart />");
  assert.equal(decodeCodeHash("#code=%E0%A4%A"), "");
});

test("convert-demo only persists to sessionStorage on explicit edits, not hash load", () => {
  const src = readRepoFile("./convert-demo.ts");
  assert.match(src, /const draw = \(persist = false\)/);
  assert.match(src, /if \(persist\) sessionStorage\.setItem\(STORE, text\);/);
  assert.match(src, /\bdraw\(false\);/);
  assert.equal((src.match(/\bdraw\(true\)/g) ?? []).length, 3);
});

test("remixCloud requires http or https protocol", () => {
  const fallback = "https://cloud.chartkit.dev";
  assert.equal(remixCloud("http://localhost:8787", fallback, "localhost"), "http://localhost:8787");
  assert.equal(remixCloud("https://cloud.chartkit.dev", fallback, "chartkit.dev"), "https://cloud.chartkit.dev");
  assert.equal(remixCloud("ws://localhost:8787", fallback, "localhost"), fallback);
  assert.equal(remixCloud("ftp://127.0.0.1:8787", fallback, "127.0.0.1"), fallback);
  assert.equal(remixCloud("javascript://localhost/%0aalert(1)", fallback, "localhost"), fallback);
  assert.equal(remixCloud("file:///etc/passwd", fallback, "localhost"), fallback);
});

test("safeCloudUrl enforces http/https and matching cloud origin", () => {
  assert.equal(safeCloudUrl("https://cloud.chartkit.dev/r/abc123", "https://cloud.chartkit.dev"), "https://cloud.chartkit.dev/r/abc123");
  assert.equal(safeCloudUrl("http://127.0.0.1:8787/r/abc123", "http://127.0.0.1:8787"), "http://127.0.0.1:8787/r/abc123");
  assert.equal(safeCloudUrl("javascript:alert(1)", "https://cloud.chartkit.dev"), null);
  assert.equal(safeCloudUrl("data:text/html,<script>alert(1)</script>", "https://cloud.chartkit.dev"), null);
  assert.equal(safeCloudUrl("https://evil.example/r/abc123", "https://cloud.chartkit.dev"), null);
  assert.equal(safeCloudUrl("http://cloud.chartkit.dev/r/abc123", "https://cloud.chartkit.dev"), null);
  assert.equal(safeCloudUrl("not-a-url", "https://cloud.chartkit.dev"), null);
});

test("playground toCsv quotes RFC 4180 cells and neutralizes formulas without corrupting negative numbers", () => {
  const toCsv = loadPlaygroundToCsv();
  const csv = toCsv([
    {
      "=head": "=SUM(A1:A2)",
      "a,b": 'say "hi"',
      negNum: -10,
      negFloat: -3.14,
      negStr: "-10",
      plus: "+1+2",
      minusExpr: "-1+2",
      at: "@SUM(1)",
      tab: "\tcmd",
      cr: "\rcmd",
      nl: "line1\nline2",
    },
  ]);
  assert.equal(
    csv,
    [
      "'=head,\"a,b\",negNum,negFloat,negStr,plus,minusExpr,at,tab,cr,nl",
      "'=SUM(A1:A2),\"say \"\"hi\"\"\",-10,-3.14,-10,'+1+2,'-1+2,'@SUM(1),'\tcmd,\"'\rcmd\",\"line1\nline2\"",
    ].join("\n"),
  );
});

test("_headers defines the global security headers and CSP", () => {
  const headers = readRepoFile("../../public/_headers");
  assert.match(headers, /^\/\*\r?\n/m);
  for (const line of [
    "X-Content-Type-Options: nosniff",
    "Referrer-Policy: strict-origin-when-cross-origin",
    "X-Frame-Options: DENY",
    "Permissions-Policy: camera=(), microphone=(), geolocation=()",
    "Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://cloud.chartkit.dev; font-src 'self' data:; connect-src 'self' https://cloud.chartkit.dev https://api.github.com; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
  ]) {
    assert.ok(headers.includes(line), `missing header: ${line}`);
  }
});

test("low-severity web hardening fixes are in place", () => {
  const raceBuilder = readRepoFile("./race-builder.ts");
  assert.match(raceBuilder, /safeCloudUrl\(result\.url,\s*cloud\)/);

  const homeHero = readRepoFile("./home-hero.ts");
  assert.doesNotMatch(homeHero, /host\.innerHTML\s*=\s*`<p class="hh-miss">/);
  assert.match(homeHero, /note\.textContent\s*=\s*message;/);

  const liveSpec = readRepoFile("./live-spec.ts");
  assert.match(liveSpec, /docs\.href\s*=\s*`\/docs\/charts\/\$\{encodeURIComponent\(type\)\}`;/);

  const featureMd = readRepoFile("../pages/features/[id].md.ts");
  assert.match(featureMd, /id\.includes\("\.\."\)/);
});
