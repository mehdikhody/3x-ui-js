# 3x-ui

Zero-dependency TypeScript SDK for the [MHSanaei/3x-ui](https://github.com/MHSanaei/3x-ui) v3 panel API (`v3.13.0`, OpenAPI 3.0.3). Node.js `>=20`, dual ESM + CJS, strict TypeScript.

## Install & Setup

```bash
npm install 3x-ui
```

Pass your panel origin **including `webBasePath`** (without `/panel/api`). Scoped API tokens are recommended; session cookie + CSRF auth is also supported.

```ts
import { XuiClient } from "3x-ui";

// API token (recommended)
const client = new XuiClient({
  baseUrl: "https://panel.example.com:2053/your-secret-path",
  token: process.env.XUI_API_TOKEN!,
});

// Or session login (+ optional 2FA)
// const client = new XuiClient({
//   baseUrl: "https://panel.example.com:2053/your-secret-path",
//   username: process.env.XUI_USERNAME!,
//   password: process.env.XUI_PASSWORD!,
//   twoFactorCode: "123456",
// });

const status = await client.server.status();
console.log(status.panelVersion);
```

## Examples

### Inbounds (Create / Update / Delete)

```ts
import { XuiClient } from "3x-ui";

const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  token: process.env.XUI_API_TOKEN!,
});

// Create (`settings` and `streamSettings` accept objects or JSON strings)
const inbound = await client.inbounds.add({
  remark: "VLESS-443",
  enable: true,
  port: 443,
  protocol: "vless",
  settings: { clients: [], decryption: "none" },
  streamSettings: { network: "tcp", security: "none" },
});

// Update
await client.inbounds.update(inbound.id, {
  remark: "VLESS-Updated",
  enable: false,
});

// Delete
await client.inbounds.delete(inbound.id);
```

### Users / Clients (Create / Update / Delete)

> `totalGB` is stored in **bytes** (`GB * 1024 ** 3`), and `expiryTime` is Unix **milliseconds** (`0` = never).

```ts
import { XuiClient } from "3x-ui";

const GB = 1024 ** 3;
const DAY_MS = 86_400_000;

const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  token: process.env.XUI_API_TOKEN!,
});

// Create and attach to inbound #1
await client.clients.add({
  client: {
    email: "alice@example.com",
    enable: true,
    totalGB: 50 * GB,
    expiryTime: Date.now() + 30 * DAY_MS,
    subId: "alice-sub",
  },
  inboundIds: [1],
});

// Update
await client.clients.update("alice@example.com", {
  totalGB: 100 * GB,
  enable: true,
});

// Delete
await client.clients.delete("alice@example.com");
```

### Subscriptions (Create / Update / Delete & Fetch)

```ts
import { XuiClient } from "3x-ui";

const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  token: process.env.XUI_API_TOKEN!,
});

// Subscription balancers (CRUD)
const sub = await client.subBalancers.create({
  remark: "EU-Auto",
  strategy: "leastPing",
  inboundIds: [1, 2],
  enabled: true,
});
await client.subBalancers.update(sub.id, {
  remark: "EU-Primary",
  strategy: "roundRobin",
  inboundIds: [1, 2],
  enabled: true,
});
await client.subBalancers.delete(sub.id);

// Outbound subscriptions (CRUD)
const outSub = await client.xray.outboundSubs.create({
  remark: "Upstream",
  url: "https://example.com/sub",
  enabled: true,
});
await client.xray.outboundSubs.update(Number(outSub.id), {
  remark: "Upstream-v2",
  url: "https://example.com/sub",
  enabled: false,
});
await client.xray.outboundSubs.delete(Number(outSub.id));

// Fetch a user's public subscription (usually on port 2096, no panel auth)
const fetched = await client.subscriptions.fetchStandard("alice-sub", {
  baseUrl: "https://sub.example.com:2096",
});
console.log(fetched.userInfo, fetched.content);
```

### Any Other Route (Typed OpenAPI)

```ts
import { XuiClient } from "3x-ui";

const client = new XuiClient({
  baseUrl: process.env.XUI_BASE_URL!,
  token: process.env.XUI_API_TOKEN!,
});

const inbounds = await client.api.get("/panel/api/inbounds/list");
const logs = await client.api.post("/panel/api/server/logs/{count}", {
  params: { path: { count: 20 } },
  body: { level: "warning" },
});
console.log(inbounds, logs);
```

## API Reference

| Resource | Methods |
| --- | --- |
| `client.inbounds` | `list`, `listSlim`, `summary`, `options`, `catalog`, `get`, `info`, `clients`, `allLinks`, `mixedLinks`, `peerExport`, `amneziawgKernelReadiness`, `add`, `update`, `delete`, `bulkDelete`, `checkTag`, `setEnable`, `setSubSortIndex`, `resetTraffic`, `resetAllTraffics`, `deleteAllClients`, `import`, `getFallbacks`, `setFallbacks` |
| `client.clients` | `list`, `listPaged`, `userSuggestions`, `get`, `getBySubId`, `getByTgId`, `add`, `update`, `delete`, `attach`, `detach`, `setExternalLinks`, `traffic`, `usageHistory`, `resetTraffic`, `resetAllTraffics`, `updateTraffic`, `getIps`, `clearIps`, `getHwids`, `clearHwids`, `deleteHwid`, `setHwidBlocked`, `onlines`, `lastOnline`, `activeInbounds`, `subLinks`, `lookupSubLinks`, `downloadSubscription`, `links`, `generateHappLink`, `renewalPreview`, `deleteDepleted`, `deleteOrphans`, `unattachedAudit`, `export`, `import`, `bulkCreate`, `bulkAdjust`, `bulkEnable`, `bulkDisable`, `bulkDelete`, `bulkAttach`, `bulkAttachStatus`, `bulkDetach`, `bulkDetachStatus`, `bulkResetTraffic`, `wireguardDevices` |
| `client.groups` | `list`, `clientPage`, `emails`, `exportSubLinks`, `create`, `rename`, `delete`, `resetTraffic`, `setHosts`, `bulkAdd`, `bulkRemove` |
| `client.subscriptions` | `fetchStandard`, `fetchJson`, `fetchClash`, `getHwidStatus` (+ `parseSubscriptionUserInfo`) |
| `client.subBalancers` | `list`, `create`, `update`, `delete` |
| `client.auth` | `login`, `logout`, `getCsrfToken`, `isTwoFactorEnabled`, `getSponsors` |
| `client.server` | `openapi`, `status`, `fail2banStatus`, `networkInterfaces`, `cpuHistory`, `history`, `overviewHistory`, `xrayMetricsState`, `xrayMetricsHistory`, `xrayObservatory`, `xrayObservatoryHistory`, `getXrayVersion`, `getPanelUpdateInfo`, `getUpdateStatus`, `getConfigJson`, `getDb`, `getMigration`, `importDb`, `getNewUuid`, `getWebCertFiles`, `descendants`, `getNewX25519Cert`, `getNewMldsa65`, `getNewMlkem768`, `getNewVlessEnc`, `getNewEchCert`, `getCertHash`, `getRemoteCertHash`, `scanRealityTarget`, `scanRealityTargets`, `stopXray`, `restartXray`, `dropDepletedSessions`, `installXray`, `updatePanel`, `setUpdateChannel`, `updateGeofile`, `logs`, `xrayLogs`, `amneziawgLogs`, `getClientIps`, `pushClientIps` |
| `client.hosts` | `list`, `raw`, `get`, `byInbound`, `tags`, `add`, `update`, `delete`, `setEnable`, `reorder`, `bulkAdd`, `bulkSetEnable`, `bulkDelete` |
| `client.nodes` | `list`, `overview`, `get`, `webCert`, `add`, `update`, `delete`, `setEnable`, `test`, `certFingerprint`, `remoteInbounds`, `probe`, `restartXray`, `restartPanel`, `updatePanel`, `getRouting`, `saveRouting`, `history`, `pendingDeletes`, `mtls` |
| `client.settings` | `all`, `defaultSettings`, `factoryDefaults`, `update`, `validateRegex`, `updateUser`, `restartPanel`, `getDefaultJsonConfig`, `testSmtp`, `testTgBot`, `tgBotCapabilities`, `testDiscord`, `testWechat` |
| `client.apiTokens` | `list`, `create`, `delete`, `setEnabled` |
| `client.xray` | `get`, `getDefaultJsonConfig`, `getOutboundsTraffic`, `getResult`, `update`, `resetOutboundsTraffic`, `parseOutboundLink`, `testOutbound`, `testOutbounds`, `balancerStatus`, `balancerOverride`, `getMasterRouting`, `setMasterRouting`, `removeMasterRouting`, `routeTest`, `warp`, `nord`, `pia`, `openvpnPreflight`, `reconnectOpenVPN`, `openvpnStatus`, `geodata`, `outboundSubs` |
| `client.backup` | `sendToTelegram` |
| `client.realityWatch` | `list`, `status`, `save`, `switchTarget`, `test` |
| `client.api` | Typed OpenAPI caller for all 253 paths / 271 operations: `get`, `post`, `put`, `patch`, `delete`, `head`, `request`, `requestRaw` |
| `client` (raw) | `request`, `requestRaw`, `get`, `post`, `put`, `patch`, `delete` |

## Development & OpenAPI Sync

```bash
npm run sync:api   # Fetch latest MHSanaei/3x-ui openapi.json and regenerate types
npm run check:api  # Verify generated files match openapi/openapi.json
npm run build      # Dual ESM + CJS build via tsdown
npm test           # Run Vitest unit, contract, and architecture tests
```

## License

MIT
