import { XuiAuthError } from "../../core/errors";
import type { AuthRequestContext, AuthStrategy } from "../../core/ports";

export class NoAuthStrategy implements AuthStrategy {
  readonly kind = "none" as const;

  async prepareRequest(ctx: AuthRequestContext): Promise<void> {
    if (ctx.authMode === "auto") {
      throw new XuiAuthError("No authentication configured for panel API request");
    }
  }
}
