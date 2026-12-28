import type { HttpTransport } from "../core/ports";
import type {
  ClientGroup,
  GroupBulkAddInput,
  GroupBulkRemoveInput,
  GroupClientPage,
  GroupClientPageParams,
  GroupCreateInput,
  GroupRenameInput,
} from "../types/clients";

export class GroupsResource {
  private readonly prefix = "/panel/api/clients/groups";

  constructor(private readonly transport: HttpTransport) {}

  list(): Promise<ClientGroup[]> {
    return this.transport.request<ClientGroup[]>({ path: this.prefix });
  }

  clientPage(params: GroupClientPageParams): Promise<GroupClientPage> {
    return this.transport.request<GroupClientPage>({
      path: `${this.prefix}/clientPage`,
      query: { ...params },
    });
  }

  emails(name: string): Promise<string[]> {
    return this.transport.request<string[]>({
      path: `${this.prefix}/${encodeURIComponent(name)}/emails`,
    });
  }

  exportSubLinks(group: string): Promise<string> {
    return this.transport.request<string>({
      path: `${this.prefix}/subLinks/export`,
      query: { group },
      responseKind: "text",
    });
  }

  create(input: GroupCreateInput): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/create`,
      body: input,
    });
  }

  rename(input: GroupRenameInput): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/rename`,
      body: input,
    });
  }

  delete(name: string): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/delete`,
      body: { name },
    });
  }

  resetTraffic(name: string): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/resetTraffic`,
      body: { name },
    });
  }

  setHosts(name: string, hostGroupIds: string[]): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/${encodeURIComponent(name)}/hosts`,
      body: { hostGroupIds },
    });
  }

  bulkAdd(input: GroupBulkAddInput): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/bulkAdd`,
      body: input,
    });
  }

  bulkRemove(input: GroupBulkRemoveInput): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/bulkRemove`,
      body: input,
    });
  }
}
