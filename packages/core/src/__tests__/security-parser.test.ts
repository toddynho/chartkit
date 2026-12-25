import { describe, expect, it } from "vitest";
import { readData } from "../data";
import { fromMermaid } from "../mermaid-phase4";
import { applyPatch, parseLoose } from "../repair";
import { applyTransforms, transformIssues } from "../transform";
import { repairPhase4, validatePhase4 } from "../validate-phase4";

describe("CRITICAL #1: prototype pollution & RFC 6901 escaping", () => {
  it("blocks __proto__, constructor, and prototype in applyPatch across all ops", () => {
    const target: Record<string, unknown> = { data: [{ a: 1 }], other: { b: 2 } };
    const dangerousPaths = [
      "/__proto__/polluted",
      "/data/0/__proto__/polluted",
      "/constructor/prototype/polluted",
      "/data/0/constructor/prototype/polluted",
      "/prototype/polluted",
      "/data/__proto__",
      "/__proto__",
      "/constructor",
      "/prototype",
    ];

    for (const path of dangerousPaths) {
      expect(applyPatch(target, { op: "add", path, value: "pwned" })).toBe(false);
      expect(applyPatch(target, { op: "replace", path, value: "pwned" })).toBe(false);
      expect(applyPatch(target, { op: "remove", path })).toBe(false);
      expect(applyPatch(target, { op: "test", path, value: "pwned" })).toBe(false);
      expect(applyPatch(target, { op: "copy", from: "/other/b", path })).toBe(false);
      expect(applyPatch(target, { op: "move", from: "/other/b", path })).toBe(false);
    }

    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    expect(Object.prototype.hasOwnProperty.call(Object.prototype, "polluted")).toBe(false);
  });

  it("requires own properties and valid array indices in applyPatch", () => {
    const target: Record<string, unknown> = { data: [{ a: 1 }] };
    expect(applyPatch(target, { op: "replace", path: "/toString", value: "x" })).toBe(false);
    expect(applyPatch(target, { op: "remove", path: "/toString" })).toBe(false);
    expect(applyPatch(target, { op: "replace", path: "/data/0/toString", value: "x" })).toBe(false);
    expect(applyPatch(target, { op: "replace", path: "/data/length", value: 0 })).toBe(false);
    expect(applyPatch(target, { op: "remove", path: "/data/length" })).toBe(false);
    expect(applyPatch(target, { op: "add", path: "/data/notanindex", value: 1 })).toBe(false);
    expect(applyPatch(target, { op: "add", path: "/missing/child", value: 1 })).toBe(false);
    expect(applyPatch(target, { op: "add", path: "/data/0/b", value: 2 })).toBe(true);
    expect((target.data as Record<string, unknown>[])[0].b).toBe(2);
  });

  it("RFC 6901-escapes phase4 field names and prevents prototype pollution via journey repair", () => {
    const hostileJourney = {
      version: "1",
      type: "journey",
      a11y: { alt: "Journey test" },
      encoding: { x: "step", y: "score", series: "__proto__/polluted" },
      data: [
        { step: "Start", score: 4, "__proto__/polluted": "pwned" },
        { step: "Next", score: 3 },
      ],
    };

    const checked = validatePhase4(hostileJourney);
    const sectionDiag = checked.errors.find((d) => d.code === "CK1410");
    expect(sectionDiag).toBeDefined();
    expect(sectionDiag?.path).toBe("/data/1/__proto__~1polluted");
    expect(sectionDiag?.fix?.[0]?.path).toBe("/data/1/__proto__~1polluted");

    const repaired = repairPhase4(hostileJourney);
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    expect(Object.prototype.hasOwnProperty.call(Object.prototype, "polluted")).toBe(false);
    const row1 = (repaired.spec as { data: Record<string, unknown>[] }).data[1];
    expect(Object.prototype.hasOwnProperty.call(row1, "__proto__/polluted")).toBe(true);
    expect(row1["__proto__/polluted"]).toBe("pwned");
  });

  it("escapes ~ and / in gantt, timeline, quadrant, and venn patch paths", () => {
    const quad = {
      version: "1",
      type: "quadrant",
      a11y: { alt: "Quadrant test" },
      encoding: { x: "a/b~c", y: "d~e/f" },
      data: [{ name: "P1", "a/b~c": 5, "d~e/f": 0.5 }],
    };
    const res = validatePhase4(quad);
    const xErr = res.errors.find((d) => d.code === "CK1406");
    expect(xErr?.path).toBe("/data/0/a~1b~0c");
    expect(xErr?.fix?.[0]?.path).toBe("/data/0/a~1b~0c");

    // Prototype keys in spec.type should not trigger phase4 alias lookup
    const protoType = validatePhase4({ version: "1", type: "constructor", data: [], encoding: {} });
    expect(protoType.ok).toBe(false);
  });
});

