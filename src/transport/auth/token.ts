import type { AuthRequestContext, AuthStrategy } from "../../core/ports";

export class BearerAuthStrategy implements AuthStrategy {
  readonly kind = "token" as const;

  constructor(private readonly token: string) {}

  async prepareRequest(ctx: AuthRequestContext): Promise<void> {
    if (ctx.authMode !== "auto") {
      return;
    }
    ctx.headers.set("Authorization", `Bearer ${this.token}`);
  }
}
