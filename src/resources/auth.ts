import { XuiAuthError } from "../core/errors";
import type { HttpTransport, SessionController } from "../core/ports";
import type { LoginCredentials, SponsorList } from "../types/auth";

export class AuthResource {
  constructor(
    private readonly transport: HttpTransport,
    private readonly session?: SessionController,
  ) {}

  async login(credentials?: LoginCredentials): Promise<void> {
    if (!this.session) {
      throw new XuiAuthError("Session login is unavailable with the configured auth strategy");
    }
    await this.session.login(credentials);
  }

  async logout(): Promise<void> {
    try {
      await this.transport.request<void>({
        method: "POST",
        path: "/logout",
        auth: "csrf",
        responseKind: "void",
      });
    } finally {
      this.session?.clearSession();
    }
  }

  async getCsrfToken(): Promise<string> {
    if (this.session) {
      return this.session.fetchCsrfToken();
    }
    return this.transport.request<string>({
      method: "GET",
      path: "/csrf-token",
      auth: "none",
    });
  }

  async isTwoFactorEnabled(): Promise<boolean> {
    return this.transport.request<boolean>({
      method: "POST",
      path: "/getTwoFactorEnable",
      auth: "csrf",
    });
  }

  async getSponsors(): Promise<SponsorList> {
    return this.transport.request<SponsorList>({
      method: "GET",
      path: "/sponsors",
      auth: "none",
    });
  }
}
