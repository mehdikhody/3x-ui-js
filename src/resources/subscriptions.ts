import type { HttpTransport } from "../core/ports";
import type { HwidSlotStatus } from "../types/clients";
import type {
  SubscriptionFetchOptions,
  SubscriptionResponse,
  SubscriptionUserInfo,
} from "../types/subscriptions";

export function parseSubscriptionUserInfo(header: string | null): SubscriptionUserInfo | null {
  if (!header) {
    return null;
  }
  const values: Record<string, number> = {};
  for (const part of header.split(";")) {
    const [rawKey, rawVal] = part.split("=");
    const key = rawKey?.trim().toLowerCase();
    const num = Number(rawVal?.trim());
    if (key && Number.isFinite(num)) {
      values[key] = num;
    }
  }
  if (
    values.upload === undefined &&
    values.download === undefined &&
    values.total === undefined &&
    values.expire === undefined
  ) {
    return null;
  }
  return {
    upload: values.upload ?? 0,
    download: values.download ?? 0,
    total: values.total ?? 0,
    expire: values.expire ?? 0,
  };
}

function normalizePathPrefix(prefix: string): string {
  const withLeading = prefix.startsWith("/") ? prefix : `/${prefix}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

export class SubscriptionsResource {
  constructor(private readonly transport: HttpTransport) {}

  async fetchStandard(
    subId: string,
    options?: SubscriptionFetchOptions,
  ): Promise<SubscriptionResponse<string>> {
    const prefix = normalizePathPrefix(options?.subPath ?? "/sub/");
    const res = await this.transport.requestRaw<string>({
      method: "GET",
      baseUrl: options?.baseUrl,
      path: `${prefix}${encodeURIComponent(subId)}`,
      query: options?.format ? { format: options.format } : undefined,
      headers: options?.headers,
      signal: options?.signal,
      timeoutMs: options?.timeoutMs,
      auth: "none",
      responseKind: "text",
    });
    return {
      content: res.data,
      userInfo: parseSubscriptionUserInfo(res.headers.get("subscription-userinfo")),
      headers: res.headers,
    };
  }

  async fetchJson<T = unknown>(
    subId: string,
    options?: SubscriptionFetchOptions,
  ): Promise<SubscriptionResponse<T>> {
    const prefix = normalizePathPrefix(options?.jsonPath ?? "/json/");
    const res = await this.transport.requestRaw<T>({
      method: "GET",
      baseUrl: options?.baseUrl,
      path: `${prefix}${encodeURIComponent(subId)}`,
      headers: options?.headers,
      signal: options?.signal,
      timeoutMs: options?.timeoutMs,
      auth: "none",
      responseKind: "json",
    });
    return {
      content: res.data,
      userInfo: parseSubscriptionUserInfo(res.headers.get("subscription-userinfo")),
      headers: res.headers,
    };
  }

  async fetchClash(
    subId: string,
    options?: SubscriptionFetchOptions,
  ): Promise<SubscriptionResponse<string>> {
    const prefix = normalizePathPrefix(options?.clashPath ?? "/clash/");
    const res = await this.transport.requestRaw<string>({
      method: "GET",
      baseUrl: options?.baseUrl,
      path: `${prefix}${encodeURIComponent(subId)}`,
      headers: options?.headers,
      signal: options?.signal,
      timeoutMs: options?.timeoutMs,
      auth: "none",
      responseKind: "text",
    });
    return {
      content: res.data,
      userInfo: parseSubscriptionUserInfo(res.headers.get("subscription-userinfo")),
      headers: res.headers,
    };
  }

  getHwidStatus(subId: string, options?: SubscriptionFetchOptions): Promise<HwidSlotStatus> {
    const prefix = normalizePathPrefix(options?.subPath ?? "/sub/");
    return this.transport.request<HwidSlotStatus>({
      method: "GET",
      baseUrl: options?.baseUrl,
      path: `${prefix}${encodeURIComponent(subId)}/hwid-status`,
      headers: options?.headers,
      signal: options?.signal,
      timeoutMs: options?.timeoutMs,
      auth: "none",
      responseKind: "json",
    });
  }
}
