import type { HttpTransport } from "../core/ports";
import type { BinaryDownload } from "../types/common";
import type {
  AmneziaWGLogs,
  EchCertResponse,
  InboundClientIps,
  LogEntry,
  MLDSA65Response,
  MLKEM768Response,
  NetworkInterfacesResponse,
  NewUUIDResponse,
  PanelUpdateStatus,
  RealityScanResult,
  ServerLogsOptions,
  ServerStatus,
  VlessEncResponse,
  X25519CertResponse,
  XrayLogsOptions,
} from "../types/server";

export class ServerResource {
  private readonly prefix = "/panel/api/server";

  constructor(private readonly transport: HttpTransport) {}

  openapi(): Promise<Record<string, unknown>> {
    return this.transport.request<Record<string, unknown>>({
      path: "/panel/api/openapi.json",
      responseKind: "json",
    });
  }

  status(): Promise<ServerStatus> {
    return this.transport.request<ServerStatus>({ path: `${this.prefix}/status` });
  }

  fail2banStatus(): Promise<unknown> {
    return this.transport.request({ path: `${this.prefix}/fail2banStatus` });
  }

  networkInterfaces(): Promise<NetworkInterfacesResponse> {
    return this.transport.request<NetworkInterfacesResponse>({
      path: `${this.prefix}/networkInterfaces`,
    });
  }

  cpuHistory(bucket: number): Promise<unknown> {
    return this.transport.request({ path: `${this.prefix}/cpuHistory/${bucket}` });
  }

  history(metric: string, bucket: number): Promise<unknown> {
    return this.transport.request({
      path: `${this.prefix}/history/${encodeURIComponent(metric)}/${bucket}`,
    });
  }

  overviewHistory(bucket: number): Promise<unknown> {
    return this.transport.request({ path: `${this.prefix}/overviewHistory/${bucket}` });
  }

  xrayMetricsState(): Promise<unknown> {
    return this.transport.request({ path: `${this.prefix}/xrayMetricsState` });
  }

  xrayMetricsHistory(metric: string, bucket: number): Promise<unknown> {
    return this.transport.request({
      path: `${this.prefix}/xrayMetricsHistory/${encodeURIComponent(metric)}/${bucket}`,
    });
  }

  xrayObservatory(): Promise<unknown> {
    return this.transport.request({ path: `${this.prefix}/xrayObservatory` });
  }

  xrayObservatoryHistory(tag: string, bucket: number): Promise<unknown> {
    return this.transport.request({
      path: `${this.prefix}/xrayObservatoryHistory/${encodeURIComponent(tag)}/${bucket}`,
    });
  }

  getXrayVersion(): Promise<string[]> {
    return this.transport.request<string[]>({ path: `${this.prefix}/getXrayVersion` });
  }

  getPanelUpdateInfo(channel?: string): Promise<unknown> {
    return this.transport.request({
      path: `${this.prefix}/getPanelUpdateInfo`,
      query: { channel },
    });
  }

  getUpdateStatus(): Promise<PanelUpdateStatus> {
    return this.transport.request<PanelUpdateStatus>({ path: `${this.prefix}/getUpdateStatus` });
  }

  getConfigJson(): Promise<unknown> {
    return this.transport.request({ path: `${this.prefix}/getConfigJson` });
  }

  getDb(): Promise<BinaryDownload> {
    return this.transport.request<BinaryDownload>({
      path: `${this.prefix}/getDb`,
      responseKind: "binary",
    });
  }

  getMigration(): Promise<BinaryDownload> {
    return this.transport.request<BinaryDownload>({
      path: `${this.prefix}/getMigration`,
      responseKind: "binary",
    });
  }

