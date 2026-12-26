import {
  OPTION_GROUPS,
  getPath,
  optionBlocked,
  optionCatalog,
  readOption,
  resetOption,
  writeOption,
  type OptionField,
} from "@chartkitdev/core/options";
import type { ChartSpec } from "@chartkitdev/core";
import { softDark, softLight } from "@chartkitdev/core/themes/soft";
import { mount } from "@chartkitdev/vanilla";
import { chartkitCloudUrl } from "../data/cloud-url";
import { previewSize, readExplicitSize, type PreviewPreset } from "../data/preview-size";
import { readPlaygroundHash } from "../data/teach/spec";
import { ensurePlayHeading } from "./play-heading";
import { followsScheme, paintsHeading, stageSpec } from "./stage-spec";
import { switchChartType } from "../data/type-switch";
import { menuPosition } from "./menu-place";
import { optionEffect } from "../data/option-effect";
import { chartType, drawChart } from "../lib/paint-chart";
import { isRecord, pretty } from "../lib/spec-text";

interface ExampleSeed {
  slug: string;
  title: string;
  type: string;
  svg: string;
  spec: Record<string, unknown>;
}

interface PlayData {
  examples: ExampleSeed[];
}

type ModeName = "auto" | "light" | "dark";
type TabName = "options" | "spec" | "data";

interface IssueRow {
  severity: "error" | "warning" | "ok";
  text: string;
  action: string;
  path: string;
}

function paletteColors(path: string, view: { value: unknown; set: boolean }): string[] | undefined {
  if (path !== "mark.palette" && path !== "theme.tokens.series" && path !== "theme.tokens.lines") return;
  if (!view.set) return [];
  if (Array.isArray(view.value) && view.value.every((color) => typeof color === "string")) return view.value;
}

