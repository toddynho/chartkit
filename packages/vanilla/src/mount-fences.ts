import type { ChartSpec } from "@chartkitdev/core";
import { mount } from "./index";

export interface FenceResult {
  spec: Record<string, unknown> | null;
}

export interface FenceOptions {
  mermaid?: boolean;
  maxSource?: number;
  maxPoints?: number;
  render: (spec: ChartSpec) => string;
  toSpec: (text: string, options?: { maxSource?: number; maxPoints?: number }) => FenceResult;
  fromMermaid?: (text: string, options?: { maxSource?: number; maxPoints?: number }) => FenceResult;
}

/** Mount chart fences. Mermaid blocks are skipped unless `fromMermaid` is provided. */
export function mountFences(root: ParentNode, options: FenceOptions): number {
  const selectors = ["pre.chartkit", "code.language-chartkit"];
  const mermaidOn = options.mermaid === true && typeof options.fromMermaid === "function";
  if (mermaidOn) selectors.push("pre.mermaid", "code.language-mermaid");
  const nodes = Array.from(root.querySelectorAll(selectors.join(",")));
  const blocks = nodes.filter((node) => !nodes.some((other) => other !== node && other.contains(node)));
  let mounted = 0;
  for (const node of blocks) {
    if (!(node instanceof HTMLElement)) continue;
    const mermaid = mermaidOn && (node.matches("pre.mermaid, code.language-mermaid") || node.closest("pre.mermaid, code.language-mermaid") !== null);
    const source = node.textContent ?? "";
    const limits = { maxSource: options.maxSource, maxPoints: options.maxPoints };
    const result = mermaid ? options.fromMermaid!(source, limits) : options.toSpec(source, limits);
    if (!result.spec) continue;
    const block = node.tagName === "CODE" && node.parentElement?.tagName === "PRE" ? node.parentElement : node;
    const host = block.ownerDocument.createElement("div");
    host.className = "chartkit";
    block.replaceWith(host);
    try {
      const markup = options.render(result.spec as ChartSpec);
      if (!isSafeSvg(markup)) {
        host.replaceWith(block);
        continue;
      }
      mount(host, result.spec as ChartSpec, { render: options.render });
      mounted += 1;
    } catch {
      host.replaceWith(block);
    }
  }
  return mounted;
}

/** Sibling URL for the on-demand Mermaid parser next to chartkit.auto.global.js. */
export function mermaidScriptUrl(scriptSrc: string): string {
  return new URL("chartkit.mermaid.global.js", scriptSrc).href;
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

export function isSafeSvg(svg: string): boolean {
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