  importDb(
    db: Blob | Uint8Array,
    options?: { filename?: string; keepHostSettings?: boolean },
  ): Promise<unknown> {
    const form = new FormData();
    const blob = db instanceof Blob ? db : new Blob([new Uint8Array(db)]);
    form.append("db", blob, options?.filename ?? "x-ui.db");
    if (options?.keepHostSettings !== undefined) {
      form.append("keepHostSettings", String(options.keepHostSettings));
    }
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/importDB`,
      body: form,
      bodyEncoding: "multipart",
    });
  }

  getNewUuid(): Promise<NewUUIDResponse> {
    return this.transport.request<NewUUIDResponse>({ path: `${this.prefix}/getNewUUID` });
  }

  getWebCertFiles(): Promise<unknown> {
    return this.transport.request({ path: `${this.prefix}/getWebCertFiles` });
  }

  descendants(): Promise<unknown> {
    return this.transport.request({ path: `${this.prefix}/descendants` });
  }

  getNewX25519Cert(): Promise<X25519CertResponse> {
    return this.transport.request<X25519CertResponse>({
      path: `${this.prefix}/getNewX25519Cert`,
    });
  }

  getNewMldsa65(): Promise<MLDSA65Response> {
    return this.transport.request<MLDSA65Response>({ path: `${this.prefix}/getNewmldsa65` });
  }

  getNewMlkem768(): Promise<MLKEM768Response> {
    return this.transport.request<MLKEM768Response>({ path: `${this.prefix}/getNewmlkem768` });
  }

  getNewVlessEnc(): Promise<VlessEncResponse> {
    return this.transport.request<VlessEncResponse>({ path: `${this.prefix}/getNewVlessEnc` });
  }

  getNewEchCert(sni: string): Promise<EchCertResponse> {
    return this.transport.request<EchCertResponse>({
      method: "POST",
      path: `${this.prefix}/getNewEchCert`,
      bodyEncoding: "form",
      body: { sni },
    });
  }

  getCertHash(input: { certFile?: string; certContent?: string }): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/getCertHash`,
      bodyEncoding: "form",
      body: input,
    });
  }

  getRemoteCertHash(input: {
    server: string;
    sni?: string;
    allowPrivate?: boolean;
  }): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/getRemoteCertHash`,
      bodyEncoding: "form",
      body: input,
    });
  }

  scanRealityTarget(input: {
    target: string;
    sni?: string;
    xver?: number;
    allowPrivate?: boolean;
  }): Promise<RealityScanResult> {
    return this.transport.request<RealityScanResult>({
      method: "POST",
      path: `${this.prefix}/scanRealityTarget`,
      bodyEncoding: "form",
      body: input,
    });
  }

  scanRealityTargets(targets?: string): Promise<RealityScanResult[]> {
    return this.transport.request<RealityScanResult[]>({
      method: "POST",
      path: `${this.prefix}/scanRealityTargets`,
      bodyEncoding: "form",
      body: targets !== undefined ? { targets } : undefined,
    });
  }

  stopXray(): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/stopXrayService`,
    });
  }

  restartXray(): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/restartXrayService`,
    });
  }

  dropDepletedSessions(guid: string, emails: string[]): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/dropDepletedSessions`,
      body: { guid, emails },
    });
  }

  installXray(version: string): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/installXray/${encodeURIComponent(version)}`,
    });
  }

  updatePanel(options?: { dev?: boolean }): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/updatePanel`,
      bodyEncoding: "form",
      body: options?.dev !== undefined ? { dev: options.dev } : undefined,
    });
  }

  setUpdateChannel(dev: boolean): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/setUpdateChannel`,
      bodyEncoding: "form",
      body: { dev },
    });
  }

  updateGeofile(fileName?: string): Promise<unknown> {
    const path = fileName
      ? `${this.prefix}/updateGeofile/${encodeURIComponent(fileName)}`
      : `${this.prefix}/updateGeofile`;
    return this.transport.request({ method: "POST", path });
  }

  logs(count: number, options?: ServerLogsOptions): Promise<string[]> {
    return this.transport.request<string[]>({
      method: "POST",
      path: `${this.prefix}/logs/${count}`,
      bodyEncoding: "form",
      body: options,
    });
  }

  xrayLogs(count: number, options?: XrayLogsOptions): Promise<LogEntry[]> {
    return this.transport.request<LogEntry[]>({
      method: "POST",
      path: `${this.prefix}/xraylogs/${count}`,
      bodyEncoding: "form",
      body: options,
    });
  }

  amneziawgLogs(count: number, filter?: string): Promise<AmneziaWGLogs> {
    return this.transport.request<AmneziaWGLogs>({
      method: "POST",
      path: `${this.prefix}/amneziawglogs/${count}`,
      bodyEncoding: "form",
      body: filter !== undefined ? { filter } : undefined,
    });
  }

  getClientIps(): Promise<InboundClientIps[]> {
    return this.transport.request<InboundClientIps[]>({ path: `${this.prefix}/clientIps` });
  }

  pushClientIps(items: Array<{ clientEmail: string; ips: unknown[] }>): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/clientIps`,
      body: items,
    });
  }
}
