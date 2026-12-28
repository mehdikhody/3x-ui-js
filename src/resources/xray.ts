import type { HttpTransport } from "../core/ports";
import type {
  GeoCategoriesParams,
  GeoCategoryPage,
  GeoEntriesParams,
  GeoEntryPage,
  GeoFile,
  MasterRouting,
  MasterRoutingAck,
  NordActionInput,
  OpenVPNPreflightInput,
  OpenVPNPreflightReport,
  OutboundSubInput,
  OutboundSubParseInput,
  OutboundSubRecord,
  OutboundTraffic,
  PiaActionInput,
  WarpActionInput,
} from "../types/xray";

export class XrayResource {
  private readonly prefix = "/panel/api/xray";
  readonly geodata: {
    files(): Promise<GeoFile[]>;
    categories(params: GeoCategoriesParams): Promise<GeoCategoryPage>;
    entries(params: GeoEntriesParams): Promise<GeoEntryPage>;
    validate(tokens: string | string[], kind?: string): Promise<unknown>;
  };
  readonly outboundSubs: {
    list(): Promise<OutboundSubRecord[]>;
    create(input: OutboundSubInput): Promise<OutboundSubRecord>;
    update(id: number, input: OutboundSubInput): Promise<OutboundSubRecord>;
    delete(id: number): Promise<unknown>;
    refresh(id: number): Promise<unknown>;
    move(id: number, dir: "up" | "down"): Promise<unknown>;
    parse(input: OutboundSubParseInput): Promise<unknown>;
  };

  constructor(private readonly transport: HttpTransport) {
    this.geodata = {
      files: () =>
        this.transport.request<GeoFile[]>({ path: `${this.prefix}/geodata/files` }),
      categories: (params) =>
        this.transport.request<GeoCategoryPage>({
          path: `${this.prefix}/geodata/categories`,
          query: { ...params },
        }),
      entries: (params) =>
        this.transport.request<GeoEntryPage>({
          path: `${this.prefix}/geodata/entries`,
          query: { ...params },
        }),
      validate: (tokens, kind) =>
        this.transport.request({
          method: "POST",
          path: `${this.prefix}/geodata/validate`,
          bodyEncoding: "form",
          body: {
            tokens: Array.isArray(tokens) ? tokens.join("\n") : tokens,
            kind,
          },
        }),
    };

    this.outboundSubs = {
      list: () =>
        this.transport.request<OutboundSubRecord[]>({ path: `${this.prefix}/outbound-subs` }),
      create: (input) =>
        this.transport.request<OutboundSubRecord>({
          method: "POST",
          path: `${this.prefix}/outbound-subs`,
          bodyEncoding: "form",
          body: input,
        }),
      update: (id, input) =>
        this.transport.request<OutboundSubRecord>({
          method: "POST",
          path: `${this.prefix}/outbound-subs/${id}`,
          bodyEncoding: "form",
          body: input,
        }),
      delete: (id) =>
        this.transport.request({
          method: "DELETE",
          path: `${this.prefix}/outbound-subs/${id}`,
        }),
      refresh: (id) =>
        this.transport.request({
          method: "POST",
          path: `${this.prefix}/outbound-subs/${id}/refresh`,
        }),
      move: (id, dir) =>
        this.transport.request({
          method: "POST",
          path: `${this.prefix}/outbound-subs/${id}/move`,
          bodyEncoding: "form",
          body: { dir },
        }),
      parse: (input) =>
        this.transport.request({
          method: "POST",
          path: `${this.prefix}/outbound-subs/parse`,
          bodyEncoding: "form",
          body: input,
        }),
    };
  }

