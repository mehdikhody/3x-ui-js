import type { HttpTransport } from "../core/ports";
import type {
  AttachJobStatus,
  BulkAdjustInput,
  BulkAdjustResult,
  BulkAttachInput,
  BulkAttachResult,
  BulkCreateItem,
  BulkCreateResult,
  BulkDeleteInput,
  BulkDeleteResult,
  BulkDetachInput,
  BulkDetachResult,
  BulkSetEnableResult,
  ClientCreateInput,
  ClientDetail,
  ClientListPagedParams,
  ClientPageResponse,
  ClientRenewalPreview,
  ClientRenewalPreviewRequest,
  ClientSubLinkIdentity,
  ClientTraffic,
  ClientTrafficUpdateInput,
  ClientUpdateInput,
  ClientUsageHistory,
  ClientWithAttachments,
  DetachJobStatus,
  ExternalLinkInput,
  HappLinkResult,
  HwidRecord,
  SubscriptionDownloadFormat,
  SubscriptionPayload,
  UnattachedAuditParams,
  WireguardDevice,
} from "../types/clients";

export class ClientsResource {
  private readonly prefix = "/panel/api/clients";
  readonly wireguardDevices: {
    list(email: string): Promise<WireguardDevice[]>;
    add(email: string, name: string): Promise<WireguardDevice>;
    setLimit(email: string, limit: number): Promise<unknown>;
    update(
      email: string,
      deviceId: string,
      patch: { name?: string; enable?: boolean },
    ): Promise<WireguardDevice>;
    delete(email: string, deviceId: string): Promise<unknown>;
  };

  constructor(private readonly transport: HttpTransport) {
    this.wireguardDevices = {
      list: (email) =>
        this.transport.request<WireguardDevice[]>({
          path: `${this.prefix}/wireguardDevices`,
          query: { email },
        }),
      add: (email, name) =>
        this.transport.request<WireguardDevice>({
          method: "POST",
          path: `${this.prefix}/wireguardDevices`,
          query: { email },
          body: { name },
        }),
      setLimit: (email, limit) =>
        this.transport.request({
          method: "PUT",
          path: `${this.prefix}/wireguardDevices/limit`,
          query: { email },
          body: { limit },
        }),
      update: (email, deviceId, patch) =>
        this.transport.request<WireguardDevice>({
          method: "PATCH",
          path: `${this.prefix}/wireguardDevices/${encodeURIComponent(deviceId)}`,
          query: { email },
          body: patch,
        }),
      delete: (email, deviceId) =>
        this.transport.request({
          method: "DELETE",
          path: `${this.prefix}/wireguardDevices/${encodeURIComponent(deviceId)}`,
          query: { email },
        }),
    };
  }

  list(): Promise<ClientWithAttachments[]> {
    return this.transport.request<ClientWithAttachments[]>({ path: `${this.prefix}/list` });
  }

  listPaged(params?: ClientListPagedParams): Promise<ClientPageResponse> {
    return this.transport.request<ClientPageResponse>({
      path: `${this.prefix}/list/paged`,
      query: params ? { ...params } : undefined,
    });
  }

  userSuggestions(search?: string): Promise<unknown> {
    return this.transport.request({
      path: `${this.prefix}/userSuggestions`,
      query: { search },
    });
  }

  // Uses query parameter so emails containing dots or slashes route safely.
  get(email: string): Promise<ClientDetail> {
    return this.transport.request<ClientDetail>({
      path: `${this.prefix}/get`,
      query: { email },
    });
  }

  getBySubId(subId: string): Promise<ClientDetail[]> {
    return this.transport.request<ClientDetail[]>({
      path: `${this.prefix}/get/subId/${encodeURIComponent(subId)}`,
    });
  }

  getByTgId(tgId: number): Promise<ClientDetail[]> {
    return this.transport.request<ClientDetail[]>({
      path: `${this.prefix}/get/tgId/${tgId}`,
    });
  }