const RAIL_KEY = "ck-playground-rail";
const TAB_KEY = "ck-playground-tab";
const ZOOM_KEY = "ck-playground-zoom";
const ZOOM_STEPS = [50, 75, 100, 125, 150, 175, 200];
const CHEVRON = `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M10.2 3.2 5.4 8l4.8 4.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export function mountPlayground(root: HTMLElement, data: PlayData, examplesUrl?: string): void {
  const examples = data.examples.filter((item) => item.spec && typeof item.spec === "object");
  const storedRail = localStorage.getItem(RAIL_KEY);
  const narrow = window.matchMedia("(max-width: 1100px)").matches;
  const railOpen = storedRail === null ? !narrow : storedRail === "1";
  const tab = (localStorage.getItem(TAB_KEY) as TabName) || "options";

  const state = {
    examples,
    slug: examples[0]?.slug ?? "",
    spec: clone(examples[0]?.spec ?? {}),
    baseline: clone(examples[0]?.spec ?? {}),
    text: pretty(examples[0]?.spec ?? {}),
    good: clone(examples[0]?.spec ?? {}),
    tab: (["options", "spec", "data"] as TabName[]).includes(tab) ? tab : "options",
    size: "card" as PreviewPreset,
    mode: "auto" as ModeName,
    railOpen,
    zoom: readZoom(),
    search: "",
    setOnly: false,
    pasteOpen: false,
    copied: false,
    open: new Set<string>(["Essentials"]),
    unsupported: new Set<string>(),
    dirty: new Set<string>(),
    flash: new Set<string>(),
    hiddenY: [] as unknown[],
    issues: [] as IssueRow[],
    renderMs: 0,
    svg: "",
    valid: "ok" as "ok" | "warn" | "bad",
    warnCount: 0,
  };

  let paintGen = 0;
  let liveDestroy: (() => void) | null = null;

  root.classList.toggle("is-rail-closed", !state.railOpen);
  root.classList.toggle("is-rail-auto", storedRail === null);
  root.style.setProperty("--rail", state.railOpen ? "220px" : "52px");
  root.innerHTML = shell();
  bind(root);
  readHash();
  paintText();
  renderRail();
  renderTabs();
  renderPanel();
  renderPreviewChrome();
  paintZoom();
  void refresh();
  if (examplesUrl) {
    void fetch(examplesUrl)
      .then((response) => {
        if (!response.ok) throw new Error("Playground examples did not load");
        return response.json() as Promise<PlayData>;
      })
      .then((payload) => {
        const loaded = payload.examples.filter((item) => item.spec && typeof item.spec === "object");
        if (!loaded.length) return;
        examples.splice(0, examples.length, ...loaded);
        if (state.slug && !state.dirty.size) {
          const known = examples.find((item) => item.slug === state.slug);
          if (known) {
            state.baseline = clone(known.spec);
            paintText();
          }
        }
        renderRail();
      })
      .catch(() => {
        // Keep the inline starter example usable if the picker list fails to load.
      });
  }

  function shell(): string {
    return `
      <div class="play-work">
        <nav class="play-rail" aria-label="Examples">
          <div class="play-rail__head">
            <button type="button" class="play-rail__toggle" data-rail aria-expanded="true" title="Collapse examples" aria-label="Collapse examples">${CHEVRON}</button>
            <span>Examples</span>
            <em data-ex-count></em>
          </div>
          <div class="play-rail__list" data-examples></div>
          <div class="play-rail__foot">More in the <a href="/gallery">gallery →</a></div>
        </nav>
        <aside class="play-panel">
          <div class="play-tabs" role="tablist" data-tabs></div>
          <div data-panel style="display:flex;flex-direction:column;flex:1;min-height:0"></div>
          <div class="play-foot"><span data-foot-note></span><button type="button" data-foot-action></button></div>
        </aside>
        <section class="play-preview" tabindex="0">
          <div class="play-preview__bar">
            <span>Preview</span>
            <div class="play-seg" role="group" aria-label="Preview size" data-sizes></div>
            <div class="play-seg" role="group" aria-label="Color scheme" data-modes></div>
            <div class="play-preview__end">
            <div class="play-preview__actions">
              <button type="button" class="play-status is-ok" data-status><i></i><span>Valid</span></button>
              <button type="button" class="play-share" data-share>Share</button>
              <div class="play-export">
                <button type="button" data-export popovertarget="play-export-menu" aria-haspopup="menu" aria-expanded="false" aria-controls="play-export-menu">Export <span>▾</span></button>
                <div class="play-menu" id="play-export-menu" data-menu popover="auto" role="menu" aria-label="Export">
                  <button type="button" role="menuitem" data-exp="svg">SVG <em data-svg-size></em></button>
                  <button type="button" role="menuitem" data-exp="png">PNG · 2× <em data-png-size></em></button>
                  <button type="button" role="menuitem" data-exp="json">Spec JSON <em data-json-lines></em></button>
                  <hr role="separator" />
                  <button type="button" role="menuitem" data-exp="embed">Copy embed snippet</button>
                </div>
              </div>
            </div>
            <div class="play-zoom" data-zoom>
              <button type="button" data-zoom-out aria-label="Zoom out">−</button>
              <button type="button" data-zoom-fit title="Fit">100%</button>
              <button type="button" data-zoom-in aria-label="Zoom in">+</button>
            </div>
            </div>
          </div>
          <div class="play-canvas" data-canvas></div>
          <div class="play-foot">
            <button type="button" class="play-issue is-ok" data-issue><i></i><span></span><b></b></button>
            <em data-stats></em>
          </div>
        </section>
      </div>`;
  }

  function bind(host: HTMLElement) {
    host.querySelector<HTMLButtonElement>("[data-rail]")?.addEventListener("click", () => {
      state.railOpen = !state.railOpen;
      localStorage.setItem(RAIL_KEY, state.railOpen ? "1" : "0");
      root.classList.toggle("is-rail-closed", !state.railOpen);
      root.classList.remove("is-rail-auto");
      root.style.setProperty("--rail", state.railOpen ? "220px" : "52px");
      syncRail();
    });
    host.querySelector("[data-zoom-out]")?.addEventListener("click", () => stepZoom(-1));
    host.querySelector("[data-zoom-in]")?.addEventListener("click", () => stepZoom(1));
    host.querySelector("[data-zoom-fit]")?.addEventListener("click", () => setZoom(100));
    const preview = host.querySelector<HTMLElement>(".play-preview");
    preview?.addEventListener("mousedown", (event) => {
      const target = event.target as HTMLElement;
      if (target.closest("button, a, input, textarea, select")) return;
      preview.focus();
    });
    preview?.addEventListener("keydown", (event) => {
      if (!(event.metaKey || event.ctrlKey)) return;
      if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        stepZoom(1);
      } else if (event.key === "-" || event.key === "_") {
        event.preventDefault();
        stepZoom(-1);
      } else if (event.key === "0") {
        event.preventDefault();
        setZoom(100);
      }
    });
    host.querySelector("[data-share]")?.addEventListener("click", () => void share());
    bindExportMenu(host);
    host.querySelector("[data-status]")?.addEventListener("click", () => {
      host.querySelector<HTMLElement>("[data-issue]")?.focus();
    });
    host.querySelector("[data-tabs]")?.addEventListener("click", (event) => {
      const button = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-tab]");
      if (!button?.dataset.tab) return;
      setTab(button.dataset.tab as TabName);
    });
    host.querySelector("[data-sizes]")?.addEventListener("click", (event) => {
      const button = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-size]");
      if (!button?.dataset.size) return;
      state.size = button.dataset.size as PreviewPreset;
      renderPreviewChrome();
      void refresh();
    });
    host.querySelector("[data-modes]")?.addEventListener("click", (event) => {
      const button = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-mode]");
      if (!button?.dataset.mode) return;
      setMode(button.dataset.mode as ModeName);
    });
    host.querySelector("[data-foot-action]")?.addEventListener("click", () => footAction());
    host.querySelector("[data-issue]")?.addEventListener("click", () => {
      const issue = state.issues[0];
      if (!issue || issue.severity === "ok") return;
      if (issue.severity === "error" && issue.action === "Repair") {
        void repair();
        return;
      }
      jump(issue.path);
    });
    document.addEventListener("keydown", (event) => {
      const target = event.target as HTMLElement | null;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT");
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setTab("options");
        host.querySelector<HTMLInputElement>("[data-search]")?.focus();
      }
      if (typing) return;
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        const order: TabName[] = ["options", "spec", "data"];
        const index = order.indexOf(state.tab);
        const next = order[(index + (event.key === "ArrowRight" ? 1 : order.length - 1)) % order.length] ?? "options";
        event.preventDefault();
        setTab(next);
      }
    });
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
      if (state.mode === "auto") void refresh();
    });
    window.matchMedia("(max-width: 900px)").addEventListener("change", () => {
      void refresh(false);
    });
    return host;
  }

  function bindExportMenu(host: HTMLElement): void {
    const button = host.querySelector<HTMLButtonElement>("[data-export]");
    const menu = host.querySelector<HTMLElement>("[data-menu]");
    if (!button || !menu) return;
    const items = () => [...menu.querySelectorAll<HTMLButtonElement>("[role='menuitem']")];
    const place = () => {
      const anchor = button.getBoundingClientRect();
      const box = menu.getBoundingClientRect();
      const next = menuPosition(anchor, box, { width: window.innerWidth, height: window.innerHeight });
      menu.style.top = `${next.top}px`;
      menu.style.left = `${next.left}px`;
    };
    menu.addEventListener("toggle", (event) => {
      const open = (event as Event & { newState?: string }).newState === "open";
      button.setAttribute("aria-expanded", open ? "true" : "false");
      if (!open) return;
      place();
      items()[0]?.focus();
    });
    menu.addEventListener("click", (event) => {
      const item = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-exp]");
      if (!item) return;
      menu.hidePopover();
      void exportAs(item.dataset.exp ?? "");
    });
    menu.addEventListener("keydown", (event) => {
      const list = items();
      const index = list.indexOf(document.activeElement as HTMLButtonElement);
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const step = event.key === "ArrowDown" ? 1 : -1;
        list[(index + step + list.length) % list.length]?.focus();
      } else if (event.key === "Home") {
        event.preventDefault();
        list[0]?.focus();
      } else if (event.key === "End") {
        event.preventDefault();
        list[list.length - 1]?.focus();
      } else if (event.key === "Escape") {
        button.focus();
      }
    });
    window.addEventListener("resize", () => {
      if (menu.matches(":popover-open")) place();
    });
  }

  function readHash(): void {
    const loaded = readPlaygroundHash(location.hash);
    if (!loaded) return;
    const spec = loaded.spec;
    state.spec = clone(spec);
    state.good = clone(spec);
    state.baseline = clone(spec);
    state.text = pretty(spec);
    if (loaded.wrapped) {
      if (loaded.example) state.slug = loaded.example;
      if (loaded.size) state.size = loaded.size;
      state.mode = loaded.mode ?? modeOf(state.spec);
      const known = examples.find((item) => item.slug === state.slug);
      if (known) state.baseline = clone(known.spec);
      return;
    }
    state.slug = "";
    state.mode = modeOf(state.spec);
  }

  function rowsOf(spec: Record<string, unknown>): Record<string, unknown>[] {
    const data = spec.data;
    if (Array.isArray(data)) {
      if (data.every((row) => isRecord(row))) return data.map((row) => ({ ...row }));
      if (data.every((row) => typeof row === "number" || row == null)) return data.map((value, index) => ({ index, value }));
    }
    if (isRecord(data) && isRecord(data.columns)) {
      const columns = data.columns;
      const keys = Object.keys(columns);
      const length = Math.max(...keys.map((key) => (Array.isArray(columns[key]) ? columns[key].length : 0)));
      const rows: Record<string, unknown>[] = [];
      for (let i = 0; i < length; i++) {
        const row: Record<string, unknown> = {};
        for (const key of keys) row[key] = Array.isArray(columns[key]) ? columns[key][i] : "";
        rows.push(row);
      }
      return rows;
    }
    return [];
  }

  function fieldsFor(type: string): OptionField[] {
    return optionCatalog.filter((field) => (!field.appliesTo || field.appliesTo.includes(type)) && !optionBlocked(state.spec, field.path));
  }

  function supportedFields(fields: OptionField[]): OptionField[] {
    const type = chartType(state.spec);
    return fields.filter((field) => optionEffect(type, field.path).status !== "not-yet");
  }

  function setCount(fields: OptionField[]): number {
    return fields.filter((field) => readOption(state.spec, field).set).length;
  }

  function syncRail(): void {
    const button = root.querySelector<HTMLButtonElement>("[data-rail]");
    if (!button) return;
    const label = state.railOpen ? "Collapse examples" : "Expand examples";
    button.setAttribute("aria-expanded", state.railOpen ? "true" : "false");
    button.title = label;
    button.setAttribute("aria-label", label);
  }

  function renderRail(): void {
    const list = root.querySelector("[data-examples]");
    const count = root.querySelector("[data-ex-count]");
    if (count) count.textContent = String(examples.length);
    syncRail();
    if (!list) return;
    list.replaceChildren();
    for (const example of examples) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "play-ex";
      button.title = example.title;
      button.setAttribute("aria-pressed", String(example.slug === state.slug));
      if (example.slug === state.slug) button.classList.add("is-on");
      const thumb = document.createElement("span");
      thumb.className = "play-ex__thumb";
      thumb.innerHTML = example.svg;
      const copy = document.createElement("span");
      copy.className = "play-ex__copy";
      const name = document.createElement("strong");
      name.textContent = example.title;
      name.title = example.title;
      const meta = document.createElement("span");
      const rows = rowsOf(example.spec).length;
      meta.textContent = `${example.type} · ${rows} row${rows === 1 ? "" : "s"}`;
      copy.append(name, meta);
      button.append(thumb, copy);
      button.addEventListener("click", () => applyExample(example.slug));
      list.append(button);
    }
  }

  function renderTabs(): void {
    const host = root.querySelector("[data-tabs]");
    if (!host) return;
    const fields = supportedFields(fieldsFor(chartType(state.spec)));
    const lines = state.text.split("\n").length;
    const rows = rowsOf(state.good).length;
    const badges = [`${setCount(fields)} set`, `${lines} lines`, `${rows} rows`];
    host.replaceChildren();
    (["options", "spec", "data"] as TabName[]).forEach((name, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "play-tab";
      button.dataset.tab = name;
      button.setAttribute("role", "tab");
      button.setAttribute("aria-selected", state.tab === name ? "true" : "false");
      if (state.tab === name) button.classList.add("is-on");
      button.append(document.createTextNode(name === "options" ? "Options" : name === "spec" ? "Spec" : "Data"));
      const badge = document.createElement("b");
      badge.textContent = badges[index] ?? "";
      button.append(badge);
      host.append(button);
    });
  }

  function renderPanel(): void {
    const panel = root.querySelector("[data-panel]");
    if (!panel) return;
    const groups = root.querySelector(".play-groups");
    const table = root.querySelector(".play-table");
    const savedGroups = groups?.scrollTop ?? 0;
    const savedTable = table?.scrollTop ?? 0;
    const search = root.querySelector<HTMLInputElement>("[data-search]");
    const caret = search && document.activeElement === search ? search.selectionStart : null;
    panel.replaceChildren();
    if (state.tab === "options") panel.append(optionsView());
    else if (state.tab === "spec") panel.append(specView());
    else panel.append(dataView());
    const fields = supportedFields(fieldsFor(chartType(state.spec)));
    const note = root.querySelector("[data-foot-note]");
    const action = root.querySelector("[data-foot-action]");
    if (state.tab === "options") {
      if (note) note.textContent = `${setCount(fields)} of ${fields.length} set`;
      if (action) action.textContent = "Reset all";
    } else if (state.tab === "spec") {
      const bytes = new Blob([state.text]).size;
      if (note) note.textContent = `${state.text.split("\n").length} lines · ${(bytes / 1024).toFixed(1)} KB`;
      if (action) action.textContent = state.copied ? "Copied" : "Copy spec";
    } else {
      const rows = rowsOf(state.good);
      const cols = rows[0] ? Object.keys(rows[0]).length : 0;
      if (note) note.textContent = `${rows.length} rows · ${cols} fields`;
      if (action) action.textContent = "Download CSV";
    }
    const nextGroups = root.querySelector(".play-groups");
    const nextTable = root.querySelector(".play-table");
    if (nextGroups) nextGroups.scrollTop = savedGroups;
    if (nextTable) nextTable.scrollTop = savedTable;
    const nextSearch = root.querySelector<HTMLInputElement>("[data-search]");
    if (nextSearch && caret != null) {
      nextSearch.focus();
      nextSearch.setSelectionRange(caret, caret);
    }
    root.dataset.jsonFallbacks = String(fields.filter((field) => usesJson(field, state.spec, state.hiddenY)).length);
  }

  function optionsView(): HTMLElement {
    const wrap = document.createElement("div");
    wrap.className = "play-options";
    const search = document.createElement("div");
    search.className = "play-search";
    const input = document.createElement("input");
    input.type = "search";
    input.dataset.search = "";
    input.placeholder = "Search options…  e.g. legend, brand, axis";
    input.value = state.search;
    input.addEventListener("input", () => {
      state.search = input.value;
      renderPanel();
    });
    const filter = document.createElement("button");
    filter.type = "button";
    filter.className = "play-setonly";
    filter.setAttribute("aria-pressed", String(state.setOnly));
    if (state.setOnly) filter.classList.add("is-on");
    const fields = fieldsFor(chartType(state.spec));
    filter.textContent = `Set · ${setCount(supportedFields(fields))}`;
    filter.addEventListener("click", () => {
      state.setOnly = !state.setOnly;
      renderPanel();
    });
    search.append(input, filter);
    const groups = document.createElement("div");
    groups.className = "play-groups";
    const q = state.search.trim().toLowerCase();
    const essentials = fields.filter((field) => field.essential);
    const sections: { id: string; label: string; items: OptionField[] }[] = [
      { id: "Essentials", label: "Essentials", items: essentials },
      ...OPTION_GROUPS.map((group) => ({
        id: group,
        label: group,
        items: fields.filter((field) => field.group === group && !field.essential),
      })),
    ];
    let shown = 0;
    const typeName = chartType(state.spec);
    for (const section of sections) {
      let items = section.items;
      if (q) items = items.filter((field) => `${field.label} ${field.path} ${field.description}`.toLowerCase().includes(q));
      if (state.setOnly) items = items.filter((field) => readOption(state.spec, field).set);
      const ready = items.filter((field) => optionEffect(typeName, field.path).status !== "not-yet");
      const later = items.filter((field) => optionEffect(typeName, field.path).status === "not-yet");
      const reveal = Boolean(q || state.unsupported.has(section.id));
      const visible = reveal ? [...ready, ...later] : ready;
      if (!visible.length && !later.length) continue;
      shown += visible.length;
      const open = Boolean(q || state.setOnly || state.open.has(section.id));
      const box = document.createElement("div");
      box.className = "play-group";
      if (open) box.classList.add("is-open");
      const head = document.createElement("button");
      head.type = "button";
      const caret = document.createElement("i");
      caret.textContent = "▶";
      const title = document.createElement("span");
      title.textContent = section.label;
      const setHere = ready.filter((field) => readOption(state.spec, field).set).length;
      const badge = document.createElement("em");
      badge.textContent = setHere ? `${setHere} set · ${ready.length}` : String(ready.length || later.length);
      if (setHere) badge.classList.add("is-set");
      head.append(caret, title, badge);
      head.addEventListener("click", () => {
        if (state.open.has(section.id)) state.open.delete(section.id);
        else state.open.add(section.id);
        renderPanel();
      });
      box.append(head);
      if (open) {
        const body = document.createElement("div");
        body.className = "play-group__body";
        for (const field of visible) body.append(optionRow(field));
        if (later.length && !q) {
          const toggle = document.createElement("button");
          toggle.type = "button";
          toggle.className = "play-unsupported";
          toggle.textContent = reveal ? "Hide unsupported" : `Show unsupported (${later.length})`;
          toggle.addEventListener("click", () => {
            if (state.unsupported.has(section.id)) state.unsupported.delete(section.id);
            else state.unsupported.add(section.id);
            renderPanel();
          });
          body.append(toggle);
        }
        box.append(body);
      }
      groups.append(box);
    }
    wrap.append(search, groups);
    if (!shown) {
      const empty = document.createElement("div");
      empty.className = "play-empty";
      empty.append(`No options match “${state.search.trim()}”. `);
      const link = document.createElement("a");
      link.href = "/docs/options";
      link.textContent = "Search the docs →";
      empty.append(link);
      groups.append(empty);
    }
    return wrap;
  }

  function optionRow(field: OptionField): HTMLElement {
    const view = readOption(state.spec, field);
    const effect = optionEffect(chartType(state.spec), field.path);
    const row = document.createElement("div");
    row.className = "play-opt";
    row.dataset.path = field.path;
    if (effect.status === "not-yet") row.classList.add("is-unsupported");
    if (view.set) row.classList.add("is-set");
    const dot = document.createElement("span");
    dot.className = "play-opt__dot";
    const head = document.createElement("div");
    head.className = "play-opt__head";
    const label = document.createElement("strong");
    label.textContent = field.label;
    const path = document.createElement("a");
    path.href = field.docs;
    path.textContent = field.path;
    head.append(label, path);
    if (view.set) {
      const reset = document.createElement("button");
      reset.type = "button";
      reset.textContent = "Reset";
      reset.addEventListener("click", () => commit(field, undefined));
      head.append(reset);
    }
    const control = controlFor(field, view);
    if (effect.status === "not-yet") {
      control.inert = true;
      const nodes = [control, ...control.querySelectorAll("input, button, select, textarea")];
      for (const node of nodes) {
        if (node instanceof HTMLInputElement || node instanceof HTMLButtonElement || node instanceof HTMLSelectElement || node instanceof HTMLTextAreaElement) node.disabled = true;
      }
    }
    row.append(dot, head, control);
    if (effect.status === "not-yet") {
      const note = document.createElement("div");
      note.className = "play-opt__note";
      note.textContent = `Not yet supported for ${chartType(state.spec)}`;
      row.append(note);
    } else if (effect.hint) {
      const note = document.createElement("div");
      note.className = "play-opt__note";
      note.textContent = effect.hint;
      row.append(note);
    }
    if (field.description) {
      const help = document.createElement("div");
      help.className = "play-opt__help";
      help.textContent = firstSentence(field.description);
      help.title = field.description;
      row.append(help);
    }
    return row;
  }

  function controlFor(field: OptionField, view: { value: unknown; set: boolean; complex: boolean }): HTMLElement {
    if (field.path === "encoding.y" && (Array.isArray(getPath(state.spec, "encoding.y")) || state.hiddenY.length)) return seriesEditor();
    if (field.path === "mark.colorRules") return rulesEditor();
    const colors = paletteColors(field.path, view);
    if (colors) return paletteEditor(field, colors);
    if (view.complex || field.control === "json") {
      const area = document.createElement("textarea");
      area.className = "play-json";
      area.spellcheck = false;
      area.value = view.value === undefined ? "" : JSON.stringify(view.value, null, 2);
      area.addEventListener("change", () => {
        const text = area.value.trim();
        if (!text) {
          commit(field, undefined);
          return;
        }
        try {
          commit(field, JSON.parse(text) as unknown);
        } catch {
          area.setAttribute("aria-invalid", "true");
        }
      });
      return area;
    }
    if (field.control === "boolean" || field.storage === "union-boolean") {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "play-toggle";
      const on = view.value === true;
      if (on) button.classList.add("is-on");
      const track = document.createElement("i");
      button.append(track, document.createTextNode(on ? "On" : "Off"));
      button.addEventListener("click", () => commit(field, !on));
      return button;
    }
    const enums = field.enumValues ?? [];
    if (field.control === "enum" && enums.length > 0 && enums.length <= 4 && !view.complex) {
      const seg = document.createElement("div");
      seg.className = "play-mini";
      const current = view.value == null || view.value === "" ? "" : String(view.value);
      for (const value of enums) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = value;
        if (current === value) button.classList.add("is-on");
        button.addEventListener("click", () => commit(field, value));
        seg.append(button);
      }
      return seg;
    }
    if (field.control === "enum") {
      const select = document.createElement("select");
      const blank = document.createElement("option");
      blank.value = "";
      blank.textContent = field.defaultValue == null ? "—" : `${String(field.defaultValue)} · default`;
      select.append(blank);
      const current = view.value == null ? "" : String(view.value);
      const values = [...enums];
      if (current && !values.includes(current)) values.unshift(current);
      for (const value of values) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = value;
        select.append(option);
      }
      select.value = view.set ? current : "";
      select.addEventListener("change", () => commit(field, select.value));
      return select;
    }
    if (field.control === "color") {
      const wrap = document.createElement("div");
      wrap.className = "play-swatches";
      const current = typeof view.value === "string" ? view.value : "";
      const swatches = resolvedDark() ? [...softDark, "#f5f5f7"] : [...softLight, "#1d1d1f"];
      for (const hex of swatches) {
        const button = document.createElement("button");
        button.type = "button";
        button.title = hex;
        button.style.backgroundColor = hex;
        button.setAttribute("aria-label", `${field.label} ${hex}`);
        button.setAttribute("aria-pressed", String(current.toLowerCase() === hex));
        button.addEventListener("click", () => commit(field, hex));
        wrap.append(button);
      }
      const hex = document.createElement("input");
      hex.type = "text";
      hex.value = current;
      hex.setAttribute("aria-label", field.label);
      hex.spellcheck = false;
      hex.addEventListener("change", () => commit(field, hex.value.trim()));
      wrap.append(hex);
      return wrap;
    }
    if (field.control === "number") {
      const wrap = document.createElement("div");
      wrap.className = "play-step";
      const input = document.createElement("input");
      input.type = "number";
      if (typeof field.minimum === "number") input.min = String(field.minimum);
      if (typeof field.maximum === "number") input.max = String(field.maximum);
      const span = (field.maximum ?? 1) - (field.minimum ?? 0);
      input.step = field.coerce === "integer" ? "1" : span <= 2 ? "0.01" : "0.1";
      if (typeof view.value === "number") input.value = String(view.value);
      const stepBy = (dir: number) => {
        const base = input.value.trim() === "" ? Number(field.defaultValue ?? field.minimum ?? 0) : Number(input.value);
        const next = Math.round((base + dir * Number(input.step)) * 1000) / 1000;
        commit(field, next);
      };
      const minus = document.createElement("button");
      minus.type = "button";
      minus.textContent = "−";
      minus.addEventListener("click", () => stepBy(-1));
      const plus = document.createElement("button");
      plus.type = "button";
      plus.textContent = "+";
      plus.addEventListener("click", () => stepBy(1));
      input.addEventListener("change", () => {
        if (input.value.trim() === "") commit(field, undefined);
        else if (Number.isFinite(Number(input.value))) commit(field, Number(input.value));
      });
      wrap.append(minus, input, plus);
      return wrap;
    }
    const text = document.createElement("input");
    text.type = "text";
    text.value = view.value == null ? "" : String(view.value);
    if (field.defaultValue != null) text.placeholder = String(field.defaultValue);
    text.addEventListener("change", () => commit(field, text.value));
    return text;
  }

  function seriesEditor(): HTMLElement {
    const wrap = document.createElement("div");
    wrap.className = "play-series";
    const current = getPath(state.spec, "encoding.y");
    const items = Array.isArray(current) ? current : [];
    items.forEach((item, index) => wrap.append(seriesRow(item, index, true)));
    state.hiddenY.forEach((item, index) => wrap.append(seriesRow(item, index, false)));
    return wrap;
  }

  // Read the preview so custom palettes, theme overrides and thin strokes
  // use the same swatch in the editor as in the chart.
  function seriesColor(name: string): string | undefined {
    const chart = root.querySelector(".play-card__chart");
    if (!chart) return;
    const key = CSS.escape(name);
    const mark = chart.querySelector(`[data-ck-key="leg:${key}"]`)
      ?? chart.querySelector(`[data-ck-key="l:${key}"], [data-ck-key^="b:${key}:"]`);
    if (!mark) return;
    const style = getComputedStyle(mark);
    return style.fill === "none" ? style.stroke : style.fill;
  }

  function seriesRow(item: unknown, index: number, shown: boolean): HTMLElement {
    const row = document.createElement("div");
    row.className = "play-series__row";
    const field = typeof item === "string" ? item : isRecord(item) && typeof item.field === "string" ? item.field : `series ${index + 1}`;
    const name = isRecord(item) && typeof item.title === "string" ? item.title : field;
    const fallback = isRecord(item) && typeof item.color === "string" ? item.color : defaultColor(index);
    const swatch = document.createElement("i");
    swatch.style.backgroundColor = shown ? (seriesColor(name) || fallback) : "#dcdcd8";
    const label = document.createElement("span");
    label.textContent = name;
    label.style.color = shown ? "#17181a" : "#a0a2a7";
    const code = document.createElement("code");
    code.textContent = field;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = shown ? "Hide" : "Show";
    button.addEventListener("click", () => {
      const spec = clone(state.spec);
      const encoding = isRecord(spec.encoding) ? spec.encoding : {};
      const list = Array.isArray(encoding.y) ? [...encoding.y] : [];
      if (shown) {
        const [removed] = list.splice(index, 1);
        if (removed !== undefined) state.hiddenY.push(removed);
      } else {
        const [restored] = state.hiddenY.splice(index, 1);
        if (restored !== undefined) list.push(restored);
      }
      encoding.y = list;
      spec.encoding = encoding;
      state.dirty.add("encoding.y");
      setSpec(spec, true);
    });
    row.append(swatch, label, code, button);
    return row;
  }

  function rulesEditor(): HTMLElement {
    const wrap = document.createElement("div");
    wrap.className = "play-rules";
    const rules = getPath(state.spec, "mark.colorRules");
    const list = Array.isArray(rules) ? rules.filter(isRecord) : [];
    list.forEach((rule, index) => {
      const row = document.createElement("div");
      row.className = "play-rules__row";
      const when = document.createElement("input");
      when.type = "text";
      when.value = ruleWhen(rule);
      when.addEventListener("change", () => updateRule(index, { ...rule, ...parseWhen(when.value) }));
      const swatch = document.createElement("i");
      const color = typeof rule.color === "string" ? rule.color : defaultColor(0);
      swatch.style.backgroundColor = color;
      const hex = document.createElement("input");
      hex.type = "text";
      hex.value = color;
      hex.style.width = "86px";
      hex.addEventListener("change", () => updateRule(index, { ...rule, color: hex.value.trim() }));
      row.append(when, swatch, hex);
      wrap.append(row);
    });
    const add = document.createElement("button");
    add.type = "button";
    add.className = "play-add";
    add.textContent = "+ Add rule";
    add.addEventListener("click", () => {
      const spec = clone(state.spec);
      const mark = isRecord(spec.mark) ? spec.mark : {};
      const next = Array.isArray(mark.colorRules) ? [...mark.colorRules] : [];
      next.push({ color: defaultColor(2), gt: 0 });
      mark.colorRules = next;
      spec.mark = mark;
      state.dirty.add("mark.colorRules");
      setSpec(spec, true);
    });
    wrap.append(add);
    return wrap;
  }

  function updateRule(index: number, rule: Record<string, unknown>): void {
    const spec = clone(state.spec);
    const mark = isRecord(spec.mark) ? spec.mark : {};
    const next = Array.isArray(mark.colorRules) ? [...mark.colorRules] : [];
    next[index] = rule;
    mark.colorRules = next;
    spec.mark = mark;
    state.dirty.add("mark.colorRules");
    setSpec(spec, true);
  }

  function defaultColor(index: number): string {
    const palette = resolvedDark() ? softDark : softLight;
    return palette[index % palette.length];
  }

  function paletteEditor(field: OptionField, colors: string[]): HTMLElement {
    const wrap = document.createElement("div");
    wrap.className = "play-swatches";
    colors.forEach((color, index) => {
      const label = document.createElement("label");
      const chip = document.createElement("i");
      chip.style.backgroundColor = color;
      const input = document.createElement("input");
      input.type = "text";
      input.value = color;
      input.setAttribute("aria-label", `${field.label} color ${index + 1}`);
      input.spellcheck = false;
      input.addEventListener("input", () => { chip.style.backgroundColor = input.value.trim(); });
      input.addEventListener("change", () => {
        const next = [...colors];
        if (input.value.trim()) next[index] = input.value.trim();
        else next.splice(index, 1);
        commit(field, next.length ? next : undefined);
      });
      label.append(chip, input);
      wrap.append(label);
    });
    const add = document.createElement("button");
    add.type = "button";
    add.className = "play-add";
    add.textContent = "+ Add";
    add.addEventListener("click", () => commit(field, [...colors, defaultColor(colors.length)]));
    wrap.append(add);
    return wrap;
  }

  function specView(): HTMLElement {
    const wrap = document.createElement("div");
    wrap.className = "play-spec";
    const sub = document.createElement("div");
    sub.className = "play-sub";
    sub.textContent = "Edits here update the options. Highlighted lines are set by you.";
    const box = document.createElement("div");
    box.className = "play-specbox";
    const paint = document.createElement("pre");
    const area = document.createElement("textarea");
    area.spellcheck = false;
    area.value = state.text;
    area.addEventListener("input", () => {
      state.text = area.value;
      paintText(paint, area.value);
      window.clearTimeout(parseTimer);
      parseTimer = window.setTimeout(() => commitText(area.value), 300);
    });
    area.addEventListener("blur", () => commitText(area.value));
    area.addEventListener("scroll", () => {
      paint.scrollTop = area.scrollTop;
      paint.scrollLeft = area.scrollLeft;
    });
    paintText(paint, state.text);
    box.append(paint, area);
    wrap.append(sub, box);
    if (state.flash.size) {
      const line = paint.querySelector<HTMLElement>(".hot");
      if (line) area.scrollTop = Math.max(0, line.offsetTop - 48);
      state.flash.clear();
    }
    return wrap;
  }

  let parseTimer = 0;

  function paintText(paint?: HTMLElement, text = state.text): void {
    const host = paint ?? root.querySelector(".play-specbox pre");
    if (!host) return;
    const changed = new Set([...diffPaths(state.baseline, state.good), ...state.flash]);
    host.replaceChildren();
    for (const { line, path } of specLines(text)) {
      const row = document.createElement("div");
      if (path && changed.has(path)) row.classList.add("hot");
      const num = document.createElement("span");
      num.className = "ln";
      num.textContent = String(host.childElementCount + 1);
      row.append(num, document.createTextNode(line || " "));
      host.append(row);
    }
  }

  function commitText(text: string): void {
    try {
      const parsed = JSON.parse(text) as unknown;
      if (!isRecord(parsed)) throw new Error("Spec must be an object");
      const previousType = chartType(state.spec);
      const nextType = chartType(parsed);
      let spec = parsed;
      if (nextType && nextType !== previousType) {
        spec = switchChartType(parsed, nextType, examples, { keepSize: sizeEdited(parsed), fromType: previousType });
        if (JSON.stringify(spec) !== JSON.stringify(parsed)) {
          text = pretty(spec);
          const area = root.querySelector<HTMLTextAreaElement>(".play-specbox textarea");
          if (area) area.value = text;
        }
      }
      state.spec = spec;
      state.good = clone(spec);
      state.text = text;
      void refresh(false);
      if (state.tab === "options") renderPanel();
      renderTabs();
    } catch {
      state.valid = "bad";
      state.issues = [{ severity: "error", text: "Spec JSON could not be parsed. The last valid spec is still shown.", action: "", path: "" }];
      paintStatus();
    }
  }

  function dataView(): HTMLElement {
    const wrap = document.createElement("div");
    wrap.className = "play-data";
    const sub = document.createElement("div");
    sub.className = "play-sub";
    sub.append("Edit cells to see the chart update. Paste CSV or JSON to replace.");
    const paste = document.createElement("button");
    paste.type = "button";
    paste.textContent = "Paste…";
    paste.addEventListener("click", () => {
      state.pasteOpen = !state.pasteOpen;
      renderPanel();
    });
    sub.append(paste);
    wrap.append(sub);
    if (state.pasteOpen) {
      const box = document.createElement("div");
      box.className = "play-paste";
      const area = document.createElement("textarea");
      area.placeholder = "CSV with a header row, or a JSON array";
      const apply = document.createElement("button");
      apply.type = "button";
      apply.className = "play-add";
      apply.textContent = "Replace data";
      apply.addEventListener("click", () => {
        const next = parseData(area.value);
        if (!next) return;
        const spec = clone(state.spec);
        spec.data = next;
        state.pasteOpen = false;
        state.dirty.add("data");
        setSpec(spec, true);
      });
      box.append(area, apply);
      wrap.append(box);
    }
    const scroller = document.createElement("div");
    scroller.className = "play-table";
    const rows = rowsOf(state.good);
    const keys = rows[0] ? Object.keys(rows[0]) : [];
    if (!keys.length) {
      scroller.textContent = "This spec has no row table. Paste CSV or JSON.";
      wrap.append(scroller);
      return wrap;
    }
    const table = document.createElement("table");
    const head = document.createElement("tr");
    for (const key of keys) {
      const cell = document.createElement("th");
      cell.textContent = key;
      head.append(cell);
    }
    table.append(head);
    rows.forEach((row, index) => {
      const tr = document.createElement("tr");
      for (const key of keys) {
        const td = document.createElement("td");
        const input = document.createElement("input");
        const value = row[key];
        const numeric = typeof value === "number";
        input.type = numeric ? "number" : "text";
        input.value = value == null ? "" : String(value);
        input.addEventListener("change", () => {
          const spec = clone(state.spec);
          const data = rowsOf(spec);
          const edited = input.value;
          data[index] = { ...data[index], [key]: numeric && edited.trim() !== "" && Number.isFinite(Number(edited)) ? Number(edited) : edited };
          spec.data = writeData(spec.data, data);
          state.dirty.add("data");
          setSpec(spec, false);
        });
        td.append(input);
        tr.append(td);
      }
      table.append(tr);
    });
    scroller.append(table);
    wrap.append(scroller);
    return wrap;
  }

  function renderPreviewChrome(): void {
    const sizes = root.querySelector("[data-sizes]");
    const modes = root.querySelector("[data-modes]");
    sizes?.replaceChildren();
    modes?.replaceChildren();
    for (const [id, label] of [["card", "Card"], ["dashboard", "Dashboard"], ["full", "Full"]] as const) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.size = id;
      button.textContent = label;
      button.setAttribute("aria-pressed", String(state.size === id));
      if (state.size === id) button.classList.add("is-on");
      sizes?.append(button);
    }
    for (const [id, label] of [["auto", "Auto"], ["light", "Light"], ["dark", "Dark"]] as const) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.mode = id;
      button.textContent = label;
      button.setAttribute("aria-pressed", String(state.mode === id));
      if (state.mode === id) button.classList.add("is-on");
      modes?.append(button);
    }
  }

  function resolvedDark(): boolean {
    if (state.mode === "dark") return true;
    if (state.mode === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  const SIZE_FIELDS = ["size.width", "size.height", "size.aspectRatio"];

  function sizeEdited(spec: Record<string, unknown> = state.spec): boolean {
    if (SIZE_FIELDS.some((path) => state.dirty.has(path))) return true;
    const current = readExplicitSize(spec);
    const base = readExplicitSize(state.baseline);
    return current.width !== base.width || current.height !== base.height || current.aspectRatio !== base.aspectRatio;
  }

  async function refresh(rebuild = true): Promise<void> {
    const gen = ++paintGen;
    liveDestroy?.();
    liveDestroy = null;
    const started = performance.now();
    const size = previewSize(chartType(state.good), state.size, state.good);
    const view = stageSpec(state.good);
    if (state.mode === "auto" && resolvedDark() && !followsScheme(view.theme)) {
      if (typeof view.theme === "string") view.theme = { preset: view.theme, mode: "dark" };
      else if (isRecord(view.theme)) {
        if (view.theme.mode == null) view.theme = { ...view.theme, mode: "dark" };
      } else view.theme = { mode: "dark" };
    }
    const prev = isRecord(view.size) ? { ...view.size } : {};
    prev.width = size.width;
    if (size.height != null) prev.height = size.height;
    else delete prev.height;
    if (size.minHeight != null) prev.minHeight = size.minHeight;
    view.size = prev;
    try {
      state.svg = await paintSvg(view);
    } catch (error) {
      state.svg = "";
      state.issues = [{ severity: "error", text: error instanceof Error ? error.message : "Render failed", action: "Review", path: "" }];
    }
    state.renderMs = Math.max(1, Math.round(performance.now() - started));
    if (gen !== paintGen) return;
    const canvas = root.querySelector("[data-canvas]");
    if (canvas) {
      canvas.replaceChildren();
      const card = document.createElement("div");
      card.className = "play-card";
      if (resolvedDark()) card.classList.add("is-dark");
      const gutter = canvas ? Number.parseFloat(getComputedStyle(canvas).paddingLeft) + Number.parseFloat(getComputedStyle(canvas).paddingRight) : 0;
      const fitted = canvas ? Math.max(200, canvas.clientWidth - gutter) : size.width + 42;
      const cardWidth = Math.min(size.width + 42, fitted);
      const chartWidth = Math.max(120, cardWidth - 42);
      card.style.width = `${cardWidth}px`;
      const chart = document.createElement("div");
      chart.className = "play-card__chart";
      chart.dataset.ckLive = "1";
      chart.style.width = `${chartWidth}px`;
      chart.innerHTML = state.svg;
      const paintedHeight = Number(chart.querySelector("svg")?.getAttribute("height"));
      const natural = Number.isFinite(paintedHeight) && paintedHeight > 0 ? paintedHeight : (size.height ?? 240);
      const drawn = size.width > 0 ? Math.max(1, Math.round(natural * (chartWidth / size.width))) : natural;
      chart.style.height = `${drawn}px`;
      const kind = chartType(view);
      try {
        if (kind === "choropleth" || kind === "map-points") {
          const svg = chart.querySelector("svg");
          if (svg) {
            const { attach } = await import("@chartkitdev/geo");
            if (gen !== paintGen) return;
            const stop = attach(svg);
            liveDestroy = stop;
          }
        } else if (state.svg.includes("<svg") && kind !== "bar-list") {
          // The client mount registers core and extra charts. Bar list is painted
          // by renderBarList and stays as that SVG, the same as the home carousel.
          // The render wrapper keeps a card title the chart renderer does not draw.
          const handle = mount(chart, view as ChartSpec, {
            render: (spec) => ensurePlayHeading(drawChart(spec), spec as Record<string, unknown>),
          });
          if (gen !== paintGen) {
            handle.destroy();
            return;
          }
          liveDestroy = () => {
            handle.destroy();
            document.querySelectorAll("[data-ck-extra-tip]").forEach((node) => node.remove());
          };
        }
      } catch {
        chart.innerHTML = state.svg;
      }
      const alt = document.createElement("p");
      alt.className = "play-card__alt";
      const code = document.createElement("code");
      code.textContent = "alt";
      const sentence = document.createElement("span");
      sentence.textContent = altText(state.good);
      alt.append(code, sentence);
      if (!paintsHeading(state.good)) {
        const title = document.createElement("h2");
        title.className = "play-card__title";
        title.textContent = "Untitled";
        card.append(title);
      }
      card.append(chart, alt);
      const stage = document.createElement("div");
      stage.className = "play-stage";
      stage.append(card);
      canvas.append(stage);
      paintZoom();
    }
    const stats = root.querySelector("[data-stats]");
    const drawnHeight = Number(canvas?.querySelector(".play-card__chart svg")?.getAttribute("height"));
    const shownHeight = Number.isFinite(drawnHeight) && drawnHeight > 0 ? drawnHeight : (size.height ?? 0);
    if (stats) {
      const modeLabel = state.mode === "auto" ? "follows system" : state.mode;
      stats.textContent = `${size.width} × ${shownHeight + 70} px · ${modeLabel} · svg · ${state.renderMs} ms`;
    }
    const svgSize = root.querySelector("[data-svg-size]");
    const pngSize = root.querySelector("[data-png-size]");
    const jsonLines = root.querySelector("[data-json-lines]");
    if (svgSize) svgSize.textContent = `${(new Blob([state.svg]).size / 1024).toFixed(1)} KB`;
    if (pngSize) pngSize.textContent = `${size.width * 2} px`;
    if (jsonLines) jsonLines.textContent = `${state.text.split("\n").length} lines`;
    if (rebuild && state.tab === "options") renderPanel();
    renderTabs();
    await validateSoon();
  }

  let validateTimer = 0;
  function validateSoon(): Promise<void> {
    window.clearTimeout(validateTimer);
    return new Promise((resolve) => {
      validateTimer = window.setTimeout(() => {
        void runValidate().then(resolve);
      }, 150);
    });
  }

  async function runValidate(): Promise<void> {
    const type = chartType(state.good);
    let result: { ok?: boolean; errors?: { message?: string; path?: string; severity?: string }[]; warnings?: { message?: string; path?: string }[] };
    try {
      if (type === "choropleth" || type === "map-points") result = (await import("@chartkitdev/geo")).validate(state.good);
      else result = (await import("@chartkitdev/core/validate")).validate(state.good);
    } catch (error) {
      result = { ok: false, errors: [{ message: error instanceof Error ? error.message : "Validate failed", path: "" }] };
    }
    const errors = result.errors ?? [];
    const warnings = result.warnings ?? [];
    state.warnCount = warnings.length;
    state.valid = errors.length ? "bad" : warnings.length ? "warn" : "ok";
    state.issues = [
      ...errors.slice(0, 1).map((issue) => ({
        severity: "error" as const,
        text: issue.message ?? "Invalid spec",
        action: "Repair",
        path: jsonPath(issue.path),
      })),
      ...(!errors.length ? warnings.slice(0, 1).map((issue) => ({
        severity: "warning" as const,
        text: issue.message ?? "Warning",
        action: "Review",
        path: jsonPath(issue.path),
      })) : []),
    ];
    if (!state.issues.length) {
      state.issues = [{ severity: "ok", text: `Spec is valid. Renders in ${state.renderMs} ms.`, action: "", path: "" }];
    }
    paintStatus();
  }

  function paintStatus(): void {
    const button = root.querySelector<HTMLButtonElement>("[data-status]");
    if (button) {
      button.classList.remove("is-ok", "is-warn", "is-bad");
      const label = button.querySelector("span");
      if (state.valid === "bad") {
        button.classList.add("is-bad");
        if (label) label.textContent = "Invalid";
      } else if (state.valid === "warn") {
        button.classList.add("is-warn");
        if (label) label.textContent = `${state.warnCount} warning${state.warnCount === 1 ? "" : "s"}`;
      } else {
        button.classList.add("is-ok");
        if (label) label.textContent = "Valid";
      }
    }
    const issue = root.querySelector<HTMLButtonElement>("[data-issue]");
    const row = state.issues[0];
    if (issue && row) {
      issue.classList.remove("is-ok", "is-warn", "is-bad");
      issue.classList.add(row.severity === "error" ? "is-bad" : row.severity === "warning" ? "is-warn" : "is-ok");
      const text = issue.querySelector("span");
      const action = issue.querySelector("b");
      const dot = issue.querySelector("i");
      if (text) text.textContent = row.text;
      if (action) action.textContent = row.action;
      if (dot) dot.style.background = row.severity === "error" ? "#c24b3a" : row.severity === "warning" ? "#f59e0b" : "#2e9a5c";
    }
  }

  function jump(path: string): void {
    setTab("options");
    const field = optionCatalog.find((item) => item.path === path || path.startsWith(`${item.path}.`) || item.path.startsWith(`${path}.`));
    const group = field?.essential ? "Essentials" : field?.group;
    if (group) state.open.add(group);
    renderPanel();
    const wanted = field?.path || path;
    const row = [...root.querySelectorAll<HTMLElement>("[data-path]")].find((item) => item.dataset.path === wanted || item.dataset.path === path);
    row?.scrollIntoView({ block: "center" });
  }

  async function repair(): Promise<void> {
    const { repair: repairSpec } = await import("@chartkitdev/core/validate");
    const result = repairSpec(state.good);
    if (isRecord(result.spec)) {
      state.dirty.add("repair");
      setSpec(result.spec, true);
    }
  }

  function setType(type: string): void {
    if (!type || type === chartType(state.spec)) return;
    const spec = switchChartType(state.spec, type, examples, { keepSize: sizeEdited(), fromType: chartType(state.spec) });
    state.dirty.add("type");
    state.hiddenY = [];
    setSpec(spec, true);
  }

  function setMode(mode: ModeName): void {
    state.mode = mode;
    if (followsScheme(state.spec.theme)) {
      // For a scheme-aware chart the switch changes the host, just like an embedded chart.
      void refresh();
      renderPreviewChrome();
      return;
    }
    const spec = clone(state.spec);
    if (mode === "auto") {
      if (isRecord(spec.theme)) {
        delete spec.theme.mode;
        if (!Object.keys(spec.theme).length) delete spec.theme;
      }
    } else if (typeof spec.theme === "string") spec.theme = { preset: spec.theme, mode };
    else if (isRecord(spec.theme)) spec.theme.mode = mode;
    else spec.theme = { mode };
    state.dirty.add("theme.mode");
    setSpec(spec, true);
    renderPreviewChrome();
  }

  function commit(field: OptionField, value: unknown): void {
    if (field.path === "type" && typeof value === "string" && value) {
      setType(value);
      return;
    }
    const next = value === undefined ? resetOption(state.spec, field) : writeOption(state.spec, field, value);
    if (field.path === "theme.mode") {
      state.mode = modeOf(next);
      renderPreviewChrome();
    }
    state.dirty.add(field.path);
    state.flash.add(field.path);
    state.hiddenY = field.path === "encoding.y" ? state.hiddenY : state.hiddenY;
    setSpec(next, true);
  }

  function setSpec(spec: Record<string, unknown>, rebuild: boolean): void {
    state.spec = spec;
    state.good = clone(spec);
    state.text = pretty(spec);
    void refresh(rebuild);
    if (state.tab !== "options") renderPanel();
    else if (rebuild) renderPanel();
  }

  function applyExample(slug: string): void {
    const example = examples.find((item) => item.slug === slug);
    if (!example) return;
    state.slug = slug;
    state.baseline = clone(example.spec);
    state.hiddenY = [];
    state.dirty.clear();
    state.search = "";
    state.setOnly = false;
    state.pasteOpen = false;
    state.open = new Set(["Essentials"]);
    state.tab = "options";
    state.mode = modeOf(example.spec);
    localStorage.setItem(TAB_KEY, "options");
    setSpec(clone(example.spec), true);
    renderPreviewChrome();
    renderRail();
  }

  function setTab(tab: TabName): void {
    state.tab = tab;
    localStorage.setItem(TAB_KEY, tab);
    renderTabs();
    renderPanel();
  }

  function footAction(): void {
    if (state.tab === "options") {
      const example = examples.find((item) => item.slug === state.slug);
      if (example) applyExample(example.slug);
      else setSpec(clone(state.baseline), true);
      return;
    }
    if (state.tab === "spec") {
      void navigator.clipboard?.writeText(state.text);
      state.copied = true;
      renderPanel();
      window.setTimeout(() => {
        state.copied = false;
        if (state.tab === "spec") renderPanel();
      }, 1200);
      return;
    }
    download(`${filename()}.csv`, toCsv(rowsOf(state.good)), "text/csv");
  }

  function setZoom(next: number): void {
    const snapped = ZOOM_STEPS.reduce((best, step) => (Math.abs(step - next) < Math.abs(best - next) ? step : best), 100);
    state.zoom = snapped;
    localStorage.setItem(ZOOM_KEY, String(snapped));
    paintZoom();
  }

  function stepZoom(dir: number): void {
    const index = ZOOM_STEPS.indexOf(state.zoom);
    const next = ZOOM_STEPS[Math.min(ZOOM_STEPS.length - 1, Math.max(0, (index < 0 ? ZOOM_STEPS.indexOf(100) : index) + dir))];
    if (next != null) setZoom(next);
  }

  function paintZoom(): void {
    const label = root.querySelector("[data-zoom-fit]");
    if (label) label.textContent = `${state.zoom}%`;
    const out = root.querySelector<HTMLButtonElement>("[data-zoom-out]");
    const inn = root.querySelector<HTMLButtonElement>("[data-zoom-in]");
    if (out) out.disabled = state.zoom <= ZOOM_STEPS[0];
    if (inn) inn.disabled = state.zoom >= ZOOM_STEPS[ZOOM_STEPS.length - 1];
    const card = root.querySelector<HTMLElement>(".play-card");
    const stage = root.querySelector<HTMLElement>(".play-stage");
    if (!card || !stage) return;
    const zoom = state.zoom / 100;
    card.style.transform = "none";
    const width = card.offsetWidth;
    const height = card.offsetHeight;
    card.style.transform = `scale(${zoom})`;
    stage.style.width = `${Math.round(width * zoom)}px`;
    stage.style.height = `${Math.round(height * zoom)}px`;
  }

  async function share(): Promise<void> {
    const button = root.querySelector<HTMLButtonElement>("[data-share]");
    if (!button || button.disabled) return;
    button.disabled = true;
    try {
      const response = await fetch(`${chartkitCloudUrl()}/charts`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ spec: state.good }),
      });
      const body = (await response.json()) as { shareUrl?: unknown };
      if (!response.ok || typeof body.shareUrl !== "string") throw new Error("share");
      await navigator.clipboard.writeText(body.shareUrl);
      button.textContent = "Copied";
    } catch {
      button.textContent = "Share failed";
    }
    window.setTimeout(() => {
      button.textContent = "Share";
      button.disabled = false;
    }, 1200);
  }

  async function exportAs(kind: string): Promise<void> {
    if (kind === "svg") download(`${filename()}.svg`, exportSvg(state.svg, resolvedDark()), "image/svg+xml");
    else if (kind === "json") download(`${filename()}.json`, state.text, "application/json");
    else if (kind === "embed") {
      const snippet = `import { render } from "@chartkitdev/core/all";\n\nconst spec = ${state.text};\n\nrender(spec);\n`;
      await navigator.clipboard?.writeText(snippet);
    } else if (kind === "png") {
      const box = previewSize(chartType(state.good), state.size, state.good);
      const painted = Number(/height="([\d.]+)"/.exec(state.svg)?.[1]);
      const height = Number.isFinite(painted) && painted > 0 ? painted : (box.height ?? 240);
      const blob = await pngBlob(state.svg, box.width * 2, height * 2, resolvedDark());
      if (blob) downloadBlob(blob, `${filename()}.png`);
    }
  }

  function filename(): string {
    return state.slug || chartType(state.good) || "chart";
  }
}

function clone<T>(value: T): T {
  return structuredClone(value);
}

function readZoom(): number {
  const raw = Number(localStorage.getItem(ZOOM_KEY));
  return ZOOM_STEPS.includes(raw) ? raw : 100;
}

function modeOf(spec: Record<string, unknown>): ModeName {
  if (isRecord(spec.theme) && (spec.theme.mode === "light" || spec.theme.mode === "dark")) return spec.theme.mode;
  return "auto";
}

function usesJson(field: OptionField, spec: Record<string, unknown>, hiddenY: unknown[]): boolean {
  const view = readOption(spec, field);
  if (field.path === "encoding.y" && (Array.isArray(getPath(spec, "encoding.y")) || hiddenY.length)) return false;
  if (field.path === "mark.colorRules") return false;
  if (paletteColors(field.path, view)) return false;
  return view.complex || field.control === "json";
}

function specLines(text: string): { line: string; path: string }[] {
  const stack: { indent: number; key: string }[] = [];
  return text.split("\n").map((line) => {
    const match = /^(\s*)"((?:\\.|[^"\\])*)"\s*:/.exec(line);
    if (!match) return { line, path: "" };
    const indent = match[1]?.length ?? 0;
    while (stack.length && (stack[stack.length - 1]?.indent ?? 0) >= indent) stack.pop();
    const key = match[2] ?? "";
    const parent = stack.map((item) => item.key).join(".");
    stack.push({ indent, key });
    return { line, path: parent ? `${parent}.${key}` : key };
  });
}

function jsonPath(path: string | undefined): string {
  if (!path) return "";
  return path.replace(/^\//, "").replace(/\//g, ".").replace(/\.\d+(?=\.|$)/g, "");
}

function ruleWhen(rule: Record<string, unknown>): string {
  if (typeof rule.test === "string") return rule.test;
  if (typeof rule.gt === "number") return `> ${rule.gt}`;
  if (typeof rule.gte === "number") return `>= ${rule.gte}`;
  if (typeof rule.lt === "number") return `< ${rule.lt}`;
  if (typeof rule.lte === "number") return `<= ${rule.lte}`;
  if (typeof rule.eq === "number") return `= ${rule.eq}`;
  return "";
}

function parseWhen(text: string): Record<string, unknown> {
  const trimmed = text.trim();
  if (trimmed === "negative" || trimmed === "positive") return { test: trimmed };
  const match = /^(>=|<=|>|<|=)\s*(-?\d+(?:\.\d+)?)$/.exec(trimmed);
  if (!match) return {};
  const value = Number(match[2]);
  if (match[1] === ">") return { gt: value };
  if (match[1] === ">=") return { gte: value };
  if (match[1] === "<") return { lt: value };
  if (match[1] === "<=") return { lte: value };
  return { eq: value };
}

function altText(spec: Record<string, unknown>): string {
  const alt = isRecord(spec.a11y) && typeof spec.a11y.alt === "string" ? spec.a11y.alt.trim() : "";
  if (alt) return alt;
  const title = typeof spec.title === "string" && spec.title.trim() ? spec.title.trim() : "This chart";
  return `${title}. No alt text is set, so this sentence is generated from the title.`;
}

function diffPaths(base: unknown, next: unknown, prefix = ""): string[] {
  if (Object.is(base, next) || sameValue(base, next)) return [];
  if (Array.isArray(base) || Array.isArray(next)) return prefix ? [prefix] : [];
  if (!isRecord(base) || !isRecord(next)) return prefix ? [prefix] : [];
  const keys = new Set([...Object.keys(base), ...Object.keys(next)]);
  const out: string[] = [];
  for (const key of keys) {
    const path = prefix ? `${prefix}.${key}` : key;
    out.push(...diffPaths(base[key], next[key], path));
  }
  return out;
}

function sameValue(base: unknown, next: unknown): boolean {
  if (Object.is(base, next)) return true;
  if (Array.isArray(base) && Array.isArray(next)) return base.length === next.length && base.every((item, index) => sameValue(item, next[index]));
  if (!isRecord(base) || !isRecord(next) || Array.isArray(base) || Array.isArray(next)) return false;
  const keys = new Set([...Object.keys(base), ...Object.keys(next)]);
  for (const key of keys) if (!sameValue(base[key], next[key])) return false;
  return true;
}

function firstSentence(text: string): string {
  const trimmed = text.trim();
  const match = /^[\s\S]*?[.!?](?=\s|$)/.exec(trimmed);
  const sentence = match?.[0] ?? trimmed;
  return sentence.length > 220 ? `${sentence.slice(0, 217)}…` : sentence;
}

function writeData(current: unknown, rows: Record<string, unknown>[]): unknown {
  if (isRecord(current) && isRecord(current.columns)) {
    const columns: Record<string, unknown[]> = {};
    for (const row of rows) {
      for (const [key, value] of Object.entries(row)) {
        columns[key] ??= [];
        columns[key]?.push(value);
      }
    }
    return { ...current, columns };
  }
  if (Array.isArray(current) && current.every((item) => typeof item === "number" || item == null)) {
    return rows.map((row) => (typeof row.value === "number" ? row.value : Number(row.value) || 0));
  }
  return rows;
}

function parseData(text: string): unknown[] | null {
  const trimmed = text.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
    try {
      const parsed = JSON.parse(trimmed) as unknown;
      if (Array.isArray(parsed)) return parsed;
    } catch {
      return null;
    }
  }
  const lines = trimmed.split(/\r?\n/).filter((line) => line.trim());
  if (!lines.length) return null;
  const cells = lines.map((line) => line.split(",").map((cell) => cell.trim()));
  const header = cells[0] ?? [];
  const body = cells.slice(1);
  return body.map((row) => {
    const record: Record<string, unknown> = {};
    header.forEach((key, index) => {
      const value = row[index] ?? "";
      record[key || `col${index + 1}`] = value !== "" && Number.isFinite(Number(value)) ? Number(value) : value;
    });
    return record;
  });
}

function csvCell(value: unknown): string {
  if (value == null) return "";
  let text = String(value);
  if (typeof value === "string" && /^[=+\-@\t\r]/.test(text) && !/^-?\d+(?:\.\d+)?$/.test(text.trim())) {
    text = `'${text}`;
  }
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function toCsv(rows: Record<string, unknown>[]): string {
  const keys = rows[0] ? Object.keys(rows[0]) : [];
  const lines = [keys.map((key) => csvCell(key)).join(",")];
  for (const row of rows) lines.push(keys.map((key) => csvCell(row[key])).join(","));
  return lines.join("\n");
}

