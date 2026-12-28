import { describe, expect, it } from "vitest";
import { OpenApiResource, XuiError, resolvePathTemplate, type BinaryDownload } from "../../src";
import { FakeTransport } from "../fakes/fake-transport";

describe("OpenApiResource", () => {
  it("interpolates path parameters, preserves prefix slashes, and throws when missing", () => {
    expect(
      resolvePathTemplate("/panel/api/clients/{email}/attach", { email: "a+b@c.com" }),
    ).toBe("/panel/api/clients/a%2Bb%40c.com/attach");

    expect(
      resolvePathTemplate("/{subPath}{subid}", { subPath: "/custom/sub/", subid: "id/1" }),
    ).toBe("/custom/sub/id%2F1");

    expect(resolvePathTemplate("/{subPath}{subid}", { subPath: "/", subid: "abc" })).toBe("/abc");

    expect(() => resolvePathTemplate("/panel/api/inbounds/get/{id}", {})).toThrow(XuiError);
  });

  it("applies generated route metadata automatically for form, binary, public, and head routes", async () => {
    const fake = new FakeTransport((options) => ({
      status: 200,
      headers: new Headers({ "content-type": "application/json" }),
      data: options.path,
    }));
    const api = new OpenApiResource(fake);

    await api.post("/panel/api/server/logs/{count}", {
      params: { path: { count: 25 } },
      body: { level: "warning" },
    });
    await api.get<BinaryDownload>("/panel/api/server/getDb");
    await api.get("/sponsors");
    await api.delete("/panel/api/clients/hwids/{email}/{id}", {
      params: { path: { email: "alice@example.com", id: 5 } },
    });
    await api.head("/{subPath}{subid}", {
      baseUrl: "https://sub.test:2096",
      params: { path: { subPath: "/sub/", subid: "abc" } },
    });

    expect(fake.calls[0]).toMatchObject({
      method: "POST",
      path: "/panel/api/server/logs/25",
      body: { level: "warning" },
      bodyEncoding: "form",
    });
    expect(fake.calls[1]).toMatchObject({
      method: "GET",
      path: "/panel/api/server/getDb",
      responseKind: "binary",
    });
    expect(fake.calls[2]).toMatchObject({
      method: "GET",
      path: "/sponsors",
      auth: "none",
    });
    expect(fake.calls[3]).toMatchObject({
      method: "DELETE",
      path: "/panel/api/clients/hwids/alice%40example.com/5",
    });
    expect(fake.calls[4]).toMatchObject({
      method: "HEAD",
      baseUrl: "https://sub.test:2096",
      path: "/sub/abc",
      auth: "none",
      responseKind: "void",
    });
  });

  it("lets callers override generated bodyEncoding, responseKind, and auth metadata", async () => {
    const fake = new FakeTransport();
    const api = new OpenApiResource(fake);

    await api.post("/panel/api/server/logs/{count}", {
      params: { path: { count: 10 } },
      body: { level: "info" },
      bodyEncoding: "json",
      responseKind: "json",
      auth: "none",
    });

    expect(fake.calls[0]).toMatchObject({
      method: "POST",
      path: "/panel/api/server/logs/10",
      bodyEncoding: "json",
      responseKind: "json",
      auth: "none",
    });
  });

  it("throws XuiError when a required path param is omitted", async () => {
    const fake = new FakeTransport();
    const api = new OpenApiResource(fake);

    await expect(
      api.get("/panel/api/inbounds/get/{id}"),
    ).rejects.toThrow(XuiError);
  });
});
