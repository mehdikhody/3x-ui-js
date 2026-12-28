# 3x-ui

Zero-dependency TypeScript SDK for the [MHSanaei/3x-ui](https://github.com/MHSanaei/3x-ui) v3 panel API (`v3.13.0`, OpenAPI 3.0.3).

- **Node.js `>=20`** (uses native `fetch`, `FormData`, `URLSearchParams`, and `AbortSignal`)
- **Zero runtime dependencies**
- **Dual ESM + CJS** output with full TypeScript declarations

## Installation

```bash
npm install 3x-ui
```

### Imports

```ts
// ESM / TypeScript
import { XuiClient } from "3x-ui";
```

```js
// CommonJS
const { XuiClient } = require("3x-ui");
```

## Panel Setup & Authentication

### 1. Find Your `baseUrl`

Pass your panel origin **including its configured `webBasePath`**, without `/panel/api` and with no trailing slash required:

```text
https://panel.example.com:2053/your-secret-path
```

The SDK preserves `webBasePath` on every request.

### 2. Create a Scoped API Token (Recommended)

In the 3x-ui v3 panel UI, open **Settings → Security → API Token** and create a token with the minimum scope your integration needs:

| Scope | Access |
| --- | --- |
| `admin` | Full panel API access |
| `monitor` | Read-only status, metrics, and version routes |
| `node-sync` | Node inbound/client synchronization without panel self-updates |
| `node-admin` | `node-sync` plus panel self-update and shared master routing |

Store the plaintext token immediately—the panel only shows it once and stores a SHA-256 hash.

```env
XUI_BASE_URL=https://panel.example.com:2053/your-secret-path
XUI_API_TOKEN=your-api-token
```

```ts
import { XuiClient } from "3x-ui";

const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  token: process.env.XUI_API_TOKEN!,
});

const inbounds = await client.inbounds.list();
```

Bearer-token requests skip `/csrf-token`, `/login`, and cookie handling entirely.

### 3. Session Cookie + CSRF Authentication

If you cannot use an API token, pass `username` and `password` (plus optional `twoFactorCode`). The SDK handles the full 3x-ui v3 browser session lifecycle automatically:

1. Fetches a pre-login CSRF token and anonymous cookie from `GET /csrf-token`.
2. Calls `POST /login` with `X-CSRF-Token` and credentials (deduplicating concurrent logins).
3. Discards the pre-login CSRF token (because `SetLoginUser` clears the anonymous session on the panel).
4. Sends `X-Requested-With: XMLHttpRequest` on `/panel/api/*` requests so expired sessions return `401` instead of stealth `404`.
5. Lazily fetches a post-login CSRF token before unsafe requests (`POST`, `PUT`, `PATCH`, `DELETE`).
6. Retries once on `401` (re-login) and once on `403` (CSRF refresh).

```ts
import { XuiClient } from "3x-ui";

const client = new XuiClient({
  baseUrl: "https://panel.example.com:2053/your-secret-path",
  username: process.env.XUI_USERNAME!,
  password: process.env.XUI_PASSWORD!,
  // twoFactorCode: "123456",
});

const status = await client.server.status();
console.log(status.panelVersion, status.cpu);

// Clears server session cookie and local state
await client.auth.logout();
```

### 4. Advanced Options (Timeouts, Headers, Proxy / Custom TLS)

Inject a custom `fetch` implementation when you need an HTTP/SOCKS proxy, custom TLS CA, or self-signed certificates (for example with `undici`):

```ts
import { ProxyAgent, fetch as undiciFetch } from "undici";
import { XuiClient } from "3x-ui";

const dispatcher = new ProxyAgent("http://127.0.0.1:8080");

const client = new XuiClient({
  baseUrl: "https://panel.example.com:2053/your-secret-path",
  token: process.env.XUI_API_TOKEN!,
  timeoutMs: 15_000,
  headers: {
    "User-Agent": "my-billing-bot/1.0",
  },
  fetch: (url, init) =>
    undiciFetch(url as Parameters<typeof undiciFetch>[0], {
      ...(init as Parameters<typeof undiciFetch>[1]),
      dispatcher,
    }) as unknown as Promise<Response>,
});
```

## Real-Life Examples

### 1. Create a VLESS + REALITY Inbound

`settings`, `streamSettings`, and `sniffing` accept either a JSON string or a plain object (objects are serialized automatically).

```ts
import { randomBytes } from "node:crypto";
import { XuiClient } from "3x-ui";

const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  token: process.env.XUI_API_TOKEN!,
});

const target = "www.microsoft.com:443";
const scan = await client.server.scanRealityTarget({ target });
if (!scan.feasible) {
  throw new Error(`REALITY target unsuitable: ${scan.reason}`);
}

const { privateKey, publicKey } = await client.server.getNewX25519Cert();
const shortId = randomBytes(4).toString("hex");

const inbound = await client.inbounds.add({
  remark: "VLESS-REALITY-443",
  enable: true,
  port: 443,
  protocol: "vless",
  settings: {
    clients: [],
    decryption: "none",
  },
  streamSettings: {
    network: "tcp",
    security: "reality",
    realitySettings: {
      dest: target,
      serverNames: scan.serverNames.length ? scan.serverNames : ["www.microsoft.com"],
      privateKey,
      shortIds: [shortId],
      settings: { publicKey, fingerprint: "chrome" },
    },
  },
  sniffing: {
    enabled: true,
    destOverride: ["http", "tls", "quic"],
  },
});

console.log(`Created inbound #${inbound.id} (${inbound.tag})`);
```

### 2. Provision and Manage a Client (Bot / SaaS Flow)

In 3x-ui v3, clients are first-class entities that can be attached to multiple inbounds.

> **Unit note:** Despite the field name, `totalGB` is stored in **bytes** (`GB * 1024 ** 3`), and `expiryTime` is a Unix timestamp in **milliseconds** (`0` means no expiry).

```ts
import { randomBytes } from "node:crypto";
import { XuiClient } from "3x-ui";

const GB = 1024 ** 3;
const DAY_MS = 24 * 60 * 60 * 1000;

const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  token: process.env.XUI_API_TOKEN!,
});

