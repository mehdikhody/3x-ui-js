import { XuiError } from "../core/errors";
import type { HttpTransport } from "../core/ports";
import type {
  BinaryDownload,
  BodyEncoding,
  HttpMethod,
  QueryParams,
  RawResponse,
  RequestAuthMode,
  ResponseKind,
} from "../core/types";
import type { paths } from "../generated/openapi";
import { OPENAPI_ROUTE_META } from "../generated/routes";

export type OpenApiMethod = "get" | "post" | "put" | "patch" | "delete" | "head";

export type PathsWithMethod<M extends OpenApiMethod> = {
  [P in keyof paths]: M extends keyof paths[P]
    ? Exclude<paths[P][M], undefined> extends never
      ? never
      : P
    : never;
}[keyof paths];

export type OperationOf<
  P extends keyof paths,
  M extends OpenApiMethod,
> = M extends keyof paths[P] ? Exclude<paths[P][M], undefined> : never;

type WidenEmptyRecord<T> = Record<string, never> extends T
  ? T extends Record<string, never>
    ? unknown
    : T
  : T;

export type PathParamsOf<Op> = Op extends { parameters: { path: infer P } }
  ? Exclude<P, undefined>
  : never;

export type QueryParamsOf<Op> = Op extends { parameters: { query?: infer Q } }
  ? Exclude<Q, undefined>
  : never;

type ExtractRequestBody<Content> = Content extends { "application/json": infer B }
  ? WidenEmptyRecord<B>
  : Content extends { "application/x-www-form-urlencoded": infer B }
    ? WidenEmptyRecord<B>
    : Content extends { "multipart/form-data": infer B }
      ? B | FormData
      : unknown;

export type RequestBodyOf<Op> = Op extends { requestBody?: { content: infer C } }
  ? ExtractRequestBody<C>
  : Op extends { requestBody: { content: infer C } }
    ? ExtractRequestBody<C>
    : undefined;

export type UnwrapEnvelopeObj<T> = T extends { success?: boolean; msg?: string; obj?: infer O }
  ? WidenEmptyRecord<Exclude<O, undefined>>
  : WidenEmptyRecord<T>;

export type OpenApiResponseOf<Op> = Op extends {
  responses: { 200: { content: { "application/json": infer J } } };
}
  ? UnwrapEnvelopeObj<J>
  : Op extends { responses: { 200: { content: { "text/plain": infer T } } } }
    ? T
    : Op extends { responses: { 200: { content: { "application/x-ndjson": infer N } } } }
      ? N
      : Op extends { responses: { 200: { content: { "application/octet-stream": unknown } } } }
        ? BinaryDownload
        : unknown;

export interface OpenApiRequestOptions<Op = unknown> {
  params?: {
    path?: [PathParamsOf<Op>] extends [never]
      ? Record<string, string | number | boolean>
      : PathParamsOf<Op>;
    query?: [QueryParamsOf<Op>] extends [never]
      ? QueryParams
      : QueryParamsOf<Op> | QueryParams;
  };
  body?: [RequestBodyOf<Op>] extends [undefined] ? unknown : RequestBodyOf<Op>;
  baseUrl?: string;
  bodyEncoding?: BodyEncoding;
  responseKind?: ResponseKind;
  auth?: RequestAuthMode;
  headers?: Record<string, string>;
  signal?: AbortSignal;
  timeoutMs?: number;
}

const PATH_PREFIX_PARAMS = new Set(["subPath", "jsonPath", "clashPath"]);

function normalizePrefixSegment(raw: string): string {
  const trimmed = raw.replace(/^\/+/, "").replace(/\/+$/, "");
  return trimmed ? `${trimmed}/` : "";
}

export function resolvePathTemplate(
  template: string,
  pathParams?: Record<string, unknown>,
): string {
  return template.replace(/\{([^}]+)\}/g, (_match, rawName: string) => {
    const value = pathParams?.[rawName];
    if (value === undefined || value === null) {
      throw new XuiError(`Missing required path parameter "${rawName}" for route "${template}"`);
    }
    const str = String(value);
    if (PATH_PREFIX_PARAMS.has(rawName)) {
      return normalizePrefixSegment(str);
    }
    return encodeURIComponent(str);
  });
}

export class OpenApiResource {
  constructor(private readonly transport: HttpTransport) {}

  requestRaw<
    M extends OpenApiMethod,
    P extends PathsWithMethod<M>,
    T = OpenApiResponseOf<OperationOf<P, M>>,
  >(
    method: M,
    template: P,
    options?: OpenApiRequestOptions<OperationOf<P, M>>,
  ): Promise<RawResponse<T>> {
    const upperMethod = method.toUpperCase() as HttpMethod;
    const meta = OPENAPI_ROUTE_META[`${upperMethod} ${String(template)}`];
    const resolvedPath = resolvePathTemplate(
      String(template),
      options?.params?.path as Record<string, unknown> | undefined,
    );

    return this.transport.requestRaw<T>({
      method: upperMethod,
      path: resolvedPath,
      baseUrl: options?.baseUrl,
      query: options?.params?.query as QueryParams | undefined,
      body: options?.body,
      bodyEncoding: options?.bodyEncoding ?? meta?.bodyEncoding,
      responseKind: options?.responseKind ?? meta?.responseKind,
      auth: options?.auth ?? meta?.auth,
      headers: options?.headers,
      signal: options?.signal,
      timeoutMs: options?.timeoutMs,
    });
  }

