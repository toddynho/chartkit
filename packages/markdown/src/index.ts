import type { ChartSpec } from "@chartkitdev/core";
import { render } from "@chartkitdev/core/extra";
import { fromMermaid, toSpec, type ImportOptions } from "@chartkitdev/core/mermaid/phase4";

export interface FenceOptions extends ImportOptions {
  /** Convert ```mermaid fences when the diagram is a supported chart. Default true. */
  mermaid?: boolean;
}

interface Node {
  type: string;
  value?: string;
  lang?: string | null;
  tagName?: string;
  children?: Node[];
  properties?: { className?: string | string[] };
}

const BAD_TAG = /^(?:script|foreignobject|iframe|object|embed|meta|base|animate|set)$/i;
const URI_ATTR = /^(?:href|src|action|formaction|style|to|from|by|values)$/i;
const BAD_URI = /(?:javascript:|vbscript:|data:text\/html|data:image\/svg\+xml)/i;

function decodeUri(value: string): string {
  return value
    .replace(/&colon;/gi, ":")
    .replace(/&(?:tab|newline);/gi, "")
    .replace(/&#x([0-9a-f]+);?/gi, (_, h) => {
      const cp = Number.parseInt(h, 16);
      return cp > 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : "";
    })
    .replace(/&#(\d+);?/g, (_, d) => {
      const cp = Number(d);
      return cp > 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : "";
    })
    .replace(/[\x00-\x20]+/g, "");
}

function localName(name: string): string {
  const colon = name.indexOf(":");
  return colon >= 0 ? name.slice(colon + 1) : name;
}

function isSafeSvg(svg: string): boolean {
  const s = svg.trim();
  if (!/^<svg[\s>]/.test(s) || !/<\/svg>$/i.test(s)) return false;
  let i = 0;
  const len = s.length;
  while (i < len) {
    const lt = s.indexOf("<", i);
    if (lt < 0) break;
    if (s.startsWith("<!--", lt)) {
      const end = s.indexOf("-->", lt + 4);
      if (end < 0) return false;
      i = end + 3;
      continue;
    }
    i = lt + 1;
    const isClose = s[i] === "/";
    if (isClose || s[i] === "!" || s[i] === "?") i++;
    const nameStart = i;
    while (i < len && !/[\s/>]/.test(s[i])) i++;
    const tag = localName(s.slice(nameStart, i));
    if (BAD_TAG.test(tag)) return false;
    while (i < len && s[i] !== ">") {
      while (i < len && /[\s/]/.test(s[i])) i++;
      if (i >= len || s[i] === ">") break;
      const attrStart = i;
      while (i < len && !/[\s=/>]/.test(s[i])) i++;
      const attr = s.slice(attrStart, i);
      while (i < len && /\s/.test(s[i])) i++;
      if (s[i] === "=") {
        if (/^on[a-z]+$/i.test(localName(attr))) return false;
        i++;
        while (i < len && /\s/.test(s[i])) i++;
        const q = s[i];
        let val = "";
        if (q === '"' || q === "'") {
          const start = ++i;
          const end = s.indexOf(q, start);
          if (end < 0) return false;
          val = s.slice(start, end);
          i = end + 1;
        } else {
          const start = i;
          while (i < len && !/[\s>]/.test(s[i])) i++;
          val = s.slice(start, i);
        }
        if (URI_ATTR.test(localName(attr)) && BAD_URI.test(decodeUri(val))) return false;
      } else if (attrStart === i) {
        i++;
      }
    }
    if (i >= len) return false;
    i++;
    if (!isClose && tag.toLowerCase() === "style") {
      const close = s.toLowerCase().indexOf("</style", i);
      if (close < 0 || BAD_URI.test(decodeUri(s.slice(i, close)))) return false;
      i = close;
    }
  }
  return true;
}

/**
 * Server SVG for one fence, or null when the fence should stay as source.
 * Text is escaped by the chart renderer. Mermaid click and href lines are dropped, not written as links.
 */
export function renderFence(source: string, lang: string | null | undefined, options: FenceOptions = {}): string | null {
  const kind = (lang ?? "").toLowerCase();
  const mermaid = options.mermaid !== false;
  if (kind !== "chartkit" && !(mermaid && kind === "mermaid")) return null;
  const result = kind === "chartkit" ? toSpec(source, options) : fromMermaid(source, options);
  if (!result.spec) return null;
  try {
    const svg = render(result.spec as ChartSpec);
    if (!isSafeSvg(svg)) return null;
    return svg;
  } catch {
    return null;
  }
}

/**
 * Replace ```chartkit and supported ```mermaid code nodes with an HTML node of server SVG.
 *
 * Security warning: enabling `allowDangerousHtml` in `remark-rehype` (or using `rehype-raw`)
 * passes ALL raw HTML from the Markdown document through to the output, not just ChartKit SVGs.
 * For untrusted Markdown, you MUST pair `allowDangerousHtml` / `rehype-raw` with `rehype-sanitize`
 * (or only run this pipeline on trusted Markdown).
 */
export function remarkChartkit(options: FenceOptions = {}) {
  return (tree: Node) => {
    walk(tree, (node, parent, index) => {
      if (node.type !== "code" || parent === undefined || index === undefined || !parent.children) return;
      const svg = renderFence(node.value ?? "", node.lang, options);
      if (!svg) return;
      parent.children[index] = { type: "html", value: svg };
    });
  };
}

/**
 * Replace chartkit and mermaid code elements with a raw SVG node.
 *
 * Security warning: serializing `raw` HAST nodes (via `rehype-raw` or `allowDangerousHtml`)
 * also passes through any other raw HTML in the document. For untrusted Markdown, pair it
 * with `rehype-sanitize` configured with an SVG allowlist.
 */
export function rehypeChartkit(options: FenceOptions = {}) {
  return (tree: Node) => {
    walk(tree, (node, parent, index) => {
      if (node.tagName !== "pre" || parent === undefined || index === undefined || !parent.children) return;
      const code = node.children?.find((child) => child.tagName === "code");
      const lang = languageOf(code?.properties?.className) ?? languageOf(node.properties?.className);
      if (!lang) return;
      const svg = renderFence(textOf(code ?? node), lang, options);
      if (!svg) return;
      parent.children[index] = { type: "raw", value: svg };
    });
  };
}

function languageOf(value: string | string[] | undefined): string | null {
  const names = Array.isArray(value) ? value : typeof value === "string" ? value.split(/\s+/) : [];
  for (const name of names) {
    if (name === "language-chartkit" || name === "chartkit") return "chartkit";
    if (name === "language-mermaid" || name === "mermaid") return "mermaid";
  }
  return null;
}

function textOf(node: Node): string {
  if (typeof node.value === "string" && (!node.children || node.children.length === 0)) return node.value;
  return (node.children ?? []).map(textOf).join("");
}

function walk(node: Node, visit: (node: Node, parent: Node | undefined, index: number | undefined) => void, parent?: Node, index?: number): void {
  visit(node, parent, index);
  const children = node.children;
  if (!children) return;
  for (let i = 0; i < children.length; i++) walk(children[i], visit, node, i);
}
