// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { render } from "../all";
import { readChromeOf } from "../cartesian/model";
import { buildScatterGrid, nearestScatter } from "../canvas/hit";
import { attach as attachExtraTip, setTreeRenderer } from "../extra-tip";
import { attach, type InteractSpec } from "../interact";
import { patchRoot } from "../interact/patch";
import { applyTipChrome, safeCssColor, safeShadow } from "../interact/tip";

function lineSpec(extra: Record<string, unknown> = {}): InteractSpec {
  return {
    version: "1",
    type: "line",
    data: [
      { month: "Jan", revenue: 10 },
      { month: "Feb", revenue: 20 },
    ],
    encoding: { x: "month", y: "revenue" },
    mark: { points: "always" },
    a11y: { alt: "Test line chart." },
    ...extra,
  };
}

describe("paintPick() DOM XSS hardening", () => {
  it("builds pick ring via createElementNS and ignores unsafe fill values", () => {
    const hostileFills = [
      'red" onload="alert(1)',
      'url(https://evil.example/x.svg)',
      'red; background:url(https://evil.example)',
      'var(--x, url(https://evil.example))',
      'red"><img src=x onerror=alert(1)>',
    ];
    for (const fill of hostileFills) {
      const spec = lineSpec({ interaction: { select: "point" } });
      const host = document.createElement("div");
      host.innerHTML = render(spec);
      document.body.append(host);
      const svg = host.querySelector("svg")!;
      const dot = svg.querySelector("circle")!;
      dot.setAttribute("data-ck-name", "revenue");
      dot.setAttribute("data-ck-i", "0");
      dot.setAttribute("fill", fill);
      const ctl = attach(host, spec, {
        render,
        selection: { points: [{ series: "revenue", index: 0 }], series: [] },
      });
      const ring = svg.querySelector("[data-ck-pick]") as SVGCircleElement | null;
      expect(ring, fill).toBeTruthy();
      expect(ring?.localName).toBe("circle");
      expect(ring?.namespaceURI).toBe("http://www.w3.org/2000/svg");
      expect(ring?.style.stroke).toBe("");
      expect(ring?.getAttribute("onload")).toBeNull();
      expect(svg.querySelector("img")).toBeNull();
      expect(ring?.getAttribute("r")).toBe("5");
      expect(ring?.getAttribute("fill")).toBe("none");
      expect(ring?.getAttribute("pointer-events")).toBe("none");
      ctl.destroy();
      host.remove();
    }
  });

  it("assigns valid CSS fill color to the pick ring stroke", () => {
    const spec = lineSpec({ interaction: { select: "point" } });
    const host = document.createElement("div");
    host.innerHTML = render(spec);
    document.body.append(host);
    const svg = host.querySelector("svg")!;
    const dot = svg.querySelector("circle")!;
    dot.setAttribute("data-ck-name", "revenue");
    dot.setAttribute("data-ck-i", "0");
    dot.setAttribute("fill", "#22c55e");
    const ctl = attach(host, spec, {
      render,
      selection: { points: [{ series: "revenue", index: 0 }], series: [] },
    });
    const ring = svg.querySelector("[data-ck-pick]") as SVGCircleElement | null;
    expect(ring).toBeTruthy();
    expect(ring?.style.stroke).toMatch(/#22c55e|rgb\(34,\s*197,\s*94\)/);
    ctl.destroy();
    host.remove();
  });
});

describe("tooltip chrome CSS validation", () => {
  const badColors = [
    "url(https://evil.example/bg.png)",
    "URL(https://evil.example/bg.png)",
    "red; background: url(https://evil.example)",
    "red } body { color: blue",
    "u\\72l(https://evil.example)",
    "red /* comment */",
    "'red'",
    '"red"',
    '#fff"><img src=x>',
    "expression(alert(1))",
    "var(--x, url(https://evil.example))",
    "var(foo)",
    "var(--x, )",
    "light-dark(url(x), #000)",
    "red\nbackground:blue",
  ];

  const badShadows = [
    "0 0 0 url(https://evil.example)",
    "0 0 0 red; background: url(https://evil.example)",
    "0 0 0 {color:red}",
    "0 0 0 \\75rl(x)",
    "0 0 0 red /* cmt */",
    '0 0 0 "red"',
    "0 0 0 'red'",
    "0 0 0 <red>",
    "0 0 0 expression(alert(1))",
    "0 0 0 var(foo)",
    "0 0 0 var(--x, )",
    "0 0 0 rgba(0,0,0,0.2",
    "0 0 0 red\ncolor:blue",
  ];

  it("rejects unsafe tooltip.background, crosshairColor, and shadow in readChromeOf() and render()", () => {
    for (const color of badColors) {
      const chrome = readChromeOf({
        tooltip: { background: color, crosshairColor: color },
      });
      expect(chrome.tip, color).toBeUndefined();

      const svg = render(lineSpec({ tooltip: { background: color, crosshairColor: color } }));
      expect(svg, color).not.toContain("data-ck-chrome-bg");
      expect(svg, color).not.toContain("data-ck-xhair");
    }
    for (const shadow of badShadows) {
      const chrome = readChromeOf({ tooltip: { shadow } });
      expect(chrome.tip, shadow).toBeUndefined();

      const svg = render(lineSpec({ tooltip: { shadow } }));
      expect(svg, shadow).not.toContain("data-ck-chrome-shadow");
    }
  });

  it("accepts valid tooltip chrome colors and shadows", () => {
    const validColors = ["#ffffff", "rgba(0, 0, 0, 0.5)", "white", "var(--ck-surface)", "light-dark(#fff, #111)"];
    for (const color of validColors) {
      const chrome = readChromeOf({ tooltip: { background: color, crosshairColor: color } });
      expect(chrome.tip?.background, color).toBe(color);
      expect(chrome.tip?.crosshair, color).toBe(color);
    }
    const validShadows = [
      "none",
      "0 2px 4px #0002",
      "0 2px 8px rgba(0, 0, 0, 0.12), inset 0 1px 0 #fff",
      "0 2px 4px rgb(0 0 0 / 0.1)",
    ];
    for (const shadow of validShadows) {
      expect(readChromeOf({ tooltip: { shadow } }).tip?.shadow, shadow).toBe(shadow);
    }
  });

  it("mirrors validation in applyTipChrome()", () => {
    for (const color of badColors) {
      const host = document.createElement("div");
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("data-ck-chrome-bg", color);
      svg.setAttribute("data-ck-xhair", color);
      applyTipChrome(host, svg);
      expect(host.style.getPropertyValue("--ck-tip-bg"), color).toBe("");
      expect(host.style.getPropertyValue("--ck-xhair"), color).toBe("");
    }
    for (const shadow of badShadows) {
      const host = document.createElement("div");
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("data-ck-chrome-shadow", shadow);
      applyTipChrome(host, svg);
      expect(host.style.getPropertyValue("--ck-tip-shadow"), shadow).toBe("");
    }

    const host = document.createElement("div");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("data-ck-chrome-bg", "#ffffff");
    svg.setAttribute("data-ck-chrome-shadow", "0 2px 4px #0002");
    svg.setAttribute("data-ck-xhair", "#635bff");
    svg.setAttribute("data-ck-chrome-radius", "8");
    applyTipChrome(host, svg);
    expect(host.style.getPropertyValue("--ck-tip-bg")).toBe("#ffffff");
    expect(host.style.getPropertyValue("--ck-tip-shadow")).toBe("0 2px 4px #0002");
    expect(host.style.getPropertyValue("--ck-xhair")).toBe("#635bff");
    expect(host.style.getPropertyValue("--ck-tip-radius")).toBe("8px");

    const badRadiusHost = document.createElement("div");
    const badRadiusSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    badRadiusSvg.setAttribute("data-ck-chrome-radius", "8px;background:url(x)");
    applyTipChrome(badRadiusHost, badRadiusSvg);
    expect(badRadiusHost.style.getPropertyValue("--ck-tip-radius")).toBe("");

    expect(safeCssColor("var(--ck-series-1, var(--chart-1, light-dark(#2386fe, #58a9ff)))")).toBe(true);
    expect(safeShadow("0 2px 4px #0002")).toBe(true);
  });
});

describe("tooltip row.color validation", () => {
  it("neutralizes url() and escape payloads in both default and template tooltip rows", () => {
    for (const template of [undefined, "{name}: {value}"]) {
      const spec = lineSpec({
        legend: false,
        tooltip: template ? { template } : true,
      });
      const host = document.createElement("div");
      host.innerHTML = render(spec);
      document.body.append(host);
      const svg = host.querySelector("svg")!;
      // Simulate an external/malicious SVG stroke/fill leaking into row.color.
      const path = svg.querySelector("path[stroke]")!;
      path.setAttribute("stroke", "url(https://evil.example/track.png)");
      svg.querySelectorAll("circle[data-ck-i]").forEach((c) => c.setAttribute("fill", "u\\72l(https://evil.example)"));
      const ctl = attach(host, spec, { render });
      const plot = svg.querySelector("clipPath rect")!;
      const x = Number(plot.getAttribute("x")) + Number(plot.getAttribute("width")) * 0.5;
      svg.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: 80, bubbles: true }));
      const tip = host.querySelector("[data-ck-tip]") as HTMLElement;
      expect(tip.innerHTML).not.toContain("url(");
      expect(tip.innerHTML).not.toContain("\\72");
      expect(tip.querySelector(".ck-row i")?.getAttribute("style")).toBe("background:transparent");
      ctl.destroy();
      host.remove();
    }
  });
});

