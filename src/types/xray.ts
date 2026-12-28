export interface OutboundTraffic {
  id: number;
  tag: string;
  up: number;
  down: number;
  total: number;
}

export interface MasterRouting {
  [key: string]: unknown;
}

export interface MasterRoutingAck {
  [key: string]: unknown;
}

export interface WarpActionInput {
  privateKey?: string;
  publicKey?: string;
  license?: string;
  interval?: number;
}

export interface NordActionInput {
  countryId?: string;
  token?: string;
  key?: string;
}

export interface PiaActionInput {
  username?: string;
  password?: string;
  autoRenew?: boolean;
  countryCode?: string;
  hostname?: string;
}

export interface OpenVPNPreflightInput {
  profile: string;
  username?: string;
  password?: string;
  serverName?: string;
  profileMode?: "" | "expressvpn-manual";
  disabled?: boolean;
}

export interface OpenVPNPreflightReport {
  [key: string]: unknown;
}

export interface GeoFile {
  [key: string]: unknown;
}

export interface GeoCategory {
  [key: string]: unknown;
}

export interface GeoCategoryPage {
  [key: string]: unknown;
}

export interface GeoEntry {
  [key: string]: unknown;
}

export interface GeoEntryPage {
  [key: string]: unknown;
}

export interface GeoCategoriesParams {
  file: string;
  q?: string;
  offset?: number;
  limit?: number;
}

export interface GeoEntriesParams {
  file: string;
  code: string;
  q?: string;
  offset?: number;
  limit?: number;
}

export interface OutboundSubInput {
  remark?: string;
  url: string;
  tagPrefix?: string;
  userAgent?: string;
  updateInterval?: number;
  enabled?: boolean;
  allowPrivate?: boolean;
  allowInsecure?: boolean;
  prepend?: boolean;
}

export interface OutboundSubParseInput {
  url: string;
  userAgent?: string;
  allowPrivate?: boolean;
  allowInsecure?: boolean;
}

export interface OutboundSubRecord {
  [key: string]: unknown;
}
