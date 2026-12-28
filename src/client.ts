import type { HttpTransport, SessionController } from "./core/ports";
import type {
  QueryParams,
  RawResponse,
  RequestOptions,
  XuiAuth,
  XuiClientOptions,
} from "./core/types";
import { OpenApiResource } from "./resources/api";
import { ApiTokensResource } from "./resources/api-tokens";
import { AuthResource } from "./resources/auth";
import { BackupResource } from "./resources/backup";
import { ClientsResource } from "./resources/clients";
import { GroupsResource } from "./resources/groups";
import { HostsResource } from "./resources/hosts";
import { InboundsResource } from "./resources/inbounds";
import { NodesResource } from "./resources/nodes";
import { RealityWatchResource } from "./resources/reality-watch";
import { ServerResource } from "./resources/server";
import { SettingsResource } from "./resources/settings";
import { SubBalancersResource } from "./resources/sub-balancers";
import { SubscriptionsResource } from "./resources/subscriptions";
import { XrayResource } from "./resources/xray";
import { SessionCsrfAuthStrategy } from "./transport/auth/session-csrf";
import { BearerAuthStrategy } from "./transport/auth/token";
import { FetchTransport } from "./transport/fetch-transport";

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

export class XuiClient {
  readonly transport: HttpTransport;
  readonly api: OpenApiResource;
  readonly auth: AuthResource;
  readonly inbounds: InboundsResource;
  readonly clients: ClientsResource;
  readonly groups: GroupsResource;
  readonly server: ServerResource;
  readonly hosts: HostsResource;
  readonly nodes: NodesResource;
  readonly settings: SettingsResource;
  readonly apiTokens: ApiTokensResource;
  readonly xray: XrayResource;
  readonly backup: BackupResource;
  readonly subBalancers: SubBalancersResource;
  readonly realityWatch: RealityWatchResource;
  readonly subscriptions: SubscriptionsResource;

  constructor(options: XuiClientOptions) {
    let sessionController: SessionController | undefined;

    if (options.transport) {
      this.transport = options.transport;
    } else {
      const resolvedAuth = resolveAuth(options);
      const strategy =
        resolvedAuth.type === "token"
          ? new BearerAuthStrategy(resolvedAuth.token)
          : new SessionCsrfAuthStrategy({
              baseUrl: options.baseUrl,
              credentials:
                resolvedAuth.type === "session"
                  ? {
                      username: resolvedAuth.username,
                      password: resolvedAuth.password,
                      twoFactorCode: resolvedAuth.twoFactorCode,
                    }
                  : undefined,
              fetch: options.fetch,
              defaultHeaders: options.headers,
              timeoutMs: options.timeoutMs,
            });

      if (strategy instanceof SessionCsrfAuthStrategy) {
        sessionController = strategy;
      }

      this.transport = new FetchTransport({
        baseUrl: options.baseUrl,
        auth: strategy,
        fetch: options.fetch,
        timeoutMs: options.timeoutMs,
        headers: options.headers,
        middleware: options.middleware,
      });
    }

    this.api = new OpenApiResource(this.transport);
    this.auth = new AuthResource(this.transport, sessionController);
    this.inbounds = new InboundsResource(this.transport);
    this.clients = new ClientsResource(this.transport);
    this.groups = new GroupsResource(this.transport);
    this.server = new ServerResource(this.transport);
    this.hosts = new HostsResource(this.transport);
    this.nodes = new NodesResource(this.transport);
    this.settings = new SettingsResource(this.transport);
    this.apiTokens = new ApiTokensResource(this.transport);
    this.xray = new XrayResource(this.transport);
    this.backup = new BackupResource(this.transport);
    this.subBalancers = new SubBalancersResource(this.transport);
    this.realityWatch = new RealityWatchResource(this.transport);
    this.subscriptions = new SubscriptionsResource(this.transport);
  }

  request<T = unknown>(options: RequestOptions): Promise<T> {
    return this.transport.request<T>(options);
  }

  requestRaw<T = unknown>(options: RequestOptions): Promise<RawResponse<T>> {
    return this.transport.requestRaw<T>(options);
  }

  get<T = unknown>(path: string, query?: QueryParams): Promise<T> {
    return this.transport.request<T>({ method: "GET", path, query });
  }

  post<T = unknown>(
    path: string,
    body?: unknown,
    options?: Omit<RequestOptions, "method" | "path" | "body">,
  ): Promise<T> {
    return this.transport.request<T>({ ...options, method: "POST", path, body });
  }

  put<T = unknown>(
    path: string,
    body?: unknown,
    options?: Omit<RequestOptions, "method" | "path" | "body">,
  ): Promise<T> {
    return this.transport.request<T>({ ...options, method: "PUT", path, body });
  }

  patch<T = unknown>(
    path: string,
    body?: unknown,
    options?: Omit<RequestOptions, "method" | "path" | "body">,
  ): Promise<T> {
    return this.transport.request<T>({ ...options, method: "PATCH", path, body });
  }

  delete<T = unknown>(path: string, query?: QueryParams): Promise<T> {
    return this.transport.request<T>({ method: "DELETE", path, query });
  }
}
