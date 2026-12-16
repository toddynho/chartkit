/** Interactive surfaces use the host's theme first, with Soft fallbacks. */
export const cardSurface = "var(--ck-surface,light-dark(#ffffff,#2c2c2e))";
export const cardText = "var(--ck-text,light-dark(#1d1d1f,#f5f5f7))";
export const cardMuted = "var(--ck-muted,var(--ck-text,light-dark(#6e6e73,#a1a1a6)))";
export const cardBorder = "1px solid light-dark(#1d1d1f1a,#f5f5f724)";

/** Shared by both tooltips. Keep the table and navigator bundle free of tooltip CSS. */
export const cardCss = /* @__PURE__ */ (() =>
  "z-index:5;pointer-events:none;box-sizing:border-box;width:max-content;overflow-wrap:anywhere;text-align:left;" +
  `padding:11px 14px;border:${cardBorder};border-radius:var(--ck-tip-radius,13px);` +
  `background:var(--ck-tip-bg,${cardSurface});color:${cardText};` +
  "box-shadow:var(--ck-tip-shadow,0 2px 6px #1d1d1f0a,0 12px 32px -8px #1d1d1f29);" +
  "font:13px/1.45 var(--ck-font-family,system-ui,sans-serif);letter-spacing:-.015em;font-variant-numeric:tabular-nums;")();

export const clipCss = ".ck-clip{position:absolute;top:0;left:0;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}";
