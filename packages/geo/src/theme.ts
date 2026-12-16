import { hex, mixHex as mix, SOFT_POINTS, SOFT_SURFACE } from "./color";
import { isRecord } from "./spec";

export interface Chrome {
  water: string;
  /** Neutral land for a points map. Choropleth no-data stays the hatch. */
  land: string;
  nodata: string;
  border: string;
  text: string;
  muted: string;
  accent: string;
  scheme: "light" | "dark" | "";
}

const NAMED: Record<string, [string, string, string]> = {
  midnight: ["#0c0c0c", "#ffffff", "#8a8a8a"],
  obsidian: ["#282c34", "#abb2bf", "#828997"],
  neon: ["#1a1b26", "#c0caf5", "#565f89"],
  mocha: ["#1e1e2e", "#cdd6f4", "#a6adc8"],
  slate: ["#0d1117", "#f0f6fc", "#8b949e"],
  owl: ["#011627", "#d6deeb", "#7fdbca"],
  retro: ["#262335", "#ffffff", "#848bbd"],
  mono: ["#000000", "#ededed", "#888888"],
  arctic: ["#2e3440", "#eceff4", "#d8dee9"],
  copper: ["#282828", "#ebdbb2", "#a89984"],
  emerald: ["#0a0a0a", "#fafafa", "#a3a3a3"],
  orchid: ["#282a36", "#f8f8f2", "#6272a4"],
  rose: ["#191724", "#e0def4", "#908caa"],
  latte: ["#eff1f5", "#4c4f69", "#6c6f85"],
  pearl: ["#fafafa", "#383a42", "#696c77"],
  silver: ["#ffffff", "#24292f", "#586069"],
  sunset: ["#ffffff", "#111827", "#6b7280"],
};

const LIGHT = new Set(["latte", "pearl", "silver", "sunset"]);

function solid(bg: string, text: string, muted: string, dark: boolean): Chrome {
  return {
    water: dark ? mix(bg, "#16324a", 0.55) : mix(bg, "#c5dff0", 0.72),
    land: dark ? mix(bg, "#c8bfb0", 0.34) : mix(bg, "#efe6d6", 0.92),
    nodata: dark ? mix(bg, "#c4b8a8", 0.22) : mix(bg, "#8a8175", 0.22),
    border: dark ? mix(bg, text, 0.42) : mix(bg, "#1d1d1f", 0.28),
    text,
    muted,
    accent: dark ? "#7eb6ff" : "#2b6cb0",
    scheme: dark ? "dark" : "light",
  };
}

const SOFT: Chrome = {
  water: "light-dark(#f5f5f7, #1c1c1e)",
  land: SOFT_SURFACE,
  nodata: "light-dark(#d1d1d6, #3a3a3c)",
  border: "light-dark(#848489, #7c7c80)",
  text: "light-dark(#1d1d1f, #f5f5f7)",
  muted: "light-dark(#6e6e73, #a1a1a6)",
  accent: SOFT_POINTS[0],
  scheme: "",
};

export function presetName(theme: unknown): string {
  const name = isRecord(theme) ? theme.preset : theme;
  return typeof name === "string" ? name.toLowerCase() : "soft";
}

export function chromeFor(theme: unknown): Chrome {
  const name = presetName(theme);
  const named = NAMED[name];
  const chrome = Array.isArray(named) ? solid(...named, !LIGHT.has(name)) : SOFT;
  // Midnight water is the theme background token, the same #0c0c0c as the chart card.
  // Land stays a cool slate; the warm paper mix reads as taupe on that black.
  if (name === "midnight") {
    chrome.water = named[0];
    chrome.land = "#3e5264";
  }
  const accent = isRecord(theme) && isRecord(theme.tokens) && theme.tokens.accent;
  return hex(accent) ? { ...chrome, accent } : chrome;
}