describe("HIGH #8: transform cap and prototype-safe column lookups", () => {
  const read = readData([
    { x: 1, y: 10 },
    { x: 2, y: 20 },
    { x: 3, y: 30 },
  ]);
  if (!read.ok) throw new Error("expected valid table");
  const table = read.table;

  it("rejects more than 20 transform steps in transformIssues", () => {
    const steps = Array.from({ length: 21 }, (_, i) => ({
      type: "window",
      field: "y",
      size: 2,
      as: `w${i}`,
    }));
    const issues = transformIssues(steps, table);
    expect(issues).toHaveLength(1);
    expect(issues[0]?.index).toBe(-1);
    expect(issues[0]?.message).toMatch(/20/);
  });

  it("caps applyTransforms at 20 steps even when given more", () => {
    const steps = Array.from({ length: 30 }, (_, i) => ({
      type: "window",
      field: "y",
      size: 1,
      as: `w${i}`,
    }));
    const out = applyTransforms(table, steps);
    expect(out.fields).toContain("w19");
    expect(out.fields).not.toContain("w20");
    expect(out.fields).not.toContain("w29");
    expect(Object.getPrototypeOf(out.columns)).toBeNull();
  });

  it("rejects inherited Object.prototype names as transform fields", () => {
    for (const key of ["toString", "constructor", "__proto__", "valueOf"]) {
      const issues = transformIssues([{ type: "filter", field: key, eq: 1 }], table);
      expect(issues).toHaveLength(1);
    }
  });
});

describe("MEDIUM #19: linear-time Mermaid & parseLoose parsing", () => {
  it("handles pathological whitespace inputs in Mermaid parsers without ReDoS", () => {
    const spaces = " ".repeat(40_000);
    const cases = [
      `pie\n  a${spaces}bad`,
      `treemap-beta\n  a${spaces}:bad`,
      `xychart-beta\n  x-axis a${spaces}1 --> bad\n  bar [1, 2]`,
      `quadrantChart\n  a${spaces}bad`,
      `quadrantChart\n  ${":[".repeat(10_000)}]`,
      `venn-beta\n  set a${spaces}bad`,
    ];

    const start = performance.now();
    for (const src of cases) {
      fromMermaid(src);
    }
    const elapsed = performance.now() - start;
    expect(elapsed).toBeLessThan(500);
  });

  it("still parses valid pie, treemap, xychart-beta, quadrantChart, and venn-beta", () => {
    expect(fromMermaid('pie\n  "A: 1" : 40\n  B : 60').spec?.type).toBe("pie");
    expect(fromMermaid('treemap-beta\n  "Root: 1"\n    "Leaf: A": 10\n    LeafB: 20').spec?.type).toBe("treemap");
    expect(fromMermaid("xychart-beta\n  x-axis Time 0 --> 10\n  line [1, 2]").spec?.type).toBe("line");
    expect(fromMermaid("quadrantChart\n  Campaign A: [0.3, 0.6] radius: 12").spec?.type).toBe("quadrant");
    expect(fromMermaid('venn-beta\n  set A["Alpha"]: 10\n  set B["Beta"]: 8\n  union A,B: 3').spec?.type).toBe("venn");
  });

  it("parses loose JSON in linear time without quadratic tail slicing", () => {
    const valid = parseLoose(`
      \`\`\`json
      {
        // line comment
        /* block comment */
        a: 'hello "world"',
        b: [true, false, null,],
      }
      \`\`\`
    `);
    expect(valid).toEqual({ a: 'hello "world"', b: [true, false, null] });

    const big = `{${Array.from({ length: 4000 }, (_, i) => `k${i}: ${i}`).join(", ")}}`;
    const start = performance.now();
    const parsed = parseLoose(big) as Record<string, number>;
    const elapsed = performance.now() - start;
    expect(parsed.k0).toBe(0);
    expect(parsed.k3999).toBe(3999);
    expect(elapsed).toBeLessThan(500);
  });
});

describe("LOW: shiftISO Date overflow guard & null-prototype DataTable", () => {
  it("does not throw RangeError on extreme gantt durations", () => {
    const src = `gantt
      title Extreme
      Task A : a1, 2026-01-01, 999999999999999d
      Task B : after a1, 5d`;
    expect(() => fromMermaid(src)).not.toThrow();
    const res = fromMermaid(src);
    expect(res.spec?.type).toBe("gantt");
  });

  it("uses null-prototype columns in readData and ignores inherited row properties", () => {
    const proto = { inherited: 999 };
    const row1 = Object.assign(Object.create(proto), { x: 1, y: 2 });
    const row2 = Object.assign(Object.create(proto), { x: 3 });

    const uniform = readData([{ x: 1, y: 2 }, { x: 3, y: 4 }]);
    expect(uniform.ok).toBe(true);
    if (uniform.ok) {
      expect(Object.getPrototypeOf(uniform.table.columns)).toBeNull();
      expect(uniform.table.columns.toString).toBeUndefined();
    }

    const ragged = readData([row1, row2]);
    expect(ragged.ok).toBe(true);
    if (ragged.ok) {
      expect(Object.getPrototypeOf(ragged.table.columns)).toBeNull();
      expect(ragged.table.fields).not.toContain("inherited");
      expect(ragged.table.columns.y).toEqual([2, undefined]);
    }

    const columnar = readData({ columns: { x: [1, 2], y: [3, 4] } });
    expect(columnar.ok).toBe(true);
    if (columnar.ok) {
      expect(Object.getPrototypeOf(columnar.table.columns)).toBeNull();
    }

    const nums = readData([1, 2, 3]);
    expect(nums.ok).toBe(true);
    if (nums.ok) {
      expect(Object.getPrototypeOf(nums.table.columns)).toBeNull();
    }
  });
});
