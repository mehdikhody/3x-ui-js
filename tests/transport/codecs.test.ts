import { describe, expect, it } from "vitest";
import { XuiApiError, XuiError, XuiHttpError } from "../../src";
import {
  decodeResponse,
  parseContentDispositionFilename,
} from "../../src/transport/codecs/decoders";
import { encodeBody } from "../../src/transport/codecs/encoders";

describe("encodeBody codecs", () => {
  it("encodes json, form (with repeated arrays and nested objects), multipart, and raw bodies", () => {
    const jsonHeaders = new Headers();
    const jsonBody = encodeBody({ a: 1 }, "json", jsonHeaders);
    expect(jsonHeaders.get("content-type")).toBe("application/json");
    expect(jsonBody).toBe('{"a":1}');

    const formHeaders = new Headers();
    const formBody = encodeBody(
      { ids: [1, 2], meta: { k: "v" }, skip: undefined, nil: null, enabled: true },
      "form",
      formHeaders,
    );
    expect(formHeaders.get("content-type")).toBe(
      "application/x-www-form-urlencoded; charset=UTF-8",
    );
    expect(formBody).toBeInstanceOf(URLSearchParams);
    const params = formBody as URLSearchParams;
    expect(params.getAll("ids")).toEqual(["1", "2"]);
    expect(params.get("meta")).toBe('{"k":"v"}');
    expect(params.get("enabled")).toBe("true");
    expect(params.has("skip")).toBe(false);
    expect(params.has("nil")).toBe(false);

    const mpHeaders = new Headers();
    const fd = new FormData();
    fd.append("field", "value");
    expect(encodeBody(fd, undefined, mpHeaders)).toBe(fd);
    expect(mpHeaders.get("content-type")).toBeNull();

    const rawHeaders = new Headers();
    const raw = new Uint8Array([1, 2, 3]);
    expect(encodeBody(raw, "raw", rawHeaders)).toBe(raw);
    expect(rawHeaders.get("content-type")).toBeNull();
  });

  it("passes URLSearchParams directly for form encoding", () => {
    const headers = new Headers();
    const params = new URLSearchParams({ foo: "bar" });
    expect(encodeBody(params, "form", headers)).toBe(params);
    expect(headers.get("content-type")).toBe(
      "application/x-www-form-urlencoded; charset=UTF-8",
    );
  });
});

describe("decodeResponse codecs", () => {
  it("parses UTF-8, quoted, and bare Content-Disposition filenames", () => {
    expect(
      parseContentDispositionFilename("attachment; filename*=UTF-8''my%20backup.db"),
    ).toBe("my backup.db");
    expect(parseContentDispositionFilename('attachment; filename="backup.db"')).toBe(
      "backup.db",
    );
    expect(parseContentDispositionFilename("attachment; filename=raw.dump")).toBe("raw.dump");
    expect(parseContentDispositionFilename(null)).toBeNull();
  });

  it("decodes envelope, json, text, binary, and void responses", async () => {
    const envRes = new Response(JSON.stringify({ success: true, msg: "", obj: { id: 7 } }), {
      headers: { "content-type": "application/json" },
    });
    expect(
      await decodeResponse(envRes, { path: "/test", responseKind: "envelope" }, "GET", "https://t/test"),
    ).toEqual({ id: 7 });

    const jsonRes = new Response(JSON.stringify({ raw: true }), {
      headers: { "content-type": "application/json" },
    });
    expect(
      await decodeResponse(jsonRes, { path: "/test", responseKind: "json" }, "GET", "https://t/test"),
    ).toEqual({ raw: true });

    const textRes = new Response("hello", { headers: { "content-type": "text/plain" } });
    expect(
      await decodeResponse(textRes, { path: "/test", responseKind: "text" }, "GET", "https://t/test"),
    ).toBe("hello");

    const binRes = new Response(new Uint8Array([4, 5, 6]), {
      headers: {
        "content-type": "application/octet-stream",
        "content-disposition": 'attachment; filename="x.db"',
      },
    });
    const bin = await decodeResponse<{ data: Uint8Array; filename: string | null; contentType: string }>(
      binRes,
      { path: "/db", responseKind: "binary" },
      "GET",
      "https://t/db",
    );
    expect(Array.from(bin.data)).toEqual([4, 5, 6]);
    expect(bin.filename).toBe("x.db");

    const voidRes = new Response("", { status: 200 });
    expect(
      await decodeResponse(voidRes, { path: "/v", responseKind: "void" }, "POST", "https://t/v"),
    ).toBeUndefined();
  });

  it("throws typed errors on invalid envelope JSON, false envelope, and JSON returned for binary", async () => {
    await expect(
      decodeResponse(
        new Response("not-json"),
        { path: "/e", responseKind: "envelope" },
        "GET",
        "https://t/e",
      ),
    ).rejects.toBeInstanceOf(XuiError);

    await expect(
      decodeResponse(
        new Response(JSON.stringify({ success: false, msg: "boom", obj: null }), {
          headers: { "content-type": "application/json" },
        }),
        { path: "/v", responseKind: "void" },
        "POST",
        "https://t/v",
      ),
    ).rejects.toBeInstanceOf(XuiApiError);

    await expect(
      decodeResponse(
        new Response(JSON.stringify({ success: false, msg: "locked", obj: null }), {
          headers: { "content-type": "application/json" },
        }),
        { path: "/db", responseKind: "binary" },
        "GET",
        "https://t/db",
      ),
    ).rejects.toBeInstanceOf(XuiApiError);

    await expect(
      decodeResponse(
        new Response(JSON.stringify({ unexpected: true }), {
          headers: { "content-type": "application/json" },
        }),
        { path: "/db", responseKind: "binary" },
        "GET",
        "https://t/db",
      ),
    ).rejects.toBeInstanceOf(XuiHttpError);
  });
});
