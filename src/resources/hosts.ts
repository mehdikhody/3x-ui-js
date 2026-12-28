import type { HttpTransport } from "../core/ports";
import type { Host, HostGroup, HostGroupInput } from "../types/hosts";

export class HostsResource {
  private readonly prefix = "/panel/api/hosts";

  constructor(private readonly transport: HttpTransport) {}

  list(): Promise<HostGroup[]> {
    return this.transport.request<HostGroup[]>({ path: `${this.prefix}/list` });
  }

  raw(): Promise<Host[]> {
    return this.transport.request<Host[]>({ path: `${this.prefix}/raw` });
  }

  get(groupId: string): Promise<HostGroup> {
    return this.transport.request<HostGroup>({
      path: `${this.prefix}/get/${encodeURIComponent(groupId)}`,
    });
  }

  byInbound(inboundId: number): Promise<HostGroup[]> {
    return this.transport.request<HostGroup[]>({
      path: `${this.prefix}/byInbound/${inboundId}`,
    });
  }

  tags(): Promise<string[]> {
    return this.transport.request<string[]>({ path: `${this.prefix}/tags` });
  }

  add(input: HostGroupInput): Promise<Host[]> {
    return this.transport.request<Host[]>({
      method: "POST",
      path: `${this.prefix}/add`,
      body: input,
    });
  }

  update(groupId: string, input: HostGroupInput): Promise<Host[]> {
    return this.transport.request<Host[]>({
      method: "POST",
      path: `${this.prefix}/update/${encodeURIComponent(groupId)}`,
      body: input,
    });
  }

  delete(groupId: string): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/del/${encodeURIComponent(groupId)}`,
    });
  }

  setEnable(groupId: string, enable: boolean): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/setEnable/${encodeURIComponent(groupId)}`,
      body: { enable },
    });
  }

  reorder(ids: string[]): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/reorder`,
      body: { ids },
    });
  }

  bulkAdd(input: HostGroupInput): Promise<Host[]> {
    return this.transport.request<Host[]>({
      method: "POST",
      path: `${this.prefix}/bulk/add`,
      body: input,
    });
  }

  bulkSetEnable(ids: string[], enable: boolean): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/bulk/setEnable`,
      body: { ids, enable },
    });
  }

  bulkDelete(ids: string[]): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/bulk/del`,
      body: { ids },
    });
  }
}
