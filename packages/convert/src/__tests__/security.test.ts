import { describe, expect, it } from "vitest";
import { convert, fromChartJs, fromECharts, fromRecharts } from "../index";
import { parseJsx, parseLiteral } from "../literal";
import { colorOf, isSafeColor } from "../model";

describe("HIGH #10: converter literal parser hardening", () => {
  it("terminates cleanly on unexpected tokens without hanging or OOM", () => {
    const hostile = ["{!}", "[!]", "{a: !}", "[1, !, @, #]", "{:::}", "{123: 1, !: 2}", "[,,,!,,,]"];
    for (const input of hostile) {
      const parsed = parseLiteral(input);
      expect(parsed.warnings.length).toBeGreaterThan(0);
      expect(parsed.warnings.length).toBeLessThanOrEqual(64);
    }

    const converted = convert("[!]");
    expect(converted.spec).toBeNull();
    expect(converted.warnings.length).toBeLessThanOrEqual(64);
  });

  it("caps warnings on large malformed inputs", () => {
    const manyBad = `[${"!,".repeat(500)}]`;
    const parsed = parseLiteral(manyBad);
    expect(parsed.warnings.length).toBeLessThanOrEqual(64);
  });

  it("enforces max recursion depth (<= 32) on deeply nested literals and JSX", () => {
    const deepArr = "[".repeat(80) + "1" + "]".repeat(80);
    const resArr = parseLiteral(deepArr);
    expect(resArr.warnings.some((w) => /depth/i.test(w.message))).toBe(true);

    const deepObj = "{a:".repeat(80) + "1" + "}".repeat(80);
    const resObj = parseLiteral(deepObj);
    expect(resObj.warnings.some((w) => /depth/i.test(w.message))).toBe(true);

    const deepJsx = "<A>".repeat(80) + "</A>".repeat(80);
    const resJsx = parseJsx(deepJsx);
    expect(resJsx.warnings.some((w) => /depth/i.test(w.message))).toBe(true);
  });

  it("blocks __proto__, constructor, and prototype keys and guards binding lookups", () => {
    const parsed = parseLiteral(`{ "__proto__": { polluted: true }, constructor: 1, prototype: 2, ok: 3 }`);
    const obj = parsed.value as Record<string, unknown>;
    expect(Object.getPrototypeOf(obj)).toBeNull();
    expect(obj.ok).toBe(3);
    expect(obj.constructor).toBeUndefined();
    expect(obj.prototype).toBeUndefined();
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();

    const jsx = parseJsx(`
      const __proto__ = { polluted: true };
      const data = [{ x: 'A', y: 1 }];
      <LineChart data={toString} __proto__="bad" constructor="bad">
        <Line dataKey="y" />
      </LineChart>
    `);
    expect(Object.getPrototypeOf(jsx.bindings)).toBeNull();
    expect(jsx.root && Object.getPrototypeOf(jsx.root.props)).toBeNull();
    expect(jsx.root?.props.constructor).toBeUndefined();
    // toString must NOT resolve to Object.prototype.toString
    expect(jsx.root?.props.data).toEqual({ __dropped: true, reason: "binding" });
  });
});

describe("HIGH #10: converter color validation", () => {
  it("accepts safe CSS colors and ChartKit tokens and rejects injection payloads", () => {
    for (const ok of ["#3366cc", "#fff", "rgb(10, 20, 30)", "rgba(10, 20, 30, 0.5)", "hsl(120, 50%, 50%)", "oklch(0.7 0.1 180)", "var(--ck-accent)", "steelblue", "series-1", "accent"]) {
      expect(isSafeColor(ok)).toBe(true);
    }
    for (const bad of [
      'url(https://evil.example/x)',
      '#fff" onload="alert(1)',
      "red; background: url(x)",
      "expression(alert(1))",
      "#fff\ncolor:red",
      "<script>alert(1)</script>",
    ]) {
      expect(isSafeColor(bad)).toBe(false);
    }
  });

  it("drops unsafe colors in colorOf, Chart.js pie/bar, Recharts, and ECharts", () => {
    const warnings: { code: string; severity: "warning"; message: string; path: string }[] = [];
    expect(colorOf('url(https://evil.example/track)', warnings, "/c")).toBeUndefined();
    expect(warnings.some((w) => w.code === "CK8102")).toBe(true);

    const pie = fromChartJs({
      type: "pie",
      data: {
        labels: ["A", "B"],
        datasets: [{ data: [10, 20], backgroundColor: ["#3366cc", '"><img src=x onerror=alert(1)>'] }],
      },
    });
    expect(JSON.stringify(pie.spec)).not.toContain("onerror");
    expect(pie.warnings.some((w) => w.code === "CK8102")).toBe(true);

    const bar = fromChartJs({
      type: "bar",
      data: {
        labels: ["A"],
        datasets: [{ label: "S", data: [1], backgroundColor: "url(https://evil.example)" }],
      },
    });
    expect(JSON.stringify(bar.spec)).not.toContain("evil.example");

    const recharts = fromRecharts(`<BarChart data={[{ m: 'A', v: 1 }]}><Bar dataKey="v" fill="url(https://evil.example)" /></BarChart>`);
    expect(JSON.stringify(recharts.spec)).not.toContain("evil.example");

    const echarts = fromECharts({
      xAxis: { type: "category", data: ["A"] },
      yAxis: {},
      series: [{ type: "bar", data: [1], itemStyle: { color: 'red" onload="alert(1)' } }],
    });
    expect(JSON.stringify(echarts.spec)).not.toContain("onload");
  });
});
