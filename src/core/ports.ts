import type {
  HttpMethod,
  RawResponse,
  RequestAuthMode,
  RequestOptions,
  SessionCredentials,
} from "./types";

export interface HttpTransport {
  readonly baseUrl: string;
  request<T = unknown>(options: RequestOptions): Promise<T>;
  requestRaw<T = unknown>(options: RequestOptions): Promise<RawResponse<T>>;
}

export interface SessionController {
  login(credentials?: SessionCredentials): Promise<void>;
  fetchCsrfToken(): Promise<string>;
  clearSession(): void;
}

export interface AuthRequestContext {
  method: HttpMethod;
  authMode: RequestAuthMode;
  headers: Headers;
  isUnsafe: boolean;
}

export interface AuthRetryState {
  retriedAuth: boolean;
  retriedCsrf: boolean;
}

export interface AuthRetryDecision {
  retry: boolean;
  retriedAuth: boolean;
  retriedCsrf: boolean;
}

export interface AuthStrategy {
  readonly kind: "token" | "session" | "none";
  prepareRequest(ctx: AuthRequestContext): Promise<void>;
  onResponse?(response: Response, ctx: AuthRequestContext): void;
  handleFailure?(
    status: number,
    ctx: AuthRequestContext,
    state: AuthRetryState,
  ): Promise<AuthRetryDecision>;
}

export type TransportNext<T = unknown> = (options: RequestOptions) => Promise<RawResponse<T>>;

export type TransportMiddleware = <T = unknown>(
  options: RequestOptions,
  next: TransportNext<T>,
) => Promise<RawResponse<T>>;
