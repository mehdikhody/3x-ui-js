import type { HttpClient } from "../http";

export class BackupResource {
  constructor(private readonly http: HttpClient) {}

  sendToTelegram(): Promise<void> {
    return this.http.request<void>({
      method: "POST",
      path: "/panel/api/backuptotgbot",
      responseKind: "void",
    });
  }
}
