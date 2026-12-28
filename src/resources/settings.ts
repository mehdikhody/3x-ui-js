import type { HttpTransport } from "../core/ports";
import type {
  AllSetting,
  AllSettingView,
  PanelRestart,
  TgBotCapabilities,
  UpdateUserInput,
} from "../types/settings";

export class SettingsResource {
  private readonly prefix = "/panel/api/setting";

  constructor(private readonly transport: HttpTransport) {}

  all(): Promise<AllSettingView> {
    return this.transport.request<AllSettingView>({
      method: "POST",
      path: `${this.prefix}/all`,
    });
  }

  defaultSettings(): Promise<AllSetting> {
    return this.transport.request<AllSetting>({
      method: "POST",
      path: `${this.prefix}/defaultSettings`,
    });
  }

  factoryDefaults(): Promise<AllSetting> {
    return this.transport.request<AllSetting>({
      method: "POST",
      path: `${this.prefix}/factoryDefaults`,
    });
  }

  update(settings: Partial<AllSetting>): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/update`,
      body: settings,
    });
  }

  validateRegex(regex: string): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/validateRegex`,
      body: { regex },
    });
  }

  updateUser(input: UpdateUserInput): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/updateUser`,
      body: input,
    });
  }

  restartPanel(): Promise<PanelRestart> {
    return this.transport.request<PanelRestart>({
      method: "POST",
      path: `${this.prefix}/restartPanel`,
    });
  }

  getDefaultJsonConfig(): Promise<unknown> {
    return this.transport.request({
      path: `${this.prefix}/getDefaultJsonConfig`,
    });
  }

  testSmtp(payload?: Record<string, unknown>): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/testSmtp`,
      body: payload,
    });
  }

  testTgBot(payload?: Record<string, unknown>): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/testTgBot`,
      body: payload,
    });
  }

  tgBotCapabilities(payload?: Record<string, unknown>): Promise<TgBotCapabilities> {
    return this.transport.request<TgBotCapabilities>({
      method: "POST",
      path: `${this.prefix}/tgBotCapabilities`,
      body: payload,
    });
  }

  testDiscord(payload?: Record<string, unknown>): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/testDiscord`,
      body: payload,
    });
  }

  testWechat(payload?: Record<string, unknown>): Promise<unknown> {
    return this.transport.request({
      method: "POST",
      path: `${this.prefix}/testWechat`,
      body: payload,
    });
  }
}
