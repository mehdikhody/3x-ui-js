export class XuiError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = "XuiError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export interface XuiHttpErrorInit {
  status: number;
  statusText: string;
  method: string;
  url: string;
  apiMessage?: string;
  body?: unknown;
  cause?: unknown;
}

export class XuiHttpError extends XuiError {
  readonly status: number;
  readonly statusText: string;
  readonly method: string;
  readonly url: string;
  readonly apiMessage?: string;
  readonly body?: unknown;

  constructor(message: string, init: XuiHttpErrorInit) {
    super(message, init.cause !== undefined ? { cause: init.cause } : undefined);
    this.name = "XuiHttpError";
    this.status = init.status;
    this.statusText = init.statusText;
    this.method = init.method;
    this.url = init.url;
    this.apiMessage = init.apiMessage;
    this.body = init.body;
  }
}

export interface XuiApiErrorInit {
  status: number;
  method: string;
  url: string;
  apiMessage: string;
  obj?: unknown;
}

export class XuiApiError extends XuiError {
  readonly status: number;
  readonly method: string;
  readonly url: string;
  readonly apiMessage: string;
  readonly obj?: unknown;

  constructor(message: string, init: XuiApiErrorInit) {
    super(message);
    this.name = "XuiApiError";
    this.status = init.status;
    this.method = init.method;
    this.url = init.url;
    this.apiMessage = init.apiMessage;
    this.obj = init.obj;
  }
}

export class XuiAuthError extends XuiError {
  readonly status?: number;

  constructor(message: string, options?: { status?: number; cause?: unknown }) {
    super(message, options?.cause !== undefined ? { cause: options.cause } : undefined);
    this.name = "XuiAuthError";
    this.status = options?.status;
  }
}
