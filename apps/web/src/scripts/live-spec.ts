import { chartType, drawChart } from "../lib/paint-chart";
import { applyTheme } from "../lib/spec-text";
import { paintField } from "./color-code";
import { mountOptionEditor } from "./option-editor";

interface IssueNode {
  code?: string;
  path?: string;
  message?: string;
}

function issuesOf(result: { errors?: IssueNode[] }): string[] {
  return (result.errors ?? []).map((error) => `${error.code ?? ""} ${error.path ?? ""} ${error.message ?? ""}`.trim());
}

const GEO = new Set(["choropleth", "map-points"]);

async function paintSvg(spec: unknown): Promise<string> {
  if (GEO.has(chartType(spec))) {
    const { render } = await import("@chartkitdev/geo");
    return render(spec);
  }
  return drawChart(spec);
}

function download(blob: Blob, name: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}

export function mountLiveSpec(root: HTMLElement): void {
  if (root.dataset.mounted === "1") return;
  root.dataset.mounted = "1";
  const mode = root.dataset.mode ?? "compact";
  const input = root.querySelector<HTMLTextAreaElement>("[data-spec-input]");
  const frame = root.querySelector<HTMLElement>("[data-preview]");
  const status = root.querySelector<HTMLElement>("[data-status]");
  const list = root.querySelector<HTMLElement>("[data-issues]");
  const themeSelect = root.querySelector<HTMLSelectElement>("[data-theme]");
  const exampleSelect = root.querySelector<HTMLSelectElement>("[data-example]");
  const play = root.querySelector<HTMLAnchorElement>("[data-play]");
  const docs = root.querySelector<HTMLAnchorElement>("[data-docs]");
  if (!input || !frame || !status) return;
  const preview = frame;
  const statusEl = status;
  const specInput = input;

  function syncDocs(source: string): void {
    if (!docs) return;
    let type = "";
    try {
      type = chartType(JSON.parse(source));
    } catch {
      type = "";
    }
    if (!type) {
      docs.hidden = true;
      return;
    }
    docs.hidden = false;
    docs.href = `/docs/charts/${encodeURIComponent(type)}`;
    docs.textContent = `Docs → ${type}`;
  }

  function storedExamples(): Record<string, unknown> | null {
    const node = root.querySelector("[data-example-specs]");
    if (!node?.textContent) return null;
    try {
      return JSON.parse(node.textContent) as Record<string, unknown>;
    } catch {
      return null;
    }
  }

  function syncPaint(): void {
    paintField(specInput);
  }

  let theme = themeSelect?.value ?? "site";
  let timer = 0;
  let keepStatus = false;
  let paintGen = 0;

  function showIssues(items: string[]): void {
    if (!list) return;
    list.replaceChildren();
    for (const item of items) {
      const li = document.createElement("li");
      li.textContent = item;
      list.append(li);
    }
  }

  function draw(source: string, themeName: string): void {
    let parsed: unknown;
    try {
      parsed = JSON.parse(source);
    } catch (error) {
      statusEl.textContent = error instanceof Error ? error.message : "Invalid JSON";
      showIssues([]);
      return;
    }
    const themed = themeName === "spec" ? parsed : applyTheme(parsed, themeName);
    const generation = ++paintGen;
    void paintSvg(themed)
      .then((svg) => {
        if (generation !== paintGen) return;
        preview.innerHTML = svg;
        preview.classList.toggle("chart-preset", themeName !== "site" && themeName !== "");
        if (play) play.href = `/playground#${encodeURIComponent(source)}`;
        syncDocs(source);
        if (keepStatus) {
          keepStatus = false;
          return;
        }
        statusEl.textContent =
          themeName === "site" ? "Rendered." : themeName === "spec" ? "Rendered with the spec theme." : `Rendered with the ${themeName} theme.`;
        showIssues([]);
      })
      .catch((error: unknown) => {
        if (generation !== paintGen) return;
        statusEl.textContent = error instanceof Error ? error.message : "Render failed";
      });
  }

  const optionsRoot = root.querySelector<HTMLElement>("[data-options]");
  const options = optionsRoot
    ? mountOptionEditor(optionsRoot, {
        read: () => specInput.value,
        write: (text) => {
          specInput.value = text;
          syncPaint();
          window.clearTimeout(timer);
          timer = window.setTimeout(() => draw(specInput.value, theme), 160);
        },
        onTheme: (value) => {
          if (!themeSelect) return;
          if (value && typeof value === "object") {
            themeSelect.value = "spec";
            theme = "spec";
            return;
          }
          if (typeof value === "string" && [...themeSelect.options].some((option) => option.value === value)) {
            themeSelect.value = value;
            theme = value;
            return;
          }
          themeSelect.value = "site";
          theme = "site";
        },
      })
    : null;

  input.addEventListener("input", () => {
    syncPaint();
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      draw(input.value, theme);
      options?.refresh();
    }, 160);
  });
  input.addEventListener("scroll", syncPaint);

  themeSelect?.addEventListener("change", () => {
    theme = themeSelect.value;
    draw(input.value, theme);
  });

  exampleSelect?.addEventListener("change", () => {
    const slug = exampleSelect.value;
    if (!slug) return;
    const spec = storedExamples()?.[slug];
    if (!spec) return;
    specInput.value = JSON.stringify(spec, null, 2);
    root.dataset.activeSlug = slug;
    syncPaint();
    draw(specInput.value, theme);
    options?.refresh(true);
  });

  if (mode === "full" && window.location.hash.length > 1) {
    try {
      const parsed = JSON.parse(decodeURIComponent(window.location.hash.slice(1))) as unknown;
      input.value = JSON.stringify(parsed, null, 2);
      if (exampleSelect) {
        const custom = document.createElement("option");
        custom.value = "";
        custom.textContent = "Shared spec";
        exampleSelect.prepend(custom);
        exampleSelect.value = "";
      }
      syncPaint();
      draw(input.value, theme);
      options?.refresh(true);
    } catch {
      statusEl.textContent = "The link hash is not JSON.";
    }
  }

  root.querySelector("[data-validate]")?.addEventListener("click", () => {
    void (async () => {
      let parsed: unknown;
      try {
        parsed = JSON.parse(input.value);
      } catch (error) {
        statusEl.textContent = error instanceof Error ? error.message : "Invalid JSON";
        return;
      }
      const result = GEO.has(chartType(parsed))
        ? (await import("@chartkitdev/geo")).validate(parsed)
        : (await import("@chartkitdev/core/validate")).validate(parsed);
      showIssues(issuesOf(result));
      statusEl.textContent = result.ok ? "Valid." : `${result.errors.length} diagnostic${result.errors.length === 1 ? "" : "s"}.`;
    })();
  });

  root.querySelector("[data-repair]")?.addEventListener("click", () => {
    void (async () => {
      let parsed: unknown;
      try {
        parsed = JSON.parse(input.value);
      } catch (error) {
        statusEl.textContent = error instanceof Error ? error.message : "Invalid JSON";
        return;
      }
      const { repair } = await import("@chartkitdev/core/validate");
      const result = repair(parsed);
      keepStatus = true;
      input.value = JSON.stringify(result.spec, null, 2);
      syncPaint();
      draw(input.value, theme);
      options?.refresh(true);
      showIssues(issuesOf(result));
      const count = result.applied.length;
      statusEl.textContent = count
        ? `Applied ${count} patch${count === 1 ? "" : "es"}. ${result.ok ? "Valid." : "Diagnostics remain."}`
        : result.ok
          ? "Already valid. Nothing to repair."
          : "No safe patch applied.";
    })();
  });

  root.querySelector("[data-share]")?.addEventListener("click", () => {
    void (async () => {
      const hash = `#${encodeURIComponent(input.value)}`;
      const url = `${window.location.origin}${window.location.pathname}${hash}`;
      window.history.replaceState(null, "", hash);
      try {
        await navigator.clipboard.writeText(url);
        statusEl.textContent = "Link copied.";
      } catch {
        statusEl.textContent = "Link updated in the address bar.";
      }
    })();
  });

  root.querySelector("[data-svg]")?.addEventListener("click", () => {
    const svg = preview.querySelector("svg")?.outerHTML ?? "";
    download(new Blob([svg], { type: "image/svg+xml" }), "chartkit.svg");
  });

  root.querySelector("[data-png]")?.addEventListener("click", () => {
    const sized = (preview.querySelector("svg")?.outerHTML ?? "").replace('width="100%"', 'width="640"');
    const blob = new Blob([sized], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const image = new Image();
    image.onload = () => {
      const scale = 2;
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth * scale;
      canvas.height = image.naturalHeight * scale;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const bg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#ffffff";
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((png) => {
        if (png) download(png, "chartkit.png");
      });
      URL.revokeObjectURL(url);
    };
    image.src = url;
  });

  syncPaint();
  syncDocs(input.value);
  mountSplits(root);
}

