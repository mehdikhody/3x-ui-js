import { describe, expect, it, vi } from "vitest";
import {
  FetchTransport,
  NoAuthStrategy,
  XuiApiError,
  XuiAuthError,
  XuiClient,
  type TransportMiddleware,
} from "../../src";

interface CapturedCall {
  url: string;
  method: string;
  headers: Headers;
  body: unknown;
  signal: AbortSignal | null | undefined;
}

function jsonResponse(
  body: unknown,
  init: { status?: number; headers?: Record<string, string | string[]> } = {},
): Response {
  const headers = new Headers();
  headers.set("content-type", "application/json");
  if (init.headers) {
    for (const [k, v] of Object.entries(init.headers)) {
      if (Array.isArray(v)) {
        for (const item of v) headers.append(k, item);
      } else {
        headers.set(k, v);
      }
    }
  }
  return new Response(JSON.stringify(body), {
    status: init.status ?? 200,
    headers,
  });
}

function createMockFetch(handler: (call: CapturedCall, index: number) => Response | Promise<Response>) {
  const calls: CapturedCall[] = [];
  const fetchMock = vi.fn<typeof globalThis.fetch>(async (input, init) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
    const call: CapturedCall = {
      url,
      method: init?.method ?? "GET",
      headers: new Headers(init?.headers),
      body: init?.body,
      signal: init?.signal,
    };
    calls.push(call);
    return handler(call, calls.length - 1);
  });
  return { fetchMock, calls };
}

