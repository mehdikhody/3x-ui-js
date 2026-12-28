import { describe, expect, it } from "vitest";
import { CookieJar } from "../../src";
import { extractSetCookies } from "../../src/transport/cookie-jar";

describe("CookieJar", () => {
  it("stores, updates, and serializes cookies from Set-Cookie headers", () => {
    const jar = new CookieJar();
    const h1 = new Headers();
    h1.append("set-cookie", "3x-ui=abc; Path=/; HttpOnly");
    h1.append("set-cookie", "lang=en; Path=/");

    jar.applySetCookies(h1);
    expect(jar.size).toBe(2);
    expect(jar.get("3x-ui")).toBe("abc");
    expect(jar.toHeader()).toBe("3x-ui=abc; lang=en");

    const h2 = new Headers();
    h2.append("set-cookie", "3x-ui=xyz; Path=/");
    jar.applySetCookies(h2);
    expect(jar.get("3x-ui")).toBe("xyz");
    expect(jar.toHeader()).toBe("3x-ui=xyz; lang=en");
  });

  it("evicts cookies with Max-Age <= 0 or empty values and supports clear()", () => {
    const jar = new CookieJar();
    const initial = new Headers();
    initial.append("set-cookie", "a=1; Path=/");
    initial.append("set-cookie", "b=2; Path=/");
    initial.append("set-cookie", "c=3; Path=/");
    jar.applySetCookies(initial);

    const expire = new Headers();
    expire.append("set-cookie", "a=; Max-Age=-1; Path=/");
    expire.append("set-cookie", "b=2; Max-Age=0; Path=/");
    expire.append("set-cookie", "c=; Path=/");
    jar.applySetCookies(expire);

    expect(jar.size).toBe(0);
    expect(jar.toHeader()).toBeUndefined();

    jar.applySetCookies(initial);
    expect(jar.size).toBe(3);
    jar.clear();
    expect(jar.size).toBe(0);
  });

  it("falls back to splitting comma-joined set-cookie header when getSetCookie is absent", () => {
    const fakeHeaders = {
      get: (name: string) =>
        name.toLowerCase() === "set-cookie"
          ? "3x-ui=val1; Expires=Wed, 21 Oct 2026 07:28:00 GMT; Path=/, other=val2; Path=/"
          : null,
    } as Headers;

    expect(extractSetCookies(fakeHeaders)).toEqual([
      "3x-ui=val1; Expires=Wed, 21 Oct 2026 07:28:00 GMT; Path=/",
      " other=val2; Path=/",
    ]);
  });
});
