import { describe, expect, it, vi } from "vitest";
import { InboundsResource, XuiClient } from "../../src";
import { FakeTransport } from "../fakes/fake-transport";

function mockClient(handler: (url: string, init?: RequestInit) => Response) {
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

describe("InboundsResource", () => {
  it("lists, summarizes, gets, and reads NDJSON peerExport", async () => {
    const { client, calls } = mockClient((url) => {
      if (url.endsWith("/peerExport")) {
        return new Response('{"id":"a"}\n{"id":"b"}\n', {
          headers: { "content-type": "application/x-ndjson" },
        });
      }
      return ok([{ id: 1 }]);
    });

    await client.inbounds.list();
    await client.inbounds.summary();
    await client.inbounds.get(1);
    const ndjson = await client.inbounds.peerExport(1);

    expect(ndjson).toBe('{"id":"a"}\n{"id":"b"}\n');
    expect(calls.map((c) => c.url)).toEqual([
      "https://panel.test/panel/api/inbounds/list",
      "https://panel.test/panel/api/inbounds/summary",
      "https://panel.test/panel/api/inbounds/get/1",
      "https://panel.test/panel/api/inbounds/1/peerExport",
    ]);
  });

  it("stringifies object settings on add and preserves string settings", async () => {
    const { client, calls } = mockClient(() => ok({ id: 5 }));

    await client.inbounds.add({
      port: 443,
      protocol: "vless",
      remark: "reality",
      nodeId: 0,
      settings: { clients: [], decryption: "none" },
      streamSettings: '{"network":"tcp"}',
      sniffing: { enabled: true },
    });

    const sent = JSON.parse(String(calls[0]?.body));
    expect(sent.settings).toBe('{"clients":[],"decryption":"none"}');
    expect(sent.streamSettings).toBe('{"network":"tcp"}');
    expect(sent.sniffing).toBe('{"enabled":true}');
    expect("nodeId" in sent).toBe(false);
  });

  it("supports update clearFallbacks, setEnable, bulkDelete, import, and setFallbacks", async () => {
    const { client, calls } = mockClient(() => ok({}));

    await client.inbounds.update(3, { remark: "updated" }, { clearFallbacks: true });
    await client.inbounds.setEnable(3, false);
    await client.inbounds.bulkDelete([1, 2, 3]);
    await client.inbounds.import({ port: 8443, protocol: "vmess" });
    await client.inbounds.setFallbacks(3, [{ dest: "8080", xver: 1 }]);

    expect(calls[0]?.url).toBe("https://panel.test/panel/api/inbounds/update/3?clearFallbacks=true");
    expect(JSON.parse(String(calls[1]?.body))).toEqual({ enable: false });
    expect(JSON.parse(String(calls[2]?.body))).toEqual({ ids: [1, 2, 3] });

    expect(calls[3]?.headers.get("content-type")).toContain("application/x-www-form-urlencoded");
    const form = new URLSearchParams(String(calls[3]?.body));
    expect(form.get("data")).toBe('{"port":8443,"protocol":"vmess"}');

    expect(calls[4]?.url).toBe("https://panel.test/panel/api/inbounds/3/fallbacks");
    expect(JSON.parse(String(calls[4]?.body))).toEqual({ fallbacks: [{ dest: "8080", xver: 1 }] });
  });

  it("works directly against FakeTransport without fetch mocking", async () => {
    const fake = new FakeTransport(() => ({
      status: 200,
      headers: new Headers(),
      data: [{ id: 42, remark: "fake" }],
    }));
    const inbounds = new InboundsResource(fake);

    const list = await inbounds.list();
    expect(list).toEqual([{ id: 42, remark: "fake" }]);
    expect(fake.calls).toEqual([{ path: "/panel/api/inbounds/list" }]);
  });
});
