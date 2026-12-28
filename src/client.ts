import { HttpClient } from "./http";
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
import type { QueryParams, RequestOptions, XuiClientOptions } from "./types/common";

export class XuiClient {
  readonly http: HttpClient;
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
    this.http = new HttpClient(options);
    this.auth = new AuthResource(this.http);
    this.inbounds = new InboundsResource(this.http);
    this.clients = new ClientsResource(this.http);
    this.groups = new GroupsResource(this.http);
    this.server = new ServerResource(this.http);
    this.hosts = new HostsResource(this.http);
    this.nodes = new NodesResource(this.http);
    this.settings = new SettingsResource(this.http);
    this.apiTokens = new ApiTokensResource(this.http);
    this.xray = new XrayResource(this.http);
    this.backup = new BackupResource(this.http);
    this.subBalancers = new SubBalancersResource(this.http);
    this.realityWatch = new RealityWatchResource(this.http);
    this.subscriptions = new SubscriptionsResource(this.http);
  }

  request<T = unknown>(options: RequestOptions): Promise<T> {
    return this.http.request<T>(options);
  }

  get<T = unknown>(path: string, query?: QueryParams): Promise<T> {
    return this.http.request<T>({ method: "GET", path, query });
  }

  post<T = unknown>(
    path: string,
    body?: unknown,
    options?: Omit<RequestOptions, "method" | "path" | "body">,
  ): Promise<T> {
    return this.http.request<T>({ ...options, method: "POST", path, body });
  }

  put<T = unknown>(
    path: string,
    body?: unknown,
    options?: Omit<RequestOptions, "method" | "path" | "body">,
  ): Promise<T> {
    return this.http.request<T>({ ...options, method: "PUT", path, body });
  }

  patch<T = unknown>(
    path: string,
    body?: unknown,
    options?: Omit<RequestOptions, "method" | "path" | "body">,
  ): Promise<T> {
    return this.http.request<T>({ ...options, method: "PATCH", path, body });
  }

  delete<T = unknown>(path: string, query?: QueryParams): Promise<T> {
    return this.http.request<T>({ method: "DELETE", path, query });
  }
}
