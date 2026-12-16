// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { render } from "../all";
import { render as renderExtra } from "../extra";
import { attach, buildHoverIndex, lookupIndex, patchSvg, writeTooltip, type ClickDetail, type InteractSpec, type Selection } from "../interact";
import { softDark, softLight } from "../themes/soft-colors";
import { validate } from "../validate";

const alt = "Sample series used to exercise client interaction.";
const firstSoftSeries = `light-dark(${softLight[0]}, ${softDark[0]})`;

function lineSpec(extra: Record<string, unknown> = {}): InteractSpec {
  return {
    version: "1",
    type: "line",
    data: [
      { month: "Jan", revenue: 10, cost: 100 },
      { month: "Feb", revenue: 12, cost: 110 },
      { month: "Mar", revenue: 9, cost: 90 },
      { month: "Apr", revenue: 14, cost: 80 },
    ],
    encoding: { x: "month", y: ["revenue", "cost"] },
    a11y: { alt },
    ...extra,
  };
}

function hostOf(spec: InteractSpec = lineSpec()): HTMLDivElement {
  const host = document.createElement("div");
  document.body.append(host);
  patchSvg(host, render(spec));
  return host;
}

describe("patchSvg", () => {
  it("updates path d on the same svg element", () => {
    const spec = lineSpec();
    const host = hostOf(spec);
    const svg = host.querySelector("svg");
    const before = svg?.querySelector("path")?.getAttribute("d");
    const next = lineSpec();
    (next.data as { revenue: number }[])[3].revenue = 40;
    patchSvg(host, render(next));
    expect(host.querySelector("svg")).toBe(svg);
    expect(svg?.querySelector("path")?.getAttribute("d")).not.toBe(before);
  });

  it("falls back to innerHTML and skips an identical string", () => {
    let html = "";
    let writes = 0;
    const el = {
      get innerHTML() {
        return html;
      },
      set innerHTML(value: string) {
        writes += 1;
        html = value;
      },
    };
    patchSvg(el, "<svg></svg>");
    patchSvg(el, "<svg></svg>");
    expect(writes).toBe(1);
    patchSvg(el, "<svg id=\"b\"></svg>");
    expect(writes).toBe(2);
    expect(html).toContain("id=\"b\"");
  });

  it("matches a fresh render for data, alt, bars, and a structure change", () => {
    const column = (n: number, shape: "jitter" | "gaps", seed: number) => {
      const xs = new Float64Array(n);
      const ys = new Float64Array(n);
      let t = 1.7e12;
      let u = seed >>> 0;
      for (let i = 0; i < n; i++) {
        u = (Math.imul(u, 1664525) + 1013904223) >>> 0;
        const unit = u / 4294967296;
        xs[i] = shape === "jitter" ? i + unit * 0.9 : t;
        ys[i] = unit * 100 + Math.sin(i / 50) * 20;
        t += i % 50 === 0 ? 8000 : 1000;
      }
      return {
        version: "1",
        type: "line",
        data: { columns: { x: xs, y: ys } },
        encoding: { x: "x", y: "y" },
        mark: { curve: "linear", points: "none" },
        size: { width: 640, height: 360 },
        locale: "en-US",
        a11y: { alt },
      };
    };
    const bar = {
      version: "1",
      type: "bar",
      data: [
        { month: "Jan", revenue: 10 },
        { month: "Feb", revenue: 12 },
        { month: "Mar", revenue: 9 },
      ],
      encoding: { x: "month", y: "revenue" },
      a11y: { alt },
    };
    const pairs: { before: InteractSpec; after: InteractSpec; samePath: boolean; dChanges?: boolean }[] = [
      {
        before: lineSpec(),
        after: lineSpec({ data: [{ month: "Jan", revenue: 11, cost: 100 }, { month: "Feb", revenue: 8, cost: 90 }, { month: "Mar", revenue: 15, cost: 70 }, { month: "Apr", revenue: 40, cost: 60 }] }),
        samePath: false,
      },
      { before: lineSpec(), after: lineSpec({ a11y: { alt: "Revenue and cost, revised." } }), samePath: false },
      { before: column(3000, "jitter", 1), after: column(3000, "jitter", 3), samePath: true, dChanges: true },
      { before: column(3000, "gaps", 1), after: column(3000, "gaps", 3), samePath: true, dChanges: true },
      {
        before: bar,
        after: { ...bar, data: [{ month: "Jan", revenue: 4 }, { month: "Feb", revenue: 18 }, { month: "Mar", revenue: 7 }] },
        samePath: false,
      },
      {
        before: lineSpec(),
        after: { ...bar, type: "combo", encoding: { x: "month", y: [{ field: "revenue", type: "bar" }] } },
        samePath: false,
      },
    ];

    for (const { before, after, samePath, dChanges } of pairs) {
      const host = document.createElement("div");
      patchSvg(host, render(before));
      const svg = host.querySelector("svg");
      const path = host.querySelector("path");
      const beforeD = path?.getAttribute("d");
      patchSvg(host, render(after));
      const fresh = document.createElement("div");
      fresh.innerHTML = render(after);
      expect(host.querySelector("svg")).toBe(svg);
      expect(host.innerHTML).toBe(fresh.innerHTML);
      if (samePath) expect(host.querySelector("path")).toBe(path);
      if (dChanges) expect(path?.getAttribute("d")).not.toBe(beforeD);
    }
  });

  it("fills an empty label and clears one that becomes empty", () => {
    const host = document.createElement("div");
    const before = `<svg xmlns="http://www.w3.org/2000/svg"><text x="1"></text><text x="2">old</text></svg>`;
    const after = `<svg xmlns="http://www.w3.org/2000/svg"><text x="1">Jan</text><text x="2"></text></svg>`;
    patchSvg(host, before);
    const text = host.querySelector("text");
    patchSvg(host, after);
    const fresh = document.createElement("div");
    fresh.innerHTML = after;
    expect(host.querySelector("text")).toBe(text);
    expect(text?.textContent).toBe("Jan");
    expect(host.innerHTML).toBe(fresh.innerHTML);
  });

  it("replaces the svg once when the tick count changes", () => {
    const host = document.createElement("div");
    let writes = 0;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    host.append(svg);
    const real = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML");
    Object.defineProperty(svg, "innerHTML", {
      set(value: string) {
        writes += 1;
        real?.set?.call(svg, value);
      },
      get() {
        return real?.get?.call(svg);
      },
    });
    const open = `<svg xmlns="http://www.w3.org/2000/svg"><path d="M 0 0 L 1 1"/>`;
    patchSvg(host, `${open}<text x="1">a</text></svg>`);
    writes = 0;
    const after = `${open}<text x="1">a</text><text x="2">b</text></svg>`;
    patchSvg(host, after);
    const fresh = document.createElement("div");
    fresh.innerHTML = after;
    expect(writes).toBe(1);
    expect(svg.innerHTML).toBe(fresh.querySelector("svg")!.innerHTML);
  });
});

describe("hover index", () => {
  it("resolves a category axis in constant time and a numeric axis by binary search", () => {
    const uniform = buildHoverIndex(100_000, 40, 560, null);
    expect(lookupIndex(uniform, 40 + (560 / 100_000) * (50_000 + 0.5))).toBe(50_000);
    const started = performance.now();
    for (let i = 0; i < 1000; i++) lookupIndex(uniform, 40 + (i % 560));
    expect(performance.now() - started).toBeLessThan(16);

    const values = new Float64Array(100_000);
    for (let i = 0; i < values.length; i++) values[i] = i;
    const numeric = buildHoverIndex(100_000, 0, 1000, values);
    const pixel = (50_000 / 99_999) * 1000;
    expect(lookupIndex(numeric, pixel)).toBe(50_000);
    const numericStarted = performance.now();
    for (let i = 0; i < 1000; i++) lookupIndex(numeric, (i / 1000) * 1000);
    expect(performance.now() - numericStarted).toBeLessThan(16);

    const messy = buildHoverIndex(3, 0, 30, [30, 10, 20]);
    expect(lookupIndex(messy, 0)).toBe(1);
    expect(lookupIndex(messy, 15)).toBe(2);
    expect(lookupIndex(messy, 30)).toBe(0);
  });
});

