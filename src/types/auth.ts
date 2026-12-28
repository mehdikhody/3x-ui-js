export type { SessionCredentials as LoginCredentials } from "./common";

export interface Sponsor {
  name: string;
  url?: string;
  logo?: string;
  description?: string;
  from?: string;
  until?: string;
  [key: string]: unknown;
}

export type SponsorList = Sponsor[];
