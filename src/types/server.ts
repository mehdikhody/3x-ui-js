export interface ServerStatus {
  cpu: number;
  cpuCores: number;
  cpuSpeedMhz: number;
  logicalPro: number;
  loads: number[];
  mem: unknown;
  swap: unknown;
  disk: unknown;
  diskIO: unknown;
  diskTraffic: unknown;
  netIO: unknown;
  netTraffic: unknown;
  networkInterface?: unknown;
  tcpCount: number;
  udpCount: number;
  uptime: number;
  appStats: unknown;
  publicIP: unknown;
  xray: unknown;
  amneziawg: unknown;
  panelGuid: string;
  panelVersion: string;
  resourceScope?: string;
  sampleAgeMillis?: number;
  unavailableMetrics?: string[];
}

export interface LogEntry {
  DateTime: string;
  Email: string;
  Event: number;
  FromAddress: string;
  Inbound: string;
  Outbound: string;
  ToAddress: string;
}

export interface AmneziaWGLogs {
  [key: string]: unknown;
}

export interface NewUUIDResponse {
  uuid: string;
}

export interface X25519CertResponse {
  privateKey?: string;
  publicKey?: string;
  [key: string]: unknown;
}

export interface MLDSA65Response {
  seed: string;
  verify: string;
}

export interface MLKEM768Response {
  client: string;
  seed: string;
}

export interface VlessEncResponse {
  [key: string]: unknown;
}

export interface EchCertResponse {
  [key: string]: unknown;
}

export interface PanelUpdateStatus {
  exitCode: number;
  finishedAt: number;
  runId: string;
  state: string;
}

export interface RealityScanResult {
  target: string;
  host: string;
  ip: string;
  port: number;
  feasible: boolean;
  reason: string;
  latencyMs: number;
  privateTarget: boolean;
  tlsVersion: string;
  tls13: boolean;
  h2: boolean;
  alpn: string;
  x25519: boolean;
  curveID: string;
  certValid: boolean;
  certChainValid: boolean;
  certChainBytes: number;
  certIssuer: string;
  certSubject: string;
  notAfter: string;
  serverNames: string[];
}

export interface NetworkInterfaceOption {
  name?: string;
  [key: string]: unknown;
}

export interface NetworkInterfacesResponse {
  automatic: string;
  automaticError: string;
  interfaces: NetworkInterfaceOption[];
}

export interface InboundClientIps {
  [key: string]: unknown;
}

export interface ServerLogsOptions {
  level?: string;
  syslog?: boolean;
}

export interface XrayLogsOptions {
  filter?: string;
  showDirect?: string;
  showBlocked?: string;
  showProxy?: string;
}
