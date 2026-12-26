import { stacks, type StackId } from "./stacks";

export const frameworkIds = ["react", "vue", "svelte", "astro", "solid", "qwik", "angular", "vanilla"] as const;

export type FrameworkId = (typeof frameworkIds)[number];

export type HostNote = {
  heading: string;
  body: string;
  caption?: string;
  code?: string;
};

export type FrameworkPage = {
  id: FrameworkId;
  label: string;
  pkg: string;
  title: string;
  description: string;
  lede: string;
  install: string;
  componentCaption: string;
  componentSnippet: string;
  ssrIntro: string;
  ssrCaption: string;
  ssrSnippet: string;
  hosts: HostNote[];
  notes: string[];
};

function stackFor(id: StackId) {
  const found = stacks.find((stack) => stack.id === id);
  if (!found) throw new Error(`Missing stack entry for ${id}`);
  return found;
}

export const frameworkPages: FrameworkPage[] = [
  {
    id: "react",
    label: "React",
    pkg: "@chartkitdev/react",
    title: "React SVG Charts (SSR & Next.js)",
    description:
      "Render crisp, zero-dependency SVG charts in React 18/19, Next.js App Router, Remix, and Preact from one JSON spec with built-in SSR support.",
    lede: "Pass one JSON spec to <Chart spec={spec} />. The same object renders in React, Next.js App Router, Remix, Preact, and server strings.",
    install: `npm install @chartkitdev/core @chartkitdev/react`,
    componentCaption: "tsx",
    componentSnippet: stackFor("react").snippet,
    ssrIntro:
      "Use renderToString from @chartkitdev/react/ssr when you want a static SVG string on Node.js or Cloudflare Workers without ReactDOMServer. It statically includes the extra chart types so the first response has the full SVG. You can also call react-dom/server renderToString directly on <Chart spec={spec} />.",
    ssrCaption: "ts",
    ssrSnippet: `import { renderToString } from "@chartkitdev/react/ssr";

const svg = renderToString(spec);`,
    hosts: [
      {
        heading: "Next.js App Router",
        body: "@chartkitdev/react marks its main entry with \"use client\" so interactive tooltips and selection work in client components. In a Server Component, import renderToString from @chartkitdev/react/ssr to send SVG markup directly in the HTML response with zero client JS.",
        caption: "tsx",
        code: `import { renderToString } from "react-dom/server";
import { Chart } from "@chartkitdev/react";

const html = renderToString(<Chart spec={spec} />);`,
      },
      {
        heading: "Remix & React Router",
        body: "Use <Chart spec={spec} /> inside route components. Because core draws plain SVG strings, SSR output matches hydration without layout shift or browser-only measurement APIs.",
      },
      {
        heading: "Preact",
        body: "Alias react and react-dom to preact/compat in Vite, then import Chart from @chartkitdev/react as usual.",
        caption: "vite",
        code: `resolve: {
  alias: {
    react: "preact/compat",
    "react-dom": "preact/compat",
  },
}`,
      },
    ],
    notes: [
      "Re-exports validate, suggestAlt, render, register, createRenderer, toPNG, toSVG, and toCSV alongside Chart.",
      "Legacy v0 dashboard components (LineChart, KpiCard, and others) remain available at @chartkitdev/react/legacy; their props are not v1 spec keys.",
      "Run validate(spec) and repair(spec) before rendering agent-generated specs—render() never throws on unknown types.",
    ],
  },
  {
    id: "vue",
    label: "Vue",
    pkg: "@chartkitdev/vue",
    title: "Vue 3 & Nuxt SVG Charts",
    description:
      "Render declarative SVG charts in Vue 3 and Nuxt from a single JSON spec, with async SSR via @chartkitdev/vue/ssr and interactive tooltips.",
    lede: "Vue 3 binds the v1 spec with :spec. Server rendering uses the async renderToString helper from @chartkitdev/vue/ssr.",
    install: "npm install @chartkitdev/core @chartkitdev/vue",
    componentCaption: "vue",
    componentSnippet: stackFor("vue").snippet,
    ssrIntro:
      "renderToString from @chartkitdev/vue/ssr wraps <Chart> in createSSRApp and returns a Promise<string>. Extra chart types (including planning charts) are imported statically so the full SVG lands in the initial HTML.",
    ssrCaption: "ts",
    ssrSnippet: `import { renderToString } from "@chartkitdev/vue/ssr";

const html = await renderToString(spec);`,
    hosts: [
      {
        heading: "Nuxt",
        body: "Nuxt renders @chartkitdev/vue on the server automatically and hydrates the same SVG on the client. No Nuxt module or client-only wrapper is required.",
      },
      {
        heading: "Custom renderer subsets",
        body: "Both <Chart> and renderToString(spec, render) accept a custom renderer from createRenderer([...]) in @chartkitdev/core when you only ship one or two chart types.",
      },
    ],
    notes: [
      "Exports Chart, ChartProps, toPNG, toSVG, and toCSV from the main entry.",
      "The client component loads extra chart types on demand to keep initial bundles small.",
      "Override design tokens with --ck-* CSS custom properties on any parent container.",
    ],
  },
  {
    id: "svelte",
    label: "Svelte",
    pkg: "@chartkitdev/svelte",
    title: "Svelte 5 & SvelteKit SVG Charts",
    description:
      "Add crisp SVG charts to Svelte 4, Svelte 5, and SvelteKit using one JSON spec. Includes native SSR markup and zero runtime dependencies.",
    lede: "The Svelte component uses export let and $: reactivity, so Svelte 4 and Svelte 5 both compile it. SvelteKit SSR includes the SVG automatically.",
    install: "npm install @chartkitdev/core @chartkitdev/svelte",
    componentCaption: "svelte",
    componentSnippet: stackFor("svelte").snippet,
    ssrIntro:
      "Call renderToString from @chartkitdev/svelte/ssr when rendering outside a SvelteKit route—for example in a Node.js endpoint or Cloudflare Worker. It uses svelte/server render() and includes extra chart types statically.",
    ssrCaption: "ts",
    ssrSnippet: `import { renderToString } from "@chartkitdev/svelte/ssr";

const html = renderToString(spec);`,
    hosts: [
      {
        heading: "SvelteKit",
        body: "Because the SVG is rendered in the component template rather than inside onMount, SvelteKit sends complete chart markup on the very first SSR response and hydrates interactivity without flicker.",
      },
      {
        heading: "Svelte 4 & Svelte 5 events",
        body: "In Svelte 5 pass callback props (onpointclick, onseriesclick, onlegendclick, onselectionchange). In Svelte 4 listen with on:pointclick, on:seriesclick, on:legendclick, and on:selectionchange.",
      },
    ],
    notes: [
      "Exports Chart, toPNG, toSVG, and toCSV from @chartkitdev/svelte.",
      "Supports controlled selection via the selection prop and custom tooltips via tooltip.",
      "Pass a custom render function built with createRenderer([...]) to shrink bundle size.",
    ],
  },
  {
    id: "astro",
    label: "Astro",
    pkg: "@chartkitdev/astro",
    title: "Astro Static SVG Charts",
    description:
      "Ship zero-JS static SVG charts in Astro builds from a JSON spec, or opt in to interactive tooltips and cross-filtering with client={true}.",
    lede: "Astro's default output is static SVG with zero client JavaScript. Add client={true} only on charts that need pointer interaction.",
    install: "npm install @chartkitdev/core @chartkitdev/astro",
    componentCaption: "astro",
    componentSnippet: stackFor("astro").snippet,
    ssrIntro:
      "@chartkitdev/astro exports renderToString directly from its main entry—there is no separate /ssr subpath. Use it in API routes, RSS feeds, or markdown integrations alongside Astro's built-in SSG rendering.",
    ssrCaption: "ts",
    ssrSnippet: `import { renderToString } from "@chartkitdev/astro";

const svg = renderToString(spec);`,
    hosts: [
      {
        heading: "Static vs interactive islands",
        body: "Astro's client:* directives do not apply to .astro components. Pass client={true} on <Chart spec={spec} client /> to hydrate that SVG with mount() from @chartkitdev/vanilla.",
        caption: "astro",
        code: `---
import { Chart } from "@chartkitdev/astro";
---

<Chart spec={spec} client />`,
      },
      {
        heading: "Build-time validation",
        body: "Invalid specs throw ChartKitSpecError during build or SSR so broken charts fail early instead of shipping silent blank boxes. Use render={(s) => myRenderer(s)} to restrict bundled chart types.",
      },
    ],
    notes: [
      "Zero runtime JavaScript by default; ideal for docs sites, blogs, and dashboards hosted on static assets.",
      "Core, extra, and bar-list charts are included in the default build-time renderer.",
      "For fenced chart specs inside Markdown or MDX, pair with @chartkitdev/markdown.",
    ],
  },
  {
    id: "solid",
    label: "Solid",
    pkg: "@chartkitdev/solid",
    title: "SolidJS SVG Charts",
    description:
      "Build reactive, zero-dependency SVG charts in SolidJS and SolidStart from a single JSON spec, with SSR markup via @chartkitdev/solid/ssr.",
    lede: "Pass a reactive spec to <Chart spec={spec} />. Solid renders the SVG on the server and hydrates pointer interaction with mount() on the client.",
    install: "npm install @chartkitdev/core @chartkitdev/solid",
    componentCaption: "tsx",
    componentSnippet: stackFor("solid").snippet,
    ssrIntro:
      "Import renderToString from @chartkitdev/solid/ssr to produce full HTML with solid-js/web renderToString. Extra charts and bar-list are drawn statically so no empty placeholder appears before hydration.",
    ssrCaption: "ts",
    ssrSnippet: `import { renderToString } from "@chartkitdev/solid/ssr";

const html = renderToString(spec);`,
    hosts: [
      {
        heading: "SolidStart",
        body: "SolidStart SSR streams the complete SVG returned by <Chart spec={spec} /> and attaches tooltips and click handlers during hydration without layout shifts.",
      },
      {
        heading: "Validation & raw SVG",
        body: "Both the main entry and @chartkitdev/solid/ssr export ChartKitSpecError. The /ssr entry also exports renderToSvg(spec, render?) if you want the bare SVG string instead of Solid wrapper markup.",
      },
    ],
    notes: [
      "Exports Chart, ChartProps, ChartKitSpecError, and RenderChart from @chartkitdev/solid.",
      "Accepts a custom render function from createRenderer([...]) for minimal bundles.",
      "Uses the exact same v1 JSON schema as every other ChartKit framework adapter.",
    ],
  },
  {
    id: "qwik",
    label: "Qwik",
    pkg: "@chartkitdev/qwik",
    title: "Qwik SVG Charts",
    description:
      "Render resumable SVG charts in Qwik and Qwik City from one JSON spec. Ships server-rendered SVG immediately and attaches interactivity lazily.",
    lede: "Qwik outputs static SVG on the server and hydrates it with mount() from @chartkitdev/vanilla inside a visible task—keeping initial JS near zero.",
    install: "npm install @chartkitdev/core @chartkitdev/qwik",
    componentCaption: "tsx",
    componentSnippet: stackFor("qwik").snippet,
    ssrIntro:
      "Use renderToString from @chartkitdev/qwik/ssr (or renderToSvg from the main entry) to validate a spec and return the exact SVG string the component prints.",
    ssrCaption: "ts",
    ssrSnippet: `import { renderToString } from "@chartkitdev/qwik/ssr";

const svg = renderToString(spec);`,
    hosts: [
      {
        heading: "Qwik City",
        body: "Drop <Chart spec={spec} /> inside any Qwik City route component. The chart HTML is resumable right out of the SSR stream, with no hydration waterfall required just to paint axes or marks.",
      },
      {
        heading: "Error handling",
        body: "Invalid specs throw ChartKitSpecError so broken data is caught during SSR or tests. Both @chartkitdev/qwik and @chartkitdev/qwik/ssr export ChartKitSpecError.",
      },
    ],
    notes: [
      "Accepts spec and an optional class prop on <Chart />.",
      "Shares the identical v1 JSON spec with React, Vue, Svelte, Astro, Solid, Angular, and Vanilla JS.",
      "Theme switching works with --ck-* CSS variables or theme presets in the spec.",
    ],
  },
  {
    id: "angular",
    label: "Angular",
    pkg: "@chartkitdev/angular",
    title: "Angular SVG Charts",
    description:
      "Embed declarative SVG charts in standalone Angular components with <ck-chart [spec]=\"spec\" />. Includes server-side SVG rendering via /ssr.",
    lede: "Import the standalone Chart component from @chartkitdev/angular and bind a v1 JSON spec to <ck-chart [spec]=\"spec\" />.",
    install: "npm install @chartkitdev/core @chartkitdev/angular",
    componentCaption: "ts",
    componentSnippet: stackFor("angular").snippet,
    ssrIntro:
      "Use renderToString from @chartkitdev/angular/ssr when generating SVG markup in Node.js, Angular SSR endpoints, or email templates. It validates the spec and includes histogram through rose and bar-list charts.",
    ssrCaption: "ts",
    ssrSnippet: `import { renderToString } from "@chartkitdev/angular/ssr";

const svg = renderToString(spec);`,
    hosts: [
      {
        heading: "Angular SSR & hydration",
        body: "Because ChartKit outputs deterministic SVG without measuring DOM layout during render, server HTML matches client rendering cleanly in Angular SSR apps.",
      },
      {
        heading: "Spec validation",
        body: "Both @chartkitdev/angular and @chartkitdev/angular/ssr export ChartKitSpecError so invalid specs fail loudly during tests or server rendering.",
      },
    ],
    notes: [
      "Standalone component selector is ck-chart.",
      "Exports Chart, ChartKitSpecError, and RenderChart from the main entry.",
      "Works seamlessly with Angular signals or standard component properties.",
    ],
  },
  {
    id: "vanilla",
    label: "Vanilla JS",
    pkg: "@chartkitdev/vanilla",
    title: "Vanilla JS & Node.js SVG Charts",
    description:
      "Mount interactive SVG charts with plain JavaScript or render static SVG strings in Node.js, Cloudflare Workers, htmx, and Eleventy with zero deps.",
    lede: "mount() draws into any element and update() patches it in place. renderToString() returns a pure SVG string for Node.js, Workers, htmx, and Eleventy.",
    install: "npm install @chartkitdev/core @chartkitdev/vanilla",
    componentCaption: "js",
    componentSnippet: stackFor("vanilla").snippet,
    ssrIntro:
      "The main entry exports renderToString(spec, render?) for core charts. Import renderToString from @chartkitdev/vanilla/ssr when you also need histogram through planning charts included statically on the server.",
    ssrCaption: "js",
    ssrSnippet: `import { renderToString } from "@chartkitdev/vanilla/ssr";

const svg = renderToString(spec);`,
    hosts: [
      {
        heading: "Node.js & Cloudflare Workers",
        body: "Zero DOM, zero canvas, zero headless browser. Call renderToString(spec) inside any HTTP handler, Worker fetch(), or cron script to return image/svg+xml or inline SVG HTML.",
        caption: "ts",
        code: `import { renderToString } from "@chartkitdev/vanilla/ssr";

export default {
  fetch() {
    const svg = renderToString(spec);
    return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
  },
};`,
      },
      {
        heading: "htmx & Eleventy",
        body: "Drop SVG strings straight into htmx responses or register an Eleventy shortcode. When swapped HTML needs tooltips or clicks, use <chart-kit> from @chartkitdev/element or call mount() after swap.",
        caption: "js",
        code: `import { renderToString } from "@chartkitdev/vanilla";

eleventyConfig.addShortcode("chart", (spec) => renderToString(spec));`,
      },
    ],
    notes: [
      "mount() returns { update(spec, selection?), append(rows, options?), destroy() } for live streaming dashboards.",
      "Exports toPNG, toSVG, and toCSV alongside mount and renderToString.",
      "Supports controlled selection, click callbacks, and custom tooltip renderers via MountOptions.",
    ],
  },
];

export function frameworkHref(id: FrameworkId): string {
  return `/docs/${id}`;
}
