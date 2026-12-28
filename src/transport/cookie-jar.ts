export function extractSetCookies(headers: Headers): string[] {
  const withGetSetCookie = headers as Headers & { getSetCookie?: () => string[] };
  if (typeof withGetSetCookie.getSetCookie === "function") {
    return withGetSetCookie.getSetCookie();
  }
  const raw = headers.get("set-cookie");
  if (!raw) {
    return [];
  }
  return raw.split(/,(?=\s*[^;=,\s]+=)/);
}

export class CookieJar {
  private readonly cookies = new Map<string, string>();

  get size(): number {
    return this.cookies.size;
  }

  get(name: string): string | undefined {
    return this.cookies.get(name);
  }

  applySetCookies(headers: Headers): void {
    for (const entry of extractSetCookies(headers)) {
      const parts = entry.split(";");
      const pair = parts[0]?.trim();
      if (!pair) {
        continue;
      }
      const eq = pair.indexOf("=");
      if (eq <= 0) {
        continue;
      }
      const name = pair.slice(0, eq).trim();
      const value = pair.slice(eq + 1).trim();
      const maxAgePart = parts.slice(1).find((p) => /^\s*max-age\s*=/i.test(p));
      const maxAgeRaw = maxAgePart?.split("=")[1]?.trim();
      const maxAge = maxAgeRaw !== undefined ? Number(maxAgeRaw) : undefined;
      if (!value || (maxAge !== undefined && Number.isFinite(maxAge) && maxAge <= 0)) {
        this.cookies.delete(name);
      } else {
        this.cookies.set(name, value);
      }
    }
  }

  toHeader(): string | undefined {
    if (this.cookies.size === 0) {
      return undefined;
    }
    return Array.from(this.cookies.entries())
      .map(([name, value]) => `${name}=${value}`)
      .join("; ");
  }

  clear(): void {
    this.cookies.clear();
  }
}
