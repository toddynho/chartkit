// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { paintSpec } from "../canvas/paint";
import { resolveGeometry } from "../theme";
import { softDark, softLight } from "../themes/soft-colors";

const mini = {
  version: "1",
  type: "mini-area",
  data: Float64Array.from({ length: 256 }, (_, i) => i + 1),
  size: { width: 120 },
  a11y: { alt: "Daily visits" },
};

/** Capture the actual paints handed to the browser, including the dense fillRect path. */
function canvas() {
  const host = document.createElement("div");
  document.body.append(host);
  const gradient = { addColorStop: vi.fn() };
  const rects: { fill: unknown; alpha: number; height: number }[] = [];
  const ctx = {
    fillStyle: "", strokeStyle: "", lineWidth: 1, globalAlpha: 1,
    setTransform() {}, clearRect() {}, save() {}, restore() {}, beginPath() {}, closePath() {},
    rect() {}, clip() {}, setLineDash() {}, moveTo() {}, lineTo: vi.fn(), fill() {}, stroke() {},
    createLinearGradient: () => gradient,
    fillRect(_x: number, _y: number, _w: number, height: number) {
      rects.push({ fill: this.fillStyle, alpha: this.globalAlpha, height });
    },
  };
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(ctx as unknown as CanvasRenderingContext2D);
  return { host, ctx, rects, gradient };
}

afterEach(() => {
  vi.restoreAllMocks();
  document.body.replaceChildren();
});

describe("canvas palette", () => {
  it.each(["light", "dark"])("uses Soft's %s fill and stroke for the fast mini-area", (scheme) => {
    const { host, rects, gradient } = canvas();
    host.style.colorScheme = scheme;
    expect(paintSpec(host, mini)).toBe(true);
    expect(host.querySelector("svg")?.getAttribute("height")).toBe("40");
    const color = (scheme === "dark" ? softDark : softLight)[0];
    const { fillOpacity, compactStroke } = resolveGeometry(undefined);
    expect(gradient.addColorStop).toHaveBeenCalledWith(0, color);
    expect(gradient.addColorStop).toHaveBeenCalledWith(1, "transparent");
    expect(rects[0]).toMatchObject({ fill: gradient, alpha: fillOpacity });
    expect(rects[rects.length - 1]).toEqual({ fill: color, alpha: 1, height: compactStroke });
  });

  it("honors host variables, then lets an explicit mark palette override them", () => {
    const { host, ctx, gradient, rects } = canvas();
    host.style.cssText = "--ck-line-1:#802244;--ck-series-1:#aabbcc;--ck-line-width:3;--ck-area-opacity:0.25";
    expect(paintSpec(host, mini)).toBe(true);
    expect(gradient.addColorStop).toHaveBeenCalledWith(0, "#aabbcc");
    expect(rects[0]?.alpha).toBe(0.25);
    expect(rects[rects.length - 1]).toEqual({ fill: "#802244", alpha: 1, height: 3 });

    const mark = { palette: ["#007322"], strokeWidth: 4, gradient: false };
    expect(paintSpec(host, { ...mini, mark })).toBe(true);
    expect(ctx.fillStyle).toBe("#007322");
    expect(ctx.strokeStyle).toBe("#007322");
    expect(ctx.lineWidth).toBe(4);
  });

  it("spans a wider plot and follows a scheme change when the SVG is reused", () => {
    const { host, ctx } = canvas();
    const wide = { ...mini, size: { width: 640 } };
    host.style.colorScheme = "light";
    expect(paintSpec(host, wide)).toBe(true);
    const svg = host.querySelector("svg");
    expect(ctx.strokeStyle).toBe(softLight[0]);
    expect(ctx.lineTo.mock.calls.some(([x]) => x > 620)).toBe(true);
    host.style.colorScheme = "dark";
    expect(paintSpec(host, wide)).toBe(true);
    expect(host.querySelector("svg")).toBe(svg);
    expect(ctx.strokeStyle).toBe(softDark[0]);
  });

  it("honors forced Soft schemes even when the series and scale stay the same", () => {
    const { host, ctx } = canvas();
    host.style.colorScheme = "light";
    expect(paintSpec(host, { ...mini, theme: { preset: "soft", mode: "dark" } })).toBe(true);
    expect(ctx.strokeStyle).toBe(softDark[0]);
    expect(paintSpec(host, { ...mini, theme: { preset: "soft", mode: "light" } })).toBe(true);
    expect(ctx.strokeStyle).toBe(softLight[0]);
  });
});
