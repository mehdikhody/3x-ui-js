import { describe, expect, it, vi } from "vitest";
import {
  AuthResource,
  XuiApiError,
  XuiAuthError,
  XuiClient,
  parseSubscriptionUserInfo,
} from "../../src";
import { FakeSessionController, FakeTransport } from "../fakes/fake-transport";

function mockClient(handler: (url: string, init?: RequestInit) => Response = () => ok({})) {
  const calls: Array<{ url: string; method: string; headers: Headers; body: unknown }> = [];
  const fetchMock = vi.fn<typeof globalThis.fetch>(async (input, init) => {
    const url = String(input);
    calls.push({
      url,
      method: init?.method ?? "GET",
      headers: new Headers(init?.headers),
      body: init?.body,
    });
    return handler(url, init);
  });
  const client = new XuiClient({
    baseUrl: "https://panel.test",
    token: "t",
    fetch: fetchMock,
  });
  return { client, calls };
}

const ok = (obj: unknown) =>
  new Response(JSON.stringify({ success: true, msg: "", obj }), {
    headers: { "content-type": "application/json" },
  });

describe("Auth, Server, Hosts, Nodes, Settings, API Tokens, Xray, SubBalancers, RealityWatch, Backup, Subscriptions", () => {
  it("delegates AuthResource session ops via FakeSessionController and handles missing session controller", async () => {
    const transport = new FakeTransport(() => ({
      status: 200,
      headers: new Headers(),
      data: "fallback-csrf",
    }));
    const session = new FakeSessionController();
    const authWithSession = new AuthResource(transport, session);

    await authWithSession.login({ username: "u", password: "p" });
    expect(await authWithSession.getCsrfToken()).toBe("fake-csrf");
    await authWithSession.logout();

    expect(session.loginCalls).toEqual([{ username: "u", password: "p" }]);
    expect(session.csrfCalls).toBe(1);
    expect(session.clearCalls).toBe(1);
    expect(transport.calls[0]).toEqual({
      method: "POST",
      path: "/logout",
      auth: "csrf",
      responseKind: "void",
    });

    const authWithoutSession = new AuthResource(transport);
    await expect(authWithoutSession.login()).rejects.toBeInstanceOf(XuiAuthError);
    expect(await authWithoutSession.getCsrfToken()).toBe("fallback-csrf");
  });

  it("handles Server status, form logs, raw openapi, binary getDb, JSON error on getDb, and FormData importDb", async () => {
    let failDb = false;
    const { client, calls } = mockClient((url) => {
      if (url.endsWith("/openapi.json")) {
        return new Response(JSON.stringify({ openapi: "3.0.3", paths: {} }), {
          headers: { "content-type": "application/json" },
        });
      }
      if (url.endsWith("/getDb")) {
        if (failDb) {
          return new Response(JSON.stringify({ success: false, msg: "db locked", obj: null }), {
            headers: { "content-type": "application/json" },
          });
        }
        return new Response(new Uint8Array([1, 2, 3, 4]), {
          headers: {
            "content-type": "application/octet-stream",
            "content-disposition": 'attachment; filename="backup.db"',
          },
        });
      }
      return ok({ ok: true });
    });

    await client.server.status();
    await client.server.logs(50, { level: "warning", syslog: true });
    const spec = await client.server.openapi();
    expect(spec.openapi).toBe("3.0.3");

    const db = await client.server.getDb();
    expect(db.filename).toBe("backup.db");
    expect(Array.from(db.data)).toEqual([1, 2, 3, 4]);

    failDb = true;
    await expect(client.server.getDb()).rejects.toBeInstanceOf(XuiApiError);

    await client.server.importDb(new Uint8Array([9, 8]), {
      filename: "restore.db",
      keepHostSettings: false,
    });

    const logBody = new URLSearchParams(String(calls[1]?.body));
    expect(logBody.get("level")).toBe("warning");
    expect(logBody.get("syslog")).toBe("true");

    const importBody = calls[5]?.body;
    expect(importBody).toBeInstanceOf(FormData);
    expect((importBody as FormData).get("keepHostSettings")).toBe("false");
    expect((importBody as FormData).get("db")).toBeInstanceOf(Blob);
    expect(calls[5]?.headers.get("content-type")).toBeNull();
  });

  it("handles Hosts, Nodes (+ mtls), Settings, and ApiTokens", async () => {
    const { client, calls } = mockClient();

    await client.hosts.list();
    await client.hosts.reorder(["g2", "g1"]);
    await client.nodes.overview();
    await client.nodes.mtls.generateCa();
    await client.nodes.mtls.getTrustCa();
    await client.settings.all();
    await client.apiTokens.create({ name: "bot", scope: "monitor" });
    await client.apiTokens.setEnabled(4, false, "monitor");
    await client.apiTokens.delete(4, "monitor");

    expect(calls[1]?.url).toBe("https://panel.test/panel/api/hosts/reorder");
    expect(calls[3]?.url).toBe("https://panel.test/panel/api/nodes/mtls/ca");
    expect(calls[4]?.url).toBe("https://panel.test/panel/api/nodes/mtls/trustCA");
    expect(calls[5]?.method).toBe("POST");
    expect(JSON.parse(String(calls[7]?.body))).toEqual({
      enabled: false,
      expectedScope: "monitor",
    });
    expect(JSON.parse(String(calls[8]?.body))).toEqual({ expectedScope: "monitor" });
  });

  it("handles Xray form/JSON endpoints, geodata, and outboundSubs", async () => {
    const { client, calls } = mockClient();

    await client.xray.update({ log: { loglevel: "warning" } }, "https://example.com");
    await client.xray.setMasterRouting("guid-1", [{ type: "field" }]);
    await client.xray.geodata.validate(["geoip:private", "geosite:cn"], "domain");
    await client.xray.outboundSubs.create({ url: "https://sub.test/list", enabled: true });
    await client.xray.outboundSubs.delete(2);

    const updateForm = new URLSearchParams(String(calls[0]?.body));
    expect(updateForm.get("xraySetting")).toBe('{"log":{"loglevel":"warning"}}');
    expect(updateForm.get("outboundTestUrl")).toBe("https://example.com");

    expect(calls[1]?.headers.get("content-type")).toBe("application/json");
    expect(JSON.parse(String(calls[1]?.body))).toEqual({
      masterGuid: "guid-1",
      rules: [{ type: "field" }],
    });

    const geoForm = new URLSearchParams(String(calls[2]?.body));
    expect(geoForm.get("tokens")).toBe("geoip:private\ngeosite:cn");
    expect(geoForm.get("kind")).toBe("domain");
    expect(calls[4]?.method).toBe("DELETE");
  });

  it("serializes repeated inboundIds and JSON fields for SubBalancers", async () => {
    const { client, calls } = mockClient();

    await client.subBalancers.create({
      remark: "EU",
      strategy: "leastPing",
      inboundIds: [1, 3, 5],
      memberWeights: { "1": 2 },
      observatory: { probeInterval: "10s" },
      enabled: true,
    });

    const form = new URLSearchParams(String(calls[0]?.body));
    expect(form.getAll("inboundIds")).toEqual(["1", "3", "5"]);
    expect(form.get("memberWeights")).toBe('{"1":2}');
    expect(form.get("observatory")).toBe('{"probeInterval":"10s"}');
    expect(form.get("enabled")).toBe("true");
  });

  it("handles RealityWatch and empty 200 Backup response", async () => {
    const { client, calls } = mockClient((url) => {
      if (url.endsWith("/backuptotgbot")) {
        return new Response("", { status: 200 });
      }
      return ok([]);
    });

    await client.realityWatch.list();
    await client.realityWatch.save(1, { auto: true, spares: ["example.com:443"] });
    await client.realityWatch.switchTarget(1, "example.com:443");
    await client.realityWatch.test("example.com:443");
    await expect(client.backup.sendToTelegram()).resolves.toBeUndefined();

    expect(calls[1]?.url).toBe("https://panel.test/panel/api/realityWatch/save/1");
    expect(calls[2]?.url).toBe("https://panel.test/panel/api/realityWatch/switch/1");
    expect(calls[4]?.url).toBe("https://panel.test/panel/api/backuptotgbot");
  });

  it("fetches public Subscriptions on alternate baseUrl and parses userinfo header", async () => {
    const { client, calls } = mockClient((url) => {
      if (url.endsWith("/hwid-status")) {
        return new Response(
          JSON.stringify({ active: true, full: false, limit: 3, registered: 1, remaining: 2 }),
          { headers: { "content-type": "application/json" } },
        );
      }
      if (url.includes("/json/")) {
        return new Response(JSON.stringify([{ remarks: "node1" }]), {
          headers: {
            "content-type": "application/json",
            "subscription-userinfo": "upload=100; download=250; total=1000; expire=1700000000",
          },
        });
      }
      return new Response("vless://abc", {
        headers: {
          "content-type": "text/plain",
          "subscription-userinfo": "upload=10; download=20; total=50; expire=0",
        },
      });
    });

    const std = await client.subscriptions.fetchStandard("sub-1", {
      baseUrl: "https://sub.test:2096",
      subPath: "/custom",
    });
    const js = await client.subscriptions.fetchJson("sub-1", {
      baseUrl: "https://sub.test:2096",
    });
    const hwid = await client.subscriptions.getHwidStatus("sub-1", {
      baseUrl: "https://sub.test:2096",
    });

    expect(std.content).toBe("vless://abc");
    expect(std.userInfo).toEqual({ upload: 10, download: 20, total: 50, expire: 0 });
    expect(js.content).toEqual([{ remarks: "node1" }]);
    expect(js.userInfo?.total).toBe(1000);
    expect(hwid.remaining).toBe(2);
    expect(calls[0]?.url).toBe("https://sub.test:2096/custom/sub-1");
    expect(calls[0]?.headers.get("authorization")).toBeNull();
    expect(parseSubscriptionUserInfo(null)).toBeNull();
    expect(parseSubscriptionUserInfo("invalid")).toBeNull();
  });
});