describe("drilldown children prototype guard", () => {
  it("ignores inherited properties on interaction.drilldown.children and allows own keys", () => {
    const childSpec = {
      type: "bar",
      data: [{ x: "A", y: 1 }],
      encoding: { x: "x", y: "y" },
      a11y: { alt: "Child chart." },
    };
    const children = Object.create({ secret: childSpec }) as Record<string, unknown>;
    children.own = childSpec;
    const spec = lineSpec({
      data: [
        { month: "secret", revenue: 10 },
        { month: "own", revenue: 20 },
      ],
      interaction: { drilldown: { key: "month", children } },
    });
    const host = document.createElement("div");
    host.innerHTML = render(spec);
    document.body.append(host);
    const svg = host.querySelector("svg")!;
    const circles = svg.querySelectorAll("circle");
    const secretDot = circles[0]!;
    secretDot.setAttribute("data-ck-name", "revenue");
    secretDot.setAttribute("data-ck-i", "0");
    const ownDot = circles[1]!;
    ownDot.setAttribute("data-ck-name", "revenue");
    ownDot.setAttribute("data-ck-i", "1");
    const ctl = attach(host, spec, { render });
    secretDot.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(host.querySelector("[data-ck-crumb]")).toBeNull();
    ownDot.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(host.querySelector("[data-ck-crumb]")).toBeTruthy();
    ctl.destroy();
    host.remove();
  });
});

