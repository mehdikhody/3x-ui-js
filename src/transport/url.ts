import { XuiError } from "../core/errors";
import type { QueryParams } from "../core/types";

export function normalizeBaseUrl(raw: string): string {
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch (cause) {
    throw new XuiError(`Invalid baseUrl: ${raw}`, { cause });
  }
  return parsed.toString().replace(/\/+$/, "");
}

export function buildUrl(baseUrl: string, path: string, query?: QueryParams): string {
  const joined = `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
  if (!query) {
    return joined;
  }
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null) {
      continue;
    }
    if (Array.isArray(value)) {
      for (const item of value) {
        if (item !== undefined && item !== null) {
          params.append(key, String(item));
        }
      }
    } else {
      params.append(key, String(value));
    }
  }
  const qs = params.toString();
  return qs ? `${joined}?${qs}` : joined;
}

export function combineSignals(
  signal: AbortSignal | undefined,
  timeoutMs: number | undefined,
): AbortSignal | undefined {
  const signals: AbortSignal[] = [];
  if (signal) {
    signals.push(signal);
  }
  if (timeoutMs !== undefined && timeoutMs > 0) {
    signals.push(AbortSignal.timeout(timeoutMs));
  }
  if (signals.length === 0) {
    return undefined;
  }
  if (signals.length === 1) {
    return signals[0];
  }
  return AbortSignal.any(signals);
}