const email = "alice.smith@example.com";
const { uuid } = await client.server.getNewUuid();
const subId = randomBytes(8).toString("hex");

// Create client and attach to inbounds 1 and 2
await client.clients.add({
  client: {
    email,
    id: uuid,
    enable: true,
    flow: "xtls-rprx-vision",
    totalGB: 50 * GB,
    expiryTime: Date.now() + 30 * DAY_MS,
    limitIp: 2,
    subId,
  },
  inboundIds: [1, 2],
});

// Query-parameter lookup is safe for emails containing dots or plus signs
const record = await client.clients.get(email);
const traffic = await client.clients.traffic(email);
console.log(record.subId, `used=${traffic.up + traffic.down} / ${traffic.total}`);

// Extend quota, attach to another inbound, reset usage, or delete
await client.clients.update(email, {
  totalGB: 100 * GB,
  expiryTime: Date.now() + 60 * DAY_MS,
});
await client.clients.attach(email, [3]);
await client.clients.resetTraffic(email);
await client.clients.delete(email, { keepTraffic: false });
```

### 3. Client Groups, Bulk Renewal & Subscription Export

```ts
import { XuiClient } from "3x-ui";

const GB = 1024 ** 3;
const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  token: process.env.XUI_API_TOKEN!,
});

await client.groups.create({ name: "pro-plan" });
await client.groups.bulkAdd({
  group: "pro-plan",
  emails: ["alice@example.com", "bob@example.com"],
});

// Add 30 days and 25 GB to everyone in the group
await client.clients.bulkAdjust({
  group: "pro-plan",
  addDays: 30,
  addBytes: 25 * GB,
});

