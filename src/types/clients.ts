import type { TrafficResetSchedule } from "./inbounds";

export interface WireguardDevice {
  id: string;
  name: string;
  enable: boolean;
  allowedIPs: string[];
  privateKey: string;
  publicKey: string;
  preSharedKey?: string;
}

export interface Client {
  id?: string;
  email: string;
  enable: boolean;
  expiryTime: number;
  totalGB: number;
  limitIp: number;
  limitHwid?: number;
  subId: string;
  tgId: number;
  comment: string;
  security: string;
  flow?: string;
  password?: string;
  auth?: string;
  secret?: string;
  adTag?: string;
  group?: string;
  reset: number;
  resetDay: number;
  resetMax: number;
  resetWeekday: number;
  trafficReset?: TrafficResetSchedule;
  trafficResetDay?: number;
  allowedIPs?: string[];
  allowedIPsByInbound?: Record<string, string[]>;
  clientHostRuleIds?: number[];
  forwardedPorts?: string;
  keepAlive?: unknown;
  preSharedKey?: string;
  privateKey?: string;
  publicKey?: string;
  reverse?: unknown;
  wgDeviceLimit?: number;
  wireguardDevices?: WireguardDevice[];
  created_at?: number;
  updated_at?: number;
}

export interface ClientRecord {
  id: number;
  uuid: string;
  email: string;
  enable: boolean;
  expiryTime: number;
  totalGB: number;
  limitIp: number;
  limitHwid: number;
  subId: string;
  tgId: number;
  comment: string;
  security: string;
  flow: string;
  password: string;
  auth: string;
  secret: string;
  adTag: string;
  group: string;
  reset: number;
  resetDay: number;
  resetMax: number;
  resetWeekday: number;
  trafficReset: string;
  trafficResetDay: number;
  allowedIPs: string;
  clientHostRuleIds?: number[];
  forwardedPorts: string;
  keepAlive: unknown;
  preSharedKey: string;
  privateKey: string;
  publicKey: string;
  reverse: unknown;
  wgDeviceLimit: number;
  wireguardDevices: WireguardDevice[];
  createdAt: number;
  updatedAt: number;
}

export interface ClientExternalLink {
  id?: number;
  clientId?: number;
  link?: string;
  remark?: string;
  [key: string]: unknown;
}

export interface ClientDetail {
  client: ClientRecord;
  inboundIds: number[];
  externalLinks: ClientExternalLink[];
  usedTraffic: number;
  tunnelAllowedIPs?: Record<string, string>;
}

export interface ClientWithAttachments extends ClientRecord {
  inboundIds: number[];
  traffic?: ClientTraffic;
}

export interface ClientSlim {
  email: string;
  enable: boolean;
  expiryTime: number;
  totalGB: number;
  limitIp: number;
  limitHwid: number;
  subId: string;
  inboundIds: number[];
  comment?: string;
  group?: string;
  reset: number;
  resetDay: number;
  resetMax: number;
  resetWeekday: number;
  traffic?: unknown;
  createdAt: number;
  updatedAt: number;
}

export interface ClientTraffic {
  id: number;
  inboundId: number;
  email: string;
  uuid: string;
  subId: string;
  enable: boolean;
  up: number;
  down: number;
  total: number;
  expiryTime: number;
  lastOnline: number;
  lastSubFetch: number;
  reset: number;
  resetCount: number;
  resetDay: number;
  resetMax: number;
  resetWeekday: number;
}

export interface ClientInbound {
  clientId: number;
  inboundId: number;
  flowOverride: string;
  createdAt: number;
}

export interface ClientsSummary {
  total: number;
  active: number;
  deactive: string[];
  deactiveCount: number;
  depleted: string[];
  depletedCount: number;
  expiring: string[];
  expiringCount: number;
  online: string[];
  onlineCount: number;
}

export interface ClientPageResponse {
  items: ClientSlim[];
  groups: string[];
  page: number;
  pageSize: number;
  filtered: number;
  total: number;
  summary: ClientsSummary;
}

export type ClientSortField =
  | "enable"
  | "email"
  | "inboundIds"
  | "traffic"
  | "remaining"
  | "expiryTime"
  | "createdAt"
  | "updatedAt"
  | "lastOnline";