async function paintSvg(spec: Record<string, unknown>): Promise<string> {
  const type = chartType(spec);
  const svg =
    type === "choropleth" || type === "map-points"
      ? await (await import("@chartkitdev/geo")).render(spec)
      : drawChart(spec);
  return ensurePlayHeading(svg, spec);
}

/** A standalone image has no preview card to supply the chosen color scheme. */
function exportSvg(svg: string, dark: boolean, width?: number, height?: number): string {
  const doc = new DOMParser().parseFromString(svg, "image/svg+xml");
  const root = doc.documentElement;
  if (!(root instanceof SVGSVGElement)) return svg;
  root.style.colorScheme = dark ? "dark" : "light";
  root.style.color = dark ? "#f5f5f7" : "#1d1d1f";
  if (width != null && height != null) {
    root.setAttribute("width", String(width));
    root.setAttribute("height", String(height));
  }
  return new XMLSerializer().serializeToString(root);
}

function pngBlob(svg: string, width: number, height: number, dark: boolean): Promise<Blob | null> {
  const sized = exportSvg(svg, dark, width, height);
  const blob = new Blob([sized], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(null);
        return;
      }
      ctx.fillStyle = dark ? "#1c1c1e" : "#ffffff";
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(image, 0, 0, width, height);
      canvas.toBlob((png) => resolve(png));
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(null);
    };
    image.src = url;
  });
}

function download(name: string, text: string, type: string): void {
  downloadBlob(new Blob([text], { type }), name);
}

function downloadBlob(blob: Blob, name: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}