// Export tab-separated email and subscription URLs (plain text)
const subLinksText = await client.groups.exportSubLinks("pro-plan");
console.log(subLinksText);
```

### 4. Monitoring, Online Users & Automated Backups

```ts
import { writeFile } from "node:fs/promises";
import { XuiClient } from "3x-ui";

const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  token: process.env.XUI_API_TOKEN!,
});

const [status, onlineEmails, warnings] = await Promise.all([
  client.server.status(),
  client.clients.onlines(),
  client.server.logs(50, { level: "warning" }),
]);

console.log({
  panelVersion: status.panelVersion,
  cpu: status.cpu,
  uptime: status.uptime,
  onlineCount: onlineEmails.length,
  warnings: warnings.length,
});

// Download SQLite/PostgreSQL backup locally
const backup = await client.server.getDb();
await writeFile(backup.filename ?? "x-ui-backup.db", backup.data);

// Or trigger a Telegram bot backup (handles empty HTTP 200 response)
await client.backup.sendToTelegram();
```

### 5. Multi-Node Fleet & REALITY Watch Auto-Failover

```ts
import { XuiClient } from "3x-ui";

const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  token: process.env.XUI_API_TOKEN!,
});

const overview = await client.nodes.overview();
console.log("Fleet summary:", overview.fleet);

// Probe a specific node
await client.nodes.probe(2);

// Configure spare targets for automatic REALITY failover on inbound #1
await client.realityWatch.save(1, {
  auto: true,
  spares: ["www.cloudflare.com:443", "www.apple.com:443"],
});

const watch = await client.realityWatch.status(1);
console.log(`Target=${watch.target} ok=${watch.ok} fails=${watch.fails}`);
```

### 6. Fetch Public Subscriptions & Parse Quota Headers

Subscription endpoints usually run on a separate port (default `2096`) and require no panel auth. Pass `baseUrl` and your configured path prefixes to override defaults (`/sub/`, `/json/`, `/clash/`).

```ts
import { XuiClient } from "3x-ui";

const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  auth: { type: "none" },
});

const subOptions = {
  baseUrl: "https://sub.example.com:2096",
  subPath: "/sub/",
  jsonPath: "/json/",
};

const standard = await client.subscriptions.fetchStandard("client-sub-id", subOptions);
console.log("Used bytes:", (standard.userInfo?.upload ?? 0) + (standard.userInfo?.download ?? 0));
console.log("Links:\n", standard.content);

const jsonSub = await client.subscriptions.fetchJson("client-sub-id", subOptions);
console.log("JSON configs:", jsonSub.content);

const hwid = await client.subscriptions.getHwidStatus("client-sub-id", subOptions);
console.log(`HWID slots: ${hwid.registered}/${hwid.limit} (remaining: ${hwid.remaining})`);
```

### 7. Error Handling

```ts
import {
  XuiApiError,
  XuiAuthError,
  XuiClient,
  XuiError,
  XuiHttpError,
} from "3x-ui";

const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  token: process.env.XUI_API_TOKEN!,
});

try {
  await client.inbounds.get(9999);
} catch (err) {
  if (err instanceof XuiAuthError) {
    // Missing/invalid credentials, bad Bearer token, or HTTP 401
    console.error("Auth failed:", err.status, err.message);
  } else if (err instanceof XuiApiError) {
    // HTTP 2xx, but 3x-ui envelope returned { success: false }
    console.error("Panel rejected request:", err.apiMessage, err.url);
  } else if (err instanceof XuiHttpError) {
    // Non-2xx status such as 403 (insufficient token scope), 404, or 500
    console.error("HTTP error:", err.status, err.apiMessage ?? err.statusText);
  } else if (err instanceof XuiError) {
    console.error("SDK error:", err.message);
  } else {
    throw err;
  }
}
```

### 8. Typed OpenAPI Client (`client.api`)

Every upstream route in `openapi/openapi.json` (253 paths / 271 operations) is available through `client.api` with path/query/body autocomplete and automatic `bodyEncoding`, `responseKind`, and `auth` metadata from `OPENAPI_ROUTE_META`:

```ts
// Typed envelope-unwrapped GET / POST
const inbounds = await client.api.get("/panel/api/inbounds/list");
const logs = await client.api.post("/panel/api/server/logs/{count}", {
  params: { path: { count: 50 } },
  body: { level: "warning" }, // automatically sent as form-urlencoded
});