function mountSplits(root: HTMLElement): void {
  root.querySelectorAll<HTMLElement>("[data-split]").forEach((handle) => {
    handle.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      const which = handle.dataset.split;
      const startX = event.clientX;
      const spec = Number.parseFloat(getComputedStyle(root).getPropertyValue("--spec-w")) || 320;
      const opt = Number.parseFloat(getComputedStyle(root).getPropertyValue("--opt-w")) || 380;
      handle.setPointerCapture(event.pointerId);
      const move = (next: PointerEvent) => {
        const dx = next.clientX - startX;
        if (which === "spec") root.style.setProperty("--spec-w", `${Math.min(560, Math.max(240, spec + dx))}px`);
        else root.style.setProperty("--opt-w", `${Math.min(560, Math.max(300, opt - dx))}px`);
      };
      const up = () => {
        handle.removeEventListener("pointermove", move);
        handle.removeEventListener("pointerup", up);
      };
      handle.addEventListener("pointermove", move);
      handle.addEventListener("pointerup", up);
    });
    handle.addEventListener("keydown", (event) => {
      const step = event.shiftKey ? 40 : 16;
      const which = handle.dataset.split;
      const current = Number.parseFloat(getComputedStyle(root).getPropertyValue(which === "spec" ? "--spec-w" : "--opt-w")) || (which === "spec" ? 320 : 380);
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const delta = event.key === "ArrowRight" ? step : -step;
        const next = which === "spec" ? current + delta : current - delta;
        const clamped = which === "spec" ? Math.min(560, Math.max(240, next)) : Math.min(560, Math.max(300, next));
        root.style.setProperty(which === "spec" ? "--spec-w" : "--opt-w", `${clamped}px`);
      }
    });
  });
}
