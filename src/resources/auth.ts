import type { HttpClient } from "../http";
import type { LoginCredentials, SponsorList } from "../types/auth";

export class AuthResource {
  constructor(private readonly http: HttpClient) {}

  async login(credentials?: LoginCredentials): Promise<void> {
    await this.http.login(credentials);
  }

  async logout(): Promise<void> {
    try {
      await this.http.request<void>({
        method: "POST",
        path: "/logout",
        auth: "csrf",
        responseKind: "void",
      });
    } finally {
      this.http.clearSession();
    }
  }

  async getCsrfToken(): Promise<string> {
    return this.http.fetchCsrfToken();
  }

  async isTwoFactorEnabled(): Promise<boolean> {
    return this.http.request<boolean>({
      method: "POST",
      path: "/getTwoFactorEnable",
      auth: "csrf",
    });
  }

  async getSponsors(): Promise<SponsorList> {
    return this.http.request<SponsorList>({
      method: "GET",
      path: "/sponsors",
      auth: "none",
    });
  }
}
