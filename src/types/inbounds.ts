import type { ClientTraffic } from "./clients";

export type InboundProtocol =
  | "vmess"
  | "vless"
  | "trojan"
  | "shadowsocks"
  | "wireguard"
  | "hysteria"
  | "http"
  | "mixed"
  | "tunnel"
  | "tun"
  | "mtproto"
  | "amneziawg"
  | "tuic"
  | "masque";

export type TrafficResetSchedule = "never" | "hourly" | "daily" | "weekly" | "monthly";
export type ShareAddrStrategy = "node" | "listen" | "custom";

export interface Inbound {
  id: number;
  up: number;
  down: number;
  total: number;
  remark: string;
  subSortIndex: number;
  excludeFromSub: boolean;
  enable: boolean;
  expiryTime: number;
  trafficReset: TrafficResetSchedule;
  trafficResetDay: number;
  lastTrafficResetTime: number;
  clientStats: ClientTraffic[];
  preserveClientTraffic?: boolean;
  listen: string;
  port: number;
  protocol: InboundProtocol;
  settings: string;
  streamSettings: string;
  tag: string;
  sniffing: string;
  nodeId?: number;
  shareAddrStrategy: ShareAddrStrategy;
  shareAddr: string;
  originNodeGuid?: string;
  disableFlow?: boolean;
  fallbackParent?: unknown;
}

export type JsonStringOrObject = string | Record<string, unknown>;

export interface InboundCreateInput {
  remark?: string;
  enable?: boolean;
  expiryTime?: number;
  total?: number;
  up?: number;
  down?: number;
  subSortIndex?: number;
  excludeFromSub?: boolean;
  trafficReset?: TrafficResetSchedule;
  trafficResetDay?: number;
  preserveClientTraffic?: boolean;
  listen?: string;
  port: number;
  protocol: InboundProtocol;
  settings?: JsonStringOrObject;
  streamSettings?: JsonStringOrObject;
  sniffing?: JsonStringOrObject;
  tag?: string;
  nodeId?: number;
  shareAddrStrategy?: ShareAddrStrategy;
  shareAddr?: string;
  [key: string]: unknown;
}

export type InboundUpdateInput = Partial<InboundCreateInput> & {
  id?: number;
};

export interface InboundSummaryCounts {
  active: number;
  depleted: number;
  disabled: number;
  expiring: number;
  total: number;
}

export interface InboundSummaryRow {
  id: number;
  up: number;
  down: number;
  total: number;
  remark: string;
  subSortIndex: number;
  excludeFromSub: boolean;
  enable: boolean;
  expiryTime: number;
  trafficReset: string;
  trafficResetDay: number;
  lastTrafficResetTime: number;
  listen: string;
  port: number;
  protocol: string;
  tag: string;
  network: string;
  security: string;
  nodeId?: number;
  originNodeGuid: string;
  shareAddr: string;
  shareAddrStrategy: string;
  udpSupported: boolean;
  online?: number;
  onlineAttribution: string;
  observedAt?: number;
  nextRefreshAt?: number;
  fallbackDefaults?: unknown;
  fallbackParent?: unknown;
  legacyFallbackMasterId?: number;
  counts: InboundSummaryCounts;
}

export interface InboundOption {
  id: number;
  remark: string;
  tag: string;
  protocol: string;
  port: number;
  enable: boolean;
  listen?: string;
  network?: string;
  security?: string;
  nodeId?: number;
  nodeAddress?: string;
  shareAddr?: string;
  shareAddrStrategy?: string;
  ssMethod: string;
  tlsFlowCapable: boolean;
  tlsServerName?: string;
  mtprotoDomain?: string;
  wgClientAllowedIPs?: string;
  wgDns?: string;
  wgMtu?: number;
  wgPublicKey?: string;
  awgServer?: unknown;
  tuicServer?: unknown;
}

export interface RemoteInboundOption {
  id?: number;
  tag?: string;
  remark?: string;
  protocol?: string;
  port?: number;
  enable?: boolean;
  [key: string]: unknown;
}

export interface InboundFallback {
  id: number;
  masterId: number;
  childId: number;
  name: string;
  alpn: string;
  path: string;
  dest: string;
  xver: number;
  sortOrder: number;
}

export interface InboundFallbackInput {
  childId?: number;
  name?: string;
  alpn?: string;
  path?: string;
  dest?: string;
  xver?: number;
  sortOrder?: number;
}

export interface InboundBadgeClient {
  [key: string]: unknown;
}

export interface InboundBadgePage {
  items?: InboundBadgeClient[];
  total?: number;
  page?: number;
  pageSize?: number;
  revision?: string;
  [key: string]: unknown;
}

export interface InboundClientsParams {
  category?: string;
  page?: number;
  pageSize?: number;
  revision?: string;
}

export interface InboundInfoPage {
  [key: string]: unknown;
}

export interface MixedProxyLinks {
  [key: string]: unknown;
}

export interface InboundTagChangeCheck {
  [key: string]: unknown;
}

export interface AmneziaWGKernelReadiness {
  [key: string]: unknown;
}
