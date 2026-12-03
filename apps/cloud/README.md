# ChartKit Cloud

Free SVG and PNG renders of a ChartKit spec. An API key removes the small `chartkit.dev` mark. Checkout is off at launch. Keys are issued by hand (see [Issue a key by hand](#issue-a-key-by-hand)).

SVG is ChartKit SSR. PNG is `@resvg/resvg-wasm` in the same process. Cloudflare Browser Rendering is not used.

## Local server

```bash
npm run dev --workspace=@chartkitdev/cloud
```

Bundles the worker and runs it in Cloudflare's local runtime (`wrangler dev --local`) on `http://127.0.0.1:8787`. No Cloudflare account is needed. Without a KV binding `/health` answers 503 by design; add `-- --var CHARTKIT_ALLOW_MEMORY:1` for a local smoke test. Vitest uses the same handler directly in Node.

`npm run dev:node` and `npm run start` (the plain Node server) do not start on Node 22.23.4: Node's type stripping cannot resolve the extensionless imports in `packages/core/src`.

## Limits

Enforced in `src/draw.ts`, `src/app.ts` and `src/charts.ts`:

| Limit | Value | Over it |
| --- | --- | --- |
| Requests | 120 a minute per IP | 429 |
| Request body, or `spec` in a GET | 1 MB | 413 |
| Width and height (`w`, `h` or `spec.size`) | 4096 | 400 for `w`/`h`, 422 for `spec.size` |
| PNG scale | 1 to 4 | 400 |
| PNG pixels (width × height × scale²) | 4,000,000 | 422, with a small PNG that says why |
| Rows in `spec.data` | 20,000 | 422 |
| A chart stored without a key, and not as a share page | kept 30 days | 404 after that |
| A share chart stored without a key (`POST /charts`, `/s/<id>`) | kept 365 days. `GET /s/<id>` starts another 365 days when the last refresh is 30 days old or older. Opening `/s/<id>` for a 30-day image row promotes it to this rule | 404 after a year with no share-page read |
| A saved race page (`POST /api/races`, `/r/<id>`) | kept with no expiry, with or without a key | does not expire |

A chart stored with a valid key does not expire, including its share page. SVG has no pixel limit. A share card (`/c/<id>/card.png` or `GET /render?format=png&card=1`) is 1200×628 at scale 1, which is 753,600 pixels and under the PNG pixel limit. `card=1` ignores `w`, `h`, `scale`, and the size in the spec so the unfurl crop stays 1200×628. See [Share card layout](#share-card-layout). The mark follows the same rule as the other renders: a keyed stored chart has no mark, and every GET without a stored key has the mark. A 422 from a limit carries a `CK1006` error with the limit in the message. The PNG pixel limit is set for a Workers isolate's memory (about 128 MB); it was checked in the local runtime, not under production load.

The Workers Free plan allows about 10 ms of CPU per request. A PNG render takes more than that, so the worker needs the Workers Paid plan.

## Workers

The worker name is `chartkit-cloud`. A workers.dev deploy looks like:

```text
https://chartkit-cloud.<account-subdomain>.workers.dev
```

Wrangler prints the exact URL. The account subdomain is not in the repo. `cloud.chartkit.dev` stays commented in `wrangler.toml` until that zone is on the account.

`nodejs_compat` is on so `node:crypto` and `Buffer` match the Node handler. The bundle is ChartKit source plus the resvg wasm and the Inter and Roboto files in `fonts/`. `npm run build:worker` writes that bundle. This file does not hardcode its gzip size. It has to stay inside the Workers script limit.

### Deploy

Deploy from a machine that has the Cloudflare API token. This repo does not deploy itself.

```bash
export CLOUDFLARE_API_TOKEN=...
export CLOUDFLARE_ACCOUNT_ID=...
cd apps/cloud
npm run deploy
```

From the repo root:

```bash
npm run deploy --workspace=@chartkitdev/cloud
```

`npm run deploy` runs `node scripts/bundle.mjs` and then `wrangler deploy`.

Interactive login, when you are not using an API token:

```bash
cd apps/cloud
npx wrangler login
npm run deploy
```

`wrangler login` stores an OAuth session. An API token does not need that login. Do not commit the token, and do not put it in `wrangler.toml`.

### Local worker

```bash
cd apps/cloud
npm run dev
```

That bundles, then runs `wrangler dev --local`. It does not deploy and it does not need the API token. `npx wrangler dev --remote` is the optional edge preview, and that one does need the token.

### Environment

Required to deploy:

| Variable | Role |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Deploy auth. Not a runtime secret. |
| `CLOUDFLARE_ACCOUNT_ID` | Account that owns the worker. |

Bindings in `wrangler.toml`:

| Binding | Role |
| --- | --- |
| `CHARTKIT_KV` | Workers KV namespace for API keys and stored charts (`/c/<id>`). Commented until the namespace exists. |
| `CHARTKIT_RATE_LIMIT` | Workers rate-limiting binding, 120 requests per 60 seconds per client IP. On by default. Nothing to create first. |

Runtime secrets, set with `npx wrangler secret put <NAME>` from `apps/cloud`:

| Variable | Role |
| --- | --- |
| `KV_REST_API_URL` | Vercel KV or Upstash REST. Used when `CHARTKIT_KV` is not bound. The Node service uses it too. |
| `KV_REST_API_TOKEN` | Bearer token for that REST API. |
| `CHARTKIT_DEV_KEYS` | Comma-separated keys that remove the mark. Checked before the store, so it works with KV as well. |
| `CHARTKIT_ALLOW_MEMORY` | `1` lets `/health` pass with no durable store. Only for a throwaway workers.dev smoke test. |
| `STRIPE_SECRET_KEY` | Leave unset at launch. Checkout returns 503 until this and `STRIPE_PRICE_ID` exist. |
| `STRIPE_PRICE_ID` | Leave unset. |
| `STRIPE_WEBHOOK_SECRET` | Leave unset. Without it every webhook is rejected with 400, so no key is issued from Stripe. |

### Storage

Keys and stored charts use the first store that is configured: the `CHARTKIT_KV` binding, then `KV_REST_API_URL` plus `KV_REST_API_TOKEN`, then memory. Memory is lost whenever an isolate ends, which would break keys and `/c/<id>` links. So on Workers, with no durable store, `/health` answers 503 and the first request logs an error. Set `CHARTKIT_ALLOW_MEMORY=1` only to smoke-test a deploy before KV exists.

`GET /health` reports what is active:

```json
{ "ok": true, "service": "chartkit-cloud", "storage": "kv-binding", "rateLimit": "binding", "checkout": "off" }
```

`storage` is `kv-binding`, `kv-rest`, or `memory`. `rateLimit` is `binding` or `memory`.

Workers KV is eventually consistent. A chart written in one Cloudflare location can take up to about a minute to be readable in another, and a lookup that missed is cached for about as long. So a `/c/<id>` URL fetched at once from a far location (an image proxy, say) can 404 for that minute and then work. A key written with `wrangler kv key put` has the same delay. Each new stored chart is one KV write, so watch the plan's daily write quota. A failed write fails that `POST /render` or `POST /charts`.

Both durable stores use the same layout: `ck:key:<key>` = `1`, `ck:session:<stripe session>` = `<key>`, `ck:chart:<id>` = `{"v":1,"spec":...,"clean":...}`. A share row also has `"share":true` and `"refreshedAt"` (unix seconds). Moving from REST to the binding means copying those keys. Nothing else changes. A share-page read rewrites an anonymous row at most once every 30 days, which is one extra KV write for a link people still open.

### Issue a key by hand

Checkout stays off at launch. To give someone a key that removes the mark, pick either way.

Workers KV (no redeploy, takes effect within about a minute as KV propagates):

```bash
cd apps/cloud
KEY="ck_live_$(openssl rand -hex 16)"
npx wrangler kv key put --binding=CHARTKIT_KV --remote "ck:key:$KEY" 1
echo "$KEY"
```

Revoke it with `npx wrangler kv key delete --binding=CHARTKIT_KV --remote "ck:key:$KEY"`.

`CHARTKIT_DEV_KEYS` (fine for a handful of keys; each change rewrites the secret):

```bash
cd apps/cloud
npx wrangler secret put CHARTKIT_DEV_KEYS   # paste key1,key2,...
```

Keep a private record of who has which key. The service does not store names or emails.

### Cache

A render is hashed from the spec, the frame, and whether a key was valid. The response sends `ETag` and `Cache-Control: public, max-age=31536000, immutable`. The isolate also keeps a small map of those hashes. GET renders are written to the Workers Cache API. That cache still bills the request. A browser or CDN that honors `Cache-Control` does not ask again for a year. R2 is the later place for the hashed bytes.

The rate limit is 120 a minute per IP, with or without a key. On Cloudflare the IP is `cf-connecting-ip`. With the `CHARTKIT_RATE_LIMIT` binding, the counter is shared by every isolate in a Cloudflare location. It is not exact across locations, and Cloudflare documents it as approximate. A blocked request gets 429 with `Retry-After: 60`, because the binding only answers yes or no. Without the binding (Node, or a worker without it), the counter is per isolate or per process. `/health` and the checkout routes are not limited.

### Routes

- `GET /health`
- `GET /render` and `POST /render`
- `POST /validate`
- `POST /charts` returns `id`, `shareUrl`, `svgUrl`, `pngUrl`, and `cardUrl`. `GET /c/<id>.svg` or `.png` serves the stored image. `GET /c/<id>/card.png` (`cardUrl`) serves the 1200×628 card.
- `GET /s/<id>` is the share page (Open Graph and Twitter Card tags, absolute image URLs). `GET /s?spec=` is the same page with nothing stored. Its `og:image` is `GET /render?format=png&card=1&spec=`.
- `POST /api/races` saves a line race as a permanent page. See [Saved race pages](#saved-race-pages).
- `GET /r/<id>` is the race page. `/r/<id>.md`, `.csv`, and `.json` are its Markdown twin and downloads. `/r/<id>/og.png` is the 1200×628 card. `GET /assets/race-player.js` is the page's player.
- `POST /mcp` — stateless [Streamable HTTP](https://modelcontextprotocol.io). `GET /mcp` is 405. This is not `@chartkitdev/mcp` on stdio. Five tools:
  - `render_chart` calls the same render path as `POST /render`. Omit `format`, or pass `svg`. Pass `png` only when the host cannot display SVG (email, a GitHub README image, some Slack clients), and then set `scale` to 2 or higher.
  - `share_chart` calls the same path as `POST /charts`: it stores the repaired spec and returns `id`, `shareUrl`, `svgUrl`, `pngUrl`, `cardUrl`, and the diagnostics. See [Share a chart from an agent](#share-a-chart-from-an-agent).
  - `validate_chart` runs `@chartkitdev/core/validate` and returns `ok`, `errors`, and `warnings` with CK codes, paths, hints, and fix patches. It does not change the spec. Pass `data` to check other rows.
  - `repair_chart` applies the safe fix patches and returns the repaired `spec`, the `applied` patches, and what is left. It takes `w`, `h`, and `theme` the way `render_chart` does. It is what `POST /validate` returns over HTTP.
  - `publish_race` calls the same path as `POST /api/races` and returns the `/r/<id>` URL.

### Saved race pages

`POST /api/races` takes `{ spec, data, sources, notes?, remixedFrom? }`. `spec` is `createLineRace` options from `@chartkitdev/core/race`; only those keys are kept, and `title` is required. `data` is wide rows or a CSV whose first column is the date. It wins over `spec.data`. `sources` needs at least one `{ name, url, asOf }`, where `url` is http or https and `asOf` is `YYYY-MM-DD`. Each source can carry `notes`. A bad spec or a missing source is a 422 with every problem in `errors`.

The response is `201` with `id`, `url`, `markdownUrl`, `csvUrl`, `jsonUrl`, `imageUrl`, and `remixUrl`. The id is a hash of the options, rows, sources, notes, and parent, so the same body returns `200` with the same id and an edit gets a new id. A saved page never changes. Rows are `ck:race:<id>` in the same store as charts, with no TTL, with or without a key.

`/r/<id>` draws the final frame on the server, then `/assets/race-player.js` plays the race with play, pause, scrub, and replay. Remix opens `https://chartkit.dev/race?remix=<id>` (`CHARTKIT_WEB_URL` overrides the host), which reads `/r/<id>.json`. Saving from there sends `remixedFrom`, and the new page links back to the parent. A `remixedFrom` that does not exist is a 422.

The card is `frame(1)` at 1200×628 in the bundled Inter. There is no video preview: a Worker cannot encode MP4 or GIF. The Node entry (`api/index.ts`) does not install the player, so pages served there show the poster frame only.

### Share a chart from an agent

`share_chart` is the tool for "chart this and give me a link I can post". It takes `spec`, and optionally `w`, `h`, `theme`, `background`, `scale`, and `key`. It runs the `POST /charts` handler, so everything below is that route's behavior:

- A valid spec is stored and its links come back.
- An invalid spec that `repair()` can fix is stored repaired. `applied` lists the patches.
- A spec that `repair()` cannot fix returns the `POST /charts` 422 body (`ok: false`, `errors`) with `isError: true`. Nothing is stored and no link is returned.
- `w`, `h`, `theme`, and `background` are written into the stored spec. `scale` is only carried on `pngUrl`.
- The same spec with the same mark state returns the same `id`.
- Without a key the chart has the mark and is kept 365 days, renewed by share-page reads (the share row in [Limits](#limits)). With a valid key it has no mark and no expiry.
- Each MCP request counts once against the 120-a-minute limit. The 1 MB body, 4096 side, and 20,000-row limits apply. The stored chart's `pngUrl` is checked against the PNG pixel limit when it is fetched, as for any `/c/<id>.png`.
- A key goes in the `Authorization: Bearer` header of the MCP request, or in the tool's `key` argument. The header wins when both are sent. It is the same rule as `render_chart`. The key is in no returned URL.

1. **Add the server.** It is remote, so there is nothing to install. Claude Code:

   ```bash
   claude mcp add --transport http chartkit-cloud https://cloud.chartkit.dev/mcp
   ```

   Cursor (`.cursor/mcp.json`) and other clients that take a URL:

   ```json
   {
     "mcpServers": {
       "chartkit-cloud": {
         "url": "https://cloud.chartkit.dev/mcp"
       }
     }
   }
   ```

   With a key, so stored charts have no mark and do not expire, add the header: `claude mcp add --transport http chartkit-cloud https://cloud.chartkit.dev/mcp --header "Authorization: Bearer $KEY"`, or `"headers": { "Authorization": "Bearer <key>" }` beside `"url"`.

2. **Call the tool.** An agent sends this `tools/call`. The same request by hand:

   ```bash
   curl -s https://cloud.chartkit.dev/mcp \
     -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' \
     -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"share_chart","arguments":{"spec":{"version":"1","type":"bar","title":"Signups by month","data":[{"month":"Jan","signups":100},{"month":"Feb","signups":180},{"month":"Mar","signups":150}],"encoding":{"x":"month","y":"signups"},"a11y":{"alt":"Signups peaked in February at 180."}}}}}'
   ```

3. **Read the result.** `result.content[0].text` is this JSON, and `result.isError` is `false`:

   ```json
   {
     "ok": true,
     "id": "t0auscsmxSSdHwbC",
     "shareUrl": "https://cloud.chartkit.dev/s/t0auscsmxSSdHwbC",
     "svgUrl": "https://cloud.chartkit.dev/c/t0auscsmxSSdHwbC.svg",
     "pngUrl": "https://cloud.chartkit.dev/c/t0auscsmxSSdHwbC.png",
     "cardUrl": "https://cloud.chartkit.dev/c/t0auscsmxSSdHwbC/card.png",
     "url": "https://cloud.chartkit.dev/c/t0auscsmxSSdHwbC.svg",
     "width": 672,
     "height": 372,
     "watermark": true,
     "spec": { "version": "1", "type": "bar", "title": "Signups by month", "…": "the stored spec, with theme.tokens.background #ffffff added" },
     "applied": [],
     "warnings": [],
     "errors": [],
     "diagnostics": []
   }
   ```

   Post `shareUrl`. X, Slack, LinkedIn, and iMessage read its Open Graph and Twitter tags and show `cardUrl` as the preview. `svgUrl` and `pngUrl` are the chart at its own size, for an `<img>`. `url` repeats `svgUrl`, as `POST /charts` does.

The stdio server `@chartkitdev/mcp` has a `share_chart` tool that POSTs to `/charts` and returns the same links. It is in the source after 0.5.0 and ships with the next npm release of that package.

### Share card layout

A feed shows the 1200×628 card at about 500 px wide, so the card is drawn for that. It is a frame of its own, not the stored chart scaled to fit:

- The chart is laid out on a 600×314 frame (a 568×262 drawing plus the Cloud margin and mark) and enlarged 2×. The library places ticks, labels, and the legend for that narrower width, the way it would for any 568 px chart, so it may show fewer ticks than the full-size chart does.
- In the 1200×628 PNG the title is 30 px, and tick labels, data labels, the legend, and the subtitle are 20 to 24 px. The floor is 28 px for the title and 18 px for everything else. The margin and the mark are enlarged with the chart.
- `spec.size`, `w`, `h`, and `scale` do not apply to the card. `theme` and `background` do.
- A spec that sets `theme.tokens.fontSize` under 10 is drawn with 10 on the card, so its type meets the same floor. If a renderer still draws type that would land under the floor, the layout frame shrinks further (up to 3×).
- Text is not cut off or shortened. A title or subtitle too long for one line is broken into lines and the chart moves down to make room. If some text still would not fit, the card is laid out on a larger frame (1.75×, 1.5×, 1.25×, then 1×) until it does, which gives up type size for room.
- `journey` is the one bundled chart type under the floor: it draws at the height its steps need and ignores the frame's height, so its card is laid out at 1×, as it was before the floor.

Only the card is drawn this way. The stored spec is not changed, and `/render`, `/c/<id>.svg`, `/c/<id>.png`, and the chart on the `/s/<id>` page are the chart at its own size. `src/card.test.ts` measures the card's text with resvg for a bar, a line, a donut, and every example spec.

Cloud SVGs add an outer margin so a chat attachment is not flush with the image edge: 24px on top, 16px on each side, and 12px under the 16px watermark band. The library drawing is unchanged. A keyed render gets the same margin without the mark. `/cloud` marketing previews are local SVGs and do not use this margin.

Soft's plot is transparent so a web page shows through. Cloud paints `#ffffff` when that preset (or Refined or Editorial) would otherwise be clear, so dark labels stay readable on a black lightbox. Pass `background` (`#112233`, `rgb()`, `hsl()`, `oklch()`, or `transparent`) on the query string or JSON body to override. `background` wins over `theme.tokens.background`. `theme=midnight` keeps its dark plate. PNG uses the same color.

### Point the Astro site at a deploy

`apps/web` bakes example URLs from `PUBLIC_CHARTKIT_CLOUD_URL`. `NEXT_PUBLIC_CHARTKIT_CLOUD_URL` still works. Unset, the examples stay on `https://cloud.chartkit.dev` and the site build still succeeds.

```bash
PUBLIC_CHARTKIT_CLOUD_URL=https://chartkit-cloud.<account-subdomain>.workers.dev npm run build:web
```

Use the host wrangler printed. Docs snippets are painted during that build, so the variable has to be set for `npm run build:web`, not only for the browser.

## Launch

Cloud launches with the v1 npm publish. Do these in order from `apps/cloud`, on a machine with `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` set (or after `npx wrangler login`). Nothing in this repo runs them.

0. **Confirm the account is on Workers Paid.** PNG renders need more CPU time than the Free plan allows.

1. **Create the KV namespace.**

   ```bash
   npx wrangler kv namespace create CHARTKIT_KV
   ```

   Done for the production account: the `[[kv_namespaces]]` block in `wrangler.toml` carries that namespace's `id`. Only repeat this for a new account, and replace the `id`.

2. **Check the rate-limit binding.** `[[ratelimits]]` with `name = "CHARTKIT_RATE_LIMIT"` is already on in `wrangler.toml`. If `namespace_id = "1201"` is taken by another Worker on the account, pick any other unused positive integer. Nothing else is created.

3. **Set secrets.** Optional at launch, all of them:

   ```bash
   npx wrangler secret put CHARTKIT_DEV_KEYS
   ```

   Do not set `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID`, or `STRIPE_WEBHOOK_SECRET`. Checkout stays off (503) without them. Until KV is bound, `/health` answers 503. That is intended. Do not set `CHARTKIT_ALLOW_MEMORY`. Skip `KV_REST_API_URL`/`KV_REST_API_TOKEN` when `CHARTKIT_KV` is bound.

4. **Put the chartkit.dev zone on the account.** Add `chartkit.dev` in the Cloudflare dashboard on the same account as the worker, and point the registrar's nameservers at Cloudflare. Wait until the zone is Active.

5. **The route is on** in `wrangler.toml` (`cloud.chartkit.dev`, `custom_domain = true`). Deploy with credentials for the account that holds the `chartkit.dev` zone and the `chartkit-cloud` worker. A token needs Workers Scripts edit, Workers KV Storage edit, and Workers Routes edit on the zone. Deploying from another account creates a second worker and fails on the route.

6. **Deploy.**

   ```bash
   npm run deploy
   ```

7. **Issue a first key** for the checks below, the way [Issue a key by hand](#issue-a-key-by-hand) shows, and keep it in `KEY`.

8. **Check it.** Set `HOST=https://cloud.chartkit.dev` (or the workers.dev URL wrangler printed).

   ```bash
   HOST=https://cloud.chartkit.dev
   SPEC='{"version":"1","type":"bar","data":[{"lane":"A","stops":12},{"lane":"C","stops":15}],"encoding":{"x":"lane","y":"stops"},"a11y":{"alt":"Lane C has more."}}'

   # 200 with "storage":"kv-binding","rateLimit":"binding","checkout":"off". A 503 means no durable store.
   curl -s "$HOST/health"

   # 200 image/svg+xml, X-ChartKit-Ok: 1, X-ChartKit-Watermark: 1
   curl -sG -D - -o /dev/null "$HOST/render" --data-urlencode "spec=$SPEC"

   # PNG
   curl -sG -o chart.png -w '%{http_code} %{content_type}\n' "$HOST/render" --data-urlencode "spec=$SPEC" --data-urlencode format=png

   # MCP: lists render_chart, share_chart, validate_chart, repair_chart, publish_race
   curl -s "$HOST/mcp" -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' \
     -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'

   # MCP: validate_chart on the spec above
   curl -s "$HOST/mcp" -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' \
     -d "{\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"tools/call\",\"params\":{\"name\":\"validate_chart\",\"arguments\":{\"spec\":$SPEC}}}"

   # Stored chart: POST /charts returns an id and a share page, then /c/<id>.svg and /c/<id>/card.png serve it
   BODY=$(curl -s "$HOST/charts" -H 'content-type: application/json' -d "{\"spec\":$SPEC}")
   ID=$(printf '%s' "$BODY" | node -pe 'JSON.parse(require("fs").readFileSync(0,"utf8")).id')
   printf '%s' "$BODY" | node -pe 'JSON.parse(require("fs").readFileSync(0,"utf8")).shareUrl'   # https://cloud.chartkit.dev/s/<id>
   curl -s -o /dev/null -w '%{http_code} %{content_type}\n' "$HOST/c/$ID.svg"
   curl -s -o /dev/null -w '%{http_code} %{content_type}\n' "$HOST/c/$ID/card.png"   # 200 image/png, 1200x628
   curl -s "$HOST/s/$ID" | head -n 20   # twitter:card and og:image

   # Limits: a PNG past 4,000,000 pixels is refused with a small PNG that says why
   curl -s -o /dev/null -w '%{http_code} %{content_type}\n' -G "$HOST/render?format=png&w=2400&h=2400" --data-urlencode "spec=$SPEC"   # 422 image/png

   # Key: with a key issued by hand, the mark is gone
   curl -s "$HOST/render" -H "authorization: Bearer $KEY" -H 'content-type: application/json' \
     -d "{\"spec\":$SPEC}" | node -pe 'JSON.parse(require("fs").readFileSync(0)).watermark'   # false
   ```

   A repeat GET of `/c/<id>` can be answered by the Workers cache, so it does not prove the chart is in KV. Read KV directly:

   ```bash
   npx wrangler kv key list --binding=CHARTKIT_KV --remote --prefix=ck:chart:   # includes "ck:chart:<ID>"
   npx wrangler kv key list --binding=CHARTKIT_KV --remote --prefix=ck:key:     # includes the key from step 7
   ```

9. **Point the site at it.** Build `apps/web` with `PUBLIC_CHARTKIT_CLOUD_URL=https://cloud.chartkit.dev` (the default when unset).

Later, not at launch: R2 for hashed image bytes, and Stripe once a price exists.