describe("attach", () => {
  it("keeps the static SVG free of tooltip markup", () => {
    const svg = render(lineSpec({ tooltip: true }));
    expect(svg).not.toContain("data-ck-tip");
    expect(svg).not.toContain("data-ck-interact");
  });

  it("builds the hover index in idle time and finishes it if the pointer arrives first", () => {
    const queued: IdleRequestCallback[] = [];
    const previous = globalThis.requestIdleCallback;
    const originalTimeout = globalThis.setTimeout;
    globalThis.requestIdleCallback = ((callback: IdleRequestCallback) => {
      queued.push(callback);
      return queued.length;
    }) as typeof requestIdleCallback;
    try {
      const spec = lineSpec();
      const host = hostOf(spec);
      const ctl = attach(host, spec, { render });
      expect(queued.length).toBe(1);
      const svg = host.querySelector("svg")!;
      const plot = svg.querySelector("clipPath rect")!;
      const x = Number(plot.getAttribute("x")) + Number(plot.getAttribute("width")) * 0.875;
      svg.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: 80, bubbles: true }));
      expect(host.querySelector("[data-ck-tip]")?.textContent).toContain("Apr");
      ctl.destroy();

      const warmed = hostOf(spec);
      const warmCtl = attach(warmed, spec, { render });
      const pending = queued.splice(0);
      expect(pending.length).toBeGreaterThan(0);
      for (const callback of pending) callback({ didTimeout: false, timeRemaining: () => 50 });
      const warmSvg = warmed.querySelector("svg")!;
      const warmPlot = warmSvg.querySelector("clipPath rect")!;
      const warmX = Number(warmPlot.getAttribute("x")) + Number(warmPlot.getAttribute("width")) * 0.875;
      warmSvg.dispatchEvent(new PointerEvent("pointermove", { clientX: warmX, clientY: 80, bubbles: true }));
      expect(warmed.querySelector("[data-ck-tip]")?.textContent).toContain("Apr");
      warmCtl.destroy();

      const later: Array<() => void> = [];
      globalThis.setTimeout = ((fn: TimerHandler) => {
        later.push(fn as () => void);
        return 0;
      }) as typeof setTimeout;
      globalThis.requestIdleCallback = undefined as unknown as typeof requestIdleCallback;
      const fallback = hostOf(spec);
      const fallbackCtl = attach(fallback, spec, { render });
      expect(later.length).toBe(1);
      later[0]();
      const fallbackSvg = fallback.querySelector("svg")!;
      const fallbackPlot = fallbackSvg.querySelector("clipPath rect")!;
      const fallbackX = Number(fallbackPlot.getAttribute("x")) + Number(fallbackPlot.getAttribute("width")) * 0.875;
      fallbackSvg.dispatchEvent(new PointerEvent("pointermove", { clientX: fallbackX, clientY: 80, bubbles: true }));
      expect(fallback.querySelector("[data-ck-tip]")?.textContent).toContain("Apr");
      fallbackCtl.destroy();
    } finally {
      globalThis.requestIdleCallback = previous;
      globalThis.setTimeout = originalTimeout;
    }
  });

  it("stays on the chart when the phase-3 tooltip sheet sets .ck-tip to fixed", async () => {
    const { attach: attachExtra } = await import("../extra-tip");
    const extraHost = document.createElement("div");
    extraHost.innerHTML = `<svg data-ck-type="funnel" viewBox="0 0 100 40"><rect data-ck-mark="stage" aria-label="Visit: 80 (start)" x="0" y="0" width="40" height="20"/></svg>`;
    document.body.append(extraHost);
    attachExtra(extraHost);
    const host = hostOf(lineSpec());
    host.style.position = "relative";
    const ctl = attach(host, lineSpec(), { render });
    const svg = host.querySelector("svg")!;
    const plot = svg.querySelector("clipPath rect")!;
    const x = Number(plot.getAttribute("x")) + Number(plot.getAttribute("width")) * 0.5;
    svg.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: 80, bubbles: true }));
    const tip = host.querySelector("[data-ck-tip]") as HTMLElement;
    const extra = document.querySelector("[data-ck-extra-tip]") as HTMLElement;
    expect(getComputedStyle(tip).position).toBe("absolute");
    expect(getComputedStyle(extra).position).toBe("fixed");
    ctl.destroy();
    extraHost.remove();
  });

  it("shows every series at the nearest x, with the format preset", () => {
    const spec = lineSpec({
      encoding: {
        x: "month",
        y: [
          { field: "revenue", format: "currency" },
          "cost",
        ],
      },
    });
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    const svg = host.querySelector("svg")!;
    const plot = svg.querySelector("clipPath rect")!;
    const x = Number(plot.getAttribute("x")) + Number(plot.getAttribute("width")) * 0.875;
    svg.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: 80, bubbles: true }));
    const tip = host.querySelector("[data-ck-tip]") as HTMLElement;
    expect(tip.hidden).toBe(false);
    expect(tip.querySelector(".ck-tip-head")?.textContent).toBe("Apr");
    expect(tip.querySelectorAll(".ck-row")).toHaveLength(2);
    const dots = svg.querySelectorAll("[data-ck-dot]");
    expect(dots).toHaveLength(2);
    expect(dots[0].getAttribute("stroke-width")).toBe("2");
    expect(dots[0].getAttribute("stroke")).toBe("var(--ck-surface,light-dark(#ffffff,#2c2c2e))");
    const css = document.getElementById("ck-interact-style")?.textContent;
    expect(css).toContain("var(--ck-tip-bg,var(--ck-surface,light-dark(#ffffff,#2c2c2e)))");
    expect(css).toContain("var(--ck-xhair,light-dark(#1d1d1f4a,#f5f5f768))");
    expect(css).toContain("prefers-reduced-motion:reduce");
    expect(tip.textContent).toContain("$14");
    expect(tip.textContent).toContain("80");
    expect(svg.querySelector("[data-ck-crosshair]")).toBeTruthy();
    ctl.destroy();
    expect(host.querySelector("[data-ck-tip]")).toBeNull();
    expect(host.hasAttribute("data-ck-interact")).toBe(false);
  });

  it("paints a renamed field with that series colour in every theme, and skips a swatch for other fields", () => {
    const themes = ["soft", "midnight", "refined", "editorial"] as const;
    for (const theme of themes) {
      const spec = lineSpec({
        theme,
        data: [
          { month: "Jan", revenue: 10, cost: 100, region: "NA" },
          { month: "Feb", revenue: 12, cost: 110, region: "EU" },
          { month: "Mar", revenue: 9, cost: 90, region: "NA" },
          { month: "Apr", revenue: 14, cost: 80, region: "EU" },
        ],
        tooltip: { fields: ["cost", { field: "revenue", title: "Sales", format: "currency" }, "region"] },
      });
      const host = hostOf(spec);
      const ctl = attach(host, spec, { render });
      const svg = host.querySelector("svg")!;
      const fillOf = (name: string) => {
        const text = Array.from(svg.querySelectorAll("text")).find((node) => node.textContent === name);
        const rect = text?.previousElementSibling;
        return rect?.getAttribute("fill") ?? "";
      };
      const revenue = fillOf("revenue");
      const cost = fillOf("cost");
      expect(revenue).not.toBe("");
      expect(cost).not.toBe(revenue);
      const plot = svg.querySelector("clipPath rect")!;
      const x = Number(plot.getAttribute("x")) + Number(plot.getAttribute("width")) * 0.5;
      svg.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: 80, bubbles: true }));
      const rows = Array.from(host.querySelectorAll(".ck-row"));
      const row = (label: string) => rows.find((node) => node.textContent?.includes(label));
      expect(row("Sales")?.querySelector("i")?.getAttribute("style")).toBe(`background:${revenue}`);
      expect(row("cost")?.querySelector("i")?.getAttribute("style")).toBe(`background:${cost}`);
      expect(row("Sales")?.textContent).toContain("$");
      expect(row("region")?.querySelector("i")?.getAttribute("style")).toBe("background:transparent");
      expect(revenue).not.toContain("transparent");
      expect(row("region")?.textContent).toMatch(/NA|EU/);
      if (theme === "midnight") expect(revenue).toContain("#22c55e");
      if (theme === "soft") expect(revenue).toContain(firstSoftSeries);
      if (theme === "refined") expect(revenue).toContain("#3b82f6");
      if (theme === "editorial") expect(revenue).toContain("#4f46e5");
      ctl.destroy();
      host.remove();
    }
  });

  it("paints each series with its legend colour, right-aligns the value, and drops a hidden series", () => {
    const spec = lineSpec({ legend: { interactive: true } });
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    const svg = host.querySelector("svg")!;
    const swatches = Array.from(svg.querySelectorAll("rect")).filter((node) => node.getAttribute("width") === "10");
    const plot = svg.querySelector("clipPath rect")!;
    const x = Number(plot.getAttribute("x")) + Number(plot.getAttribute("width")) * 0.875;
    svg.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: 80, bubbles: true }));
    const tip = host.querySelector("[data-ck-tip]") as HTMLElement;
    const paints = Array.from(tip.querySelectorAll(".ck-row i"), (node) => node.getAttribute("style"));
    expect(paints).toEqual(swatches.map((node) => `background:${node.getAttribute("fill")}`));
    const dots = svg.querySelectorAll("[data-ck-dot]");
    expect(dots.length).toBe(2);
    expect(dots[0].getAttribute("fill")).toBe(swatches[0].getAttribute("fill"));
    expect(dots[1].getAttribute("fill")).toBe(swatches[1].getAttribute("fill"));
    expect(dots[0].getAttribute("cy")).not.toBe(dots[1].getAttribute("cy"));
    const cost = Array.from(svg.querySelectorAll("text")).find((node) => node.textContent === "cost");
    cost?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    const costAgain = Array.from(svg.querySelectorAll("text")).find((node) => node.textContent === "cost");
    expect(costAgain?.getAttribute("opacity")).toBe("0.35");
    svg.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: 80, bubbles: true }));
    const next = host.querySelector("[data-ck-tip]") as HTMLElement;
    expect(next.textContent).toContain("revenue");
    expect(next.textContent).not.toContain("cost");
    expect(svg.querySelectorAll("[data-ck-dot]").length).toBe(1);
    svg.dispatchEvent(new PointerEvent("pointerleave", { bubbles: true }));
    expect(svg.querySelector("[data-ck-dot]")).toBeNull();
    ctl.destroy();
  });

  it("names one series after the chart and copies the mark colour", () => {
    const spec = {
      version: "1" as const,
      type: "line" as const,
      title: "Revenue",
      theme: "midnight" as const,
      legend: false,
      data: [
        { month: "Jan", value: 120000 },
        { month: "Jun", value: 149000 },
      ],
      encoding: { x: "month", y: { field: "value", format: { style: "compact", prefix: "$", decimals: 0 } } },
      a11y: { alt },
    };
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    const svg = host.querySelector("svg")!;
    const stroke = svg.querySelector("path[fill='none']:not([filter])")?.getAttribute("stroke");
    const plot = svg.querySelector("clipPath rect")!;
    const x = Number(plot.getAttribute("x")) + Number(plot.getAttribute("width")) * 0.8;
    svg.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: 40, bubbles: true }));
    const tip = host.querySelector("[data-ck-tip]") as HTMLElement;
    expect(tip.textContent).toContain("Revenue");
    expect(tip.textContent).not.toMatch(/\bvalue\b/);
    expect(tip.textContent).toContain("$149K");
    expect(stroke).toBeTruthy();
    expect(tip.innerHTML).toContain(String(stroke));
    expect(String(stroke)).toContain("#22c55e");
    ctl.destroy();
  });

  it("flips the tooltip left of a crosshair on the right half of the plot", () => {
    const spec = lineSpec({ legend: false });
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    const svg = host.querySelector("svg")!;
    const laid = { x: 0, y: 0, left: 0, top: 0, width: 720, height: 280, right: 720, bottom: 280, toJSON() { return {}; } } as DOMRect;
    host.getBoundingClientRect = () => laid;
    svg.getBoundingClientRect = () => laid;
    const plot = svg.querySelector("clipPath rect")!;
    const x = Number(plot.getAttribute("x")) + Number(plot.getAttribute("width")) * 0.72;
    svg.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: 80, bubbles: true }));
    const tip = host.querySelector("[data-ck-tip]") as HTMLElement;
    expect(parseFloat(tip.style.left)).toBeLessThan(x);
    ctl.destroy();
  });

  it("anchors a bar tooltip on the hovered bar and highlights it", () => {
    const spec: InteractSpec = {
      version: "1",
      type: "bar",
      theme: "midnight",
      title: "Sales by region",
      data: [
        { region: "North", revenue: 186000 },
        { region: "West", revenue: 164000 },
        { region: "South", revenue: 142000 },
        { region: "East", revenue: 128000 },
      ],
      encoding: { x: "region", y: { field: "revenue", title: "Revenue", format: { style: "compact", prefix: "$", decimals: 0 }, color: "series-2" } },
      legend: false,
      size: { width: 640, height: 280 },
      a11y: { alt },
    };
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    const svg = host.querySelector("svg")!;
    const laid = { x: 0, y: 0, left: 0, top: 0, width: 640, height: 280, right: 640, bottom: 280, toJSON() { return {}; } } as DOMRect;
    host.getBoundingClientRect = () => laid;
    svg.getBoundingClientRect = () => laid;
    const bars = [...svg.querySelectorAll("rect")].filter((node) => (node.getAttribute("fill") || "").includes("series"));
    const north = bars[0]!;
    const east = bars[bars.length - 1]!;
    const nx = Number(north.getAttribute("x")) + Number(north.getAttribute("width")) / 2;
    const ny = Number(north.getAttribute("y")) + 8;
    svg.dispatchEvent(new PointerEvent("pointermove", { clientX: nx, clientY: ny, bubbles: true }));
    const tip = host.querySelector("[data-ck-tip]") as HTMLElement;
    const left = parseFloat(tip.style.left);
    const width = tip.offsetWidth || 160;
    const tipMid = left + width / 2;
    const ex = Number(east.getAttribute("x")) + Number(east.getAttribute("width")) / 2;
    expect(tip.textContent).toContain("North");
    expect(tip.textContent).toContain("Revenue");
    expect(Math.abs(tipMid - nx)).toBeLessThan(Math.abs(tipMid - ex));
    expect(svg.querySelector("[data-ck-crosshair]")).toBeNull();
    expect(svg.querySelector("[data-ck-dot]")).toBeNull();
    expect(north.classList.contains("ck-bar-on")).toBe(true);
    expect(svg.querySelectorAll(".ck-bar-on").length).toBe(1);
    expect(east.getAttribute("data-ck-bar-dim")).toBe("");
    ctl.destroy();
  });

  it("eases the tooltip between line and bar anchors and snaps on the way in", () => {
    const laid = (width: number, height: number) =>
      ({ x: 0, y: 0, left: 0, top: 0, width, height, right: width, bottom: height, toJSON() { return {}; } }) as DOMRect;
    const move = (svg: Element, x: number, y: number) => {
      svg.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: y, bubbles: true }));
    };

    const line = lineSpec({ legend: false });
    const lineHost = hostOf(line);
    const lineCtl = attach(lineHost, line, { render });
    const sheet = document.getElementById("ck-interact-style")?.textContent ?? "";
    expect(sheet).toContain("[data-ck-tip]{transition:left 160ms ease-out,top 160ms ease-out}");
    expect(sheet).toContain("@media (prefers-reduced-motion:reduce){[data-ck-tip],.ck-bar-on,[data-ck-bar-dim]{transition:none}}");
    const lineSvg = lineHost.querySelector("svg")!;
    const lineBox = laid(720, 280);
    lineHost.getBoundingClientRect = () => lineBox;
    lineSvg.getBoundingClientRect = () => lineBox;
    const plot = lineSvg.querySelector("clipPath rect")!;
    const at = (fraction: number) => Number(plot.getAttribute("x")) + Number(plot.getAttribute("width")) * fraction;
    move(lineSvg, at(0.1), 80);
    const lineTip = lineHost.querySelector("[data-ck-tip]") as HTMLElement;
    const firstLeft = lineTip.style.left;
    expect(lineTip.hidden).toBe(false);
    expect(lineTip.textContent).toContain("Jan");
    expect(lineTip.getAttribute("data-ck-tip-motion")).toBe("snap");
    expect(lineTip.style.transition).toBe("");
    expect(Number.isFinite(Number.parseFloat(firstLeft))).toBe(true);
    move(lineSvg, at(0.875), 80);
    expect(lineTip.style.left).not.toBe(firstLeft);
    expect(lineTip.textContent).toContain("Apr");
    expect(lineTip.getAttribute("data-ck-tip-motion")).toBe("ease");
    expect(lineTip.style.transition).toBe("");
    const settled = lineTip.style.left;
    const settledTop = lineTip.style.top;
    move(lineSvg, at(0.9), 96);
    expect(lineTip.style.left).toBe(settled);
    expect(lineTip.style.top).toBe(settledTop);
    expect(lineTip.textContent).toContain("Apr");
    expect(lineTip.getAttribute("data-ck-tip-motion")).toBe("ease");
    lineSvg.dispatchEvent(new PointerEvent("pointerleave", { bubbles: true }));
    expect(lineTip.hidden).toBe(true);
    expect(lineTip.style.transition).toBe("none");
    move(lineSvg, at(0.1), 80);
    expect(lineTip.hidden).toBe(false);
    expect(lineTip.getAttribute("data-ck-tip-motion")).toBe("snap");
    expect(lineTip.textContent).toContain("Jan");
    lineCtl.destroy();

    const bar: InteractSpec = {
      version: "1",
      type: "bar",
      data: [
        { region: "North", revenue: 186000 },
        { region: "West", revenue: 164000 },
        { region: "South", revenue: 142000 },
        { region: "East", revenue: 128000 },
      ],
      encoding: { x: "region", y: "revenue" },
      legend: false,
      size: { width: 640, height: 280 },
      a11y: { alt },
    };
    const barHost = hostOf(bar);
    const barCtl = attach(barHost, bar, { render });
    const barSvg = barHost.querySelector("svg")!;
    const barBox = laid(640, 280);
    barHost.getBoundingClientRect = () => barBox;
    barSvg.getBoundingClientRect = () => barBox;
    const bars = Array.from(barSvg.querySelectorAll("rect")).filter((node) => (node.getAttribute("fill") || "").includes("series"));
    const north = bars[0]!;
    const east = bars[bars.length - 1]!;
    const nx = Number(north.getAttribute("x")) + Number(north.getAttribute("width")) / 2;
    const ny = Number(north.getAttribute("y")) + 8;
    const ex = Number(east.getAttribute("x")) + Number(east.getAttribute("width")) / 2;
    move(barSvg, nx, ny);
    const barTip = barHost.querySelector("[data-ck-tip]") as HTMLElement;
    const northLeft = barTip.style.left;
    expect(barTip.textContent).toContain("North");
    expect(barTip.getAttribute("data-ck-tip-motion")).toBe("snap");
    move(barSvg, ex, ny);
    expect(barTip.style.left).not.toBe(northLeft);
    expect(barTip.textContent).toContain("East");
    expect(barTip.getAttribute("data-ck-tip-motion")).toBe("ease");
    const eastLeft = barTip.style.left;
    move(barSvg, ex, ny + 6);
    expect(barTip.style.left).toBe(eastLeft);
    expect(barTip.getAttribute("data-ck-tip-motion")).toBe("ease");
    barCtl.destroy();
  });

  it("keeps the tooltip still when reduced motion is on", () => {
    const previous = window.matchMedia;
    window.matchMedia = ((query: string) => ({
      matches: query.includes("reduce"),
      media: query,
      addEventListener() {},
      removeEventListener() {},
      addListener() {},
      removeListener() {},
      dispatchEvent() {
        return false;
      },
      onchange: null,
    })) as typeof window.matchMedia;
    try {
      const spec = lineSpec({ legend: false });
      const host = hostOf(spec);
      const ctl = attach(host, spec, { render });
      const svg = host.querySelector("svg")!;
      const plot = svg.querySelector("clipPath rect")!;
      const at = (fraction: number) => Number(plot.getAttribute("x")) + Number(plot.getAttribute("width")) * fraction;
      svg.dispatchEvent(new PointerEvent("pointermove", { clientX: at(0.1), clientY: 80, bubbles: true }));
      const tip = host.querySelector("[data-ck-tip]") as HTMLElement;
      expect(tip.getAttribute("data-ck-tip-motion")).toBe("snap");
      expect(tip.style.transition).toBe("none");
      svg.dispatchEvent(new PointerEvent("pointermove", { clientX: at(0.875), clientY: 80, bubbles: true }));
      expect(tip.textContent).toContain("Apr");
      expect(tip.getAttribute("data-ck-tip-motion")).toBe("snap");
      expect(tip.style.transition).toBe("none");
      ctl.destroy();
    } finally {
      window.matchMedia = previous;
    }
  });

  it("eases the tooltip when the keyboard moves to another datum", async () => {
    const spec = lineSpec({ a11y: { alt, keyboard: true } });
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    await ctl.ready;
    const svg = host.querySelector("svg")!;
    // The first arrow lands on the first point. The second moves.
    svg.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true }));
    const tip = host.querySelector("[data-ck-tip]") as HTMLElement;
    expect(tip.hidden).toBe(false);
    expect(tip.textContent).toContain("Jan");
    expect(tip.getAttribute("data-ck-tip-motion")).toBe("snap");
    svg.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true }));
    expect(tip.textContent).toContain("Feb");
    expect(tip.getAttribute("data-ck-tip-motion")).toBe("ease");
    expect(tip.style.transition).not.toBe("none");
    ctl.destroy();
  });

  it("draws a bar crosshair only when the spec asks for one", () => {
    const spec: InteractSpec = {
      version: "1",
      type: "bar",
      data: [
        { region: "North", revenue: 4 },
        { region: "East", revenue: 2 },
      ],
      encoding: { x: "region", y: "revenue" },
      tooltip: { crosshair: true },
      legend: false,
      size: { width: 480, height: 220 },
      a11y: { alt },
    };
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    const svg = host.querySelector("svg")!;
    const laid = { x: 0, y: 0, left: 0, top: 0, width: 480, height: 220, right: 480, bottom: 220, toJSON() { return {}; } } as DOMRect;
    host.getBoundingClientRect = () => laid;
    svg.getBoundingClientRect = () => laid;
    const plot = svg.querySelector("clipPath rect")!;
    const x = Number(plot.getAttribute("x")) + 24;
    svg.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: 80, bubbles: true }));
    expect(svg.querySelector("[data-ck-crosshair]")).toBeTruthy();
    ctl.destroy();
  });

  it("starts a line after a leading gap instead of at zero", () => {
    const n = 3000;
    const x = new Float64Array(n);
    const y = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      x[i] = i;
      y[i] = i < 600 ? Number.NaN : Math.sin(i / 12) + 2;
    }
    const svg = render({
      version: "1",
      type: "line",
      data: { columns: { x, y }, sampling: "lttb" },
      encoding: { x: "x", y: "y" },
      mark: { curve: "linear", points: "none" },
      legend: false,
      size: { width: 720, height: 280 },
      a11y: { alt },
    });
    const d = svg.match(/<path d="([^"]+)" fill="none"/)?.[1] ?? "";
    const first = Number(/^M ([\d.]+)/.exec(d)?.[1] ?? 0);
    const left = Number(/<clipPath[^>]*>\s*<rect x="([\d.]+)"/.exec(svg)?.[1] ?? 0);
    expect(first).toBeGreaterThan(left + 40);
    expect(d).not.toContain("NaN");
  });

  it("puts the hover dot on the tooltip value, not the downsampled segment", () => {
    const n = 4000;
    const xs = new Float64Array(n);
    const ys = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      xs[i] = i;
      ys[i] = (i % 2 === 0 ? 2 : 8) + (i % 17) * 0.01;
    }
    const at = 2000;
    ys[at] = 5.5;
    const spec: InteractSpec = {
      version: "1",
      type: "line",
      data: { columns: { x: xs, y: ys } },
      encoding: { x: "x", y: "y" },
      mark: { points: "none", sampling: "auto" },
      size: { width: 640, height: 360 },
      locale: "en-US",
      a11y: { alt: "A long line with one point at 5.5." },
    };
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    const svg = host.querySelector("svg")!;
    const kept = new Set((svg.querySelector("path[data-ck-i]")?.getAttribute("data-ck-i") ?? "").split(" ").map(Number));
    expect(kept.size).toBeGreaterThan(10);
    expect(kept.has(at)).toBe(false);
    const clip = svg.querySelector("clipPath rect")!;
    const left = Number(clip.getAttribute("x"));
    const width = Number(clip.getAttribute("width"));
    const x = left + (at / (n - 1)) * width;
    svg.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: 40, bubbles: true }));
    const tip = host.querySelector("[data-ck-tip]") as HTMLElement;
    expect(tip.hidden).toBe(false);
    expect(tip.textContent).toContain("5.5");
    const dot = svg.querySelector("[data-ck-dot]");
    expect(dot).toBeTruthy();
    const ticks = Array.from(svg.querySelectorAll("text"))
      .filter((node) => node.getAttribute("text-anchor") === "end")
      .map((node) => ({ y: Number(node.getAttribute("y")) - 4, label: node.textContent ?? "" }))
      .filter((tick) => /^-?\d/.test(tick.label));
    expect(ticks.length).toBeGreaterThan(1);
    const parse = (label: string) => Number(label.replace(/,/g, ""));
    const a = ticks[0];
    const b = ticks[ticks.length - 1];
    const value = parse(a.label) + ((Number(dot?.getAttribute("cy")) - a.y) / (b.y - a.y)) * (parse(b.label) - parse(a.label));
    expect(Math.abs(value - 5.5)).toBeLessThan(0.75);
    ctl.destroy();
  });

  it("keeps the hover dot on the line when a bar series is drawn first", () => {
    const n = 2000;
    const xs = new Float64Array(n);
    const bars = new Float64Array(n);
    const ys = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      xs[i] = i;
      bars[i] = 100;
      ys[i] = i % 2 === 0 ? 2 : 8;
    }
    ys[1000] = 5.5;
    const spec: InteractSpec = {
      version: "1",
      type: "combo",
      data: { columns: { x: xs, orders: bars, rate: ys } },
      encoding: {
        x: "x",
        y: [
          { field: "orders", mark: "bar" },
          { field: "rate", mark: "line" },
        ],
      },
      mark: { points: "none", sampling: "auto" },
      size: { width: 640, height: 360 },
      locale: "en-US",
      a11y: { alt: "Bars and a downsampled line." },
    };
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    const svg = host.querySelector("svg")!;
    const path = svg.querySelector("path[stroke]:not([stroke='none'])")!;
    expect(path.getAttribute("data-ck-ys")?.endsWith(",1")).toBe(true);
    expect(path.getAttribute("data-ck-i")?.split(" ").includes("1000")).toBe(false);
    const clip = svg.querySelector("clipPath rect")!;
    const x = Number(clip.getAttribute("x")) + (1000 / (n - 1)) * Number(clip.getAttribute("width"));
    svg.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: 40, bubbles: true }));
    const dot = svg.querySelector("[data-ck-dot]");
    const ticks = Array.from(svg.querySelectorAll("text"))
      // The y ticks sit left of the plot. The last x label is end-anchored too, at the right edge.
      .filter((node) => node.getAttribute("text-anchor") === "end" && Number(node.getAttribute("x")) < Number(clip.getAttribute("x")))
      .map((node) => ({ y: Number(node.getAttribute("y")) - 4, label: node.textContent ?? "" }))
      .filter((tick) => /^-?\d/.test(tick.label));
    const parse = (label: string) => Number(label.replace(/,/g, ""));
    const a = ticks[0];
    const b = ticks[ticks.length - 1];
    const value = parse(a.label) + ((Number(dot?.getAttribute("cy")) - a.y) / (b.y - a.y)) * (parse(b.label) - parse(a.label));
    expect(Math.abs(value - 5.5)).toBeLessThan(0.75);
    ctl.destroy();
  });

  it("puts the y2 hover dot on the line, not the baseline", () => {
    const spec: InteractSpec = {
      version: "1",
      type: "combo",
      data: [
        { week: "W1", orders: 42, rate: 0.31 },
        { week: "W2", orders: 48, rate: 0.36 },
        { week: "W3", orders: 45, rate: 0.33 },
        { week: "W4", orders: 53, rate: 0.41 },
      ],
      encoding: {
        x: "week",
        y: [
          { field: "orders", mark: "bar" },
          { field: "rate", mark: "line", axis: "y2" },
        ],
      },
      axes: { y2: true },
      a11y: { alt: "Orders and the conversion rate for four weeks." },
    };
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    const svg = host.querySelector("svg")!;
    const marks = Array.from(svg.querySelectorAll("circle")).sort(
      (a, b) => Number(a.getAttribute("cx")) - Number(b.getAttribute("cx")),
    );
    expect(marks).toHaveLength(4);
    const mark = marks[1];
    const x = Number(mark.getAttribute("cx"));
    const y = Number(mark.getAttribute("cy"));
    const plot = svg.querySelector("clipPath rect")!;
    const baseline = Number(plot.getAttribute("y")) + Number(plot.getAttribute("height"));
    expect(baseline - y).toBeGreaterThan(24);
    svg.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: 40, bubbles: true }));
    const tip = host.querySelector("[data-ck-tip]") as HTMLElement;
    expect(tip.hidden).toBe(false);
    expect(tip.textContent).toContain("0.36");
    const dots = Array.from(svg.querySelectorAll("[data-ck-dot]"));
    const lineDot = dots.find((dot) => Math.abs(Number(dot.getAttribute("cy")) - y) < 1.25);
    expect(lineDot).toBeTruthy();
    expect(Math.abs(Number(lineDot?.getAttribute("cx")) - x)).toBeLessThan(1.25);
    expect(baseline - Number(lineDot?.getAttribute("cy"))).toBeGreaterThan(24);
    ctl.destroy();
  });

  it("stays quiet when tooltip is off", () => {
    const spec = lineSpec({ tooltip: false });
    const host = hostOf(spec);
    attach(host, spec, { render });
    host.querySelector("svg")!.dispatchEvent(new PointerEvent("pointermove", { clientX: 200, clientY: 80, bubbles: true }));
    expect(host.querySelector("[data-ck-tip]")).toBeNull();
  });

  it("emits point and series clicks, selects with a modifier, and clears", () => {
    const spec = lineSpec({ interaction: { select: "point" }, a11y: { alt, keyboard: true } });
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    const clicks: ClickDetail[] = [];
    const changes: Selection[] = [];
    host.addEventListener("pointclick", ((event: CustomEvent) => clicks.push(event.detail)) as EventListener);
    host.addEventListener("selectionchange", ((event: CustomEvent) => changes.push(event.detail)) as EventListener);
    const svg = host.querySelector("svg")!;
    const plot = svg.querySelector("clipPath rect")!;
    const left = Number(plot.getAttribute("x"));
    const width = Number(plot.getAttribute("width"));
    const at = (fraction: number) => left + width * fraction;
    svg.querySelector("path")!.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: at(0.1), clientY: 40 }));
    expect(clicks[0]).toMatchObject({ series: expect.any(String), index: 0 });
    expect(clicks[0].row).toMatchObject({ month: "Jan" });
    expect(clicks[0].value).toBe(clicks[0].y);
    expect(svg.querySelector("[data-ck-pick],.ck-pick")).toBeTruthy();
    expect(svg.querySelector("[data-ck-dim]")).toBeTruthy();
    svg.querySelectorAll("path")[1]!.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: at(0.9), clientY: 40, shiftKey: true }));
    expect(changes.at(-1)?.points.length).toBe(2);
    svg.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: 2, clientY: 2 }));
    expect(changes.at(-1)?.points).toEqual([]);
    expect(svg.querySelector("[data-ck-dim]")).toBeNull();
    svg.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    expect(clicks.at(-1)?.index).toBe(0);
    expect(svg.querySelector("[data-ck-pick],.ck-pick")).toBeTruthy();
    svg.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true }));
    svg.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(svg.querySelector("[data-ck-pick],[data-ck-dim]")).toBeNull();

    const seriesSpec = lineSpec({ interaction: { select: "series" } });
    const seriesHost = hostOf(seriesSpec);
    attach(seriesHost, seriesSpec, { render });
    const seriesClicks: ClickDetail[] = [];
    seriesHost.addEventListener("seriesclick", ((event: CustomEvent) => seriesClicks.push(event.detail)) as EventListener);
    const seriesSvg = seriesHost.querySelector("svg")!;
    seriesSvg.querySelector("path")!.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: at(0.5), clientY: 30 }));
    expect(seriesClicks[0].series).toBeTruthy();
    expect(seriesClicks[0].row).toBeTruthy();
    expect(seriesSvg.querySelector("[data-ck-dim]")).toBeTruthy();
    const other = [...seriesSvg.querySelectorAll("text")].find((node) => node.textContent && node.textContent !== seriesClicks[0].series);
    other?.dispatchEvent(new PointerEvent("pointerover", { bubbles: true }));
    expect(other?.hasAttribute("data-ck-dim")).toBe(false);
    expect(seriesSvg.querySelector("[data-ck-dim]")).toBeTruthy();
    const legendClicks: ClickDetail[] = [];
    seriesHost.addEventListener("legendclick", ((event: CustomEvent) => legendClicks.push(event.detail)) as EventListener);
    other?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(legendClicks[0]).toMatchObject({ series: other?.textContent, datum: null, row: null });

    const locked = hostOf(lineSpec({ interaction: { select: "point" } }));
    const ctlLocked = attach(locked, lineSpec({ interaction: { select: "point" } }), {
      render,
      selection: { points: [{ series: "revenue", index: 1 }], series: [] },
    });
    expect(locked.querySelector("svg")?.querySelector("[data-ck-pick],.ck-pick")).toBeTruthy();
    let proposed: Selection | null = null;
    locked.addEventListener("selectionchange", ((event: CustomEvent) => {
      proposed = event.detail;
    }) as EventListener);
    locked.querySelector("path")!.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: at(0.9), clientY: 40 }));
    expect(proposed?.points[0]?.index).not.toBe(1);
    expect(locked.querySelector("[data-ck-pick]")?.getAttribute("cx")).toBeTruthy();
    ctlLocked.setSelection(proposed);
    ctl.destroy();
  });

  it("toggles a legend series and rescales", () => {
    const spec = lineSpec({ legend: { interactive: true } });
    const host = hostOf(spec);
    attach(host, spec, { render });
    let detail: { name?: string; hidden?: boolean } | null = null;
    host.addEventListener("legendtoggle", ((event: CustomEvent) => {
      detail = event.detail;
    }) as EventListener);
    const svg = host.querySelector("svg")!;
    const before = svg.querySelector("path")?.getAttribute("d");
    const cost = () => Array.from(svg.querySelectorAll("text")).find((node) => node.textContent === "cost");
    cost()?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(detail).toMatchObject({ name: "cost", hidden: true });
    expect(cost()?.getAttribute("opacity")).toBe("0.35");
    expect(svg.querySelector("path")?.getAttribute("d")).not.toBe(before);
    cost()?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(cost()?.getAttribute("opacity")).toBe("1");
  });

  it("zooms on the wheel, brushes a range, and resets on double-click", async () => {
    const spec = lineSpec({ interaction: { zoom: "x", brush: "x", pan: true } });
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    await ctl.ready;
    const ranges: { start: number; end: number }[] = [];
    host.addEventListener("rangechange", ((event: CustomEvent) => {
      ranges.push(event.detail);
    }) as EventListener);
    const svg = host.querySelector("svg")!;
    const before = svg.querySelector("path")?.getAttribute("d");
    svg.dispatchEvent(new WheelEvent("wheel", { clientX: 320, clientY: 100, deltaY: -400, bubbles: true, cancelable: true }));
    const zoomed = svg.querySelector("path")?.getAttribute("d");
    expect(zoomed).not.toBe(before);
    expect(ranges.at(-1)?.end).toBeLessThan(3);

    svg.dispatchEvent(new PointerEvent("pointerdown", { clientX: 120, clientY: 100, bubbles: true, button: 0, shiftKey: true }));
    svg.dispatchEvent(new PointerEvent("pointermove", { clientX: 420, clientY: 100, bubbles: true, shiftKey: true }));
    const brush = svg.querySelector("[data-ck-brush]");
    expect(brush?.getAttribute("fill")).toBe(firstSoftSeries);
    expect(brush?.getAttribute("fill-opacity")).toBe("0.16");
    svg.dispatchEvent(new PointerEvent("pointerup", { clientX: 420, clientY: 100, bubbles: true, button: 0 }));
    expect(ranges.length).toBeGreaterThan(1);

    svg.dispatchEvent(new MouseEvent("dblclick", { clientX: 200, clientY: 100, bubbles: true }));
    expect(svg.querySelector("path")?.getAttribute("d")).toBe(before);
  });

  it("pans a zoomed line and zooms a candlestick when zoom is omitted", async () => {
    const spec = lineSpec({ interaction: { zoom: "x", pan: true } });
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    await ctl.ready;
    const svg = host.querySelector("svg")!;
    svg.dispatchEvent(new WheelEvent("wheel", { clientX: 200, clientY: 100, deltaY: -400, bubbles: true, cancelable: true }));
    const zoomed = svg.querySelector("path")?.getAttribute("d");
    svg.dispatchEvent(new PointerEvent("pointerdown", { clientX: 500, clientY: 100, bubbles: true, button: 0 }));
    svg.dispatchEvent(new PointerEvent("pointermove", { clientX: 80, clientY: 100, bubbles: true }));
    svg.dispatchEvent(new PointerEvent("pointerup", { clientX: 80, clientY: 100, bubbles: true }));
    expect(svg.querySelector("path")?.getAttribute("d")).not.toBe(zoomed);

    const candle: InteractSpec = {
      version: "1",
      type: "candlestick",
      data: [
        { day: "D1", open: 5, high: 8, low: 4, close: 7 },
        { day: "D2", open: 7, high: 9, low: 6, close: 6 },
        { day: "D3", open: 6, high: 7, low: 3, close: 4 },
        { day: "D4", open: 4, high: 6, low: 3, close: 5 },
        { day: "D5", open: 5, high: 8, low: 5, close: 8 },
        { day: "D6", open: 8, high: 9, low: 6, close: 7 },
      ],
      encoding: { x: "day", open: "open", high: "high", low: "low", close: "close" },
      a11y: { alt: "The third session closed below its open." },
    };
    const candleHost = hostOf(candle);
    const candleCtl = attach(candleHost, candle, { render });
    await candleCtl.ready;
    const candleSvg = candleHost.querySelector("svg")!;
    const mark = candleSvg.querySelector("[data-ck-mark]")?.getAttribute("d") || candleSvg.innerHTML.length;
    candleSvg.dispatchEvent(new WheelEvent("wheel", { clientX: 320, clientY: 120, deltaY: -500, bubbles: true, cancelable: true }));
    const after = candleSvg.querySelector("[data-ck-mark]")?.getAttribute("d") || candleSvg.innerHTML.length;
    expect(after).not.toBe(mark);
  });

  it("fades in when animation is on, and skips motion for reduced motion and large data", () => {
    const frames: FrameRequestCallback[] = [];
    const real = window.requestAnimationFrame;
    window.requestAnimationFrame = (cb) => {
      frames.push(cb);
      return frames.length;
    };
    const spec = lineSpec({ animation: true });
    const host = hostOf(spec);
    attach(host, spec, { render });
    const svg = host.querySelector("svg") as SVGSVGElement;
    expect(svg.style.opacity).toBe("0");
    frames[0]?.(performance.now());
    expect(svg.style.transition).toContain("opacity");

    window.matchMedia = ((query: string) => ({
      matches: query.includes("reduce"),
      media: query,
      addEventListener() {},
      removeEventListener() {},
      addListener() {},
      removeListener() {},
      dispatchEvent() {
        return false;
      },
      onchange: null,
    })) as typeof window.matchMedia;
    const quiet = hostOf(lineSpec({ animation: { duration: 400 } }));
    attach(quiet, lineSpec({ animation: { duration: 400 } }), { render });
    expect((quiet.querySelector("svg") as SVGSVGElement).style.opacity).toBe("");

    const rows = Array.from({ length: 2001 }, (_, i) => ({ month: `m${i}`, revenue: i % 50 }));
    const large = {
      version: "1",
      type: "line",
      data: rows,
      encoding: { x: "month", y: "revenue" },
      animation: true,
      a11y: { alt: "A long series used to check that motion stays off." },
    };
    const largeHost = hostOf(large);
    attach(largeHost, large, { render });
    expect((largeHost.querySelector("svg") as SVGSVGElement).style.opacity).toBe("");
    window.requestAnimationFrame = real;
  });

  it("moves keyboard focus and toggles the data table", async () => {
    const spec = lineSpec({
      tooltip: { crosshairLabel: true },
      a11y: { alt, keyboard: true, dataTable: true },
    });
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    await ctl.ready;
    const svg = host.querySelector("svg")!;
    expect(svg.getAttribute("tabindex")).toBe("0");
    svg.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true }));
    const live = host.querySelector("[data-ck-live]");
    expect(live?.textContent).toContain("Jan");
    svg.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true }));
    expect(live?.textContent).toContain("Feb");
    expect(live?.textContent).toContain("revenue");
    expect(svg.querySelector("[data-ck-xlabel]")?.textContent).toBe("Feb");
    expect(document.getElementById("ck-interact-table-style")?.textContent).toContain(`var(--ck-focus,${firstSoftSeries})`);
    const table = host.querySelector("[data-ck-table]") as HTMLElement;
    expect(table.classList.contains("ck-clip")).toBe(true);
    expect(table.textContent).toContain("110");
    (host.querySelector("[data-ck-table-btn]") as HTMLButtonElement).click();
    expect(table.classList.contains("ck-clip")).toBe(false);
  });

  it("reads a donut slice from the path under the pointer", () => {
    const spec: InteractSpec = {
      version: "1",
      type: "donut",
      data: [
        { wood: "Oak", boards: 8 },
        { wood: "Pine", boards: 5 },
        { wood: "Maple", boards: 3 },
      ],
      encoding: { x: "wood", y: "boards" },
      legend: { interactive: true },
      a11y: { alt: "Oak is the largest share of boards." },
    };
    const host = hostOf(spec);
    attach(host, spec, { render });
    const path = host.querySelector("path")!;
    path.dispatchEvent(new PointerEvent("pointermove", { clientX: 40, clientY: 40, bubbles: true }));
    expect(host.querySelector("[data-ck-tip]")?.textContent?.match(/Oak/g)).toHaveLength(1);
    const oak = Array.from(host.querySelectorAll("text")).find((node) => node.textContent === "Oak");
    oak?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    const dimmed = Array.from(host.querySelectorAll("text")).find((node) => node.textContent === "Oak");
    expect(dimmed?.getAttribute("opacity")).toBe("0.35");
    expect(dimmed?.getAttribute("fill")).toContain("--ck-text");
    expect(host.querySelectorAll("path").length).toBe(2);
  });

  it("tweens an updated path when animation is on", () => {
    const frames: FrameRequestCallback[] = [];
    window.requestAnimationFrame = (cb) => {
      frames.push(cb);
      return frames.length;
    };
    const spec = lineSpec({ animation: { duration: 80 } });
    const host = hostOf(spec);
    const svg = host.querySelector("svg")!;
    const before = svg.querySelector("path")!.getAttribute("d");
    const next = lineSpec({ animation: { duration: 80 } });
    (next.data as { revenue: number }[])[0].revenue = 30;
    const markup = render(next);
    patchSvg(host, markup, 80);
    const now = performance.now();
    frames.at(-1)?.(now);
    frames.at(-1)?.(now + 1000);
    expect(svg.querySelector("path")!.getAttribute("d")).not.toBe(before);
    expect(host.querySelector("svg")).toBe(svg);
  });

  it("lets an adapter replace the tooltip card", () => {
    const host = hostOf(lineSpec());
    writeTooltip(host, () => "<b>Custom tip</b>");
    const ctl = attach(host, lineSpec(), { render });
    const svg = host.querySelector("svg")!;
    const plot = svg.querySelector("clipPath rect")!;
    const x = Number(plot.getAttribute("x")) + Number(plot.getAttribute("width")) * 0.5;
    svg.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: 80, bubbles: true }));
    expect(host.querySelector("[data-ck-tip]")?.innerHTML).toBe("<b>Custom tip</b>");
    ctl.destroy();
  });

  it("names a threshold row with the colour-rule label and the line colour", () => {
    const spec: InteractSpec = {
      version: "1",
      type: "combo",
      theme: "midnight",
      data: [
        { hour: "01:00", milliamp: 74, mean: 72 },
        { hour: "03:00", milliamp: 28, mean: 36 },
      ],
      encoding: {
        x: "hour",
        y: [
          { field: "milliamp", mark: "bar", title: "Reading" },
          { field: "mean", mark: "line", title: "Three-hour mean" },
        ],
      },
      mark: {
        points: "always",
        colorRules: [
          { color: "positive", gte: 70, label: "Bright" },
          { color: "negative", lt: 40, label: "Dim" },
        ],
      },
      a11y: { alt: "A bright reading and a dim one." },
      size: { width: 420, height: 220 },
    };
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    const svg = host.querySelector("svg")!;
    const bright = svg.querySelector('[data-ck-rule="Bright"]')!;
    expect(bright.querySelector("title")?.textContent).toBe("Bright");
    const x = Number(bright.getAttribute("cx") || bright.getAttribute("x"));
    svg.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: 40, bubbles: true }));
    const tip = host.querySelector("[data-ck-tip]") as HTMLElement;
    expect(tip.textContent).toContain("Bright");
    expect(tip.textContent).toContain("Reading");
    const line = [...svg.querySelectorAll("path")].find((node) => (node.getAttribute("stroke") ?? "").includes("--ck-line-"));
    const swatch = [...svg.querySelectorAll("text")].find((node) => node.textContent === "Three-hour mean")?.previousElementSibling;
    expect(line?.getAttribute("stroke")).toBe(swatch?.getAttribute("fill"));
    ctl.destroy();
  });
});

