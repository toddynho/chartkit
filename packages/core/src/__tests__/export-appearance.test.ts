// @vitest-environment jsdom
import { afterEach, expect, it } from "vitest";
import { render } from "../all";
import { exportScheme, toSVG } from "../export";
import { armExport } from "../export-menu";

const spec = {
  version: "1", type: "line", data: [{ x: "A", y: 1 }, { x: "B", y: 2 }],
  encoding: { x: "x", y: "y" }, theme: { preset: "soft", mode: "dark" },
  a11y: { alt: "Two values." },
};

function chart() {
  document.body.innerHTML = render(spec);
  return document.querySelector("svg")!;
}
afterEach(() => document.body.replaceChildren());

it("saves the active scheme and chart colours in a standalone SVG", () => {
  const svg = chart();
  svg.classList.add("host");
  const style = document.createElement("style");
  style.textContent = ".host{--ck-series-1:#305cad;--ck-unrelated:#abcdef}";
  document.body.append(style);
  const before = svg.outerHTML;
  const xml = toSVG(svg);
  const doc = new DOMParser().parseFromString(xml, "image/svg+xml");
  expect(doc.querySelector("parsererror")).toBeNull();
  const saved = doc.querySelector("svg")!;
  expect(saved.style.colorScheme).toBe("dark");
  expect(saved.style.getPropertyValue("--ck-series-1").trim()).toBe("#305cad");
  expect(xml).not.toContain("--ck-unrelated");
  expect(svg.outerHTML).toBe(before);
  svg.style.colorScheme = "light";
  expect(exportScheme(svg)).toBe("light");
});

it("keeps the export menu in the chart scheme and closes when focus leaves", () => {
  const svg = chart();
  const destroy = armExport(svg, () => spec, ["svg", "png"]);
  const button = document.querySelector<HTMLButtonElement>(".ck-export")!;
  expect(button.parentElement?.style.colorScheme).toBe("dark");
  button.click();
  expect(document.activeElement?.textContent).toBe("SVG");
  document.activeElement!.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, key: "ArrowDown" }));
  expect(document.activeElement?.textContent).toBe("PNG");
  const outside = document.createElement("button");
  document.body.append(outside);
  outside.focus();
  expect(button.getAttribute("aria-expanded")).toBe("false");
  destroy();
  expect(document.querySelector(".ck-export-menu")).toBeNull();
});
