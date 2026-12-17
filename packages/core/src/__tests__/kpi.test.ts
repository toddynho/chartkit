import { describe, expect, it } from "vitest";
import { render } from "../all";
import { inkContrast } from "../ink";

function kpi(metric: Record<string, unknown>, options: Record<string, unknown> = {}) {
  return render({
    version: "1",
    type: "kpi",
    metric: { value: 52, ...metric },
    a11y: { alt: "There are 52 visitors." },
    ...options,
  });
}

describe("KPI cards", () => {
  it.each([
    ["positive", 0.12],
    ["negative", -0.12],
    ["series-1", -0.12],
    ["#2386fe", 0.12],
  ] as const)("keeps all text legible on a %s threshold in both schemes", (color, delta) => {
    const svg = kpi({ label: "Visitors", delta, thresholds: [{ value: 0, color }] }, { title: "Today" });
    const surface = /<rect [^>]*fill="([^"]+)"[^>]*data-ck-threshold/.exec(svg)?.[1];
    const labels = [...svg.matchAll(/<text [^>]*fill="([^"]+)"/g)];
    expect(surface).toBeTruthy();
    expect(labels).toHaveLength(4);
    for (const [, ink] of labels) expect(inkContrast(ink, surface!)).toBeGreaterThanOrEqual(4.5);
  });

  it("uses custom colours when they remain readable, including a transparent surface", () => {
    const theme = { tokens: { text: "#212121", positive: "#156141" } };
    const card = (color: string) => kpi({ delta: 0.1, thresholds: [{ value: 0, color }] }, { theme });
    expect(card("transparent")).toContain('fill="var(--ck-text, #212121)"');
    expect(card("#ffffff")).toContain('fill="var(--ck-positive, #156141)"');
    expect(card("positive")).not.toMatch(/<text [^>]*fill="var\(--ck-positive/);
    theme.tokens.positive = "var(--brand)";
    expect(card("positive")).not.toMatch(/<text [^>]*fill="var\(--ck-positive/);
  });

  it.each(["up", "down"])("shows no direction or gain/loss colour for zero change when %s is good", (goodDirection) => {
    const svg = kpi({ delta: 0, goodDirection });
    expect(svg).toMatch(/<text [^>]*fill="var\(--ck-muted,[^>]*>0%<\/text>/);
    expect(svg).not.toMatch(/[↗↘]/);
  });

  it("renders a lone title once and respects an explicit label", () => {
    const count = (metric: Record<string, unknown>) =>
      kpi(metric, { title: "Visitors" }).match(/>Visitors<\/text>/g)?.length;
    expect(count({})).toBe(1);
    expect(count({ label: "Visitors" })).toBe(2);
  });
});