function salesBar(): InteractSpec {
  return {
    version: "1",
    type: "bar",
    title: "Sales",
    data: [
      { region: "North", revenue: 10 },
      { region: "South", revenue: 7 },
      { region: "East", revenue: 4 },
    ],
    encoding: { x: "region", y: "revenue" },
    a11y: { alt: "Sales by region." },
    interaction: {
      drilldown: {
        key: "region",
        children: {
          North: {
            version: "1",
            type: "bar",
            title: "North",
            data: [
              { month: "Jan", revenue: 4 },
              { month: "Feb", revenue: 6 },
            ],
            encoding: { x: "month", y: "revenue" },
            a11y: { alt: "North by month." },
          },
        },
      },
    },
  };
}

describe("interaction plus", () => {
  it("keeps the server SVG free of controls and stamps the spec", () => {
    const drill = (salesBar().interaction as { drilldown: unknown }).drilldown;
    const svg = render(lineSpec({ interaction: { navigator: { height: 48 }, sync: "sales", drilldown: drill } }));
    expect(svg).toContain('data-ck-nav="1"');
    expect(svg).toContain('data-ck-nav-h="48"');
    expect(svg).toContain('data-ck-sync="sales"');
    expect(svg).toContain('data-ck-drill="North"');
    expect(svg).not.toContain("<button");
    expect(svg).not.toContain("<nav");
    expect(svg).not.toContain("<script");
    expect(svg).not.toContain("foreignObject");
  });

  it("warns CK3034 through CK3039 and patches the spec", () => {
    const nav = validate({
      version: "1",
      type: "donut",
      data: [
        { name: "A", value: 2 },
        { name: "B", value: 3 },
      ],
      encoding: { x: "name", y: "value" },
      a11y: { alt },
      interaction: { navigator: true },
    });
    expect(nav.ok).toBe(true);
    expect(nav.warnings.find((item) => item.code === "CK3034")?.fix).toEqual([{ op: "remove", path: "/interaction/navigator" }]);

    const height = validate(lineSpec({ interaction: { navigator: { height: 10 } } }));
    expect(height.warnings.find((item) => item.code === "CK3035")?.fix?.[0]).toMatchObject({ op: "replace", value: 28 });

    const sync = validate(lineSpec({ interaction: { sync: "  " } }));
    expect(sync.warnings.find((item) => item.code === "CK3036")?.fix).toEqual([{ op: "remove", path: "/interaction/sync" }]);

    const empty = validate(lineSpec({ interaction: { drilldown: { children: {} } } }));
    expect(empty.warnings.find((item) => item.code === "CK3037")?.fix).toEqual([{ op: "remove", path: "/interaction/drilldown" }]);

    const child = validate(lineSpec({ interaction: { drilldown: { children: { North: { title: "North" } } } } }));
    expect(child.warnings.find((item) => item.code === "CK3038")?.fix?.[0]?.op).toBe("remove");

    const key = validate(lineSpec({ interaction: { drilldown: { key: "missing", children: { Jan: { type: "bar", data: [], encoding: { x: "month", y: "revenue" }, a11y: { alt } } } } } }));
    const keyWarning = key.warnings.find((item) => item.code === "CK3039");
    expect(keyWarning?.fix).toEqual([{ op: "replace", path: "/interaction/drilldown/key", value: "month" }]);
  });

  it("moves the navigator window from the keyboard", async () => {
    const spec = lineSpec({ interaction: { navigator: true, initialRange: ["Feb", "Mar"] } });
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    await ctl.ready;
    const slider = host.querySelector("[role=slider]");
    expect(slider?.getAttribute("aria-valuenow")).toBe("1");
    expect(slider?.getAttribute("aria-valuetext")).toContain("Feb");
    const overview = host.querySelector("[data-ck-overview]");
    expect(overview?.getAttribute("preserveAspectRatio")).toBe("none");
    expect(overview?.innerHTML).toContain("vector-effect");
    expect(host.querySelectorAll(".ck-nav-handle")).toHaveLength(2);
    expect(host.querySelectorAll(".ck-nav-shade")).toHaveLength(2);
    expect((slider as HTMLElement).style.left).toBe("25%");
    expect((slider as HTMLElement).style.width).toBe("75%");
    slider?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true }));
    expect(slider?.getAttribute("aria-valuenow")).toBe("0");
    expect(host.querySelector("[data-ck-navigator] [role=slider]")).toBe(slider);
    ctl.destroy();
    expect(host.querySelector("[data-ck-navigator]")).toBeNull();
  });

  it("shares the crosshair and the x window across a sync group", async () => {
    const spec = lineSpec({ interaction: { sync: "board", zoom: "x" } });
    const left = hostOf(spec);
    const right = hostOf(spec);
    const a = attach(left, spec, { render });
    const b = attach(right, spec, { render });
    await Promise.all([a.ready, b.ready]);
    const svg = left.querySelector("svg")!;
    const plot = svg.querySelector("clipPath rect")!;
    const x = Number(plot.getAttribute("x")) + Number(plot.getAttribute("width")) * 0.875;
    svg.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: 80, bubbles: true }));
    expect(right.querySelector("[data-ck-crosshair]")).toBeTruthy();
    expect(right.querySelector("[data-ck-tip]")?.textContent).toContain("Apr");
    const before = right.querySelector("svg path")?.getAttribute("d");
    svg.dispatchEvent(new WheelEvent("wheel", { clientX: x, clientY: 80, deltaY: -120, bubbles: true, cancelable: true }));
    expect(right.querySelector("svg path")?.getAttribute("d")).not.toBe(before);
    a.destroy();
    b.destroy();
  });

  it("drills into a child spec and comes back", () => {
    const spec = salesBar();
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    const bar = [...host.querySelectorAll("rect")]
      .filter((node) => {
        const width = Number(node.getAttribute("width"));
        return width > 12 && width < 200;
      })
      .sort((a, b) => Number(a.getAttribute("x")) - Number(b.getAttribute("x")))[0]!;
    const x = Number(bar.getAttribute("x")) + Number(bar.getAttribute("width")) / 2;
    const y = Number(bar.getAttribute("y")) + 4;
    bar.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: x, clientY: y }));
    expect(host.querySelector("[data-ck-back]")?.textContent).toBe("Back");
    expect(host.querySelector("svg")?.getAttribute("aria-label")).toContain("North");
    expect(host.querySelector("[aria-current]")?.textContent).toBe("North");
    (host.querySelector("[data-ck-back]") as HTMLButtonElement).click();
    expect(host.querySelector("[data-ck-back]")).toBeNull();
    expect(host.querySelector("svg")?.textContent).toContain("Sales");
    host.querySelector("svg")?.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    expect(host.querySelector("[aria-current]")?.textContent).toBe("North");
    host.querySelector("svg")?.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(host.querySelector("[data-ck-back]")).toBeNull();
    ctl.destroy();
  });

  it("drills a donut slice and a treemap node", () => {
    const north = {
      version: "1",
      type: "bar",
      title: "North",
      data: [{ month: "Jan", revenue: 4 }],
      encoding: { x: "month", y: "revenue" },
      a11y: { alt: "North in January." },
    };
    const donut: InteractSpec = {
      version: "1",
      type: "donut",
      data: [
        { name: "North", value: 4 },
        { name: "South", value: 2 },
      ],
      encoding: { x: "name", y: "value" },
      a11y: { alt: "North and South." },
      interaction: { drilldown: { children: { North: north } } },
    };
    const host = hostOf(donut);
    const ctl = attach(host, donut, { render });
    host.querySelector('path[data-ck-name="North"]')!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(host.querySelector("[aria-current]")?.textContent).toBe("North");
    ctl.destroy();

    const tree: InteractSpec = {
      version: "1",
      type: "treemap",
      data: [
        { name: "North", value: 8 },
        { name: "South", value: 3 },
      ],
      encoding: { x: "name", y: "value" },
      a11y: { alt: "North is the larger region." },
      interaction: { drilldown: { children: { North: north } } },
    };
    const tiles = document.createElement("div");
    document.body.append(tiles);
    patchSvg(tiles, renderExtra(tree));
    const treeCtl = attach(tiles, tree, { render: (spec) => renderExtra(spec) });
    tiles.querySelector('rect[data-ck-name="North"]')!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(tiles.querySelector("[aria-current]")?.textContent).toBe("North");
    treeCtl.destroy();
  });
});

