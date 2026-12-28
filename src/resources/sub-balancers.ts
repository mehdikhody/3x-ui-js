import type { HttpTransport } from "../core/ports";
import type {
  SubBalancer,
  SubBalancerInput,
  SubBalancerWithProblems,
} from "../types/sub-balancers";

function serializeSubBalancerForm(input: SubBalancerInput): Record<string, unknown> {
  return {
    remark: input.remark,
    strategy: input.strategy,
    inboundIds: input.inboundIds,
    memberWeights:
      input.memberWeights === undefined
        ? undefined
        : typeof input.memberWeights === "string"
          ? input.memberWeights
          : JSON.stringify(input.memberWeights),
    observatory:
      input.observatory === undefined
        ? undefined
        : typeof input.observatory === "string"
          ? input.observatory
          : JSON.stringify(input.observatory),
    sortOrder: input.sortOrder,
    enabled: input.enabled,
  };
}

export class SubBalancersResource {
  private readonly prefix = "/panel/api/sub-balancers";

  constructor(private readonly transport: HttpTransport) {}

  list(): Promise<SubBalancerWithProblems[]> {
    return this.transport.request<SubBalancerWithProblems[]>({ path: this.prefix });
  }

  create(input: SubBalancerInput): Promise<SubBalancer> {
    return this.transport.request<SubBalancer>({
      method: "POST",
      path: this.prefix,
      bodyEncoding: "form",
      body: serializeSubBalancerForm(input),
    });
  }

  update(id: number, input: SubBalancerInput): Promise<SubBalancer> {
    return this.transport.request<SubBalancer>({
      method: "POST",
      path: `${this.prefix}/${id}`,
      bodyEncoding: "form",
      body: serializeSubBalancerForm(input),
    });
  }

  delete(id: number): Promise<SubBalancer> {
    return this.transport.request<SubBalancer>({
      method: "DELETE",
      path: `${this.prefix}/${id}`,
    });
  }
}
