import type { components as OpenApiComponentsImport } from "./generated/openapi";

export { XuiClient } from "./client";
export {
  XuiApiError,
  XuiAuthError,
  XuiError,
  XuiHttpError,
  type XuiApiErrorInit,
  type XuiHttpErrorInit,
} from "./core/errors";
export type {
  AuthRequestContext,
  AuthRetryDecision,
  AuthRetryState,
  AuthStrategy,
  HttpTransport,
  SessionController,
  TransportMiddleware,
  TransportNext,
} from "./core/ports";
export type {
  ApiEnvelope,
  BinaryDownload,
  BodyEncoding,
  FetchLike,
  HttpMethod,
  QueryParams,
  QueryValue,
  RawResponse,
  RequestAuthMode,
  RequestOptions,
  ResponseKind,
  SessionCredentials,
  XuiAuth,
  XuiClientOptions,
} from "./core/types";
export { FetchTransport, type FetchTransportOptions } from "./transport/fetch-transport";
export { CookieJar } from "./transport/cookie-jar";
export { composeMiddleware } from "./transport/middleware";
export { BearerAuthStrategy } from "./transport/auth/token";
export {
  SessionCsrfAuthStrategy,
  type SessionCsrfAuthOptions,
} from "./transport/auth/session-csrf";
export { NoAuthStrategy } from "./transport/auth/none";
export {
  OpenApiResource,
  resolvePathTemplate,
  type OpenApiMethod,
  type OpenApiRequestOptions,
  type OpenApiResponseOf,
  type OperationOf,
  type PathParamsOf,
  type PathsWithMethod,
  type QueryParamsOf,
  type RequestBodyOf,
  type UnwrapEnvelopeObj,
} from "./resources/api";
export { AuthResource } from "./resources/auth";
export { InboundsResource } from "./resources/inbounds";
export { ClientsResource } from "./resources/clients";
export { GroupsResource } from "./resources/groups";
export { ServerResource } from "./resources/server";
export { HostsResource } from "./resources/hosts";
export { NodesResource } from "./resources/nodes";
export { SettingsResource } from "./resources/settings";
export { ApiTokensResource } from "./resources/api-tokens";
export { XrayResource } from "./resources/xray";
export { BackupResource } from "./resources/backup";
export { SubBalancersResource } from "./resources/sub-balancers";
export { RealityWatchResource } from "./resources/reality-watch";
export {
  SubscriptionsResource,
  parseSubscriptionUserInfo,
} from "./resources/subscriptions";
export {
  OPENAPI_ROUTE_META,
  OPENAPI_SPEC_INFO,
  type OpenApiRouteMeta,
} from "./generated/routes";
export type {
  components as OpenApiComponents,
  operations as OpenApiOperations,
  paths as OpenApiPaths,
} from "./generated/openapi";
export type OpenApiSchemas = OpenApiComponentsImport["schemas"];
export * from "./types";
