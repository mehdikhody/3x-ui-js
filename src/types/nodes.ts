export type NodeScheme = "http" | "https";
export type NodeTlsVerifyMode = "verify" | "skip" | "pin" | "mtls";
export type NodeInboundSyncMode = "all" | "selected";

export interface NodeTelemetry {
  sampledAt: number;
  cpuPct?: number;
  load1?: number;
  load5?: number;
  load15?: number;
  logicalCores?: number;
  physicalCores?: number;
  memTotalBytes?: number;
  memUsedBytes?: number;
  memAvailableBytes?: number;
  netUp?: number;
  netDown?: number;
  tcpCount?: number;
  udpCount?: number;
  uptimeSecs?: number;
  resourceScope?: string;
  sampleAgeMillis?: number;
}

export interface NodeView {
  id: number;
  guid: string;
  name: string;
  remark: string;
  enable: boolean;
  scheme: string;
  address: string;
  port: number;
  basePath: string;
  allowPrivateAddress: boolean;
  tlsVerifyMode: string;
  pinnedCertSha256: string;
  hasApiToken: boolean;
  inboundSyncMode: string;
  inboundTags: string[];
  outboundTag: string;
  sharedRouting: boolean;
  routingHash: string;
  routingError: string;
  status: string;
  lastError: string;
  lastHeartbeat: number;
  heartbeatAgeMillis?: number;
  latencyMs: number;
  panelVersion: string;
  parentGuid?: string;
  transitive?: boolean;
  configDirty: boolean;
  configDirtyAt: number;
  activeCount: number;
  clientCount: number;
  depletedCount: number;
  disabledCount: number;
  inboundCount: number;
  onlineCount: number;
  onlineTotalCount: number;
  onlineObservation?: unknown;
  cpuPct: number;
  memPct: number;
  netUp: number;
  netDown: number;
  uptimeSecs: number;
  xrayState: string;
  xrayVersion: string;
  xrayError: string;
  telemetry?: NodeTelemetry;
  unavailableMetrics?: string[];
  createdAt: number;
  updatedAt: number;
}

export interface NodeMutationRequest {
  id?: number;
  name: string;
  remark?: string;
  enable?: boolean;
  scheme: NodeScheme;
  address: string;
  port: number;
  basePath?: string;
  allowPrivateAddress?: boolean;
  tlsVerifyMode?: NodeTlsVerifyMode;
  pinnedCertSha256?: string;
  apiToken?: string;
  clearApiToken?: boolean;
  inboundSyncMode?: NodeInboundSyncMode;
  inboundTags?: string[];
  outboundTag?: string;
}

export interface NodeFleetCounts {
  [key: string]: unknown;
}

export interface NodeMasterView {
  [key: string]: unknown;
}

export interface NodeOverview {
  fleet: NodeFleetCounts;
  master: NodeMasterView;
  nodes: unknown[];
}

export interface ProbeResultUI {
  status: string;
  error: string;
  latencyMs: number;
  cpuPct: number;
  memPct: number;
  uptimeSecs: number;
  panelVersion: string;
  xrayState: string;
  xrayVersion: string;
  xrayError: string;
  unavailableMetrics?: string[];
}

export interface SharedRouting {
  [key: string]: unknown;
}

export interface NodeUpdatePanelInput {
  ids: number[];
  dev?: boolean;
  channel?: "preserve" | "stable" | "dev";
}

export interface NodePendingDeletesRequest {
  afterEmail?: string;
  limit?: number;
  includeSummary?: boolean;
}

export interface NodePendingDeletesPage {
  [key: string]: unknown;
}
