export interface SubscriptionUserInfo {
  upload: number;
  download: number;
  total: number;
  expire: number;
}

export interface SubscriptionResponse<T = string> {
  content: T;
  userInfo: SubscriptionUserInfo | null;
  headers: Headers;
}

export interface SubscriptionFetchOptions {
  baseUrl?: string;
  subPath?: string;
  jsonPath?: string;
  clashPath?: string;
  format?: string;
  headers?: Record<string, string>;
  signal?: AbortSignal;
  timeoutMs?: number;
}
