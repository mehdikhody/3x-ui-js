import type { HttpTransport } from "../core/ports";
import type {
  AmneziaWGKernelReadiness,
  Inbound,
  InboundBadgePage,
  InboundClientsParams,
  InboundCreateInput,
  InboundFallback,
  InboundFallbackInput,
  InboundInfoPage,
  InboundOption,
  InboundSummaryRow,
  InboundTagChangeCheck,
  InboundUpdateInput,
  JsonStringOrObject,
  MixedProxyLinks,
  RemoteInboundOption,
} from "../types/inbounds";

function stringifyField(value: JsonStringOrObject | undefined): string | undefined {
  if (value === undefined) {
    return undefined;
  }
  return typeof value === "string" ? value : JSON.stringify(value);
}

function serializeInboundInput<T extends InboundUpdateInput>(input: T): Record<string, unknown> {
  const payload: Record<string, unknown> = { ...input };
  if ("settings" in input && input.settings !== undefined) {
    payload.settings = stringifyField(input.settings);
  }
  if ("streamSettings" in input && input.streamSettings !== undefined) {
    payload.streamSettings = stringifyField(input.streamSettings);
  }
  if ("sniffing" in input && input.sniffing !== undefined) {
    payload.sniffing = stringifyField(input.sniffing);
  }
  if (!payload.nodeId) {
    delete payload.nodeId;
  }
  return payload;
}

export class InboundsResource {
  private readonly prefix = "/panel/api/inbounds";

  constructor(private readonly transport: HttpTransport) {}

  list(): Promise<Inbound[]> {
    return this.transport.request<Inbound[]>({ path: `${this.prefix}/list` });
  }

  listSlim(): Promise<unknown> {
    return this.transport.request({ path: `${this.prefix}/list/slim` });
  }

  summary(): Promise<InboundSummaryRow[]> {
    return this.transport.request<InboundSummaryRow[]>({ path: `${this.prefix}/summary` });
  }

  options(): Promise<InboundOption[]> {
    return this.transport.request<InboundOption[]>({ path: `${this.prefix}/options` });
  }

  catalog(): Promise<RemoteInboundOption[]> {
    return this.transport.request<RemoteInboundOption[]>({ path: `${this.prefix}/catalog` });
  }

  get(id: number): Promise<Inbound> {
    return this.transport.request<Inbound>({ path: `${this.prefix}/get/${id}` });
  }

  info(id: number, page?: number): Promise<InboundInfoPage> {
    return this.transport.request<InboundInfoPage>({
      path: `${this.prefix}/${id}/info`,
      query: { page },
    });
  }

  clients(id: number, params?: InboundClientsParams): Promise<InboundBadgePage> {
    return this.transport.request<InboundBadgePage>({
      path: `${this.prefix}/${id}/clients`,
      query: params ? { ...params } : undefined,
    });
  }

  allLinks(inboundId?: number): Promise<string[]> {
    return this.transport.request<string[]>({
      path: `${this.prefix}/allLinks`,
      query: { inboundId },
    });
  }

  mixedLinks(id: number): Promise<MixedProxyLinks> {
    return this.transport.request<MixedProxyLinks>({
      path: `${this.prefix}/${id}/mixedLinks`,
    });
  }

  peerExport(id: number): Promise<string> {
    return this.transport.request<string>({
      path: `${this.prefix}/${id}/peerExport`,
      responseKind: "text",
    });
  }

  amneziawgKernelReadiness(): Promise<AmneziaWGKernelReadiness> {
    return this.transport.request<AmneziaWGKernelReadiness>({
      path: `${this.prefix}/amneziawgKernelReadiness`,
    });
  }

  add(input: InboundCreateInput): Promise<Inbound> {
    return this.transport.request<Inbound>({
      method: "POST",
      path: `${this.prefix}/add`,
      body: serializeInboundInput(input),
    });
  }

  update(
    id: number,
    input: InboundUpdateInput,
    options?: { clearFallbacks?: boolean },
  ): Promise<Inbound> {
    return this.transport.request<Inbound>({
      method: "POST",
      path: `${this.prefix}/update/${id}`,
      query: options?.clearFallbacks ? { clearFallbacks: true } : undefined,
      body: serializeInboundInput(input),
    });
  }

  delete(id: number): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/del/${id}`,
    });
  }

  bulkDelete(ids: number[]): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/bulkDel`,
      body: { ids },
    });
  }

  checkTag(inboundId: number, newTag: string): Promise<InboundTagChangeCheck> {
    return this.transport.request<InboundTagChangeCheck>({
      method: "POST",
      path: `${this.prefix}/checkTag`,
      body: { inboundId, newTag },
    });
  }

  setEnable(id: number, enable: boolean): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/setEnable/${id}`,
      body: { enable },
    });
  }

  setSubSortIndex(id: number, subSortIndex: number): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/${id}/subSortIndex`,
      body: { subSortIndex },
    });
  }

  resetTraffic(id: number): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/${id}/resetTraffic`,
    });
  }

  resetAllTraffics(): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/resetAllTraffics`,
    });
  }

  deleteAllClients(id: number): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/${id}/delAllClients`,
    });
  }

  import(data: string | Record<string, unknown>): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/import`,
      bodyEncoding: "form",
      body: { data: typeof data === "string" ? data : JSON.stringify(data) },
    });
  }

  getFallbacks(id: number): Promise<InboundFallback[]> {
    return this.transport.request<InboundFallback[]>({
      path: `${this.prefix}/${id}/fallbacks`,
    });
  }

  setFallbacks(id: number, fallbacks: InboundFallbackInput[]): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/${id}/fallbacks`,
      body: { fallbacks },
    });
  }
}
