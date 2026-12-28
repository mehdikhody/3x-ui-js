import type { HttpTransport, TransportMiddleware } from "./ports";

export type FetchLike = typeof globalThis.fetch;

export interface ApiEnvelope<T = unknown> {
  success: boolean;
  msg: string;
  obj: T;
}

export interface SessionCredentials {
  username: string;
  password: string;
  twoFactorCode?: string;
}

export type XuiAuth =
  | { type: "token"; token: string }
  | ({ type: "session" } & SessionCredentials)
  | { type: "none" };

export interface XuiClientOptions {
  baseUrl: string;
  auth?: XuiAuth;
  token?: string;
  username?: string;
  password?: string;
  twoFactorCode?: string;
  fetch?: FetchLike;
  timeoutMs?: number;
  headers?: Record<string, string>;
  middleware?: TransportMiddleware[];
  transport?: HttpTransport;
}

export type QueryValue = string | number | boolean | null | undefined;
export type QueryParams = Record<string, QueryValue | QueryValue[]>;

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "HEAD";
export type BodyEncoding = "json" | "form" | "multipart" | "raw";
export type ResponseKind = "envelope" | "json" | "text" | "binary" | "void";
export type RequestAuthMode = "auto" | "none" | "csrf";

export interface RequestOptions {
  method?: HttpMethod;
  path: string;
  baseUrl?: string;
  query?: QueryParams;
  body?: unknown;
  bodyEncoding?: BodyEncoding;
  responseKind?: ResponseKind;
  headers?: Record<string, string>;
  signal?: AbortSignal;
  timeoutMs?: number;
  auth?: RequestAuthMode;
}

export interface RawResponse<T = unknown> {
  status: number;
  headers: Headers;
  data: T;
}

export interface BinaryDownload {
  data: Uint8Array;
  filename: string | null;
  contentType: string;
}