// Binary download (pass explicit return type override when upstream declares an envelope)
import type { BinaryDownload } from "3x-ui";
const db = await client.api.get<BinaryDownload>("/panel/api/server/getDb");

// Public HEAD check
const head = await client.api.head("/{subPath}{subid}", {
  baseUrl: "https://sub.example.com:2096",
  params: { path: { subPath: "/sub/", subid: "client-sub-id" } },
});
console.log(head.status);
```

### 9. Middleware & Custom Transport

Attach Chain-of-Responsibility middleware for logging, tracing, or custom headers, or swap the transport via the `HttpTransport` port for testing or custom stacks:

```ts
import { XuiClient, type TransportMiddleware } from "3x-ui";

const logger: TransportMiddleware = async (options, next) => {
  const start = Date.now();
  const res = await next(options);
  console.log(`${options.method ?? "GET"} ${options.path} -> ${res.status} (${Date.now() - start}ms)`);
  return res;
};

const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  token: process.env.XUI_API_TOKEN!,
  middleware: [logger],
});
```

### 10. Raw Request Escape Hatch

For untyped or ad-hoc requests (including custom paths not in the vendored OpenAPI snapshot), call `get`, `post`, `put`, `patch`, `delete`, or `request` directly while keeping auth, base path joining, and error handling:

```ts
// Envelope-unwrapped GET / POST
const slim = await client.get("/panel/api/inbounds/list/slim");
const check = await client.post("/panel/api/inbounds/checkTag", {
  inboundId: 1,
  newTag: "in-443-reality",
});

