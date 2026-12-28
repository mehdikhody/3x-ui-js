import { XuiAuthError } from "../../core/errors";
import type {
  AuthRequestContext,
  AuthRetryDecision,
  AuthRetryState,
  AuthStrategy,
  SessionController,
} from "../../core/ports";
import type { FetchLike, SessionCredentials } from "../../core/types";
import { isEnvelope, tryParseJson } from "../codecs/decoders";
import { CookieJar } from "../cookie-jar";
import { buildUrl, combineSignals, normalizeBaseUrl } from "../url";

export interface SessionCsrfAuthOptions {
  baseUrl: string;
  credentials?: SessionCredentials;
  fetch?: FetchLike;
  defaultHeaders?: Record<string, string>;
  timeoutMs?: number;
  cookieJar?: CookieJar;
}

export class SessionCsrfAuthStrategy implements AuthStrategy, SessionController {
  readonly kind = "session" as const;

  private readonly baseUrl: string;
  private readonly fetchImpl: FetchLike;
  private readonly defaultHeaders: Record<string, string>;
  private readonly defaultTimeoutMs?: number;
  private readonly cookies: CookieJar;
  private sessionCredentials?: SessionCredentials;
  private csrfToken?: string;
  private loggedIn = false;
  private loginPromise?: Promise<void>;

  constructor(options: SessionCsrfAuthOptions) {
    this.baseUrl = normalizeBaseUrl(options.baseUrl);
    this.fetchImpl = options.fetch ?? globalThis.fetch;
    this.defaultHeaders = options.defaultHeaders ? { ...options.defaultHeaders } : {};
    this.defaultTimeoutMs = options.timeoutMs;
    this.cookies = options.cookieJar ?? new CookieJar();
    if (options.credentials) {
      this.sessionCredentials = { ...options.credentials };
    }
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
    const cookie = this.cookies.toHeader();
    if (cookie) {
      headers.set("Cookie", cookie);
    }

    const response = await this.fetchImpl(url, {
      method: "GET",
      headers,
      signal: combineSignals(undefined, this.defaultTimeoutMs),
    });
    this.cookies.applySetCookies(response.headers);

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
    const cookie = this.cookies.toHeader();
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
    this.cookies.applySetCookies(response.headers);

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

  async prepareRequest(ctx: AuthRequestContext): Promise<void> {
    if (ctx.authMode === "none") {
      return;
    }

    if (ctx.authMode === "auto") {
      if (!this.loggedIn && !this.sessionCredentials) {
        throw new XuiAuthError("No authentication configured for panel API request");
      }
      if (!this.loggedIn) {
        await this.login();
      }
      ctx.headers.set("X-Requested-With", "XMLHttpRequest");
    }

    if (ctx.isUnsafe && !this.csrfToken) {
      await this.fetchCsrfToken();
    }
    if (ctx.isUnsafe && this.csrfToken) {
      ctx.headers.set("X-CSRF-Token", this.csrfToken);
    }

    const cookie = this.cookies.toHeader();
    if (cookie) {
      ctx.headers.set("Cookie", cookie);
    }
  }

  onResponse(response: Response, ctx: AuthRequestContext): void {
    if (ctx.authMode !== "none") {
      this.cookies.applySetCookies(response.headers);
    }
  }

  async handleFailure(
    status: number,
    ctx: AuthRequestContext,
    state: AuthRetryState,
  ): Promise<AuthRetryDecision> {
    if (
      status === 401 &&
      ctx.authMode === "auto" &&
      !state.retriedAuth &&
      this.sessionCredentials
    ) {
      this.clearSession();
      await this.login();
      return {
        retry: true,
        retriedAuth: true,
        retriedCsrf: state.retriedCsrf,
      };
    }

    if (
      status === 403 &&
      ctx.authMode === "auto" &&
      ctx.isUnsafe &&
      !state.retriedCsrf
    ) {
      this.csrfToken = undefined;
      await this.fetchCsrfToken();
      return {
        retry: true,
        retriedAuth: state.retriedAuth,
        retriedCsrf: true,
      };
    }

    return {
      retry: false,
      retriedAuth: state.retriedAuth,
      retriedCsrf: state.retriedCsrf,
    };
  }
}