describe("patchRoot() attribute allow/blocklist", () => {
  it("blocks copying on*, href, and xlink:href and removes pre-existing ones", () => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    el.setAttribute("onclick", "old()");
    el.setAttribute("href", "javascript:alert(1)");
    el.setAttribute("xlink:href", "https://evil.example");
    patchRoot(
      el,
      'width="100" viewBox="0 0 100 50" onclick="alert(1)" ONLOAD="alert(2)" href="javascript:x" xlink:href="javascript:y" XLINK:HREF="https://bad"',
    );
    expect(el.getAttribute("width")).toBe("100");
    expect(el.getAttribute("viewBox")).toBe("0 0 100 50");
    expect(el.getAttribute("onclick")).toBeNull();
    expect(el.getAttribute("ONLOAD")).toBeNull();
    expect(el.getAttribute("onload")).toBeNull();
    expect(el.getAttribute("href")).toBeNull();
    expect(el.getAttribute("xlink:href")).toBeNull();
    expect(el.getAttribute("XLINK:HREF")).toBeNull();
  });
});

describe("extra-tip tree outerHTML guard", () => {
  it("refuses to assign non-<svg markup to outerHTML", () => {
    const host = document.createElement("div");
    host.innerHTML = `<svg data-ck-type="tree" viewBox="0 0 100 40"><circle data-ck-id="n1" data-ck-mark="point" cx="20" cy="20" r="5"/></svg>`;
    document.body.append(host);
    setTreeRenderer(() => `<img src=x onerror=alert(1)>`);
    const ctl = attachExtraTip(host, { type: "tree", mark: {} });
    host.querySelector("[data-ck-id='n1']")!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(host.querySelector("img")).toBeNull();
    expect(host.querySelector("svg")).toBeTruthy();

    setTreeRenderer(() => `<svgx data-bad="1"></svgx>`);
    host.querySelector("[data-ck-id='n1']")!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(host.querySelector("svgx")).toBeNull();
    expect(host.querySelector("svg")).toBeTruthy();

    setTreeRenderer(() => `  <svg data-ck-type="tree" data-ok="1" viewBox="0 0 100 40"></svg>`);
    host.querySelector("[data-ck-id='n1']")!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(host.querySelector("svg")?.getAttribute("data-ok")).toBe("1");

    setTreeRenderer(() => null);
    ctl.destroy();
    host.remove();
  });
});

describe("buildScatterGrid() cell count cap", () => {
  it("coarsens cell size to keep cols * rows <= 262_144 and preserves nearest hit", () => {
    const px = new Float32Array([50_000]);
    const py = new Float32Array([50_000]);
    const index = new Int32Array([0]);
    const grid = buildScatterGrid(px, py, 1, ["#f00"], ["A"], index, 0, 0, 100_000, 100_000);
    expect(grid.cols * grid.rows).toBeLessThanOrEqual(262_144);
    expect(grid.cell).toBeGreaterThan(16);
    expect(nearestScatter(grid, 50_002, 50_001)?.index).toBe(0);

    const wide = buildScatterGrid(new Float32Array([10]), new Float32Array([8]), 1, ["#0f0"], ["B"], index, 0, 0, 1e9, 16);
    expect(wide.cols * wide.rows).toBeLessThanOrEqual(262_144);
    expect(wide.starts.length).toBe(wide.cols * wide.rows + 1);

    const bad = buildScatterGrid(new Float32Array([0]), new Float32Array([0]), 1, ["#00f"], ["C"], index, 0, 0, Number.NaN, -50);
    expect(bad.cols * bad.rows).toBe(1);
  });
});
