import type {
  AuthRequestContext,
  AuthRetryState,
  AuthStrategy,
  HttpTransport,
  TransportMiddleware,
  TransportNext,
} from "../core/ports";
import type { FetchLike, HttpMethod, RawResponse, RequestOptions } from "../core/types";
import { createErrorFromResponse, decodeResponse } from "./codecs/decoders";
import { encodeBody } from "./codecs/encoders";
import { composeMiddleware } from "./middleware";
import { buildUrl, combineSignals, normalizeBaseUrl } from "./url";

const UNSAFE_METHODS = new Set<HttpMethod>(["POST", "PUT", "PATCH", "DELETE"]);

export interface FetchTransportOptions {
  baseUrl: string;
  auth: AuthStrategy;
  fetch?: FetchLike;
  timeoutMs?: number;
  headers?: Record<string, string>;
  middleware?: TransportMiddleware[];
}

export class FetchTransport implements HttpTransport {
  readonly baseUrl: string;
  private readonly auth: AuthStrategy;
  private readonly fetchImpl: FetchLike;
  private readonly defaultTimeoutMs?: number;
  private readonly defaultHeaders: Record<string, string>;
  private readonly pipeline: TransportNext;

  constructor(options: FetchTransportOptions) {
    this.baseUrl = normalizeBaseUrl(options.baseUrl);
    this.auth = options.auth;
    this.fetchImpl = options.fetch ?? globalThis.fetch;
    this.defaultTimeoutMs = options.timeoutMs;
    this.defaultHeaders = options.headers ? { ...options.headers } : {};
    const terminal: TransportNext = (req) =>
      this.execute(req, { retriedAuth: false, retriedCsrf: false });
    this.pipeline = options.middleware?.length
      ? composeMiddleware(options.middleware, terminal)
      : terminal;
  }

  async request<T = unknown>(options: RequestOptions): Promise<T> {
    const raw = await this.requestRaw<T>(options);
    return raw.data;
  }

  async requestRaw<T = unknown>(options: RequestOptions): Promise<RawResponse<T>> {
    const response = await this.pipeline(options);
    return response as RawResponse<T>;
  }

  private async execute(
    options: RequestOptions,
    retryState: AuthRetryState,
  ): Promise<RawResponse<unknown>> {
    const method: HttpMethod = options.method ?? "GET";
    const authMode = options.auth ?? "auto";
    const base = options.baseUrl ? normalizeBaseUrl(options.baseUrl) : this.baseUrl;
    const url = buildUrl(base, options.path, options.query);
    const headers = new Headers(this.defaultHeaders);
    const isUnsafe = UNSAFE_METHODS.has(method);
    const authCtx: AuthRequestContext = { method, authMode, headers, isUnsafe };

    await this.auth.prepareRequest(authCtx);

    if (options.headers) {
      for (const [key, value] of Object.entries(options.headers)) {
        headers.set(key, value);
      }
    }
    if (
      !headers.has("Accept") &&
      options.responseKind !== "binary" &&
      options.responseKind !== "text"
    ) {
      headers.set("Accept", "application/json");
    }

    const body = encodeBody(options.body, options.bodyEncoding, headers);
    const signal = combineSignals(options.signal, options.timeoutMs ?? this.defaultTimeoutMs);

    const response = await this.fetchImpl(url, {
      method,
      headers,
      body,
      signal,
    });

    this.auth.onResponse?.(response, authCtx);

    if (!response.ok) {
      if (this.auth.handleFailure) {
        const decision = await this.auth.handleFailure(response.status, authCtx, retryState);
        if (decision.retry) {
          return this.execute(options, {
            retriedAuth: decision.retriedAuth,
            retriedCsrf: decision.retriedCsrf,
          });
        }
      }
      throw await createErrorFromResponse(response, method, options.path, url);
    }

    const data = await decodeResponse<unknown>(response, options, method, url);
    return {
      status: response.status,
      headers: response.headers,
      data,
    };
  }
}