// Raw JSON without envelope unwrapping
const openapi = await client.request<Record<string, unknown>>({
  method: "GET",
  path: "/panel/api/openapi.json",
  responseKind: "json",
});
```

## API Surface

| Property | Covers |
| --- | --- |
| `client.api` | Typed OpenAPI caller for all 253 paths / 271 operations (`get`, `post`, `put`, `patch`, `delete`, `head`, `request`, `requestRaw`) |
| `client.auth` | `login`, `logout`, `getCsrfToken`, `isTwoFactorEnabled`, `getSponsors` |
| `client.inbounds` | `list`, `listSlim`, `summary`, `options`, `catalog`, `get`, `info`, `clients`, `allLinks`, `mixedLinks`, `peerExport`, `amneziawgKernelReadiness`, `add`, `update`, `delete`, `bulkDelete`, `checkTag`, `setEnable`, `setSubSortIndex`, `resetTraffic`, `resetAllTraffics`, `deleteAllClients`, `import`, `getFallbacks`, `setFallbacks` |
| `client.clients` | `list`, `listPaged`, `userSuggestions`, `get`, `getBySubId`, `getByTgId`, `add`, `update`, `delete`, `attach`, `detach`, `setExternalLinks`, `traffic`, `usageHistory`, `resetTraffic`, `resetAllTraffics`, `updateTraffic`, `getIps`, `clearIps`, `getHwids`, `clearHwids`, `deleteHwid`, `setHwidBlocked`, `onlines`, `lastOnline`, `activeInbounds`, `subLinks`, `lookupSubLinks`, `downloadSubscription`, `links`, `generateHappLink`, `renewalPreview`, `deleteDepleted`, `deleteOrphans`, `unattachedAudit`, `export`, `import`, bulk operations, and `wireguardDevices` |
| `client.groups` | `list`, `clientPage`, `emails`, `exportSubLinks`, `create`, `rename`, `delete`, `resetTraffic`, `setHosts`, `bulkAdd`, `bulkRemove` |
| `client.server` | `openapi`, `status`, `fail2banStatus`, `networkInterfaces`, history & metrics routes, `getXrayVersion`, update routes, `getConfigJson`, `getDb`, `getMigration`, `importDb`, key/cert generators, `scanRealityTarget(s)`, Xray start/stop/install, `logs`, `xrayLogs`, `amneziawgLogs`, client IP sync |
| `client.hosts` | `list`, `raw`, `get`, `byInbound`, `tags`, `add`, `update`, `delete`, `setEnable`, `reorder`, `bulkAdd`, `bulkSetEnable`, `bulkDelete` |
| `client.nodes` | `list`, `overview`, `get`, `webCert`, `add`, `update`, `delete`, `setEnable`, `test`, `certFingerprint`, `remoteInbounds`, `probe`, `restartXray`, `restartPanel`, `updatePanel`, `getRouting`, `saveRouting`, `history`, `pendingDeletes`, and `mtls` |
| `client.settings` | `all`, `defaultSettings`, `factoryDefaults`, `update`, `validateRegex`, `updateUser`, `restartPanel`, `getDefaultJsonConfig`, `testSmtp`, `testTgBot`, `tgBotCapabilities`, `testDiscord`, `testWechat` |
| `client.apiTokens` | `list`, `create`, `delete`, `setEnabled` |
| `client.xray` | `get`, `getDefaultJsonConfig`, `getOutboundsTraffic`, `getResult`, `update`, `resetOutboundsTraffic`, `parseOutboundLink`, `testOutbound(s)`, `balancerStatus`, `balancerOverride`, master routing, `routeTest`, `warp`, `nord`, `pia`, OpenVPN helpers, `geodata`, and `outboundSubs` |
| `client.backup` | `sendToTelegram` |
| `client.subBalancers` | `list`, `create`, `update`, `delete` |
| `client.realityWatch` | `list`, `status`, `save`, `switchTarget`, `test` |
| `client.subscriptions` | `fetchStandard`, `fetchJson`, `fetchClash`, `getHwidStatus`, plus exported `parseSubscriptionUserInfo` helper |

## Architecture

Dependencies flow strictly inward (enforced by `tests/architecture/dependency-rule.test.ts`):

```text
src/client.ts (Composition Root + Facade)
  ├──▶ src/transport/*   ──▶ src/core/*     (FetchTransport, CookieJar, auth strategies, codecs, middleware)
  └──▶ src/resources/*   ──▶ src/core/* + src/types/*  (14 domain resources; api.ts also uses src/generated/*)
```

- `openapi/` — vendored upstream `openapi.json` snapshot and `meta.json`
- `scripts/sync-openapi.mjs` — zero-runtime-dep sync & codegen pipeline (`openapi-typescript` devDependency)
- `src/core/` — errors, core request/response types, and ports (`HttpTransport`, `AuthStrategy`, `SessionController`, `TransportMiddleware`)
- `src/generated/` — auto-generated `openapi.d.ts` (types only, 0 runtime bytes) and `routes.ts` (`OPENAPI_ROUTE_META`)
- `src/transport/` — `FetchTransport`, `CookieJar`, `composeMiddleware`, `BearerAuthStrategy`, `SessionCsrfAuthStrategy`, `NoAuthStrategy`, and function-map codecs
- `src/resources/` — ergonomic domain adapters + `OpenApiResource`

## OpenAPI Sync Workflow

When `MHSanaei/3x-ui` updates its panel API, sync the vendored spec and regenerate types:

```bash
npm run sync:api                 # Fetch from main -> openapi/ + src/generated/ + diff report
npm run sync:api -- --ref v3.13.0 # Pin to a specific tag or commit
npm run generate:api             # Regenerate from local openapi/openapi.json (offline)
npm run check:api                # Verify generated files match openapi/openapi.json (CI check)
npm run update:api               # sync:api + typecheck + build + test
```

## Development

```bash
npm run check:api
npm run typecheck
npm run build
npm test
```

## License

MIT