describe("FetchTransport & auth strategies", () => {
  it("preserves webBasePath on baseUrl when joining paths", async () => {
    const { fetchMock, calls } = createMockFetch(() =>
      jsonResponse({ success: true, msg: "", obj: [] }),
    );
    const client = new XuiClient({
      baseUrl: "https://panel.test:2053/secret/",
      token: "tok-123",
      fetch: fetchMock,
    });

    await client.inbounds.list();

    expect(calls).toHaveLength(1);
    expect(calls[0]?.url).toBe("https://panel.test:2053/secret/panel/api/inbounds/list");
  });

  it("uses Bearer token without /login or /csrf-token and maps 401/403 errors", async () => {
    const { fetchMock, calls } = createMockFetch((call) => {
      if (call.url.endsWith("/list")) {
        return jsonResponse({ success: true, msg: "", obj: [{ id: 1 }] });
      }
      if (call.url.endsWith("/401")) {
        return jsonResponse({ success: false, msg: "bad token" }, { status: 401 });
      }
      return jsonResponse({ success: false, msg: "insufficient scope" }, { status: 403 });
    });

    const client = new XuiClient({
      baseUrl: "https://panel.test:2053/subpath",
      auth: { type: "token", token: "adm_secret" },
      fetch: fetchMock,
    });

    const list = await client.inbounds.list();
    expect(list).toEqual([{ id: 1 }]);
    expect(calls[0]?.headers.get("authorization")).toBe("Bearer adm_secret");
    expect(calls[0]?.headers.get("x-csrf-token")).toBeNull();
    expect(calls[0]?.headers.get("cookie")).toBeNull();

    await expect(client.get("/panel/api/401")).rejects.toBeInstanceOf(XuiAuthError);
    await expect(client.get("/panel/api/403")).rejects.toMatchObject({
      name: "XuiHttpError",
      status: 403,
      apiMessage: "insufficient scope",
    });
    expect(calls.some((c) => c.url.includes("/login") || c.url.includes("/csrf-token"))).toBe(false);
  });

  it("executes full session + CSRF lifecycle and drops pre-login CSRF token", async () => {
    let csrfCounter = 0;
    const { fetchMock, calls } = createMockFetch((call) => {
      if (call.url.endsWith("/csrf-token")) {
        csrfCounter += 1;
        const cookie = csrfCounter === 1 ? "3x-ui=anon-cookie; Path=/" : "3x-ui=auth-cookie-2; Path=/";
        return jsonResponse(
          { success: true, msg: "", obj: `csrf-${csrfCounter}` },
          { headers: { "set-cookie": cookie } },
        );
      }
      if (call.url.endsWith("/login")) {
        return jsonResponse(
          { success: true, msg: "ok", obj: null },
          { headers: { "set-cookie": "3x-ui=auth-cookie-1; Path=/; HttpOnly" } },
        );
      }
      if (call.url.endsWith("/panel/api/inbounds/list")) {
        return jsonResponse({ success: true, msg: "", obj: [] });
      }
      if (call.url.endsWith("/panel/api/inbounds/del/7")) {
        return jsonResponse({ success: true, msg: "deleted", obj: null });
      }
      if (call.url.endsWith("/logout")) {
        return jsonResponse(
          { success: true, msg: "", obj: null },
          { headers: { "set-cookie": "3x-ui=; Max-Age=-1; Path=/" } },
        );
      }
      return jsonResponse({ success: false, msg: "unexpected" }, { status: 404 });
    });

    const client = new XuiClient({
      baseUrl: "https://panel.test:2053/p",
      username: "admin",
      password: "secret",
      twoFactorCode: "123456",
      fetch: fetchMock,
    });

    await client.inbounds.list();
    await client.inbounds.delete(7);
    await client.auth.logout();

    expect(calls.map((c) => `${c.method} ${c.url.replace("https://panel.test:2053/p", "")}`)).toEqual([
      "GET /csrf-token",
      "POST /login",
      "GET /panel/api/inbounds/list",
      "GET /csrf-token",
      "POST /panel/api/inbounds/del/7",
      "POST /logout",
    ]);

    expect(calls[1]?.headers.get("x-csrf-token")).toBe("csrf-1");
    expect(calls[1]?.headers.get("cookie")).toBe("3x-ui=anon-cookie");
    expect(JSON.parse(String(calls[1]?.body))).toEqual({
      username: "admin",
      password: "secret",
      twoFactorCode: "123456",
    });

    expect(calls[2]?.headers.get("x-requested-with")).toBe("XMLHttpRequest");
    expect(calls[2]?.headers.get("cookie")).toBe("3x-ui=auth-cookie-1");

    expect(calls[3]?.headers.get("cookie")).toBe("3x-ui=auth-cookie-1");
    expect(calls[4]?.headers.get("x-csrf-token")).toBe("csrf-2");
    expect(calls[4]?.headers.get("cookie")).toBe("3x-ui=auth-cookie-2");
    expect(calls[5]?.headers.get("x-csrf-token")).toBe("csrf-2");
  });

  it("deduplicates concurrent session logins", async () => {
    let loginCount = 0;
    const { fetchMock } = createMockFetch(async (call) => {
      if (call.url.endsWith("/csrf-token")) {
        return jsonResponse(
          { success: true, msg: "", obj: "csrf-1" },
          { headers: { "set-cookie": "3x-ui=anon; Path=/" } },
        );
      }
      if (call.url.endsWith("/login")) {
        loginCount += 1;
        await new Promise((r) => setTimeout(r, 15));
        return jsonResponse(
          { success: true, msg: "ok", obj: null },
          { headers: { "set-cookie": "3x-ui=authed; Path=/" } },
        );
      }
      return jsonResponse({ success: true, msg: "", obj: [] });
    });

    const client = new XuiClient({
      baseUrl: "https://panel.test:2053",
      username: "admin",
      password: "secret",
      fetch: fetchMock,
    });

    await Promise.all([
      client.inbounds.list(),
      client.clients.list(),
      client.nodes.list(),
    ]);

    expect(loginCount).toBe(1);
  });

  it("retries once on 401 by re-logging in and once on 403 by refreshing CSRF", async () => {
    let loginCount = 0;
    let csrfCount = 0;
    let getCalls = 0;
    let postCalls = 0;
    const { fetchMock, calls } = createMockFetch((call) => {
      if (call.url.endsWith("/csrf-token")) {
        csrfCount += 1;
        return jsonResponse(
          { success: true, msg: "", obj: `csrf-${csrfCount}` },
          { headers: { "set-cookie": `3x-ui=c-${csrfCount}; Path=/` } },
        );
      }
      if (call.url.endsWith("/login")) {
        loginCount += 1;
        return jsonResponse(
          { success: true, msg: "", obj: null },
          { headers: { "set-cookie": `3x-ui=sess-${loginCount}; Path=/` } },
        );
      }
      if (call.url.endsWith("/panel/api/inbounds/list")) {
        getCalls += 1;
        if (getCalls === 2) {
          return jsonResponse({ success: false, msg: "expired" }, { status: 401 });
        }
        return jsonResponse({ success: true, msg: "", obj: [{ id: getCalls }] });
      }
      if (call.url.endsWith("/panel/api/inbounds/del/1")) {
        postCalls += 1;
        if (postCalls === 1) {
          return new Response("csrf invalid", { status: 403 });
        }
        return jsonResponse({ success: true, msg: "ok", obj: null });
      }
      return jsonResponse({ success: false }, { status: 404 });
    });

    const client = new XuiClient({
      baseUrl: "https://panel.test:2053",
      username: "admin",
      password: "secret",
      fetch: fetchMock,
    });

    expect(await client.inbounds.list()).toEqual([{ id: 1 }]);
    expect(await client.inbounds.list()).toEqual([{ id: 3 }]);
    expect(loginCount).toBe(2);

    await client.inbounds.delete(1);
    expect(postCalls).toBe(2);
    const lastDelete = calls.filter((c) => c.url.endsWith("/del/1")).at(-1);
    expect(lastDelete?.headers.get("x-csrf-token")).toBe(`csrf-${csrfCount}`);
  });

  it("throws XuiApiError when HTTP 200 envelope has success: false", async () => {
    const { fetchMock } = createMockFetch(() =>
      jsonResponse({ success: false, msg: "inbound not found", obj: null }),
    );
    const client = new XuiClient({
      baseUrl: "https://panel.test:2053",
      token: "tok",
      fetch: fetchMock,
    });

    await expect(client.inbounds.get(999)).rejects.toThrow(XuiApiError);
    await expect(client.inbounds.get(999)).rejects.toMatchObject({
      status: 200,
      apiMessage: "inbound not found",
    });
  });

  it("passes AbortSignal respecting timeoutMs and caller signal", async () => {
    const { fetchMock, calls } = createMockFetch(() =>
      jsonResponse({ success: true, msg: "", obj: [] }),
    );
    const controller = new AbortController();
    const client = new XuiClient({
      baseUrl: "https://panel.test:2053",
      token: "tok",
      timeoutMs: 2500,
      fetch: fetchMock,
    });

    await client.request({ path: "/panel/api/inbounds/list", signal: controller.signal });
    expect(calls[0]?.signal).toBeInstanceOf(AbortSignal);
    expect(calls[0]?.signal?.aborted).toBe(false);

    controller.abort(new Error("cancelled"));
    expect(calls[0]?.signal?.aborted).toBe(true);
  });

  it("throws XuiAuthError when no auth is configured for panel API request", async () => {
    const { fetchMock } = createMockFetch(() => jsonResponse({ success: true, msg: "", obj: [] }));
    const client = new XuiClient({
      baseUrl: "https://panel.test:2053",
      fetch: fetchMock,
    });

    await expect(client.inbounds.list()).rejects.toBeInstanceOf(XuiAuthError);
  });

  it("enforces NoAuthStrategy for auto requests while allowing auth: 'none'", async () => {
    const { fetchMock, calls } = createMockFetch(() =>
      jsonResponse({ success: true, msg: "", obj: ["ok"] }),
    );
    const transport = new FetchTransport({
      baseUrl: "https://panel.test",
      auth: new NoAuthStrategy(),
      fetch: fetchMock,
    });

    await expect(transport.request({ path: "/panel/api/inbounds/list" })).rejects.toBeInstanceOf(
      XuiAuthError,
    );
    await expect(
      transport.request({ path: "/sponsors", auth: "none" }),
    ).resolves.toEqual(["ok"]);
    expect(calls).toHaveLength(1);
    expect(calls[0]?.url).toBe("https://panel.test/sponsors");
  });

  it("runs middleware in Chain of Responsibility order with header injection and response inspection", async () => {
    const trace: string[] = [];
    const { fetchMock, calls } = createMockFetch(() =>
      jsonResponse({ success: true, msg: "", obj: { ok: true } }, { headers: { "x-server": "3x" } }),
    );

    const mw1: TransportMiddleware = async (options, next) => {
      trace.push("mw1:before");
      const res = await next({
        ...options,
        headers: { ...options.headers, "x-mw-1": "one" },
      });
      trace.push(`mw1:after:${res.headers.get("x-server")}`);
      return res;
    };

    const mw2: TransportMiddleware = async (options, next) => {
      trace.push("mw2:before");
      const res = await next({
        ...options,
        headers: { ...options.headers, "x-mw-2": "two" },
      });
      trace.push(`mw2:after:${res.status}`);
      return res;
    };

    const client = new XuiClient({
      baseUrl: "https://panel.test",
      token: "tok",
      fetch: fetchMock,
      middleware: [mw1, mw2],
    });

    await client.get("/panel/api/inbounds/list");

    expect(trace).toEqual(["mw1:before", "mw2:before", "mw2:after:200", "mw1:after:3x"]);
    expect(calls[0]?.headers.get("x-mw-1")).toBe("one");
    expect(calls[0]?.headers.get("x-mw-2")).toBe("two");
  });
});
