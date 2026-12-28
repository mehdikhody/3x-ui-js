import type { HttpTransport, SessionController } from "../../src/core/ports";
import type { RawResponse, RequestOptions, SessionCredentials } from "../../src/core/types";

export class FakeTransport implements HttpTransport {
  readonly baseUrl: string;
  readonly calls: RequestOptions[] = [];

  constructor(
    private handler: (options: RequestOptions) => RawResponse<unknown> | Promise<RawResponse<unknown>> = () => ({
      status: 200,
      headers: new Headers(),
      data: {},
    }),
    baseUrl = "https://panel.test",
  ) {
    this.baseUrl = baseUrl;
  }

  setHandler(
    handler: (options: RequestOptions) => RawResponse<unknown> | Promise<RawResponse<unknown>>,
  ): void {
    this.handler = handler;
  }

  async request<T = unknown>(options: RequestOptions): Promise<T> {
    const raw = await this.requestRaw<T>(options);
    return raw.data;
  }

  async requestRaw<T = unknown>(options: RequestOptions): Promise<RawResponse<T>> {
    this.calls.push(options);
    const result = await this.handler(options);
    return result as RawResponse<T>;
  }
}

export class FakeSessionController implements SessionController {
  readonly loginCalls: Array<SessionCredentials | undefined> = [];
  csrfCalls = 0;
  clearCalls = 0;
  nextCsrfToken = "fake-csrf";

  async login(credentials?: SessionCredentials): Promise<void> {
    this.loginCalls.push(credentials);
  }

  async fetchCsrfToken(): Promise<string> {
    this.csrfCalls += 1;
    return this.nextCsrfToken;
  }

  clearSession(): void {
    this.clearCalls += 1;
  }
}
