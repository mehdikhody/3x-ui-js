import { randomBytes } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { XuiAuthError, XuiClient, XuiError } from "../../dist/index.js";
import { PANEL_PASSWORD, PANEL_URL, PANEL_USERNAME } from "./env.js";

const xui = new XuiClient({
  baseUrl: PANEL_URL,
  username: PANEL_USERNAME,
  password: PANEL_PASSWORD,
});

beforeAll(async () => {
  await xui.auth.login();
});

describe("auth", () => {
  it("authenticates with session + CSRF and reads panel status", async () => {
    const status = await xui.server.status();
    expect(status.panelVersion).toBeTruthy();
    expect(status.panelGuid).toBeTruthy();
    expect(await xui.auth.isTwoFactorEnabled()).toBe(false);
  });

  it("creates an admin API token, authenticates a second client with Bearer auth, and deletes it", async () => {
    const created = await xui.apiTokens.create({
      name: `e2e_${Date.now().toString(36)}`,
      scope: "admin",
    });
    expect(created.id).toBeGreaterThan(0);
    expect(created.token).toBeTruthy();

    try {
      const tokenClient = new XuiClient({
        baseUrl: PANEL_URL,
        token: created.token!,
      });
      const [status, inbounds] = await Promise.all([
        tokenClient.server.status(),
        tokenClient.inbounds.list(),
      ]);
      expect(status.panelGuid).toBeTruthy();
      expect(Array.isArray(inbounds)).toBe(true);
    } finally {
      await xui.apiTokens.delete(created.id, "admin");
    }
  });

  it("rejects an invalid Bearer token with XuiAuthError (401)", async () => {
    const badClient = new XuiClient({
      baseUrl: PANEL_URL,
      token: "invalid-e2e-token",
    });
    await expect(badClient.inbounds.list()).rejects.toSatisfy(
      (err: unknown) => err instanceof XuiAuthError && err.status === 401,
    );
  });

  it("supports session login, authenticated request, and logout on a fresh client", async () => {
    const sessionClient = new XuiClient({
      baseUrl: PANEL_URL,
      username: PANEL_USERNAME,
      password: PANEL_PASSWORD,
    });
    await sessionClient.auth.login();
    const status = await sessionClient.server.status();
    expect(status.panelVersion).toBeTruthy();
    await expect(sessionClient.auth.logout()).resolves.toBeUndefined();
  });
});

describe("read endpoints", () => {
  it("reads core resources in parallel", async () => {
    const [
      status,
      uuid,
      x25519,
      openapi,
      settings,
      inbounds,
      clients,
      groups,
      hosts,
      nodes,
      apiTokens,
      subBalancers,
      realityWatch,
      xray,
    ] = await Promise.all([
      xui.server.status(),
      xui.server.getNewUuid(),
      xui.server.getNewX25519Cert(),
      xui.server.openapi(),
      xui.settings.all(),
      xui.inbounds.list(),
      xui.clients.list(),
      xui.groups.list(),
      xui.hosts.list(),
      xui.nodes.list(),
      xui.apiTokens.list(),
      xui.subBalancers.list(),
      xui.realityWatch.list(),
      xui.xray.get(),
    ]);

    for (const result of [
      status,
      uuid,
      x25519,
      openapi,
      settings,
      inbounds,
      clients,
      groups,
      hosts,
      nodes,
      apiTokens,
      subBalancers,
      realityWatch,
      xray,
    ]) {
      expect(result).toBeTruthy();
    }
    expect(uuid.uuid).toMatch(/^[0-9a-f-]{36}$/i);
    expect(x25519.privateKey).toBeTruthy();
    expect(x25519.publicKey).toBeTruthy();
  });

  it("downloads the SQLite database backup as binary", async () => {
    const db = await xui.server.getDb();
    expect(db.data.byteLength).toBeGreaterThan(100);
    const header = new TextDecoder().decode(db.data.subarray(0, 15));
    expect(header).toBe("SQLite format 3");
  });
});

