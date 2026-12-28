import type { HttpTransport } from "../core/ports";

export class BackupResource {
  constructor(private readonly transport: HttpTransport) {}

  sendToTelegram(): Promise<void> {
    return this.transport.request<void>({
      method: "POST",
      path: "/panel/api/backuptotgbot",
      responseKind: "void",
    });
  }
}
