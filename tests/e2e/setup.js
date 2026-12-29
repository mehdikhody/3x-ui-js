import { execFileSync } from "node:child_process";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { PANEL_PASSWORD, PANEL_URL, PANEL_USERNAME } from "./env.js";

const cwd = dirname(fileURLToPath(import.meta.url));
const baseUrl = PANEL_URL.replace(/\/+$/, "");

const compose = (...args) =>
  execFileSync("docker", ["compose", ...args], {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });

function mergeCookies(existing, headers) {
  const jar = new Map();
  if (existing) {
    for (const part of existing.split(";")) {
      const idx = part.indexOf("=");
      if (idx > 0) {
        jar.set(part.slice(0, idx).trim(), part.slice(idx + 1).trim());
      }
    }
  }
  const setCookies =
    typeof headers.getSetCookie === "function"
      ? headers.getSetCookie()
      : headers.get("set-cookie")
        ? [headers.get("set-cookie")]
        : [];

  for (const entry of setCookies) {
    const pair = entry.split(";")[0]?.trim();
    if (!pair) continue;
    const eq = pair.indexOf("=");
    if (eq <= 0) continue;
    const name = pair.slice(0, eq).trim();
    const value = pair.slice(eq + 1).trim();
    if (!value) {
      jar.delete(name);
    } else {
      jar.set(name, value);
    }
  }

  return Array.from(jar.entries())
    .map(([k, v]) => `${k}=${v}`)
    .join("; ");
}

async function fetchCsrf(cookieHeader = "") {
  const headers = { Accept: "application/json" };
  if (cookieHeader) headers.Cookie = cookieHeader;
  const res = await fetch(`${baseUrl}/csrf-token`, { headers });
  const nextCookie = mergeCookies(cookieHeader, res.headers);
  if (!res.ok) return { ok: false, token: null, cookieHeader: nextCookie };
  const payload = await res.json().catch(() => null);
  const ok =
    payload &&
    payload.success === true &&
    typeof payload.obj === "string" &&
    payload.obj.length > 0;
  return { ok, token: ok ? payload.obj : null, cookieHeader: nextCookie };
}

async function tryLogin(username, password) {
  const csrf = await fetchCsrf();
  if (!csrf.ok || !csrf.token) {
    return { ok: false, cookieHeader: csrf.cookieHeader };
  }
  const headers = {
    Accept: "application/json",
    "Content-Type": "application/json",
    "X-CSRF-Token": csrf.token,
  };
  if (csrf.cookieHeader) headers.Cookie = csrf.cookieHeader;

  const res = await fetch(`${baseUrl}/login`, {
    method: "POST",
    headers,
    body: JSON.stringify({ username, password }),
  });
  const cookieHeader = mergeCookies(csrf.cookieHeader, res.headers);
  if (!res.ok) return { ok: false, cookieHeader };
  const payload = await res.json().catch(() => null);
  return { ok: payload?.success === true, cookieHeader };
}

async function waitForPanel() {
  for (let i = 0; i < 60; i++) {
    try {
      const csrf = await fetchCsrf();
      if (csrf.ok) return;
    } catch {
      // Panel is still booting.
    }
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  const logs = (() => {
    try {
      return compose("logs", "--no-color", "--tail=100", "panel");
    } catch {
      return "(unable to read docker logs)";
    }
  })();
  throw new Error(`panel did not come up at ${baseUrl}\n${logs}`);
}

if (process.env.E2E_SKIP_DOCKER !== "1") {
  compose("up", "-d");
}

await waitForPanel();

if (!(await tryLogin(PANEL_USERNAME, PANEL_PASSWORD)).ok) {
  let cliSucceeded = false;
  if (process.env.E2E_SKIP_DOCKER !== "1") {
    try {
      compose(
        "exec",
        "-T",
        "panel",
        "/app/x-ui",
        "setting",
        "-username",
        PANEL_USERNAME,
        "-password",
        PANEL_PASSWORD,
      );
      cliSucceeded = true;
    } catch {
      // Running server may hold an exclusive SQLite lease; fall back to first-boot log credentials.
    }
  }

  if (!cliSucceeded || !(await tryLogin(PANEL_USERNAME, PANEL_PASSWORD)).ok) {
    const logs = compose("logs", "--no-color", "panel");
    const match = /Username:\s*(\S+)\s+Password:\s*(\S+)/.exec(logs);
    if (!match?.[1] || !match?.[2]) {
      throw new Error(
        `could not configure E2E admin credentials (CLI failed and no first-boot credentials found in logs)\n${logs.slice(-2000)}`,
      );
    }

    const oldUsername = match[1];
    const oldPassword = match[2];
    const bootLogin = await tryLogin(oldUsername, oldPassword);
    if (!bootLogin.ok) {
      throw new Error(
        `first-boot login failed for ${oldUsername}\n${logs.slice(-2000)}`,
      );
    }

    const postCsrf = await fetchCsrf(bootLogin.cookieHeader);
    if (!postCsrf.ok || !postCsrf.token) {
      throw new Error("failed to fetch post-login CSRF token during E2E setup");
    }

    const updateRes = await fetch(`${baseUrl}/panel/api/setting/updateUser`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Requested-With": "XMLHttpRequest",
        "X-CSRF-Token": postCsrf.token,
        Cookie: postCsrf.cookieHeader,
      },
      body: JSON.stringify({
        oldUsername,
        oldPassword,
        newUsername: PANEL_USERNAME,
        newPassword: PANEL_PASSWORD,
      }),
    });
    const updatePayload = await updateRes.json().catch(() => null);
    if (!updateRes.ok || updatePayload?.success !== true) {
      throw new Error(
        `updateUser failed: HTTP ${updateRes.status} ${JSON.stringify(updatePayload)}`,
      );
    }
  }

  if (!(await tryLogin(PANEL_USERNAME, PANEL_PASSWORD)).ok) {
    let logs = "";
    try {
      logs = compose("logs", "--no-color", "--tail=100", "panel");
    } catch {
      // Ignore log read error.
    }
    throw new Error(`admin credentials configured but login still failed\n${logs}`);
  }
}

console.log(`panel ready at ${baseUrl}`);
