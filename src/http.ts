import { XuiApiError, XuiAuthError, XuiError, XuiHttpError } from "./errors";
import type {
  ApiEnvelope,
  BinaryDownload,
  BodyEncoding,
  HttpMethod,
  QueryParams,
  RawResponse,
  RequestOptions,
  SessionCredentials,
  XuiAuth,
  XuiClientOptions,
} from "./types/common";

const UNSAFE_METHODS = new Set<HttpMethod>(["POST", "PUT", "PATCH", "DELETE"]);

function normalizeBaseUrl(raw: string): string {
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch (cause) {
    throw new XuiError(`Invalid baseUrl: ${raw}`, { cause });
  }
  return parsed.toString().replace(/\/+$/, "");
}

function resolveAuth(options: XuiClientOptions): XuiAuth {
  if (options.auth) {
    return options.auth;
  }
  if (options.token) {
    return { type: "token", token: options.token };
  }
  if (options.username !== undefined && options.password !== undefined) {
    return {
      type: "session",
      username: options.username,
      password: options.password,
      twoFactorCode: options.twoFactorCode,
    };
  }
  return { type: "none" };
}

function buildUrl(baseUrl: string, path: string, query?: QueryParams): string {
  const joined = `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
  if (!query) {
    return joined;
  }
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null) {
      continue;
    }
    if (Array.isArray(value)) {
      for (const item of value) {
        if (item !== undefined && item !== null) {
          params.append(key, String(item));
        }
      }
    } else {
      params.append(key, String(value));
    }
  }
  const qs = params.toString();
  return qs ? `${joined}?${qs}` : joined;
}

function appendFormValue(params: URLSearchParams, key: string, value: unknown): void {
  if (value === undefined || value === null) {
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      appendFormValue(params, key, item);
    }
    return;
  }
  if (typeof value === "object") {
    params.append(key, JSON.stringify(value));
    return;
  }
  params.append(key, String(value));
}

function encodeBody(
  body: unknown,
  encoding: BodyEncoding | undefined,
  headers: Headers,
): BodyInit | undefined {
  if (body === undefined) {
    return undefined;
  }
  const resolved: BodyEncoding =
    encoding ?? (body instanceof FormData ? "multipart" : "json");

  if (resolved === "multipart") {
    return body as FormData;
  }
  if (resolved === "raw") {
    return body as BodyInit;
  }
  if (resolved === "form") {
    if (body instanceof URLSearchParams) {
      if (!headers.has("Content-Type")) {
        headers.set("Content-Type", "application/x-www-form-urlencoded; charset=UTF-8");
      }
      return body;
    }
    const params = new URLSearchParams();
    if (typeof body === "object" && body !== null) {
      for (const [key, value] of Object.entries(body as Record<string, unknown>)) {
        appendFormValue(params, key, value);
      }
    }
    if (!headers.has("Content-Type")) {
      headers.set("Content-Type", "application/x-www-form-urlencoded; charset=UTF-8");
    }
    return params;
  }

  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  return JSON.stringify(body);
}

function extractSetCookies(headers: Headers): string[] {
  const withGetSetCookie = headers as Headers & { getSetCookie?: () => string[] };
  if (typeof withGetSetCookie.getSetCookie === "function") {
    return withGetSetCookie.getSetCookie();
  }
  const raw = headers.get("set-cookie");
  if (!raw) {
    return [];
  }
  return raw.split(/,(?=\s*[^;=,\s]+=)/);
}

function parseContentDispositionFilename(header: string | null): string | null {
  if (!header) {
    return null;
  }
  const utf8Match = /filename\*\s*=\s*UTF-8''([^;\r\n]+)/i.exec(header);
  if (utf8Match?.[1]) {
    try {
      return decodeURIComponent(utf8Match[1].trim());
    } catch {
      return utf8Match[1].trim();
    }
  }
  const quotedMatch = /filename\s*=\s*"([^"]+)"/i.exec(header);
  if (quotedMatch?.[1]) {
    return quotedMatch[1];
  }
  const bareMatch = /filename\s*=\s*([^;\r\n]+)/i.exec(header);
  return bareMatch?.[1]?.trim() || null;
}

function isEnvelope(value: unknown): value is ApiEnvelope<unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    "success" in value &&
    typeof (value as { success: unknown }).success === "boolean"
  );
}

function tryParseJson(text: string): unknown {
  if (!text) {
    return undefined;
  }
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

function combineSignals(
  signal: AbortSignal | undefined,
  timeoutMs: number | undefined,
): AbortSignal | undefined {
  const signals: AbortSignal[] = [];
  if (signal) {
    signals.push(signal);
  }
  if (timeoutMs !== undefined && timeoutMs > 0) {
    signals.push(AbortSignal.timeout(timeoutMs));
  }
  if (signals.length === 0) {
    return undefined;
  }
  if (signals.length === 1) {
    return signals[0];
  }
  return AbortSignal.any(signals);
}

export class HttpClient {
  readonly baseUrl: string;
  private readonly fetchImpl: typeof globalThis.fetch;
  private readonly defaultTimeoutMs?: number;
  private readonly defaultHeaders: Record<string, string>;
  private readonly auth: XuiAuth;
  private sessionCredentials?: SessionCredentials;
  private readonly cookies = new Map<string, string>();
  private csrfToken?: string;
  private loggedIn = false;
  private loginPromise?: Promise<void>;

  constructor(options: XuiClientOptions) {
    this.baseUrl = normalizeBaseUrl(options.baseUrl);
    this.fetchImpl = options.fetch ?? globalThis.fetch;
    this.defaultTimeoutMs = options.timeoutMs;
    this.defaultHeaders = options.headers ? { ...options.headers } : {};
    this.auth = resolveAuth(options);
    if (this.auth.type === "session") {
      this.sessionCredentials = {
        username: this.auth.username,
        password: this.auth.password,
        twoFactorCode: this.auth.twoFactorCode,
      };
    }
  }

  private storeCookies(headers: Headers): void {
    for (const entry of extractSetCookies(headers)) {
      const parts = entry.split(";");
      const pair = parts[0]?.trim();
      if (!pair) {
        continue;
      }
      const eq = pair.indexOf("=");
      if (eq <= 0) {
        continue;
      }
      const name = pair.slice(0, eq).trim();
      const value = pair.slice(eq + 1).trim();
      const maxAgePart = parts.slice(1).find((p) => /^\s*max-age\s*=/i.test(p));
      const maxAgeRaw = maxAgePart?.split("=")[1]?.trim();
      const maxAge = maxAgeRaw !== undefined ? Number(maxAgeRaw) : undefined;
      if (!value || (maxAge !== undefined && Number.isFinite(maxAge) && maxAge <= 0)) {
        this.cookies.delete(name);
      } else {
        this.cookies.set(name, value);
      }
    }
  }

  private getCookieHeader(): string | undefined {
    if (this.cookies.size === 0) {
      return undefined;
    }
    return Array.from(this.cookies.entries())
      .map(([name, value]) => `${name}=${value}`)
      .join("; ");
  }

  clearSession(): void {
    this.loggedIn = false;
    this.csrfToken = undefined;
    this.cookies.clear();
  }

  async fetchCsrfToken(): Promise<string> {
    const url = buildUrl(this.baseUrl, "/csrf-token");
    const headers = new Headers(this.defaultHeaders);
    headers.set("Accept", "application/json");
    const cookie = this.getCookieHeader();
    if (cookie) {
      headers.set("Cookie", cookie);
    }

    const response = await this.fetchImpl(url, {
      method: "GET",
      headers,
      signal: combineSignals(undefined, this.defaultTimeoutMs),
    });
    this.storeCookies(response.headers);

    if (!response.ok) {
      throw new XuiAuthError(`Failed to fetch CSRF token: HTTP ${response.status}`, {
        status: response.status,
      });
    }

    const payload = tryParseJson(await response.text());
    if (
      !isEnvelope(payload) ||
      !payload.success ||
      typeof payload.obj !== "string" ||
      !payload.obj
    ) {
      throw new XuiAuthError("Invalid CSRF token response from panel");
    }

    this.csrfToken = payload.obj;
    return payload.obj;
  }

  async login(credentials?: SessionCredentials): Promise<void> {
    if (credentials) {
      this.sessionCredentials = { ...credentials };
    }
    if (this.loginPromise) {
      return this.loginPromise;
    }

    const creds = this.sessionCredentials;
    if (!creds?.username || !creds.password) {
      throw new XuiAuthError("Session credentials (username and password) are required");
    }

    const task = this.performLogin(creds).finally(() => {
      this.loginPromise = undefined;
    });
    this.loginPromise = task;
    return task;
  }

  private async performLogin(creds: SessionCredentials): Promise<void> {
    this.clearSession();
    let token: string;
    try {
      token = await this.fetchCsrfToken();
    } catch (err) {
      this.clearSession();
      throw err;
    }

    const url = buildUrl(this.baseUrl, "/login");
    const headers = new Headers(this.defaultHeaders);
    headers.set("Accept", "application/json");
    headers.set("Content-Type", "application/json");
    headers.set("X-CSRF-Token", token);
    const cookie = this.getCookieHeader();
    if (cookie) {
      headers.set("Cookie", cookie);
    }

    const body: Record<string, string> = {
      username: creds.username,
      password: creds.password,
    };
    if (creds.twoFactorCode) {
      body.twoFactorCode = creds.twoFactorCode;
    }

    const response = await this.fetchImpl(url, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal: combineSignals(undefined, this.defaultTimeoutMs),
    });
    this.storeCookies(response.headers);

    const parsed = tryParseJson(await response.text());
    if (!response.ok) {
      this.clearSession();
      const apiMsg = isEnvelope(parsed) && parsed.msg ? `: ${parsed.msg}` : "";
      throw new XuiAuthError(`Login failed with HTTP ${response.status}${apiMsg}`, {
        status: response.status,
      });
    }
    if (!isEnvelope(parsed) || !parsed.success) {
      this.clearSession();
      const apiMsg = isEnvelope(parsed) && parsed.msg ? parsed.msg : "Authentication rejected";
      throw new XuiAuthError(apiMsg, { status: response.status });
    }

    this.loggedIn = true;
    // SetLoginUser clears the anonymous session on the panel, invalidating the pre-login CSRF token.
    this.csrfToken = undefined;
  }

  async request<T = unknown>(options: RequestOptions): Promise<T> {
    const raw = await this.requestRaw<T>(options);
    return raw.data;
  }

  async requestRaw<T = unknown>(options: RequestOptions): Promise<RawResponse<T>> {
    return this.executeRequest<T>(options, false, false);
  }

  private async executeRequest<T>(
    options: RequestOptions,
    retriedAuth: boolean,
    retriedCsrf: boolean,
  ): Promise<RawResponse<T>> {
    const method: HttpMethod = options.method ?? "GET";
    const authMode = options.auth ?? "auto";
    const base = options.baseUrl ? normalizeBaseUrl(options.baseUrl) : this.baseUrl;
    const url = buildUrl(base, options.path, options.query);
    const headers = new Headers(this.defaultHeaders);
    const isUnsafe = UNSAFE_METHODS.has(method);
    const useTokenAuth = authMode === "auto" && this.auth.type === "token";
    const useSessionAuth =
      authMode === "auto" &&
      !useTokenAuth &&
      (this.auth.type === "session" || this.loggedIn || this.sessionCredentials !== undefined);

    if (authMode === "auto" && !useTokenAuth && !useSessionAuth) {
      throw new XuiAuthError("No authentication configured for panel API request");
    }

    if (useSessionAuth && !this.loggedIn) {
      await this.login();
    }

    if (useTokenAuth && this.auth.type === "token") {
      headers.set("Authorization", `Bearer ${this.auth.token}`);
    } else if (useSessionAuth) {
      headers.set("X-Requested-With", "XMLHttpRequest");
      if (isUnsafe && !this.csrfToken) {
        await this.fetchCsrfToken();
      }
      if (isUnsafe && this.csrfToken) {
        headers.set("X-CSRF-Token", this.csrfToken);
      }
      const cookie = this.getCookieHeader();
      if (cookie) {
        headers.set("Cookie", cookie);
      }
    } else if (authMode === "csrf") {
      if (isUnsafe && !this.csrfToken) {
        await this.fetchCsrfToken();
      }
      if (isUnsafe && this.csrfToken) {
        headers.set("X-CSRF-Token", this.csrfToken);
      }
      const cookie = this.getCookieHeader();
      if (cookie) {
        headers.set("Cookie", cookie);
      }
    }

    if (options.headers) {
      for (const [key, value] of Object.entries(options.headers)) {
        headers.set(key, value);
      }
    }
    if (!headers.has("Accept") && options.responseKind !== "binary" && options.responseKind !== "text") {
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

    if (useSessionAuth || authMode === "csrf") {
      this.storeCookies(response.headers);
    }

    if (
      response.status === 401 &&
      useSessionAuth &&
      !retriedAuth &&
      this.sessionCredentials
    ) {
      this.clearSession();
      await this.login();
      return this.executeRequest<T>(options, true, retriedCsrf);
    }

    if (
      response.status === 403 &&
      useSessionAuth &&
      isUnsafe &&
      !retriedCsrf
    ) {
      this.csrfToken = undefined;
      await this.fetchCsrfToken();
      return this.executeRequest<T>(options, retriedAuth, true);
    }

    if (!response.ok) {
      const text = await response.text();
      const parsed = tryParseJson(text);
      const apiMessage = isEnvelope(parsed) && parsed.msg ? parsed.msg : undefined;

      if (response.status === 401) {
        throw new XuiAuthError(
          apiMessage ? `Unauthorized: ${apiMessage}` : `Unauthorized: HTTP ${response.status}`,
          { status: response.status },
        );
      }

      throw new XuiHttpError(
        apiMessage
          ? `${method} ${options.path} failed with HTTP ${response.status}: ${apiMessage}`
          : `${method} ${options.path} failed with HTTP ${response.status}`,
        {
          status: response.status,
          statusText: response.statusText,
          method,
          url,
          apiMessage,
          body: parsed ?? (text || undefined),
        },
      );
    }

    const data = await this.parseResponse<T>(response, options, method, url);
    return {
      status: response.status,
      headers: response.headers,
      data,
    };
  }

  private async parseResponse<T>(
    response: Response,
    options: RequestOptions,
    method: HttpMethod,
    url: string,
  ): Promise<T> {
    const kind = options.responseKind ?? "envelope";

    if (kind === "text") {
      return (await response.text()) as T;
    }

    if (kind === "json") {
      return (await response.json()) as T;
    }

    if (kind === "binary") {
      const contentType = response.headers.get("content-type") ?? "application/octet-stream";
      if (contentType.toLowerCase().includes("application/json")) {
        const parsed = tryParseJson(await response.text());
        if (isEnvelope(parsed) && !parsed.success) {
          throw new XuiApiError(parsed.msg || `${method} ${options.path} failed`, {
            status: response.status,
            method,
            url,
            apiMessage: parsed.msg,
            obj: parsed.obj,
          });
        }
        throw new XuiHttpError(
          `Expected binary response from ${options.path}, received JSON`,
          {
            status: response.status,
            statusText: response.statusText,
            method,
            url,
            body: parsed,
          },
        );
      }
      const buffer = await response.arrayBuffer();
      const result: BinaryDownload = {
        data: new Uint8Array(buffer),
        filename: parseContentDispositionFilename(response.headers.get("content-disposition")),
        contentType,
      };
      return result as T;
    }

    const text = await response.text();
    if (!text) {
      return undefined as T;
    }

    const parsed = tryParseJson(text);
    if (kind === "void") {
      if (isEnvelope(parsed) && !parsed.success) {
        throw new XuiApiError(parsed.msg || `${method} ${options.path} failed`, {
          status: response.status,
          method,
          url,
          apiMessage: parsed.msg,
          obj: parsed.obj,
        });
      }
      return undefined as T;
    }

    if (parsed === undefined) {
      throw new XuiError(`Invalid JSON response from ${method} ${options.path}`);
    }
    if (isEnvelope(parsed)) {
      if (!parsed.success) {
        throw new XuiApiError(parsed.msg || `${method} ${options.path} failed`, {
          status: response.status,
          method,
          url,
          apiMessage: parsed.msg,
          obj: parsed.obj,
        });
      }
      return parsed.obj as T;
    }
    return parsed as T;
  }
}
