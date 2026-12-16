import { cardBorder, cardSurface, cardText } from "./interact/card";
import { exportScheme, saveBlob, toCSV, toPNG, toSVG } from "./export";

/**
 * Keyboard menu beside the SVG. Loaded only when `interaction.export` is set,
 * so tooltip-only interact does not pay for canvas code.
 */
export function armExport(svg: SVGElement, readSpec: () => { data?: unknown }, formats: string[]): () => void {
  const host = svg.parentElement;
  if (!host || formats.length === 0) return () => {};
  const wrap = document.createElement("div");
  wrap.className = "ck-export-menu";
  wrap.style.cssText = `position:relative;display:flex;justify-content:flex-end;font:500 12px/1.35 var(--ck-font-family,system-ui,sans-serif);color:${cardText}`;
  wrap.style.colorScheme = svg.style.colorScheme;
  const surface = `color:inherit;background:${cardSurface};border:${cardBorder};`;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "ck-export";
  button.textContent = "Export";
  button.setAttribute("aria-haspopup", "menu");
  button.setAttribute("aria-expanded", "false");
  button.style.cssText = surface + "font:inherit;border-radius:8px;padding:6px 10px;cursor:pointer";
  const menu = document.createElement("div");
  menu.setAttribute("role", "menu");
  menu.hidden = true;
  menu.setAttribute("aria-label", "Export format");
  menu.style.cssText = surface + "position:absolute;top:100%;right:0;z-index:6;min-width:106px;margin-top:4px;padding:4px;border-radius:11px;box-shadow:0 8px 24px #0002";
  const items: HTMLButtonElement[] = [];
  for (const format of formats) {
    const item = document.createElement("button");
    item.type = "button";
    item.setAttribute("role", "menuitem");
    item.dataset.format = format;
    item.textContent = format.toUpperCase();
    item.tabIndex = -1;
    item.style.cssText = "display:block;width:100%;text-align:left;font:inherit;color:inherit;border:0;border-radius:7px;background:transparent;padding:7px 9px;cursor:pointer";
    item.onfocus = () => { item.style.background = "light-dark(#0000000d,#ffffff1a)"; };
    item.onblur = () => { item.style.background = "transparent"; };
    items.push(item);
    menu.append(item);
  }
  wrap.append(button, menu);
  svg.insertAdjacentElement("beforebegin", wrap);

  let open = false;
  let index = 0;
  const setOpen = (next: boolean) => {
    open = next;
    menu.hidden = !next;
    button.setAttribute("aria-expanded", next ? "true" : "false");
  };
  const focusItem = (next: number) => {
    if (items.length === 0) return;
    index = (next + items.length) % items.length;
    items[index]?.focus();
  };
  const run = (format: string) => {
    const done = () => {
      setOpen(false);
      button.focus();
    };
    if (format === "csv") {
      saveBlob("chart.csv", new Blob([toCSV(readSpec())], { type: "text/csv;charset=utf-8" }));
      done();
      return;
    }
    if (format === "svg") {
      saveBlob("chart.svg", new Blob([toSVG(svg)], { type: "image/svg+xml;charset=utf-8" }));
      done();
      return;
    }
    const background = exportScheme(svg) === "dark" ? "#1c1c1e" : "#ffffff";
    void toPNG(svg, { scale: 2, background }).then((url) => {
      const link = document.createElement("a");
      link.href = url;
      link.download = "chart.png";
      link.click();
      done();
    });
  };

  const onButtonKey = (event: KeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen(true);
      focusItem(0);
    }
  };
  const onMenuKey = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      button.focus();
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      focusItem(index + 1);
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      focusItem(index - 1);
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const format = items[index]?.dataset.format;
      if (format) run(format);
    }
  };
  const onClick = (event: Event) => {
    const target = event.target as Element | null;
    if (target === button) {
      if (open) setOpen(false);
      else {
        setOpen(true);
        focusItem(0);
      }
      return;
    }
    const item = target?.closest?.("[role='menuitem']") as HTMLButtonElement | null;
    if (item && menu.contains(item) && item.dataset.format) run(item.dataset.format);
  };
  const closeOnExit = (event: FocusEvent) => {
    if (!wrap.contains(event.relatedTarget as Node | null)) setOpen(false);
  };
  wrap.addEventListener("focusout", closeOnExit);
  button.addEventListener("keydown", onButtonKey);
  menu.addEventListener("keydown", onMenuKey);
  wrap.addEventListener("click", onClick);
  return () => {
    wrap.removeEventListener("focusout", closeOnExit);
    button.removeEventListener("keydown", onButtonKey);
    menu.removeEventListener("keydown", onMenuKey);
    wrap.removeEventListener("click", onClick);
    wrap.remove();
  };
}