  add(input: ClientCreateInput): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/add`,
      body: input,
    });
  }

  update(
    email: string,
    input: ClientUpdateInput,
    options?: { inboundIds?: number[] },
  ): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/update`,
      query: {
        email,
        inboundIds: options?.inboundIds?.length ? options.inboundIds.join(",") : undefined,
      },
      body: input,
    });
  }

  delete(email: string, options?: { keepTraffic?: boolean }): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/del`,
      query: {
        email,
        keepTraffic: options?.keepTraffic ? 1 : undefined,
      },
    });
  }

  attach(email: string, inboundIds: number[]): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/${encodeURIComponent(email)}/attach`,
      body: { inboundIds },
    });
  }

  detach(email: string, inboundIds: number[]): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/${encodeURIComponent(email)}/detach`,
      body: { inboundIds },
    });
  }

  setExternalLinks(email: string, externalLinks: ExternalLinkInput[]): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/${encodeURIComponent(email)}/externalLinks`,
      body: { externalLinks },
    });
  }

  traffic(email: string): Promise<ClientTraffic> {
    return this.transport.request<ClientTraffic>({
      path: `${this.prefix}/traffic/${encodeURIComponent(email)}`,
    });
  }

  usageHistory(email: string): Promise<ClientUsageHistory> {
    return this.transport.request<ClientUsageHistory>({
      path: `${this.prefix}/usageHistory/${encodeURIComponent(email)}`,
    });
  }

  resetTraffic(email: string): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/resetTraffic/${encodeURIComponent(email)}`,
    });
  }

  resetAllTraffics(): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/resetAllTraffics`,
    });
  }

  updateTraffic(email: string, traffic: ClientTrafficUpdateInput): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/updateTraffic/${encodeURIComponent(email)}`,
      body: traffic,
    });
  }

  getIps(email: string): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/ips/${encodeURIComponent(email)}`,
    });
  }

  clearIps(email: string): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/clearIps/${encodeURIComponent(email)}`,
    });
  }

  getHwids(email: string): Promise<HwidRecord[]> {
    return this.transport.request<HwidRecord[]>({
      method: "POST",
      path: `${this.prefix}/hwids/${encodeURIComponent(email)}`,
    });
  }

  clearHwids(email: string): Promise<unknown> {
    return this.transport.request({
      method: "DELETE",
      path: `${this.prefix}/hwids/${encodeURIComponent(email)}`,
    });
  }

  deleteHwid(email: string, id: number): Promise<unknown> {
    return this.transport.request({
      method: "DELETE",
      path: `${this.prefix}/hwids/${encodeURIComponent(email)}/${id}`,
    });
  }

  setHwidBlocked(email: string, id: number, blocked: boolean): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/hwids/${encodeURIComponent(email)}/${id}/block`,
      body: { blocked },
    });
  }

  onlines(): Promise<string[]> {
    return this.transport.request<string[]>({
      method: "POST",
      path: `${this.prefix}/onlines`,
    });
  }

  lastOnline(): Promise<Record<string, number>> {
    return this.transport.request<Record<string, number>>({
      method: "POST",
      path: `${this.prefix}/lastOnline`,
    });
  }

  activeInbounds(): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/activeInbounds`,
    });
  }

  subLinks(subId: string): Promise<unknown> {
    return this.transport.request({
      path: `${this.prefix}/subLinks/${encodeURIComponent(subId)}`,
    });
  }

  lookupSubLinks(emails: string[]): Promise<ClientSubLinkIdentity[]> {
    return this.transport.request<ClientSubLinkIdentity[]>({
      method: "POST",
      path: `${this.prefix}/subLinks/lookup`,
      body: { emails },
    });
  }

  downloadSubscription(
    subId: string,
    format?: SubscriptionDownloadFormat,
  ): Promise<SubscriptionPayload> {
    return this.transport.request<SubscriptionPayload>({
      path: `${this.prefix}/subscription/download/${encodeURIComponent(subId)}`,
      query: { format },
    });
  }

  links(email: string): Promise<unknown> {
    return this.transport.request({
      path: `${this.prefix}/links/${encodeURIComponent(email)}`,
    });
  }

  generateHappLink(id: number): Promise<HappLinkResult> {
    return this.transport.request<HappLinkResult>({
      method: "POST",
      path: `${this.prefix}/happLink/${id}`,
    });
  }

  renewalPreview(input: ClientRenewalPreviewRequest): Promise<ClientRenewalPreview> {
    return this.transport.request<ClientRenewalPreview>({
      method: "POST",
      path: `${this.prefix}/renewalPreview`,
      body: input,
    });
  }

  deleteDepleted(): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/delDepleted`,
    });
  }

  deleteOrphans(): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/delOrphans`,
    });
  }

  unattachedAudit(params?: UnattachedAuditParams): Promise<unknown> {
    return this.transport.request({
      path: `${this.prefix}/unattachedAudit`,
      query: params ? { ...params } : undefined,
    });
  }

  export(): Promise<unknown> {
    return this.transport.request({ path: `${this.prefix}/export` });
  }

  import(data: string | ClientCreateInput[]): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/import`,
      body: { data: typeof data === "string" ? data : JSON.stringify(data) },
    });
  }

  bulkCreate(items: BulkCreateItem[]): Promise<BulkCreateResult> {
    return this.transport.request<BulkCreateResult>({
      method: "POST",
      path: `${this.prefix}/bulkCreate`,
      body: items,
    });
  }

  bulkAdjust(input: BulkAdjustInput): Promise<BulkAdjustResult> {
    return this.transport.request<BulkAdjustResult>({
      method: "POST",
      path: `${this.prefix}/bulkAdjust`,
      body: input,
    });
  }

  bulkEnable(emails: string[]): Promise<BulkSetEnableResult> {
    return this.transport.request<BulkSetEnableResult>({
      method: "POST",
      path: `${this.prefix}/bulkEnable`,
      body: { emails },
    });
  }

  bulkDisable(emails: string[]): Promise<BulkSetEnableResult> {
    return this.transport.request<BulkSetEnableResult>({
      method: "POST",
      path: `${this.prefix}/bulkDisable`,
      body: { emails },
    });
  }

  bulkDelete(input: BulkDeleteInput): Promise<BulkDeleteResult> {
    return this.transport.request<BulkDeleteResult>({
      method: "POST",
      path: `${this.prefix}/bulkDel`,
      body: input,
    });
  }

  bulkAttach(input: BulkAttachInput): Promise<BulkAttachResult> {
    return this.transport.request<BulkAttachResult>({
      method: "POST",
      path: `${this.prefix}/bulkAttach`,
      body: input,
    });
  }

  bulkAttachStatus(id: string): Promise<AttachJobStatus> {
    return this.transport.request<AttachJobStatus>({
      path: `${this.prefix}/bulkAttach/${encodeURIComponent(id)}`,
    });
  }

  bulkDetach(input: BulkDetachInput): Promise<BulkDetachResult> {
    return this.transport.request<BulkDetachResult>({
      method: "POST",
      path: `${this.prefix}/bulkDetach`,
      body: input,
    });
  }

  bulkDetachStatus(id: string): Promise<DetachJobStatus> {
    return this.transport.request<DetachJobStatus>({
      path: `${this.prefix}/bulkDetach/${encodeURIComponent(id)}`,
    });
  }

  bulkResetTraffic(emails: string[]): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/bulkResetTraffic`,
      body: { emails },
    });
  }
}
