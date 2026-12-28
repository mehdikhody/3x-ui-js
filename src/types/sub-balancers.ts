export type SubBalancerStrategy = "leastLoad" | "leastPing" | "random" | "roundRobin";

export interface SubBalancerProblem {
  [key: string]: unknown;
}

export interface SubBalancer {
  id: number;
  remark: string;
  strategy: SubBalancerStrategy;
  inboundIds: number[];
  memberWeights?: Record<string, unknown>;
  observatory?: unknown;
  sortOrder: number;
  enabled: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface SubBalancerWithProblems extends SubBalancer {
  problems: SubBalancerProblem[];
}

export interface SubBalancerInput {
  remark: string;
  strategy?: SubBalancerStrategy;
  inboundIds: number[];
  memberWeights?: string | Record<string, unknown>;
  observatory?: string | Record<string, unknown>;
  sortOrder?: number;
  enabled?: boolean;
}
