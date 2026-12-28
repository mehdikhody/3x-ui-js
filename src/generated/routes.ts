// Auto-generated from openapi/openapi.json by scripts/sync-openapi.mjs — DO NOT EDIT.

import type { BodyEncoding, RequestAuthMode, ResponseKind } from "../core/types";

export interface OpenApiRouteMeta {
  readonly bodyEncoding?: BodyEncoding;
  readonly responseKind?: ResponseKind;
  readonly auth?: RequestAuthMode;
}

export const OPENAPI_SPEC_INFO = {
  openapiVersion: "3.0.3",
  apiVersion: "3.x",
  pathCount: 253,
  operationCount: 271,
  schemaCount: 140,
} as const;

export const OPENAPI_ROUTE_META: Readonly<Record<string, OpenApiRouteMeta>> = {
  "GET /csrf-token": { auth: "none" },
  "GET /panel/api/clients/groups/subLinks/export": { responseKind: "text" },
  "GET /panel/api/inbounds/{id}/peerExport": { responseKind: "text" },
  "GET /panel/api/mcp": { responseKind: "void" },
  "GET /panel/api/openapi.json": { responseKind: "json" },
  "GET /panel/api/server/getDb": { responseKind: "binary" },
  "GET /panel/api/server/getMigration": { responseKind: "binary" },
  "GET /sponsors": { auth: "none" },
  "GET /ws": { responseKind: "void" },
  "GET /{clashPath}{subid}": { responseKind: "text", auth: "none" },
  "GET /{jsonPath}{subid}": { responseKind: "json", auth: "none" },
  "GET /{subPath}{subid}": { responseKind: "text", auth: "none" },
  "GET /{subPath}{subid}/hwid-status": { responseKind: "json", auth: "none" },
  "HEAD /{clashPath}{subid}": { responseKind: "void", auth: "none" },
  "HEAD /{jsonPath}{subid}": { responseKind: "void", auth: "none" },
  "HEAD /{subPath}{subid}": { responseKind: "void", auth: "none" },
  "HEAD /{subPath}{subid}/hwid-status": { responseKind: "void", auth: "none" },
  "POST /getTwoFactorEnable": { auth: "csrf" },
  "POST /login": { auth: "csrf" },
  "POST /logout": { responseKind: "void", auth: "csrf" },
  "POST /panel/api/backuptotgbot": { responseKind: "void" },
  "POST /panel/api/inbounds/import": { bodyEncoding: "form" },
  "POST /panel/api/inbounds/{id}/guardedRemark": { bodyEncoding: "form" },
  "POST /panel/api/mcp": { responseKind: "json" },
  "POST /panel/api/server/amneziawglogs/{count}": { bodyEncoding: "form" },
  "POST /panel/api/server/getCertHash": { bodyEncoding: "form" },
  "POST /panel/api/server/getNewEchCert": { bodyEncoding: "form" },
  "POST /panel/api/server/getRemoteCertHash": { bodyEncoding: "form" },
  "POST /panel/api/server/importDB": { bodyEncoding: "multipart" },
  "POST /panel/api/server/logs/{count}": { bodyEncoding: "form" },
  "POST /panel/api/server/scanRealityTarget": { bodyEncoding: "form" },
  "POST /panel/api/server/scanRealityTargets": { bodyEncoding: "form" },
  "POST /panel/api/server/setUpdateChannel": { bodyEncoding: "form" },
  "POST /panel/api/server/updatePanel": { bodyEncoding: "form" },
  "POST /panel/api/server/xraylogs/{count}": { bodyEncoding: "form" },
  "POST /panel/api/sub-balancers": { bodyEncoding: "form" },
  "POST /panel/api/sub-balancers/{id}": { bodyEncoding: "form" },
  "POST /panel/api/xray/balancerOverride": { bodyEncoding: "form" },
  "POST /panel/api/xray/balancerStatus": { bodyEncoding: "form" },
  "POST /panel/api/xray/geodata/validate": { bodyEncoding: "form" },
  "POST /panel/api/xray/masterRouting/remove": { bodyEncoding: "form" },
  "POST /panel/api/xray/nord/{action}": { bodyEncoding: "form" },
  "POST /panel/api/xray/outbound-subs": { bodyEncoding: "form" },
  "POST /panel/api/xray/outbound-subs/parse": { bodyEncoding: "form" },
  "POST /panel/api/xray/outbound-subs/{id}": { bodyEncoding: "form" },
  "POST /panel/api/xray/outbound-subs/{id}/move": { bodyEncoding: "form" },
  "POST /panel/api/xray/parseOutboundLink": { bodyEncoding: "form" },
  "POST /panel/api/xray/pia/{action}": { bodyEncoding: "form" },
  "POST /panel/api/xray/reconnectOpenVPN": { bodyEncoding: "form" },
  "POST /panel/api/xray/resetOutboundsTraffic": { bodyEncoding: "form" },
  "POST /panel/api/xray/routeTest": { bodyEncoding: "form" },
  "POST /panel/api/xray/testOutbound": { bodyEncoding: "form" },
  "POST /panel/api/xray/testOutbounds": { bodyEncoding: "form" },
  "POST /panel/api/xray/update": { bodyEncoding: "form" },
  "POST /panel/api/xray/warp/{action}": { bodyEncoding: "form" },
};
