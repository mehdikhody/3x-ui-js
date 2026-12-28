export interface RealityWatchEntry {
  auto: boolean;
  spares: string[];
}

export interface RealityWatchEvent {
  at: number;
  from: string;
  to: string;
  reason: string;
}

export interface RealityWatchStatus {
  inboundId: number;
  auto: boolean;
  ok: boolean;
  fails: number;
  checkedAt: number;
  latencyMs: number;
  reason: string;
  target: string;
  serverNames: string[];
  spares: string[];
  events: RealityWatchEvent[];
}
