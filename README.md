# 3x-ui

Zero-dependency TypeScript SDK for the [MHSanaei/3x-ui](https://github.com/MHSanaei/3x-ui) v3 panel API (`v3.13.0`, OpenAPI 3.0.3).

- **Node.js `>=20`** (uses native `fetch`, `FormData`, `URLSearchParams`, and `AbortSignal`)
- **Zero runtime dependencies** (`dependencies: {}`)
- **Dual ESM + CJS** output with full TypeScript declarations
- **Generated OpenAPI types** covering **253 paths / 271 operations / 140 schemas** alongside ergonomic resource modules

## Table of Contents

- [Installation](#installation)
- [Quick Start](#quick-start)
- [How to Use & Setup](#how-to-use--setup)
  - [1. Find Your `baseUrl` (`webBasePath`)](#1-find-your-baseurl-webbasepath)
  - [2. Scoped API Token (Recommended)](#2-scoped-api-token-recommended)
  - [3. Session Cookie + CSRF (+ 2FA)](#3-session-cookie--csrf--2fa)
  - [4. Three Ways to Call the Panel](#4-three-ways-to-call-the-panel)
  - [5. Timeouts, Cancellation, Headers & Proxy / Custom TLS](#5-timeouts-cancellation-headers--proxy--custom-tls)
- [Real-Life Examples](#real-life-examples)
  - [1. Telegram / SaaS Bot — Provision & Look Up a Subscriber](#1-telegram--saas-bot--provision--look-up-a-subscriber)
  - [2. Admin Dashboard Pagination, Renewal & Depleted Cleanup Cron](#2-admin-dashboard-pagination-renewal--depleted-cleanup-cron)
  - [3. Create a VLESS + REALITY Inbound](#3-create-a-vless--reality-inbound)
  - [4. HWID Device Blocking & WireGuard Multi-Device Management](#4-hwid-device-blocking--wireguard-multi-device-management)
  - [5. Client Groups, Host Routing & Bulk Subscription Export](#5-client-groups-host-routing--bulk-subscription-export)
  - [6. Server Monitoring, Automated DB Backup & Restore](#6-server-monitoring-automated-db-backup--restore)
  - [7. Multi-Node Fleet, REALITY Watch Auto-Failover & Xray Validation](#7-multi-node-fleet-reality-watch-auto-failover--xray-validation)
  - [8. Fetch Public Subscriptions & Parse Quota Headers](#8-fetch-public-subscriptions--parse-quota-headers)
  - [9. Scoped API Token Rotation](#9-scoped-api-token-rotation)
  - [10. Middleware (Logging & Retry), Custom `HttpTransport` & Unit Testing](#10-middleware-logging--retry-custom-httptransport--unit-testing)
  - [11. Typed OpenAPI Client (`client.api`), `OpenApiSchemas` & Raw Escape Hatch](#11-typed-openapi-client-clientapi-openapischemas--raw-escape-hatch)
  - [12. Error Handling & Request Cancellation](#12-error-handling--request-cancellation)
- [API Surface](#api-surface)
- [Architecture](#architecture)
- [OpenAPI Sync Workflow](#openapi-sync-workflow)
- [Development](#development)
- [License](#license)

## Installation

```bash
npm install 3x-ui
```

```ts
// ESM / TypeScript
import { XuiClient } from "3x-ui";
```

```js
// CommonJS
const { XuiClient } = require("3x-ui");
```

## Quick Start

```ts
import { XuiClient } from "3x-ui";

const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!, // e.g. https://panel.example.com:2053/your-secret-path
  token: process.env.XUI_API_TOKEN!,
});

const status = await client.server.status();
const inbounds = await client.inbounds.list();

console.log(`3x-ui ${status.panelVersion} | CPU: ${status.cpu.toFixed(1)}%`);
console.log(`Loaded ${inbounds.length} inbound(s)`);
```

## How to Use & Setup

### 1. Find Your `baseUrl` (`webBasePath`)

Pass your panel origin **including its configured `webBasePath`**, without `/panel/api`. Trailing slashes are stripped automatically:

```text
https://panel.example.com:2053/your-secret-path
```

The SDK preserves `webBasePath` on every request.

### 2. Scoped API Token (Recommended)

In the 3x-ui v3 panel UI, open **Settings → Security → API Token** and create a token with the minimum scope your integration needs:

| Scope | Access |
| --- | --- |
| `admin` | Full panel API access |
| `monitor` | Read-only status, metrics, and version routes |
| `node-sync` | Node inbound/client synchronization without panel self-updates |
| `node-admin` | `node-sync` plus panel self-update and shared master routing |

Store the plaintext token immediately—the panel only displays it once and stores a SHA-256 hash.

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

### 3. Session Cookie + CSRF (+ 2FA)

If you cannot use an API token, pass `username` and `password` (plus optional `twoFactorCode`). The SDK manages the full 3x-ui v3 browser session lifecycle automatically:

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

// Clears the server session cookie and local CookieJar/CSRF state
await client.auth.logout();
```

You can also initialize with `auth: { type: "none" }` and log in lazily later (for example after prompting an operator for a 2FA code):

```ts
import { XuiClient } from "3x-ui";

const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  auth: { type: "none" },
});

const needs2FA = await client.auth.isTwoFactorEnabled();
await client.auth.login({
  username: process.env.XUI_USERNAME!,
  password: process.env.XUI_PASSWORD!,
  twoFactorCode: needs2FA ? process.env.XUI_TOTP_CODE : undefined,
});
```

### 4. Three Ways to Call the Panel

| Style | Entry point | Best for |
| --- | --- | --- |
| Resource SDK | `client.inbounds.*`, `client.clients.*`, `client.server.*`, etc. | Day-to-day workflows with curated types and automatic serialization (e.g. JSON-stringifying inbound `settings` or encoding form bodies) |
| Typed OpenAPI Client | `client.api.get/post/put/patch/delete/head` | All 253 paths / 271 operations from `openapi/openapi.json` with autocomplete and automatic `bodyEncoding`, `responseKind`, and `auth` metadata |
| Raw Escape Hatch | `client.request/get/post/put/patch/delete` | Ad-hoc or newly added panel endpoints not yet in the vendored OpenAPI snapshot |

### 5. Timeouts, Cancellation, Headers & Proxy / Custom TLS

Set global defaults on `XuiClient`, or override `signal` and `timeoutMs` per request. For HTTP/SOCKS proxies or self-signed certificates, inject a custom `fetch` (for example via `undici`, which is not bundled so core runtime deps stay at zero):

```ts
import { Agent, ProxyAgent, fetch as undiciFetch } from "undici";
import { XuiClient } from "3x-ui";

// Pick one: proxy OR self-signed TLS agent
const dispatcher = process.env.HTTP_PROXY
  ? new ProxyAgent(process.env.HTTP_PROXY)
  : new Agent({ connect: { rejectUnauthorized: false } });

const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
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

### 1. Telegram / SaaS Bot — Provision & Look Up a Subscriber

In 3x-ui v3, clients are first-class entities that can be attached to multiple inbounds in one call.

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

interface ProvisionOrder {
  email: string;
  tgId: number;
  quotaGb: number;
  days: number;
  inboundIds: number[];
}

async function provisionSubscriber(order: ProvisionOrder) {
  const { uuid } = await client.server.getNewUuid();
  const subId = randomBytes(8).toString("hex");

  await client.clients.add({
    client: {
      email: order.email,
      id: uuid,
      enable: true,
      flow: "xtls-rprx-vision",
      totalGB: order.quotaGb * GB,
      expiryTime: Date.now() + order.days * DAY_MS,
      limitIp: 2,
      tgId: order.tgId,
      subId,
    },
    inboundIds: order.inboundIds,
  });

  // Safe for emails containing dots or plus signs (sent as query param)
  const record = await client.clients.get(order.email);
  const byTelegram = await client.clients.getByTgId(order.tgId);
  const traffic = await client.clients.traffic(order.email);
  const links = await client.clients.subLinks(record.subId);

  return {
    record,
    accountCount: byTelegram.length,
    usedBytes: traffic.up + traffic.down,
    totalBytes: traffic.total,
    links,
  };
}

const result = await provisionSubscriber({
  email: "alice.smith+pro@example.com",
  tgId: 123456789,
  quotaGb: 50,
  days: 30,
  inboundIds: [1, 2],
});

console.log(result.record.subId, `${result.usedBytes}/${result.totalBytes}`);
```

### 2. Admin Dashboard Pagination, Renewal & Depleted Cleanup Cron

```ts
import { XuiClient } from "3x-ui";

const GB = 1024 ** 3;
const DAY_MS = 24 * 60 * 60 * 1000;

const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  token: process.env.XUI_API_TOKEN!,
});

// Load paginated table + server-computed summary counts
const page = await client.clients.listPaged({
  page: 1,
  pageSize: 25,
  sort: "remaining",
  order: "ascend",
});

console.log({
  total: page.total,
  active: page.summary.active,
  depleted: page.summary.depletedCount,
  expiring: page.summary.expiringCount,
});

// Upgrade a single subscriber (limitHwid is supported on update)
const email = "alice.smith+pro@example.com";
await client.clients.update(email, {
  totalGB: 100 * GB,
  expiryTime: Date.now() + 60 * DAY_MS,
  limitHwid: 3,
});

// Reset a subscriber's counters after billing renewal
await client.clients.resetTraffic(email);

// Renew an entire group by +30 days and +25 GB
await client.clients.bulkAdjust({
  group: "pro-plan",
  addDays: 30,
  addBytes: 25 * GB,
});

// Scheduled cleanup job: remove depleted accounts
await client.clients.deleteDepleted();
```

### 3. Create a VLESS + REALITY Inbound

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
if (!privateKey || !publicKey) {
  throw new Error("Panel did not return an X25519 key pair");
}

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

### 4. HWID Device Blocking & WireGuard Multi-Device Management

```ts
import { XuiClient } from "3x-ui";

const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  token: process.env.XUI_API_TOKEN!,
});

const email = "alice@example.com";

// Inspect and moderate registered HWID devices
const hwids = await client.clients.getHwids(email);
for (const device of hwids) {
  if (device.id !== undefined && device.blocked === false && hwids.length > 3) {
    await client.clients.setHwidBlocked(email, device.id, true);
  }
}

const oldest = hwids.find((d) => d.id !== undefined);
if (oldest?.id !== undefined) {
  await client.clients.deleteHwid(email, oldest.id);
}

// Manage per-client WireGuard devices
await client.clients.wireguardDevices.setLimit(email, 3);
const laptop = await client.clients.wireguardDevices.add(email, "laptop");
const devices = await client.clients.wireguardDevices.list(email);
console.log(`WireGuard devices for ${email}:`, devices.map((d) => d.name));

await client.clients.wireguardDevices.update(email, laptop.id, { enable: false });
await client.clients.wireguardDevices.delete(email, laptop.id);
```

### 5. Client Groups, Host Routing & Bulk Subscription Export

```ts
import { XuiClient } from "3x-ui";

const GB = 1024 ** 3;
const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  token: process.env.XUI_API_TOKEN!,
});

await client.groups.create({ name: "pro-plan" });
await client.groups.setHosts("pro-plan", ["eu-edge-host-group"]);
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

### 6. Server Monitoring, Automated DB Backup & Restore

```ts
import { readFile, writeFile } from "node:fs/promises";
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

// Download SQLite (.db) or PostgreSQL (.dump) backup locally
const backup = await client.server.getDb();
const backupFile = backup.filename ?? "x-ui-backup.db";
await writeFile(backupFile, backup.data);

// Restore from disk while preserving the current panel's host settings
const bytes = await readFile(backupFile);
await client.server.importDb(bytes, {
  filename: backupFile,
  keepHostSettings: true,
});

// Or trigger a Telegram bot backup (handles empty HTTP 200 response)
await client.backup.sendToTelegram();
```

### 7. Multi-Node Fleet, REALITY Watch Auto-Failover & Xray Validation

```ts
import { XuiClient } from "3x-ui";

const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  token: process.env.XUI_API_TOKEN!,
});

const overview = await client.nodes.overview();
console.log("Fleet summary:", overview.fleet);

await client.nodes.probe(2);

// Configure spare targets for automatic REALITY failover on inbound #1
await client.realityWatch.save(1, {
  auto: true,
  spares: ["www.cloudflare.com:443", "www.apple.com:443"],
});

const watch = await client.realityWatch.status(1);
console.log(`Target=${watch.target} ok=${watch.ok} fails=${watch.fails}`);

// Validate geodata tokens and simulate a routing decision
const geoCheck = await client.xray.geodata.validate(
  ["geoip:private", "geosite:category-ads-all"],
  "domain",
);
const routeResult = await client.xray.routeTest({ domain: "example.com" });
console.log({ geoCheck, routeResult });
```

### 8. Fetch Public Subscriptions & Parse Quota Headers

Subscription endpoints usually run on a separate port (default `2096`) and require no panel auth. Pass `baseUrl` and your configured path prefixes to override defaults (`/sub/`, `/json/`, `/clash/`).

```ts
import { XuiClient, parseSubscriptionUserInfo } from "3x-ui";

const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  auth: { type: "none" },
});

const subOptions = {
  baseUrl: "https://sub.example.com:2096",
  subPath: "/sub/",
  jsonPath: "/json/",
  clashPath: "/clash/",
};

const standard = await client.subscriptions.fetchStandard("client-sub-id", subOptions);
console.log("Used bytes:", (standard.userInfo?.upload ?? 0) + (standard.userInfo?.download ?? 0));
console.log("Links:\n", standard.content);

const jsonSub = await client.subscriptions.fetchJson("client-sub-id", subOptions);
const clashSub = await client.subscriptions.fetchClash("client-sub-id", subOptions);
const hwid = await client.subscriptions.getHwidStatus("client-sub-id", subOptions);

console.log({
  jsonConfigs: jsonSub.content,
  clashLength: clashSub.content.length,
  hwidRemaining: hwid.remaining,
  parsedExample: parseSubscriptionUserInfo("upload=10; download=20; total=100; expire=0"),
});
```

### 9. Scoped API Token Rotation

```ts
import { XuiClient } from "3x-ui";

const DAY_MS = 24 * 60 * 60 * 1000;
const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  token: process.env.XUI_ADMIN_TOKEN!,
});

// Mint a replacement monitor token expiring in 90 days
const created = await client.apiTokens.create({
  name: "prometheus-monitor-v2",
  scope: "monitor",
  expiresAt: Date.now() + 90 * DAY_MS,
});
console.log("Store securely (shown once):", created.token);

// Disable and delete the previous token safely using expectedScope guard
const oldTokenId = 4;
await client.apiTokens.setEnabled(oldTokenId, false, "monitor");
await client.apiTokens.delete(oldTokenId, "monitor");
```

### 10. Middleware (Logging & Retry), Custom `HttpTransport` & Unit Testing

Attach Chain-of-Responsibility middleware for logging, tracing, headers, or transient-5xx retries, or inject a custom `HttpTransport` into `XuiClient` for zero-network unit tests:

```ts
import {
  XuiClient,
  XuiHttpError,
  type HttpTransport,
  type RawResponse,
  type RequestOptions,
  type TransportMiddleware,
} from "3x-ui";

const timingMiddleware: TransportMiddleware = async (options, next) => {
  const startedAt = Date.now();
  const res = await next(options);
  console.log(`${options.method ?? "GET"} ${options.path} -> ${res.status} (${Date.now() - startedAt}ms)`);
  return res;
};

const retry5xxMiddleware: TransportMiddleware = async (options, next) => {
  try {
    return await next(options);
  } catch (err) {
    if (err instanceof XuiHttpError && err.status >= 500) {
      return next(options);
    }
    throw err;
  }
};

const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  token: process.env.XUI_API_TOKEN!,
  middleware: [timingMiddleware, retry5xxMiddleware],
});

// Zero-network fake transport for unit tests
class FakeTransport implements HttpTransport {
  readonly baseUrl = "https://panel.test";
  readonly calls: RequestOptions[] = [];

  async request<T = unknown>(options: RequestOptions): Promise<T> {
    return (await this.requestRaw<T>(options)).data;
  }

  async requestRaw<T = unknown>(options: RequestOptions): Promise<RawResponse<T>> {
    this.calls.push(options);
    return { status: 200, headers: new Headers(), data: [] as T };
  }
}

const fake = new FakeTransport();
const testClient = new XuiClient({ baseUrl: fake.baseUrl, transport: fake });
const list = await testClient.inbounds.list();
console.log(list.length, fake.calls[0]?.path, client.transport.baseUrl);
```

### 11. Typed OpenAPI Client (`client.api`), `OpenApiSchemas` & Raw Escape Hatch

Every upstream route in `openapi/openapi.json` (253 paths / 271 operations) is available through `client.api` with path/query/body autocomplete and automatic `bodyEncoding`, `responseKind`, and `auth` metadata from `OPENAPI_ROUTE_META`:

```ts
import { XuiClient, type BinaryDownload, type OpenApiSchemas } from "3x-ui";

type PanelInbound = OpenApiSchemas["Inbound"];

const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  token: process.env.XUI_API_TOKEN!,
});

// Typed envelope-unwrapped GET / POST
const inbounds = await client.api.get("/panel/api/inbounds/list");
const logs = await client.api.post("/panel/api/server/logs/{count}", {
  params: { path: { count: 50 } },
  body: { level: "warning" }, // automatically sent as application/x-www-form-urlencoded
});

// Explicit response type override when upstream declares an envelope for a binary stream
const db = await client.api.get<BinaryDownload>("/panel/api/server/getDb");

// Public HEAD check on a separate subscription server
const head = await client.api.head("/{subPath}{subid}", {
  baseUrl: "https://sub.example.com:2096",
  params: { path: { subPath: "/sub/", subid: "client-sub-id" } },
});

// Raw escape hatch for untyped or custom paths
const slim = await client.get("/panel/api/inbounds/list/slim");
const check = await client.post("/panel/api/inbounds/checkTag", {
  inboundId: 1,
  newTag: "in-443-reality",
});
const openapi = await client.request<Record<string, unknown>>({
  method: "GET",
  path: "/panel/api/openapi.json",
  responseKind: "json",
});

const first: PanelInbound | undefined = inbounds?.[0];
console.log({ firstId: first?.id, logs, dbSize: db.data.byteLength, status: head.status, slim, check, openapi });
```

### 12. Error Handling & Request Cancellation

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

const controller = new AbortController();
setTimeout(() => controller.abort(new Error("request aborted")), 5_000).unref();

try {
  await client.request({
    method: "GET",
    path: "/panel/api/inbounds/get/9999",
    signal: controller.signal,
    timeoutMs: 3_000,
  });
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
npm run sync:api                  # Fetch from main -> openapi/ + src/generated/ + diff report
npm run sync:api -- --ref v3.13.0 # Pin to a specific tag or commit
npm run generate:api              # Regenerate from local openapi/openapi.json (offline)
npm run check:api                 # Verify generated files match openapi/openapi.json (CI check)
npm run update:api                # sync:api + typecheck + build + test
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
