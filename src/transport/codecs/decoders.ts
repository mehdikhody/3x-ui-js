import { XuiApiError, XuiAuthError, XuiError, XuiHttpError } from "../../core/errors";
import type {
  ApiEnvelope,
  BinaryDownload,
  HttpMethod,
  RequestOptions,
  ResponseKind,
} from "../../core/types";

export interface DecodeContext {
  response: Response;
  method: HttpMethod;
  path: string;
  url: string;
}

export type ResponseDecoder = (ctx: DecodeContext) => Promise<unknown>;

export function isEnvelope(value: unknown): value is ApiEnvelope<unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    "success" in value &&
    typeof (value as { success: unknown }).success === "boolean"
  );
}

export function tryParseJson(text: string): unknown {
  if (!text) {
    return undefined;
  }
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

export function parseContentDispositionFilename(header: string | null): string | null {
  if (!header) {
    return null;
  }
  const utf8Match = /filename\*\s*=\s*UTF-8''([^;\r\n]+)/i.exec(header);
  if (utf8Match?.[1]) {
    try {
      return decodeURIComponent(utf8Match[1].trim());
    } catch {
      return utf8Match[1].trim();
    }
  }
  const quotedMatch = /filename\s*=\s*"([^"]+)"/i.exec(header);
  if (quotedMatch?.[1]) {
    return quotedMatch[1];
  }
  const bareMatch = /filename\s*=\s*([^;\r\n]+)/i.exec(header);
  return bareMatch?.[1]?.trim() || null;
}

export const RESPONSE_DECODERS: Record<ResponseKind, ResponseDecoder> = {
  text: ({ response }) => response.text(),

  json: ({ response }) => response.json(),

  binary: async ({ response, method, path, url }) => {
    const contentType = response.headers.get("content-type") ?? "application/octet-stream";
    if (contentType.toLowerCase().includes("application/json")) {
      const parsed = tryParseJson(await response.text());
      if (isEnvelope(parsed) && !parsed.success) {
        throw new XuiApiError(parsed.msg || `${method} ${path} failed`, {
          status: response.status,
          method,
          url,
          apiMessage: parsed.msg,
          obj: parsed.obj,
        });
      }
      throw new XuiHttpError(`Expected binary response from ${path}, received JSON`, {
        status: response.status,
        statusText: response.statusText,
        method,
        url,
        body: parsed,
      });
    }
    const buffer = await response.arrayBuffer();
    const result: BinaryDownload = {
      data: new Uint8Array(buffer),
      filename: parseContentDispositionFilename(response.headers.get("content-disposition")),
      contentType,
    };
    return result;
  },

  void: async ({ response, method, path, url }) => {
    const text = await response.text();
    if (!text) {
      return undefined;
    }
    const parsed = tryParseJson(text);
    if (isEnvelope(parsed) && !parsed.success) {
      throw new XuiApiError(parsed.msg || `${method} ${path} failed`, {
        status: response.status,
        method,
        url,
        apiMessage: parsed.msg,
        obj: parsed.obj,
      });
    }
    return undefined;
  },

  envelope: async ({ response, method, path, url }) => {
    const text = await response.text();
    if (!text) {
      return undefined;
    }
    const parsed = tryParseJson(text);
    if (parsed === undefined) {
      throw new XuiError(`Invalid JSON response from ${method} ${path}`);
    }
    if (isEnvelope(parsed)) {
      if (!parsed.success) {
        throw new XuiApiError(parsed.msg || `${method} ${path} failed`, {
          status: response.status,
          method,
          url,
          apiMessage: parsed.msg,
          obj: parsed.obj,
        });
      }
      return parsed.obj;
    }
    return parsed;
  },
};

export async function decodeResponse<T>(
  response: Response,
  options: RequestOptions,
  method: HttpMethod,
  url: string,
): Promise<T> {
  const kind: ResponseKind = options.responseKind ?? "envelope";
  const result = await RESPONSE_DECODERS[kind]({
    response,
    method,
    path: options.path,
    url,
  });
  return result as T;
}

export async function createErrorFromResponse(
  response: Response,
  method: HttpMethod,
  path: string,
  url: string,
): Promise<XuiAuthError | XuiHttpError> {
  const text = await response.text();
  const parsed = tryParseJson(text);
  const apiMessage = isEnvelope(parsed) && parsed.msg ? parsed.msg : undefined;

  if (response.status === 401) {
    return new XuiAuthError(
      apiMessage ? `Unauthorized: ${apiMessage}` : `Unauthorized: HTTP ${response.status}`,
      { status: response.status },
    );
  }

  return new XuiHttpError(
    apiMessage
      ? `${method} ${path} failed with HTTP ${response.status}: ${apiMessage}`
      : `${method} ${path} failed with HTTP ${response.status}`,
    {
      status: response.status,
      statusText: response.statusText,
      method,
      url,
      apiMessage,
      body: parsed ?? (text || undefined),
    },
  );
}