export interface ClientListPagedParams {
  page?: number;
  pageSize?: number;
  search?: string;
  filter?: string;
  protocol?: string;
  inbound?: string;
  sort?: ClientSortField;
  order?: "ascend" | "descend";
  expiryFrom?: number;
  expiryTo?: number;
  usageFrom?: number;
  usageTo?: number;
  autoRenew?: "on" | "off";
  hasTgId?: "yes" | "no";
  hasComment?: "yes" | "no";
  group?: string;
}

export interface ClientCreateInput {
  client: Partial<Client> & { email: string };
  inboundIds: number[];
}

export interface ClientUpdateInput extends Partial<Client> {
  limitHwid?: number;
  [key: string]: unknown;
}

export interface ExternalLinkInput {
  [key: string]: unknown;
}

export interface ClientRenewalPreviewRequest {
  expiryTime: number;
  reset: number;
  resetDay: number;
  resetWeekday: number;
  resetMax: number;
  resetCount: number;
}

export interface ClientRenewalPreview {
  [key: string]: unknown;
}

export interface ClientUsageHistory {
  email: string;
  currentUp: number;
  currentDown: number;
  lifetimeUp: number;
  lifetimeDown: number;
  changes: unknown[];
  nodes: unknown[];
  windows: unknown[];
}

export interface ClientSubLinkIdentity {
  [key: string]: unknown;
}

export type SubscriptionDownloadFormat = "standard" | "json" | "clash";

export interface SubscriptionPayload {
  [key: string]: unknown;
}

export interface HappLinkResult {
  [key: string]: unknown;
}

export interface ClientTrafficUpdateInput {
  upload: number;
  download: number;
}

export interface HwidRecord {
  id?: number;
  hwid?: string;
  blocked?: boolean;
  [key: string]: unknown;
}

export interface HwidSlotStatus {
  active: boolean;
  full: boolean;
  limit: number;
  registered: number;
  remaining: number;
}

export interface BulkAdjustInput {
  emails?: string[];
  group?: string;
  scopeToken?: string;
  addDays?: number;
  addBytes?: number;
  flow?: string;
  limitHwid?: number;
  adTag?: string;
  externalLinks?: ExternalLinkInput[];
}

export interface BulkAdjustResult {
  [key: string]: unknown;
}

export interface BulkSetEnableResult {
  [key: string]: unknown;
}

export interface BulkDeleteInput {
  emails?: string[];
  group?: string;
  scopeToken?: string;
  keepTraffic?: boolean;
}

export interface BulkDeleteResult {
  [key: string]: unknown;
}

export interface BulkCreateItem extends ClientCreateInput {
  subIdPrefix?: string;
}

export interface BulkCreateResult {
  [key: string]: unknown;
}

export interface BulkAttachInput {
  emails?: string[];
  selection?: Record<string, unknown>;
  inboundIds: number[];
}

export interface BulkAttachResult {
  [key: string]: unknown;
}

export interface AttachJobStatus {
  [key: string]: unknown;
}

export interface BulkDetachInput {
  emails?: string[];
  selection?: Record<string, unknown>;
  requestId?: string;
  inboundIds: number[];
}

export interface BulkDetachResult {
  [key: string]: unknown;
}

export interface DetachJobStatus {
  [key: string]: unknown;
}

export interface UnattachedAuditParams {
  afterId?: number;
  limit?: number;
  includeSummary?: boolean;
}

export interface ClientGroup {
  name?: string;
  count?: number;
  hostGroupIds?: string[];
  [key: string]: unknown;
}

export interface GroupClientRow {
  id: number;
  email: string;
  enable: boolean;
  group: string;
  comment: string;
  subId: string;
  inScope: boolean;
}

export interface GroupClientPage {
  items: GroupClientRow[];
  total: number;
  maxId?: number;
  scopeToken?: string;
}

export interface GroupClientPageParams {
  group: string;
  mode: "add" | "remove" | "links";
  page?: number;
  search?: string;
  freeze?: boolean;
  scopeSearch?: string;
  maxId?: number;
}

export interface GroupClientSelection {
  [key: string]: unknown;
}

export interface GroupCreateInput {
  name: string;
  hostGroupIds?: string[];
}

export interface GroupRenameInput {
  oldName: string;
  newName: string;
  hostGroupIds?: string[];
}

export interface GroupBulkAddInput {
  group: string;
  emails?: string[];
  inboundId?: number;
  selection?: GroupClientSelection;
}

export interface GroupBulkRemoveInput {
  group?: string;
  emails?: string[];
  selection?: GroupClientSelection;
}
