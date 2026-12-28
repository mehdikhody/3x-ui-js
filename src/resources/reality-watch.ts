import type { HttpClient } from "../http";
import type { RealityWatchEntry, RealityWatchStatus } from "../types/reality-watch";
import type { RealityScanResult } from "../types/server";

export class RealityWatchResource {
  private readonly prefix = "/panel/api/realityWatch";

  constructor(private readonly http: HttpClient) {}

  list(): Promise<RealityWatchStatus[]> {
    return this.http.request<RealityWatchStatus[]>({ path: `${this.prefix}/list` });
  }

  status(inboundId: number): Promise<RealityWatchStatus> {
    return this.http.request<RealityWatchStatus>({
      path: `${this.prefix}/status/${inboundId}`,
    });
  }

  save(inboundId: number, entry: RealityWatchEntry): Promise<RealityWatchStatus> {
    return this.http.request<RealityWatchStatus>({
      method: "POST",
      path: `${this.prefix}/save/${inboundId}`,
      body: entry,
    });
  }

  switchTarget(inboundId: number, target: string): Promise<RealityWatchStatus> {
    return this.http.request<RealityWatchStatus>({
      method: "POST",
      path: `${this.prefix}/switch/${inboundId}`,
      body: { target },
    });
  }

  test(target: string): Promise<RealityScanResult> {
    return this.http.request<RealityScanResult>({
      method: "POST",
      path: `${this.prefix}/test`,
      body: { target },
    });
  }
}