  get(): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/`,
    });
  }

  getDefaultJsonConfig(): Promise<unknown> {
    return this.transport.request({ path: `${this.prefix}/getDefaultJsonConfig` });
  }

  getOutboundsTraffic(): Promise<OutboundTraffic[]> {
    return this.transport.request<OutboundTraffic[]>({
      path: `${this.prefix}/getOutboundsTraffic`,
    });
  }

  getResult(): Promise<unknown> {
    return this.transport.request({ path: `${this.prefix}/getXrayResult` });
  }

  update(
    xraySetting: string | Record<string, unknown>,
    outboundTestUrl?: string,
  ): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/update`,
      bodyEncoding: "form",
      body: {
        xraySetting:
          typeof xraySetting === "string" ? xraySetting : JSON.stringify(xraySetting),
        outboundTestUrl,
      },
    });
  }

  resetOutboundsTraffic(tag: string): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/resetOutboundsTraffic`,
      bodyEncoding: "form",
      body: { tag },
    });
  }

  parseOutboundLink(
    link: string,
    includeProxy?: boolean,
  ): Promise<Record<string, unknown>> {
    return this.transport.request<Record<string, unknown>>({
      method: "POST",
      path: `${this.prefix}/parseOutboundLink`,
      bodyEncoding: "form",
      body: { link, includeProxy },
    });
  }

  testOutbound(
    outbound: string | Record<string, unknown>,
    options?: { allOutbounds?: string | unknown[]; mode?: string },
  ): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/testOutbound`,
      bodyEncoding: "form",
      body: {
        outbound: typeof outbound === "string" ? outbound : JSON.stringify(outbound),
        allOutbounds:
          options?.allOutbounds === undefined
            ? undefined
            : typeof options.allOutbounds === "string"
              ? options.allOutbounds
              : JSON.stringify(options.allOutbounds),
        mode: options?.mode,
      },
    });
  }

  testOutbounds(
    outbounds: string | unknown[],
    options?: { allOutbounds?: string | unknown[]; mode?: string },
  ): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/testOutbounds`,
      bodyEncoding: "form",
      body: {
        outbounds: typeof outbounds === "string" ? outbounds : JSON.stringify(outbounds),
        allOutbounds:
          options?.allOutbounds === undefined
            ? undefined
            : typeof options.allOutbounds === "string"
              ? options.allOutbounds
              : JSON.stringify(options.allOutbounds),
        mode: options?.mode,
      },
    });
  }

  balancerStatus(tags: string | string[]): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/balancerStatus`,
      bodyEncoding: "form",
      body: { tags: Array.isArray(tags) ? tags.join(",") : tags },
    });
  }

  balancerOverride(tag: string, target?: string): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/balancerOverride`,
      bodyEncoding: "form",
      body: { tag, target },
    });
  }

  getMasterRouting(): Promise<MasterRouting[]> {
    return this.transport.request<MasterRouting[]>({
      path: `${this.prefix}/masterRouting`,
    });
  }

  setMasterRouting(masterGuid: string, rules: unknown[]): Promise<MasterRoutingAck> {
    return this.transport.request<MasterRoutingAck>({
      method: "POST",
      path: `${this.prefix}/masterRouting`,
      body: { masterGuid, rules },
    });
  }

  removeMasterRouting(masterGuid: string): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/masterRouting/remove`,
      bodyEncoding: "form",
      body: { masterGuid },
    });
  }

  routeTest(params: Record<string, string | number | boolean>): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/routeTest`,
      bodyEncoding: "form",
      body: params,
    });
  }

  warp(action: string, input?: WarpActionInput): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/warp/${encodeURIComponent(action)}`,
      bodyEncoding: "form",
      body: input,
    });
  }

  nord(action: string, input?: NordActionInput): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/nord/${encodeURIComponent(action)}`,
      bodyEncoding: "form",
      body: input,
    });
  }

  pia(action: string, input?: PiaActionInput): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/pia/${encodeURIComponent(action)}`,
      bodyEncoding: "form",
      body: input,
    });
  }

  openvpnPreflight(input: OpenVPNPreflightInput): Promise<OpenVPNPreflightReport> {
    return this.transport.request<OpenVPNPreflightReport>({
      method: "POST",
      path: `${this.prefix}/openvpnPreflight`,
      body: input,
    });
  }

  reconnectOpenVPN(tag: string): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/reconnectOpenVPN`,
      bodyEncoding: "form",
      body: { tag },
    });
  }

  openvpnStatus(): Promise<unknown> {
    return this.transport.request({ path: `${this.prefix}/openvpnStatus` });
  }
}
