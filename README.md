# 3x-ui

Zero-dependency TypeScript SDK for the [MHSanaei/3x-ui](https://github.com/MHSanaei/3x-ui) v3 panel API (Node.js 20+, ESM & CJS).

## Install

```bash
npm install 3x-ui
```

## Authentication

### Bearer Token (recommended)

```ts
import { XuiClient } from "3x-ui";

const client = new XuiClient({
  baseUrl: "https://panel.example.com:2053/your-base-path",
  token: process.env.XUI_API_TOKEN,
});

const inbounds = await client.inbounds.list();
```

### Session Cookie + CSRF

Handles `GET /csrf-token`, `POST /login` (with optional 2FA), post-login CSRF rotation, `X-Requested-With: XMLHttpRequest`, concurrent login deduplication, single retry on expired session (`401`), and single retry on stale CSRF token (`403`).

```ts
import { XuiClient } from "3x-ui";

const client = new XuiClient({
  baseUrl: "https://panel.example.com:2053/your-base-path",
  username: "admin",
  password: "secret",
  // twoFactorCode: "123456",
});

const status = await client.server.status();
await client.auth.logout();
```

## Resources

- `client.auth` — `login`, `logout`, `getCsrfToken`, `isTwoFactorEnabled`, `getSponsors`
- `client.inbounds` — list/summary/options/catalog/CRUD, `setEnable`, `bulkDelete`, `import`, `peerExport`, fallbacks
- `client.clients` — first-class client CRUD (query-based email lookup), traffic, HWID, WireGuard devices, bulk jobs, links
- `client.groups` — client groups, host binding, bulk membership, subscription link export
- `client.server` — status, history, OpenAPI spec, logs, Xray lifecycle, key generators, REALITY scan, `getDb`/`getMigration`/`importDb`
- `client.hosts` — host groups and bulk operations
- `client.nodes` — multi-node fleet management, routing, pending deletes, and `mtls`
- `client.settings` — panel settings, user update, restart, notifier tests
- `client.apiTokens` — scoped Bearer token CRUD (`admin`, `monitor`, `node-sync`, `node-admin`)
- `client.xray` — Xray template, outbound tests, master routing, WARP/Nord/PIA/OpenVPN, `geodata`, `outboundSubs`
- `client.backup` — `sendToTelegram`
- `client.subBalancers` — JSON subscription balancers
- `client.realityWatch` — REALITY spare targets and auto-switch status
- `client.subscriptions` — public subscription fetches (standard/JSON/Clash), `hwid-status`, and `parseSubscriptionUserInfo`

## Raw Requests

For unmapped or newly added panel endpoints:

```ts
const data = await client.get("/panel/api/inbounds/list/slim");
const created = await client.post("/panel/api/custom", { key: "value" });
const raw = await client.request({
  method: "GET",
  path: "/panel/api/openapi.json",
  responseKind: "json",
});
```

## Errors

- `XuiError` — base error class
- `XuiAuthError` — login, CSRF, or `401` authentication failure
- `XuiHttpError` — non-2xx HTTP response (`status`, `statusText`, `method`, `url`, `apiMessage`, `body`)
- `XuiApiError` — HTTP 2xx envelope with `success: false` (`status`, `method`, `url`, `apiMessage`, `obj`)

## Scripts

```bash
npm run typecheck
npm run build
npm test
```