describe("keyboard and data table defaults", () => {
  const press = (svg: Element, key: string) => {
    const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
    svg.dispatchEvent(event);
    return event.defaultPrevented;
  };
  /** The hidden table is written in its own task after `ready`. */
  const tableOf = async (host: Element) => {
    await new Promise((done) => setTimeout(done, 5));
    return host.querySelector("[data-ck-table]")!;
  };

  it("turns both on for a client mount and leaves the static string alone", async () => {
    const spec = lineSpec();
    const markup = render(spec);
    expect(markup).not.toContain("tabindex");
    expect(markup).not.toContain("data-ck-intent");
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    await ctl.ready;
    const svg = host.querySelector("svg")!;
    expect(svg.getAttribute("tabindex")).toBe("0");
    expect(host.querySelectorAll("[aria-live]").length).toBe(1);
    expect(host.querySelector("[data-ck-table-btn]")).toBeNull();
    expect(host.querySelector("[data-ck-table-wrap]")?.classList.contains("ck-clip")).toBe(true);
    const table = await tableOf(host);
    expect(table.querySelector("caption")?.textContent).toBe("Chart data");
    expect(table.textContent).not.toContain(alt);
    expect([...table.querySelectorAll("thead th")].map((cell) => cell.textContent)).toEqual(["month", "revenue", "cost"]);
    expect([...table.querySelectorAll("tbody tr")].map((row) => [...row.children].map((cell) => cell.textContent))).toEqual([
      ["Jan", "10", "100"],
      ["Feb", "12", "110"],
      ["Mar", "9", "90"],
      ["Apr", "14", "80"],
    ]);
    expect(render(spec)).toBe(markup);
    ctl.destroy();
    expect(svg.hasAttribute("tabindex")).toBe(false);
    expect(host.querySelector("[data-ck-table]")).toBeNull();
  });

  it("turns each off with an explicit false", async () => {
    const spec = lineSpec({ a11y: { alt, keyboard: false, dataTable: false } });
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    await ctl.ready;
    const svg = host.querySelector("svg")!;
    expect(svg.hasAttribute("tabindex")).toBe(false);
    expect(host.querySelector("[data-ck-table]")).toBeNull();
    expect(host.querySelector("[aria-live]")).toBeNull();
    expect(press(svg, "ArrowRight")).toBe(false);

    const tableOnly = lineSpec({ a11y: { alt, keyboard: false } });
    const tableHost = hostOf(tableOnly);
    await attach(tableHost, tableOnly, { render }).ready;
    expect(tableHost.querySelector("svg")!.hasAttribute("tabindex")).toBe(false);
    expect(tableHost.querySelector("[data-ck-table]")).not.toBeNull();
  });

  it("walks points, narrows to a series, and clears on Escape", async () => {
    const spec = lineSpec();
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    await ctl.ready;
    const svg = host.querySelector("svg")!;
    const live = host.querySelector("[data-ck-live]")!;
    expect(live.textContent).toBe("");
    expect(press(svg, "Escape")).toBe(false);
    expect(press(svg, "ArrowRight")).toBe(true);
    expect(live.textContent).toBe("Jan: revenue 10, cost 100");
    expect(press(svg, "ArrowLeft")).toBe(false);
    expect(press(svg, "End")).toBe(true);
    expect(live.textContent).toBe("Apr: revenue 14, cost 80");
    expect(press(svg, "ArrowRight")).toBe(false);
    expect(press(svg, "ArrowDown")).toBe(true);
    expect(live.textContent).toBe("Apr: revenue 14");
    press(svg, "ArrowDown");
    expect(live.textContent).toBe("Apr: cost 80");
    const clicked: string[] = [];
    host.addEventListener("pointclick", ((event: CustomEvent<ClickDetail>) => clicked.push(`${event.detail.series} ${event.detail.x} ${event.detail.y}`)) as unknown as EventListener);
    press(svg, "Enter");
    expect(clicked).toEqual(["cost Apr 80"]);
    press(svg, "ArrowUp");
    expect(live.textContent).toBe("Apr: revenue 14");
    press(svg, "Home");
    expect(live.textContent).toBe("Jan: revenue 10");
    expect(svg.querySelectorAll("[data-ck-dot]").length).toBeGreaterThan(0);
    expect(live.textContent).not.toContain(alt);
    expect(press(svg, "Escape")).toBe(true);
    expect(live.textContent).toBe("");
    expect(svg.querySelector("[data-ck-dot]")).toBeNull();
    expect((host.querySelector("[data-ck-tip]") as HTMLElement).hidden).toBe(true);
    expect(press(svg, "a")).toBe(false);
  });

  it("steps by category and lists one row per pair when the data is long", async () => {
    const spec: InteractSpec = {
      version: "1",
      type: "bar",
      data: [
        { region: "NA", plan: "Free", signups: 820 },
        { region: "NA", plan: "Pro", signups: 260 },
        { region: "EU", plan: "Free", signups: 640 },
        { region: "EU", plan: "Pro", signups: 210 },
      ],
      encoding: { x: "region", y: "signups", series: "plan" },
      a11y: { alt: "Free signups lead in both regions." },
    };
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    await ctl.ready;
    const svg = host.querySelector("svg")!;
    const live = host.querySelector("[data-ck-live]")!;
    press(svg, "ArrowRight");
    expect(live.textContent).toBe("NA: Free 820, Pro 260");
    press(svg, "ArrowRight");
    expect(live.textContent).toBe("EU: Free 640, Pro 210");
    expect(press(svg, "ArrowRight")).toBe(false);
    const table = await tableOf(host);
    expect([...table.querySelectorAll("thead th")].map((cell) => cell.textContent)).toEqual(["region", "plan", "signups"]);
    expect([...table.querySelectorAll("tbody tr")].map((row) => [...row.children].map((cell) => cell.textContent))[1]).toEqual(["NA", "Pro", "260"]);
  });

  it("walks donut slices and clicks the focused one on Enter", async () => {
    const spec: InteractSpec = {
      version: "1",
      type: "donut",
      data: [
        { wood: "Oak", boards: 8 },
        { wood: "Pine", boards: 5 },
        { wood: "Maple", boards: 3 },
      ],
      encoding: { x: "wood", y: "boards" },
      a11y: { alt: "Oak is the largest share of boards." },
    };
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    await ctl.ready;
    const svg = host.querySelector("svg")!;
    const live = host.querySelector("[data-ck-live]")!;
    const seen: string[] = [];
    host.addEventListener("seriesclick", ((event: CustomEvent<ClickDetail>) => seen.push(String(event.detail.series))) as unknown as EventListener);
    press(svg, "ArrowRight");
    press(svg, "ArrowRight");
    expect(live.textContent).toContain("Pine");
    expect(svg.querySelector("[data-ck-kf]")?.getAttribute("aria-label")).toContain("Pine");
    expect(press(svg, "ArrowDown")).toBe(false);
    press(svg, "Enter");
    expect(seen).toEqual(["Pine"]);
    const table = await tableOf(host);
    expect([...table.querySelectorAll("thead th")].map((cell) => cell.textContent)).toEqual(["wood", "boards"]);
    expect(table.querySelectorAll("tbody tr").length).toBe(3);
    press(svg, "Escape");
    expect(svg.querySelector("[data-ck-kf]")).toBeNull();
  });

  it("samples a long series into 1000 evenly spaced rows", async () => {
    const data = Array.from({ length: 5000 }, (_, i) => ({ t: i, load: i % 7 }));
    const spec: InteractSpec = { version: "1", type: "line", data, encoding: { x: "t", y: "load" }, a11y: { alt: "Load repeats every seven samples." } };
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    await ctl.ready;
    const table = await tableOf(host);
    const rows = table.querySelectorAll("tbody tr");
    expect(rows.length).toBe(1000);
    expect(rows[0].firstElementChild?.textContent).toBe("0");
    expect(rows[999].firstElementChild?.textContent).toBe("4,999");
    expect(table.querySelector("caption")?.textContent).toBe("Chart data. Showing 1000 of 5000 rows, evenly spaced.");
  });

  it("repaints the table after an update, not during it", async () => {
    const spec = lineSpec();
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    await ctl.ready;
    const table = await tableOf(host);
    expect(table.querySelectorAll("tbody tr").length).toBe(4);
    const next = lineSpec();
    (next.data as unknown[]).push({ month: "May", revenue: 20, cost: 70 });
    ctl.update(next);
    expect(table.querySelectorAll("tbody tr").length).toBe(4);
    await new Promise((done) => setTimeout(done, 340));
    expect(table.querySelectorAll("tbody tr").length).toBe(5);
    expect(table.querySelector("tbody tr:last-child")?.textContent).toBe("May2070");
  });

  it("keeps a type with no keyboard model out of the tab order", async () => {
    const spec: InteractSpec = {
      version: "1",
      type: "heatmap",
      data: [
        { day: "Mon", hour: "9", count: 3 },
        { day: "Tue", hour: "9", count: 5 },
      ],
      encoding: { x: "day", y: "hour", color: "count" },
      a11y: { alt: "Tuesday at nine is the busiest cell." },
    };
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    await ctl.ready;
    expect(host.querySelector("svg")!.hasAttribute("tabindex")).toBe(false);
    expect(host.querySelector("[data-ck-table]")).toBeNull();
  });
});