describe("inbound, client, and group lifecycle", () => {
  const suffix = Date.now().toString(36);
  const port = 18000 + Math.floor(Math.random() * 10000);
  const email = `sdk.e2e.${suffix}@example.com`;
  const groupName = `e2e-group-${suffix}`;
  const subId = `e2e${randomBytes(6).toString("hex")}`;
  let inboundId: number | undefined;

  afterAll(async () => {
    await xui.clients.delete(email).catch(() => {});
    await xui.groups.delete(groupName).catch(() => {});
    if (inboundId !== undefined) {
      await xui.inbounds.delete(inboundId).catch(() => {});
    }
  });

  it("creates, updates, toggles, attaches clients and groups, resets traffic, and deletes cleanly", async () => {
    const baseSettings = { clients: [], decryption: "none" };
    const baseStreamSettings = { network: "tcp", security: "none" };

    const created = await xui.inbounds.add({
      remark: `e2e-vless-${suffix}`,
      enable: true,
      port,
      protocol: "vless",
      settings: baseSettings,
      streamSettings: baseStreamSettings,
    });
    inboundId = created.id;
    expect(created.id).toBeGreaterThan(0);

    const fetched = await xui.inbounds.get(created.id);
    expect(fetched.id).toBe(created.id);

    const list = await xui.inbounds.list();
    expect(list.some((i) => i.id === created.id)).toBe(true);

    const summary = await xui.inbounds.summary();
    expect(summary.some((s) => s.id === created.id)).toBe(true);

    const updatedRemark = `e2e-vless-updated-${suffix}`;
    const updated = await xui.inbounds.update(created.id, {
      remark: updatedRemark,
      enable: true,
      port,
      protocol: "vless",
      settings: baseSettings,
      streamSettings: baseStreamSettings,
    });
    expect(updated.remark).toBe(updatedRemark);

    await xui.inbounds.setEnable(created.id, false);
    await xui.inbounds.setEnable(created.id, true);

    const { uuid } = await xui.server.getNewUuid();
    await xui.clients.add({
      client: {
        email,
        id: uuid,
        enable: true,
        totalGB: 1024 ** 3,
        expiryTime: 0,
        subId,
        limitIp: 0,
        tgId: 0,
      },
      inboundIds: [created.id],
    });

    const detail = await xui.clients.get(email);
    expect(detail.client.email).toBe(email);
    expect(detail.client.subId).toBe(subId);
    expect(detail.inboundIds).toContain(created.id);

    const bySubId = await xui.clients.getBySubId(subId);
    expect(bySubId.some((d) => d.client.email === email)).toBe(true);

    const paged = await xui.clients.listPaged({ search: email, page: 1, pageSize: 10 });
    expect(paged.items.some((c) => c.email === email)).toBe(true);

    await xui.clients.update(email, {
      totalGB: 2 * 1024 ** 3,
      comment: "sdk e2e",
    });
    const afterUpdate = await xui.clients.get(email);
    expect(afterUpdate.client.totalGB).toBe(2 * 1024 ** 3);
    expect(afterUpdate.client.comment).toBe("sdk e2e");

    const traffic = await xui.clients.traffic(email);
    expect(traffic.email).toBe(email);

    await xui.clients.resetTraffic(email);

    await xui.groups.create({ name: groupName });
    await xui.groups.bulkAdd({ group: groupName, emails: [email] });
    const groupEmails = await xui.groups.emails(groupName);
    expect(groupEmails).toContain(email);

    const exported = await xui.groups.exportSubLinks(groupName);
    expect(typeof exported).toBe("string");

    await xui.groups.delete(groupName);

    await xui.clients.delete(email);
    await expect(xui.clients.get(email)).rejects.toBeInstanceOf(XuiError);

    await xui.inbounds.delete(created.id);
    inboundId = undefined;
    const afterDelete = await xui.inbounds.list();
    expect(afterDelete.some((i) => i.id === created.id)).toBe(false);
  });
});

describe("typed OpenAPI client & errors", () => {
  it("calls panel routes via client.api with generated metadata", async () => {
    const inbounds = await xui.api.get("/panel/api/inbounds/list");
    expect(Array.isArray(inbounds)).toBe(true);

    const logs = await xui.api.post("/panel/api/server/logs/{count}", {
      params: { path: { count: 5 } },
    });
    expect(logs).toBeDefined();
  });

  it("rejects missing inbound with XuiError", async () => {
    await expect(xui.inbounds.get(999999)).rejects.toBeInstanceOf(XuiError);
  });
});
