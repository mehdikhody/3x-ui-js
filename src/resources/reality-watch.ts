import type { HttpTransport } from "../core/ports";
import type { RealityWatchEntry, RealityWatchStatus } from "../types/reality-watch";
import type { RealityScanResult } from "../types/server";

export class RealityWatchResource {
  private readonly prefix = "/panel/api/realityWatch";

  constructor(private readonly transport: HttpTransport) {}

  list(): Promise<RealityWatchStatus[]> {
    return this.transport.request<RealityWatchStatus[]>({ path: `${this.prefix}/list` });
  }

  status(inboundId: number): Promise<RealityWatchStatus> {
    return this.transport.request<RealityWatchStatus>({
      path: `${this.prefix}/status/${inboundId}`,
    });
  }

  save(inboundId: number, entry: RealityWatchEntry): Promise<RealityWatchStatus> {
    return this.transport.request<RealityWatchStatus>({
      method: "POST",
      path: `${this.prefix}/save/${inboundId}`,
      body: entry,
    });
  }

  switchTarget(inboundId: number, target: string): Promise<RealityWatchStatus> {
    return this.transport.request<RealityWatchStatus>({
      method: "POST",
      path: `${this.prefix}/switch/${inboundId}`,
      body: { target },
    });
  }

  test(target: string): Promise<RealityScanResult> {
    return this.transport.request<RealityScanResult>({
      method: "POST",
      path: `${this.prefix}/test`,
      body: { target },
    });
  }
}
