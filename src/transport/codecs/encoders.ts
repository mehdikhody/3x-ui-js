import type { BodyEncoding } from "../../core/types";

export type BodyEncoder = (body: unknown, headers: Headers) => BodyInit;

export function appendFormValue(params: URLSearchParams, key: string, value: unknown): void {
  if (value === undefined || value === null) {
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      appendFormValue(params, key, item);
    }
    return;
  }
  if (typeof value === "object") {
    params.append(key, JSON.stringify(value));
    return;
  }
  params.append(key, String(value));
}

export const BODY_ENCODERS: Record<BodyEncoding, BodyEncoder> = {
  multipart: (body) => body as FormData,
  raw: (body) => body as BodyInit,
  form: (body, headers) => {
    if (body instanceof URLSearchParams) {
      if (!headers.has("Content-Type")) {
        headers.set("Content-Type", "application/x-www-form-urlencoded; charset=UTF-8");
      }
      return body;
    }
    const params = new URLSearchParams();
    if (typeof body === "object" && body !== null) {
      for (const [key, value] of Object.entries(body as Record<string, unknown>)) {
        appendFormValue(params, key, value);
      }
    }
    if (!headers.has("Content-Type")) {
      headers.set("Content-Type", "application/x-www-form-urlencoded; charset=UTF-8");
    }
    return params;
  },
  json: (body, headers) => {
    if (!headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }
    return JSON.stringify(body);
  },
};

export function encodeBody(
  body: unknown,
  encoding: BodyEncoding | undefined,
  headers: Headers,
): BodyInit | undefined {
  if (body === undefined) {
    return undefined;
  }
  const resolved: BodyEncoding = encoding ?? (body instanceof FormData ? "multipart" : "json");
  return BODY_ENCODERS[resolved](body, headers);
}
