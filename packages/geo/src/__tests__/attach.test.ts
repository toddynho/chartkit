/**
 * @vitest-environment jsdom
 */
import { describe, expect, it } from "vitest";
import { attach } from "../attach";
import { render } from "../render";

describe("attach", () => {
  it("shows a tooltip and selects a region from click and Enter", async () => {
    const svgText = await render({
      type: "choropleth",
      data: [{ id: "A", value: 3 }],
      encoding: { region: "id", color: "value" },
      mark: {
        geojson: {
          type: "FeatureCollection",
          features: [{ type: "Feature", id: "A", properties: { name: "Alpha" }, geometry: { type: "Polygon", coordinates: [[[0, 0], [1, 0], [1, 1], [0, 0]]] } }],
        },
      },
      a11y: { alt: "Alpha is 3." },
    });
    document.body.innerHTML = svgText;
    const svg = document.querySelector("svg");
    expect(svg).toBeTruthy();
    const selected: string[] = [];
    const detach = attach(svg as SVGSVGElement, { onSelect: (item) => selected.push(item.name) });
    const path = document.querySelector("[data-ck-name='Alpha']");
    expect(path?.getAttribute("tabindex")).toBe("0");
    path?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    path?.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    path?.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: 12, clientY: 14 }));
    const tip = document.querySelector("[data-ck-geo-tip]");
    expect(tip?.textContent).toContain("Alpha");
    expect(selected).toEqual(["Alpha", "Alpha"]);
    detach();
    expect(document.querySelector("[data-ck-geo-tip]")).toBeNull();
  });

  it("does not show a tooltip when tooltip is off", async () => {
    const svgText = await render({
      type: "choropleth",
      tooltip: false,
      data: [{ id: "A", value: 3 }],
      encoding: { region: "id", color: "value" },
      mark: {
        geojson: {
          type: "FeatureCollection",
          features: [{ type: "Feature", id: "A", properties: { name: "Alpha" }, geometry: { type: "Polygon", coordinates: [[[0, 0], [1, 0], [1, 1], [0, 0]]] } }],
        },
      },
      a11y: { alt: "Alpha is 3." },
    });
    expect(svgText).toContain('data-ck-tooltip="off"');
    document.body.innerHTML = svgText;
    const svg = document.querySelector("svg") as SVGSVGElement;
    const detach = attach(svg);
    const path = document.querySelector("[data-ck-name='Alpha']");
    path?.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: 12, clientY: 14 }));
    expect(document.querySelector("[data-ck-geo-tip]")).toBeNull();
    detach();
  });

  it("flips the card at the viewport edge and uses the map scheme on keyboard focus", () => {
    document.body.innerHTML = '<svg style="color-scheme:dark"><circle data-ck-name="Oslo" aria-label="Oslo, 42"/></svg>';
    const svg = document.querySelector("svg")!;
    const point = svg.querySelector("circle")!;
    const detach = attach(svg);
    const tip = document.querySelector<HTMLElement>("[data-ck-geo-tip]")!;
    Object.defineProperties(tip, { offsetWidth: { value: 180 }, offsetHeight: { value: 54 } });
    try {
      point.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: innerWidth - 1, clientY: innerHeight - 1 }));
      expect(tip.textContent).toBe("Oslo, 42");
      expect(Number.parseInt(tip.style.left) + tip.offsetWidth).toBeLessThanOrEqual(innerWidth - 8);
      expect(Number.parseInt(tip.style.top) + tip.offsetHeight).toBeLessThanOrEqual(innerHeight - 8);
      svg.dispatchEvent(new MouseEvent("mouseleave"));
      expect(tip.style.display).toBe("none");
      point.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
      expect(tip.style.display).toBe("block");
      expect(tip.style.colorScheme).toBe("dark");
      expect(Number.parseInt(tip.style.top)).toBeGreaterThanOrEqual(8);
      point.dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
      expect(tip.style.display).toBe("none");
    } finally {
      detach();
    }
    expect(tip.isConnected).toBe(false);
  });
});
