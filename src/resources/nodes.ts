import type { HttpClient } from "../http";
import type { RemoteInboundOption } from "../types/inbounds";
import type {
  NodeMutationRequest,
  NodeOverview,
  NodePendingDeletesPage,
  NodePendingDeletesRequest,
  NodeUpdatePanelInput,
  NodeView,
  ProbeResultUI,
  SharedRouting,
} from "../types/nodes";

export class NodesResource {
  private readonly prefix = "/panel/api/nodes";
  readonly mtls: {
    generateCa(): Promise<unknown>;
    getTrustCa(): Promise<unknown>;
    setTrustCa(payload: Record<string, unknown>): Promise<unknown>;
    reloadClient(): Promise<unknown>;
  };

  constructor(private readonly http: HttpClient) {
    this.mtls = {
      generateCa: () =>
        this.http.request({
          method: "POST",
          path: `${this.prefix}/mtls/ca`,
        }),
      getTrustCa: () =>
        this.http.request({
          path: `${this.prefix}/mtls/trustCA`,
        }),
      setTrustCa: (payload) =>
        this.http.request({
          method: "POST",
          path: `${this.prefix}/mtls/trustCA`,
          body: payload,
        }),
      reloadClient: () =>
        this.http.request({
          method: "POST",
          path: `${this.prefix}/mtls/reloadClient`,
        }),
    };
  }

  list(): Promise<NodeView[]> {
    return this.http.request<NodeView[]>({ path: `${this.prefix}/list` });
  }

  overview(): Promise<NodeOverview> {
    return this.http.request<NodeOverview>({ path: `${this.prefix}/overview` });
  }

  get(id: number): Promise<NodeView> {
    return this.http.request<NodeView>({ path: `${this.prefix}/get/${id}` });
  }

  webCert(id: number): Promise<unknown> {
    return this.http.request({ path: `${this.prefix}/webCert/${id}` });
  }

  add(input: NodeMutationRequest): Promise<NodeView> {
    return this.http.request<NodeView>({
      method: "POST",
      path: `${this.prefix}/add`,
      body: input,
    });
  }

  update(id: number, input: NodeMutationRequest): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: `${this.prefix}/update/${id}`,
      body: input,
    });
  }

  delete(id: number): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: `${this.prefix}/del/${id}`,
    });
  }

  setEnable(id: number, enable: boolean): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: `${this.prefix}/setEnable/${id}`,
      body: { enable },
    });
  }

  test(input: NodeMutationRequest): Promise<ProbeResultUI> {
    return this.http.request<ProbeResultUI>({
      method: "POST",
      path: `${this.prefix}/test`,
      body: input,
    });
  }

  certFingerprint(input: NodeMutationRequest): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: `${this.prefix}/certFingerprint`,
      body: input,
    });
  }

  remoteInbounds(input: NodeMutationRequest): Promise<RemoteInboundOption[]> {
    return this.http.request<RemoteInboundOption[]>({
      method: "POST",
      path: `${this.prefix}/inbounds`,
      body: input,
    });
  }

  probe(id: number): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: `${this.prefix}/probe/${id}`,
    });
  }

  restartXray(id: number): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: `${this.prefix}/restartXray/${id}`,
    });
  }

  restartPanel(id: number): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: `${this.prefix}/restartPanel/${id}`,
    });
  }

  updatePanel(input: NodeUpdatePanelInput): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: `${this.prefix}/updatePanel`,
      body: input,
    });
  }

  getRouting(): Promise<SharedRouting> {
    return this.http.request<SharedRouting>({ path: `${this.prefix}/routing` });
  }

  saveRouting(rules: unknown[], nodeIds: number[]): Promise<SharedRouting> {
    return this.http.request<SharedRouting>({
      method: "POST",
      path: `${this.prefix}/routing`,
      body: { rules, nodeIds },
    });
  }

  history(id: number, metric: string, bucket: number): Promise<unknown> {
    return this.http.request({
      path: `${this.prefix}/history/${id}/${encodeURIComponent(metric)}/${bucket}`,
    });
  }

  pendingDeletes(
    id: number,
    input?: NodePendingDeletesRequest,
  ): Promise<NodePendingDeletesPage> {
    return this.http.request<NodePendingDeletesPage>({
      method: "POST",
      path: `${this.prefix}/pendingDeletes/${id}`,
      body: input ?? {},
    });
  }
}
