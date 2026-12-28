import type { HttpClient } from "../http";
import type { ApiTokenScope, ApiTokenView, CreateApiTokenInput } from "../types/settings";

export class ApiTokensResource {
  private readonly prefix = "/panel/api/setting/apiTokens";

  constructor(private readonly http: HttpClient) {}

  list(): Promise<ApiTokenView[]> {
    return this.http.request<ApiTokenView[]>({ path: this.prefix });
  }

  create(input: CreateApiTokenInput): Promise<ApiTokenView> {
    return this.http.request<ApiTokenView>({
      method: "POST",
      path: `${this.prefix}/create`,
      body: input,
    });
  }

  delete(id: number, expectedScope: ApiTokenScope): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: `${this.prefix}/delete/${id}`,
      body: { expectedScope },
    });
  }

  setEnabled(id: number, enabled: boolean, expectedScope: ApiTokenScope): Promise<unknown> {
    return this.http.request({
      method: "POST",
      path: `${this.prefix}/setEnabled/${id}`,
      body: { enabled, expectedScope },
    });
  }
}
