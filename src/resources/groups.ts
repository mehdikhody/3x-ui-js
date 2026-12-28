import type { HttpClient } from "../http";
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

  constructor(private readonly http: HttpClient) {}

  list(): Promise<ClientGroup[]> {
    return this.http.request<ClientGroup[]>({ path: this.prefix });
  }

  clientPage(params: GroupClientPageParams): Promise<GroupClientPage> {
    return this.http.request<GroupClientPage>({
      path: `${this.prefix}/clientPage`,
      query: { ...params },
    });
  }

  emails(name: string): Promise<string[]> {
    return this.http.request<string[]>({
      path: `${this.prefix}/${encodeURIComponent(name)}/emails`,
    });
  }

  exportSubLinks(group: string): Promise<string> {
    return this.http.request<string>({
      path: `${this.prefix}/subLinks/export`,
      query: { group },
      responseKind: "text",
    });
  }

  create(input: GroupCreateInput): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: `${this.prefix}/create`,
      body: input,
    });
  }

  rename(input: GroupRenameInput): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: `${this.prefix}/rename`,
      body: input,
    });
  }

  delete(name: string): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: `${this.prefix}/delete`,
      body: { name },
    });
  }

  resetTraffic(name: string): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: `${this.prefix}/resetTraffic`,
      body: { name },
    });
  }

  setHosts(name: string, hostGroupIds: string[]): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: `${this.prefix}/${encodeURIComponent(name)}/hosts`,
      body: { hostGroupIds },
    });
  }

  bulkAdd(input: GroupBulkAddInput): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: `${this.prefix}/bulkAdd`,
      body: input,
    });
  }

  bulkRemove(input: GroupBulkRemoveInput): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: `${this.prefix}/bulkRemove`,
      body: input,
    });
  }
}