describe("pointer and keyboard name the drawn row", () => {
  const laid = { x: 0, y: 0, left: 0, top: 0, width: 640, height: 280, right: 640, bottom: 280, toJSON() { return {}; } } as DOMRect;
  const fruit = [
    { fruit: "Kiwi", crates: 4 },
    { fruit: "Apple", crates: 9 },
    { fruit: "Mango", crates: 6 },
    { fruit: "Plum", crates: 6 },
  ];
  const barSpec = (extra: Record<string, unknown> = {}): InteractSpec => ({
    version: "1",
    type: "bar",
    data: fruit,
    encoding: { x: "fruit", y: "crates" },
    size: { width: 640, height: 280 },
    a11y: { alt: "Crates by fruit." },
    ...extra,
  });
  /** Category of a bar, from the key the renderer stamps on it. */
  const categoryOf = (bar: Element) => (bar.getAttribute("data-ck-key") || "").split(":").pop() || "";

  function mount(spec: InteractSpec) {
    const host = hostOf(spec);
    const ctl = attach(host, spec, { render });
    host.getBoundingClientRect = () => laid;
    const fit = () => {
      host.querySelector("svg")!.getBoundingClientRect = () => laid;
    };
    fit();
    const bars = () => [...host.querySelectorAll('svg rect[data-ck-key^="b:"]')];
    const lit = () => [...new Set([...host.querySelectorAll("svg .ck-bar-on")].map(categoryOf))];
    const tip = () => (host.querySelector("[data-ck-tip]") as HTMLElement).textContent || "";
    /** Move the pointer to the middle of the first bar of a category. */
    const hover = (category: string) => {
      fit();
      const bar = bars().find((node) => categoryOf(node) === category)!;
      const x = Number(bar.getAttribute("x")) + Number(bar.getAttribute("width")) / 2;
      const y = Number(bar.getAttribute("y")) + Number(bar.getAttribute("height")) / 2;
      host.querySelector("svg")!.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: y, bubbles: true }));
    };
    const press = (key: string) => host.querySelector("svg")!.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
    const live = () => host.querySelector("[data-ck-live]")!.textContent || "";
    return { host, ctl, bars, lit, tip, hover, press, live, fit };
  }

  /** Categories in drawn order along the category axis. */
  const drawn = (bars: Element[], axis: "x" | "y") => {
    const seen: string[] = [];
    for (const bar of [...bars].sort((a, b) => Number(a.getAttribute(axis)) - Number(b.getAttribute(axis)))) {
      if (!seen.includes(categoryOf(bar))) seen.push(categoryOf(bar));
    }
    return seen;
  };

  it("applies the top-level sort, ties and direction included", async () => {
    const spec = barSpec({ sort: { by: "value", order: "descending" } });
    const chart = mount(spec);
    await chart.ctl.ready;
    expect(drawn(chart.bars(), "x")).toEqual(["Apple", "Mango", "Plum", "Kiwi"]);
    for (const name of ["Apple", "Mango", "Plum", "Kiwi"]) {
      chart.hover(name);
      expect(chart.tip()).toContain(name);
      expect(chart.tip()).toContain(String(fruit.find((row) => row.fruit === name)!.crates));
      expect(chart.lit()).toEqual([name]);
    }
    const read: string[] = [];
    for (let i = 0; i < 4; i++) {
      chart.press(i ? "ArrowRight" : "Home");
      read.push(chart.live());
      expect(chart.lit()).toEqual([read[i].split(":")[0]]);
    }
    expect(read).toEqual(["Apple: crates 9", "Mango: crates 6", "Plum: crates 6", "Kiwi: crates 4"]);
    const table = await new Promise<Element>((done) => setTimeout(() => done(chart.host.querySelector("[data-ck-table]")!), 5));
    expect([...table.querySelectorAll("tbody tr")].map((row) => row.children[0].textContent)).toEqual(["Apple", "Mango", "Plum", "Kiwi"]);
    chart.ctl.destroy();
  });

  it("reports the drawn row on click and follows a new sort on update", () => {
    const spec = barSpec({ sort: { field: "fruit" } });
    const chart = mount(spec);
    const clicks: ClickDetail[] = [];
    chart.host.addEventListener("pointclick", ((event: CustomEvent<ClickDetail>) => clicks.push(event.detail)) as unknown as EventListener);
    chart.hover("Apple");
    expect(chart.tip()).toContain("Apple");
    const apple = chart.bars().find((bar) => categoryOf(bar) === "Apple")!;
    apple.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: Number(apple.getAttribute("x")) + 4, clientY: 100 }));
    expect(clicks[0]?.x).toBe("Apple");
    expect(clicks[0]?.row).toEqual({ fruit: "Apple", crates: 9 });
    const next = barSpec({ sort: { by: "value", order: "ascending" } });
    chart.ctl.update(next, render(next));
    expect(drawn(chart.bars(), "x")).toEqual(["Kiwi", "Mango", "Plum", "Apple"]);
    chart.hover("Kiwi");
    expect(chart.tip()).toContain("Kiwi");
    expect(chart.lit()).toEqual(["Kiwi"]);
    chart.hover("Apple");
    expect(chart.tip()).toContain("Apple");
    expect(chart.lit()).toEqual(["Apple"]);
    chart.ctl.destroy();
  });

  it("reads horizontal bars down the category axis", async () => {
    const spec = barSpec({ mark: { orientation: "horizontal" } });
    const chart = mount(spec);
    await chart.ctl.ready;
    expect(drawn(chart.bars(), "y")).toEqual(["Kiwi", "Apple", "Mango", "Plum"]);
    for (const name of ["Plum", "Kiwi", "Mango", "Apple"]) {
      chart.hover(name);
      expect(chart.tip()).toContain(name);
      expect(chart.lit()).toEqual([name]);
    }
    chart.host.querySelector("svg")!.dispatchEvent(new PointerEvent("pointerleave"));
    chart.press("Home");
    chart.press("ArrowRight");
    expect(chart.live()).toMatch(/^Apple: /);
    expect(chart.lit()).toEqual(["Apple"]);
    chart.ctl.destroy();
  });

  it("shades the category band when the focused bar has no length", async () => {
    const spec = barSpec({ data: [{ fruit: "Kiwi", crates: 4 }, { fruit: "Fig", crates: 0 }, { fruit: "Apple", crates: 9 }] });
    const chart = mount(spec);
    await chart.ctl.ready;
    const svg = chart.host.querySelector("svg")!;
    chart.press("Home");
    expect(chart.lit()).toEqual(["Kiwi"]);
    expect(svg.querySelector("[data-ck-dot]")).toBeNull();
    chart.press("ArrowRight");
    expect(chart.live()).toBe("Fig: crates 0");
    expect(chart.lit()).toEqual([]);
    const band = svg.querySelector("rect[data-ck-dot]")!;
    const kiwi = chart.bars().find((bar) => categoryOf(bar) === "Kiwi")!;
    const apple = chart.bars().find((bar) => categoryOf(bar) === "Apple")!;
    const mid = Number(band.getAttribute("x")) + Number(band.getAttribute("width")) / 2;
    expect(mid).toBeGreaterThan(Number(kiwi.getAttribute("x")) + Number(kiwi.getAttribute("width")));
    expect(mid).toBeLessThan(Number(apple.getAttribute("x")));
    chart.press("ArrowRight");
    expect(chart.lit()).toEqual(["Apple"]);
    expect(svg.querySelector("[data-ck-dot]")).toBeNull();
    chart.press("Escape");
    expect(svg.querySelector(".ck-bar-on")).toBeNull();
    chart.ctl.destroy();
  });

  const long = [
    { region: "NA", plan: "Free", signups: 820 },
    { region: "NA", plan: "Pro", signups: 260 },
    { region: "EU", plan: "Free", signups: 640 },
    { region: "EU", plan: "Pro", signups: 210 },
    { region: "APAC", plan: "Free", signups: 300 },
    { region: "APAC", plan: "Pro", signups: 90 },
  ];
  const longSpec = (extra: Record<string, unknown> = {}): InteractSpec =>
    barSpec({ data: long, encoding: { x: "region", y: "signups", series: "plan" }, a11y: { alt: "Signups by region and plan." }, ...extra });

  it("walks each category once when a sort splits its rows, and brushes whole categories", async () => {
    const spec = longSpec({ sort: { by: "value", order: "descending" }, interaction: { brush: "x" } });
    const chart = mount(spec);
    await chart.ctl.ready;
    // Drawn rows: NA Free 820, EU Free 640, APAC Free 300, NA Pro 260, EU Pro 210, APAC Pro 90.
    const read: string[] = [];
    for (const key of ["Home", "ArrowRight", "ArrowRight"]) {
      chart.press(key);
      read.push(chart.live());
      expect(chart.lit()).toEqual([chart.live().split(":")[0]]);
    }
    expect(read).toEqual(["NA: Free 820, Pro 260", "EU: Free 640, Pro 210", "APAC: Free 300, Pro 90"]);
    const end = new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true });
    chart.host.querySelector("svg")!.dispatchEvent(end);
    expect(end.defaultPrevented).toBe(false);
    expect(chart.live()).toBe(read[2]);
    chart.press("ArrowLeft");
    expect(chart.live()).toBe(read[1]);
    chart.press("End");
    chart.press("ArrowLeft");
    expect(chart.live()).toBe(read[1]);
    chart.ctl.destroy();

    const plain = longSpec({ interaction: { brush: "x" } });
    const wide = mount(plain);
    await wide.ctl.ready;
    const svg = wide.host.querySelector("svg")!;
    const mid = (name: string) => {
      const bar = wide.bars().find((node) => categoryOf(node) === name)!;
      return Number(bar.getAttribute("x")) + Number(bar.getAttribute("width")) / 2;
    };
    svg.dispatchEvent(new PointerEvent("pointerdown", { clientX: mid("EU"), clientY: 120, bubbles: true, button: 0 }));
    svg.dispatchEvent(new PointerEvent("pointermove", { clientX: mid("APAC"), clientY: 120, bubbles: true }));
    svg.dispatchEvent(new PointerEvent("pointerup", { clientX: mid("APAC"), clientY: 120, bubbles: true }));
    wide.fit();
    expect(drawn(wide.bars(), "x")).toEqual(["EU", "APAC"]);
    expect(wide.bars().length).toBe(4);
    wide.ctl.destroy();
  });

  it.each([
    ["vertical", {}, "x"],
    ["horizontal", { mark: { orientation: "horizontal" } }, "y"],
    ["sorted", { sort: { field: "region" } }, "x"],
  ] as const)("gives long rows one slot per category (%s)", async (_name, extra, axis) => {
    const chart = mount(longSpec(extra));
    await chart.ctl.ready;
    const order = drawn(chart.bars(), axis);
    expect(order).toEqual(axis === "x" && "sort" in extra ? ["APAC", "EU", "NA"] : ["NA", "EU", "APAC"]);
    for (const name of order) {
      chart.hover(name);
      const rows = long.filter((row) => row.region === name);
      expect(chart.tip()).toContain(name);
      for (const row of rows) expect(chart.tip()).toContain(String(row.signups));
      expect(chart.lit()).toEqual([name]);
      expect(chart.host.querySelectorAll("svg .ck-bar-on").length).toBe(2);
    }
    chart.host.querySelector("svg")!.dispatchEvent(new PointerEvent("pointerleave"));
    for (const name of order) {
      chart.press(name === order[0] ? "Home" : "ArrowRight");
      expect(chart.live().split(":")[0]).toBe(name);
      expect(chart.lit()).toEqual([name]);
    }
    chart.ctl.destroy();
  });
});
