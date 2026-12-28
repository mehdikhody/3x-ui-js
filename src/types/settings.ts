export type ApiTokenScope = "admin" | "monitor" | "node-sync" | "node-admin";

export interface ApiTokenView {
  id: number;
  name: string;
  scope: ApiTokenScope | string;
  enabled: boolean;
  expiresAt: number;
  createdAt: number;
  token?: string;
}

export interface CreateApiTokenInput {
  name: string;
  scope?: ApiTokenScope;
  expiresAt?: number;
}

export interface UpdateUserInput {
  oldUsername: string;
  oldPassword: string;
  newUsername: string;
  newPassword: string;
}

export interface PanelRestart {
  [key: string]: unknown;
}

export interface TgBotCapabilities {
  [key: string]: unknown;
}

export interface AllSetting {
  webListen?: string;
  webDomain?: string;
  webPort?: number;
  webBasePath?: string;
  webCertFile?: string;
  webKeyFile?: string;
  sessionMaxAge?: number;
  pageSize?: number;
  expireDiff?: number;
  trafficDiff?: number;
  remarkTemplate?: string;
  datepicker?: string;
  timeLocation?: string;
  twoFactorEnable?: boolean;
  twoFactorToken?: string;
  mcpEnable?: boolean;
  trustedProxyCIDRs?: string;
  subEnable?: boolean;
  subListen?: string;
  subPort?: number;
  subPath?: string;
  subDomain?: string;
  subURI?: string;
  subCertFile?: string;
  subKeyFile?: string;
  subJsonEnable?: boolean;
  subJsonPath?: string;
  subJsonURI?: string;
  subClashEnable?: boolean;
  subClashPath?: string;
  subClashURI?: string;
  tgBotEnable?: boolean;
  tgBotToken?: string;
  tgBotChatId?: string;
  [key: string]: unknown;
}

export interface AllSettingView extends AllSetting {
  hasApiToken?: boolean;
  hasDiscordBotToken?: boolean;
  hasLdapPassword?: boolean;
  hasNordSecret?: boolean;
  hasSmtpPassword?: boolean;
  hasTgBotToken?: boolean;
  hasTwoFactorToken?: boolean;
  hasWarpSecret?: boolean;
  hasWechatToken?: boolean;
  hasWechatWebhookURL?: boolean;
  postgresAutoMaintenanceStatus?: string;
}
