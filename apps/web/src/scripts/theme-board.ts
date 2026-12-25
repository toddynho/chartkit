import { readPlaygroundHash } from "../data/teach/spec";

const board = document.querySelector<HTMLElement>("[data-looks]");
if (board) {
  const detail = board.querySelector<HTMLElement>("[data-look-detail]");
  const stages = board.querySelectorAll<HTMLElement>("[data-look]");
  const buttons = board.querySelectorAll<HTMLButtonElement>("[data-look-id]");
  const schemeGroup = board.querySelector<HTMLElement>(".look-scheme");
  const schemes = board.querySelectorAll<HTMLButtonElement>("[data-look-scheme]");
  const preview = (stage: HTMLElement) => {
    const fixed = stage.dataset.look === "midnight";
    if (schemeGroup) schemeGroup.hidden = fixed;
    const mode = fixed ? "dark" : board.dataset.scheme;
    // Preserve the selected host in Playground without changing the example spec.
    stage.querySelectorAll<HTMLAnchorElement>("a.chart-edit").forEach((link) => {
      const loaded = readPlaygroundHash(link.hash);
      if (loaded) link.hash = encodeURIComponent(JSON.stringify({ spec: loaded.spec, mode }));
    });
  };
  const show = (id: string) => {
    stages.forEach((stage) => {
      stage.hidden = stage.dataset.look !== id;
    });
    buttons.forEach((button) => {
      const on = button.dataset.lookId === id;
      button.setAttribute("aria-pressed", on ? "true" : "false");
      button.classList.toggle("btn-primary", on);
      button.classList.toggle("btn-secondary", !on);
    });
    const stage = board.querySelector<HTMLElement>(`[data-look="${id}"]`);
    if (detail && stage?.dataset.detail) detail.textContent = stage.dataset.detail;
    if (stage) preview(stage);
  };
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.lookId) show(button.dataset.lookId);
    });
  });
  schemes.forEach((button) => {
    button.addEventListener("click", () => {
      board.dataset.scheme = button.dataset.lookScheme;
      schemes.forEach((choice) => choice.setAttribute("aria-pressed", String(choice === button)));
      const stage = board.querySelector<HTMLElement>("[data-look]:not([hidden])");
      if (stage) preview(stage);
    });
  });
  show("soft");
}