  async request<
    M extends OpenApiMethod,
    P extends PathsWithMethod<M>,
    T = OpenApiResponseOf<OperationOf<P, M>>,
  >(
    method: M,
    template: P,
    options?: OpenApiRequestOptions<OperationOf<P, M>>,
  ): Promise<T> {
    const raw = await this.requestRaw<M, P, T>(method, template, options);
    return raw.data;
  }

  get<P extends PathsWithMethod<"get">>(
    path: P,
    options?: OpenApiRequestOptions<OperationOf<P, "get">>,
  ): Promise<OpenApiResponseOf<OperationOf<P, "get">>>;
  get<T, P extends PathsWithMethod<"get"> = PathsWithMethod<"get">>(
    path: P,
    options?: OpenApiRequestOptions<OperationOf<P, "get">>,
  ): Promise<T>;
  get<P extends PathsWithMethod<"get">, T = OpenApiResponseOf<OperationOf<P, "get">>>(
    path: P,
    options?: OpenApiRequestOptions<OperationOf<P, "get">>,
  ): Promise<T> {
    return this.request<"get", P, T>("get", path, options);
  }

  post<P extends PathsWithMethod<"post">>(
    path: P,
    options?: OpenApiRequestOptions<OperationOf<P, "post">>,
  ): Promise<OpenApiResponseOf<OperationOf<P, "post">>>;
  post<T, P extends PathsWithMethod<"post"> = PathsWithMethod<"post">>(
    path: P,
    options?: OpenApiRequestOptions<OperationOf<P, "post">>,
  ): Promise<T>;
  post<P extends PathsWithMethod<"post">, T = OpenApiResponseOf<OperationOf<P, "post">>>(
    path: P,
    options?: OpenApiRequestOptions<OperationOf<P, "post">>,
  ): Promise<T> {
    return this.request<"post", P, T>("post", path, options);
  }

  put<P extends PathsWithMethod<"put">>(
    path: P,
    options?: OpenApiRequestOptions<OperationOf<P, "put">>,
  ): Promise<OpenApiResponseOf<OperationOf<P, "put">>>;
  put<T, P extends PathsWithMethod<"put"> = PathsWithMethod<"put">>(
    path: P,
    options?: OpenApiRequestOptions<OperationOf<P, "put">>,
  ): Promise<T>;
  put<P extends PathsWithMethod<"put">, T = OpenApiResponseOf<OperationOf<P, "put">>>(
    path: P,
    options?: OpenApiRequestOptions<OperationOf<P, "put">>,
  ): Promise<T> {
    return this.request<"put", P, T>("put", path, options);
  }

  patch<P extends PathsWithMethod<"patch">>(
    path: P,
    options?: OpenApiRequestOptions<OperationOf<P, "patch">>,
  ): Promise<OpenApiResponseOf<OperationOf<P, "patch">>>;
  patch<T, P extends PathsWithMethod<"patch"> = PathsWithMethod<"patch">>(
    path: P,
    options?: OpenApiRequestOptions<OperationOf<P, "patch">>,
  ): Promise<T>;
  patch<P extends PathsWithMethod<"patch">, T = OpenApiResponseOf<OperationOf<P, "patch">>>(
    path: P,
    options?: OpenApiRequestOptions<OperationOf<P, "patch">>,
  ): Promise<T> {
    return this.request<"patch", P, T>("patch", path, options);
  }

  delete<P extends PathsWithMethod<"delete">>(
    path: P,
    options?: OpenApiRequestOptions<OperationOf<P, "delete">>,
  ): Promise<OpenApiResponseOf<OperationOf<P, "delete">>>;
  delete<T, P extends PathsWithMethod<"delete"> = PathsWithMethod<"delete">>(
    path: P,
    options?: OpenApiRequestOptions<OperationOf<P, "delete">>,
  ): Promise<T>;
  delete<P extends PathsWithMethod<"delete">, T = OpenApiResponseOf<OperationOf<P, "delete">>>(
    path: P,
    options?: OpenApiRequestOptions<OperationOf<P, "delete">>,
  ): Promise<T> {
    return this.request<"delete", P, T>("delete", path, options);
  }

  head<P extends PathsWithMethod<"head">>(
    path: P,
    options?: OpenApiRequestOptions<OperationOf<P, "head">>,
  ): Promise<RawResponse<void>> {
    return this.requestRaw<"head", P, void>("head", path, {
      ...options,
      responseKind: options?.responseKind ?? "void",
    });
  }
}
