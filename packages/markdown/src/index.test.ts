import { describe, expect, it } from "vitest";
import { rehypeChartkit, remarkChartkit, renderFence } from "./index";

const pie = `pie
    title Share of workshop hours
    "Design": 42
    "Build": 35`;

describe("markdown fences", () => {
  it("renders chartkit JSON and supported mermaid, and leaves a flowchart", () => {
    const tree = {
      type: "root",
      children: [
        {
          type: "code",
          lang: "chartkit",
          value: '{"version":"1","type":"bar","data":[{"lane":"A","stops":2}],"encoding":{"x":"lane","y":"stops"},"a11y":{"alt":"Lane A has two stops."}}',
        },
        { type: "code", lang: "mermaid", value: pie },
        { type: "code", lang: "mermaid", value: "flowchart TD\n  A-->B" },
      ],
    };
    remarkChartkit()(tree);
    expect(tree.children[0]).toMatchObject({ type: "html" });
    expect(tree.children[0].value).toContain("<svg");
    expect(tree.children[0].value).toContain("font-family:var(--ck-font-family, inherit)");
    expect(tree.children[0].value).toContain('data-ck-type="bar"');
    expect(tree.children[0].value).not.toContain("<script");
    expect(tree.children[1].value).toContain('data-ck-type="pie"');
    expect(tree.children[2]).toMatchObject({ type: "code", lang: "mermaid" });
  });

  it("replaces a rehype code fence with a raw SVG node", () => {
    const tree = {
      type: "root",
      children: [
        {
          type: "element",
          tagName: "pre",
          properties: {},
          children: [
            {
              type: "element",
              tagName: "code",
              properties: { className: ["language-mermaid"] },
              children: [{ type: "text", value: pie }],
            },
          ],
        },
      ],
    };
    rehypeChartkit()(tree);
    const raw = tree.children[0] as { type: string; value?: string };
    expect(raw.type).toBe("raw");
    expect(raw.value).toContain('data-ck-type="pie"');
    expect(renderFence("flowchart TD\nA-->B", "mermaid")).toBeNull();
  });

  it("escapes hostile sankey, scatter, and mermaid sankey-beta inputs", () => {
    const a = "<img src=x a='";
    const b = "' onerror='alert(document.domain)//'";
    const sankey = {
      version: "1",
      type: "sankey",
      a11y: { alt: "Flow" },
      data: [
        { s: a, t: b, y: 10 },
        { s: b, t: "Net", y: 6 },
      ],
      encoding: { source: "s", target: "t", y: "y" },
    };
    const scatter = {
      version: "1",
      type: "scatter",
      a11y: { alt: "Points" },
      data: [
        { x: 1, y: 2, c: '#"><img src=x onerror=alert(document.domain)>' },
        { x: 2, y: 3, c: "EU" },
      ],
      encoding: { x: "x", y: "y", color: "c" },
    };
    const sankeySvg = renderFence(JSON.stringify(sankey), "chartkit");
    const scatterSvg = renderFence(JSON.stringify(scatter), "chartkit");
    const mermaidSvg = renderFence(`sankey-beta\n${a},${b},10\n${b},Net,6\n`, "mermaid");
    expect(sankeySvg).toContain("<svg");
    expect(scatterSvg).toContain("<svg");
    for (const svg of [sankeySvg, scatterSvg, mermaidSvg]) {
      if (!svg) continue;
      expect(svg).not.toMatch(/<(?:img|script|iframe|foreignObject)\b/i);
      const markupOnly = svg.replace(/>[^<]*</g, "><").replace(/="[^"]*"/g, '=""').replace(/='[^']*'/g, "=''");
      expect(markupOnly).not.toMatch(/\bon[a-z]+\s*=/i);
    }
  });
});
