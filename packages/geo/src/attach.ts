import type { GeoSelection } from "./types";

function read(el: Element): GeoSelection {
  const raw = el.getAttribute("data-ck-value");
  return {
    index: Number(el.getAttribute("data-ck-i") ?? "-1"),
    id: el.getAttribute("data-ck-id") ?? "",
    name: el.getAttribute("data-ck-name") ?? "",
    value: raw == null || raw === "" ? null : Number(raw),
    kind: el.localName === "path" ? "region" : "point",
  };
}

/** Keep a gutter and flip away from the nearest viewport edge. */
function offset(point: number, size: number, limit: number): number {
  const before = point + size + 24 > limit && point > limit / 2;
  return Math.max(8, Math.min(limit - size - 8, before ? point - size - 16 : point + 16));
}

/** Hover, focus, and Enter/Space on regions and points. Returns a detach function. `tooltip: false` on the spec is stamped `data-ck-tooltip="off"` and skips the hover card. */
export function attach(svg: SVGSVGElement, options: { onSelect?: (item: GeoSelection) => void; tooltip?: boolean } = {}): () => void {
  const quiet = options.tooltip === false || svg.getAttribute("data-ck-tooltip") === "off";
  const doc = svg.ownerDocument;
  const tip = doc.createElement("div");
  tip.setAttribute("data-ck-geo-tip", "");
  tip.setAttribute("role", "tooltip");
  const style = tip.style;
  style.cssText =
    "position:fixed;z-index:40;pointer-events:none;display:none;box-sizing:border-box;width:max-content;max-width:min(280px,100vw - 16px);overflow-wrap:anywhere;" +
    "padding:11px 14px;border:1px solid light-dark(#1d1d1f1a,#f5f5f724);border-radius:13px;" +
    "background:light-dark(#ffffff,#2c2c2e);color:light-dark(#1d1d1f,#f5f5f7);box-shadow:0 2px 6px #1d1d1f0a,0 12px 32px -8px #1d1d1f29;" +
    "font:13px/1.45 var(--ck-font-family,system-ui);letter-spacing:-.015em;font-variant-numeric:tabular-nums";
  if (!quiet) doc.body.append(tip);

  function handle(event: MouseEvent | FocusEvent | KeyboardEvent) {
    const el = event.target instanceof Element && event.target.closest("[data-ck-name]");
    if (event.type === "click" || event instanceof KeyboardEvent) {
      if (!el) return;
      if (event instanceof KeyboardEvent) {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
      }
      options.onSelect?.(read(el));
      return;
    }
    if (quiet) return;
    const label = el && (event.type === "mousemove" || event.type === "focusin") && (el.querySelector("title")?.textContent || el.getAttribute("aria-label"));
    if (!label) {
      style.display = "none";
      return;
    }
    if (tip.textContent !== label) tip.textContent = label;
    if (style.display === "none") {
      style.colorScheme = getComputedStyle(svg).colorScheme;
      style.display = "block";
    }
    let x: number, y: number;
    if (event instanceof MouseEvent) {
      x = event.clientX;
      y = event.clientY;
    } else {
      const box = el.getBoundingClientRect();
      x = box.left + box.width / 2;
      y = box.top;
    }
    const left = offset(x, tip.offsetWidth, innerWidth);
    const top = offset(y, tip.offsetHeight, innerHeight);
    style.left = `${left}px`;
    style.top = `${top}px`;
  }

  const events = ["mousemove", "mouseleave", "focusin", "focusout", "click", "keydown"] as const;
  for (const name of events) svg.addEventListener(name, handle);
  return () => {
    for (const name of events) svg.removeEventListener(name, handle);
    tip.remove();
  };
}
