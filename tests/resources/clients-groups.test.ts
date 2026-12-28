import { describe, expect, it, vi } from "vitest";
import { XuiClient } from "../../src";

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

describe("ClientsResource & GroupsResource", () => {
  it("passes emails with dots and special characters via query params", async () => {
    const email = "alice.smith+test@example.com";
    const { client, calls } = mockClient();

    await client.clients.get(email);
    await client.clients.update(email, { enable: false }, { inboundIds: [1, 2] });
    await client.clients.delete(email, { keepTraffic: true });

    const getUrl = new URL(calls[0]!.url);
    expect(getUrl.pathname).toBe("/panel/api/clients/get");
    expect(getUrl.searchParams.get("email")).toBe(email);

    const updateUrl = new URL(calls[1]!.url);
    expect(updateUrl.pathname).toBe("/panel/api/clients/update");
    expect(updateUrl.searchParams.get("email")).toBe(email);
    expect(updateUrl.searchParams.get("inboundIds")).toBe("1,2");

    const delUrl = new URL(calls[2]!.url);
    expect(delUrl.pathname).toBe("/panel/api/clients/del");
    expect(delUrl.searchParams.get("email")).toBe(email);
    expect(delUrl.searchParams.get("keepTraffic")).toBe("1");
  });

  it("handles add, listPaged, attach/detach, traffic, hwids, wireguardDevices, and bulk ops", async () => {
    const { client, calls } = mockClient();

    await client.clients.add({ client: { email: "bob", enable: true }, inboundIds: [1] });
    await client.clients.listPaged({ page: 2, pageSize: 25, sort: "traffic", order: "descend" });
    await client.clients.attach("bob", [3]);
    await client.clients.detach("bob", [1]);
    await client.clients.updateTraffic("bob", { upload: 10, download: 20 });
    await client.clients.getHwids("bob");
    await client.clients.setHwidBlocked("bob", 9, true);
    await client.clients.deleteHwid("bob", 9);
    await client.clients.clearHwids("bob");
    await client.clients.wireguardDevices.list("bob");
    await client.clients.wireguardDevices.add("bob", "laptop");
    await client.clients.wireguardDevices.setLimit("bob", 3);
    await client.clients.wireguardDevices.update("bob", "dev-1", { enable: false });
    await client.clients.wireguardDevices.delete("bob", "dev-1");
    await client.clients.bulkCreate([{ client: { email: "c1" }, inboundIds: [1], subIdPrefix: "vip" }]);
    await client.clients.bulkAdjust({ emails: ["c1"], addDays: 7 });
    await client.clients.bulkEnable(["c1"]);
    await client.clients.bulkDisable(["c1"]);
    await client.clients.bulkDelete({ emails: ["c1"], keepTraffic: true });

    expect(calls[1]?.url).toBe(
      "https://panel.test/panel/api/clients/list/paged?page=2&pageSize=25&sort=traffic&order=descend",
    );
    expect(JSON.parse(String(calls[4]?.body))).toEqual({ upload: 10, download: 20 });
    expect(calls[6]?.url).toBe("https://panel.test/panel/api/clients/hwids/bob/9/block");
    expect(JSON.parse(String(calls[6]?.body))).toEqual({ blocked: true });
    expect(calls[7]?.method).toBe("DELETE");
    expect(calls[8]?.method).toBe("DELETE");
    expect(calls[9]?.url).toBe("https://panel.test/panel/api/clients/wireguardDevices?email=bob");
    expect(calls[11]?.method).toBe("PUT");
    expect(calls[12]?.method).toBe("PATCH");
    expect(calls[13]?.method).toBe("DELETE");
    expect(calls[14]?.url).toBe("https://panel.test/panel/api/clients/bulkCreate");
    expect(calls[16]?.url).toBe("https://panel.test/panel/api/clients/bulkEnable");
    expect(calls[17]?.url).toBe("https://panel.test/panel/api/clients/bulkDisable");
    expect(calls[18]?.url).toBe("https://panel.test/panel/api/clients/bulkDel");
  });

  it("handles groups CRUD, hosts, bulk membership, and text/plain export", async () => {
    const { client, calls } = mockClient((url) => {
      if (url.includes("/subLinks/export")) {
        return new Response("bob\thttps://sub.test/sub/abc\n", {
          headers: { "content-type": "text/plain; charset=utf-8" },
        });
      }
      return ok([]);
    });

    await client.groups.list();
    await client.groups.create({ name: "vip", hostGroupIds: ["h1"] });
    await client.groups.rename({ oldName: "vip", newName: "pro" });
    await client.groups.setHosts("pro", ["h2"]);
    await client.groups.bulkAdd({ group: "pro", emails: ["bob"] });
    await client.groups.bulkRemove({ group: "pro", emails: ["bob"] });
    const exported = await client.groups.exportSubLinks("pro");
    await client.groups.delete("pro");

    expect(exported).toBe("bob\thttps://sub.test/sub/abc\n");
    expect(calls[3]?.url).toBe("https://panel.test/panel/api/clients/groups/pro/hosts");
    expect(calls[6]?.url).toBe(
      "https://panel.test/panel/api/clients/groups/subLinks/export?group=pro",
    );
    expect(calls[7]?.url).toBe("https://panel.test/panel/api/clients/groups/delete");
  });
});
