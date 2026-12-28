import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import openapiTS, { astToString } from "openapi-typescript";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const OPENAPI_DIR = path.join(ROOT_DIR, "openapi");
const SPEC_PATH = path.join(OPENAPI_DIR, "openapi.json");
const META_PATH = path.join(OPENAPI_DIR, "meta.json");
const GENERATED_DIR = path.join(ROOT_DIR, "src", "generated");
const OPENAPI_DTS_PATH = path.join(GENERATED_DIR, "openapi.d.ts");
const ROUTES_TS_PATH = path.join(GENERATED_DIR, "routes.ts");

const HTTP_METHODS = ["get", "post", "put", "patch", "delete", "head"];
const HEADER_COMMENT =
  "// Auto-generated from openapi/openapi.json by scripts/sync-openapi.mjs — DO NOT EDIT.\n\n";

const ROUTE_OVERRIDES = {
  "GET /panel/api/server/getDb": { responseKind: "binary" },
  "GET /panel/api/server/getMigration": { responseKind: "binary" },
  "GET /panel/api/openapi.json": { responseKind: "json" },
  "POST /panel/api/backuptotgbot": { responseKind: "void" },
  "GET /{subPath}{subid}": { responseKind: "text", auth: "none" },
  "GET /{jsonPath}{subid}": { responseKind: "json", auth: "none" },
  "GET /{clashPath}{subid}": { responseKind: "text", auth: "none" },
  "GET /{subPath}{subid}/hwid-status": { responseKind: "json", auth: "none" },
  "HEAD /{subPath}{subid}": { responseKind: "void", auth: "none" },
  "HEAD /{subPath}{subid}/hwid-status": { responseKind: "void", auth: "none" },
  "HEAD /{jsonPath}{subid}": { responseKind: "void", auth: "none" },
  "HEAD /{clashPath}{subid}": { responseKind: "void", auth: "none" },
  "GET /csrf-token": { auth: "none" },
  "GET /sponsors": { auth: "none" },
  "POST /login": { auth: "csrf" },
  "POST /getTwoFactorEnable": { auth: "csrf" },
  "POST /logout": { auth: "csrf", responseKind: "void" },
};

function parseArgs(argv) {
  let local = false;
  let check = false;
  let ref = "main";
  let customUrl = null;
  let positionalRefSet = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--local") {
      local = true;
    } else if (arg === "--check") {
      check = true;
    } else if (arg === "--ref") {
      const next = argv[++i];
      if (!next) throw new Error("Missing value for --ref");
      ref = next;
    } else if (arg === "--url") {
      const next = argv[++i];
      if (!next) throw new Error("Missing value for --url");
      customUrl = next;
    } else if (!arg.startsWith("-") && !positionalRefSet) {
      ref = arg;
      positionalRefSet = true;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  return { local, check, ref, customUrl };
}

function normalizeEol(text) {
  return text.replace(/\r\n/g, "\n");
}

function collectOperations(spec) {
  const ops = new Set();
  const paths = spec.paths ?? {};
  for (const [routePath, pathItem] of Object.entries(paths)) {
    if (!pathItem || typeof pathItem !== "object") continue;
    for (const method of HTTP_METHODS) {
      if (pathItem[method]) {
        ops.add(`${method.toUpperCase()} ${routePath}`);
      }
    }
  }
  return ops;
}

function collectSchemas(spec) {
  const schemas = spec.components?.schemas ?? {};
  return new Set(Object.keys(schemas));
}

function computeStats(spec) {
  const pathCount = Object.keys(spec.paths ?? {}).length;
  const operationCount = collectOperations(spec).size;
  const schemaCount = collectSchemas(spec).size;
  return {
    openapiVersion: String(spec.openapi ?? "unknown"),
    apiVersion: String(spec.info?.version ?? "unknown"),
    pathCount,
    operationCount,
    schemaCount,
  };
}

function inferRouteMeta(method, operation) {
  const meta = {};
  const requestContent = operation?.requestBody?.content;
  if (requestContent && typeof requestContent === "object") {
    if (requestContent["multipart/form-data"]) {
      meta.bodyEncoding = "multipart";
    } else if (
      requestContent["application/x-www-form-urlencoded"] &&
      !requestContent["application/json"]
    ) {
      meta.bodyEncoding = "form";
    } else if (requestContent["application/json"]) {
      meta.bodyEncoding = "json";
    }
  }

  const okResponse = operation?.responses?.["200"];
  const respContent = okResponse?.content;
  if (method === "head" || !respContent || Object.keys(respContent).length === 0) {
    meta.responseKind = "void";
  } else if (respContent["text/plain"] || respContent["application/x-ndjson"]) {
    meta.responseKind = "text";
  } else if (respContent["application/octet-stream"]) {
    meta.responseKind = "binary";
  } else if (respContent["application/json"]) {
    const schema = respContent["application/json"]?.schema;
    if (schema?.properties?.success) {
      meta.responseKind = "envelope";
    } else {
      meta.responseKind = "json";
    }
  }

  meta.auth = "auto";
  return meta;
}

function generateRoutesSource(spec) {
  const paths = spec.paths ?? {};
  const entries = [];

  for (const [routePath, pathItem] of Object.entries(paths)) {
    if (!pathItem || typeof pathItem !== "object") continue;
    for (const method of HTTP_METHODS) {
      const op = pathItem[method];
      if (!op) continue;
      const key = `${method.toUpperCase()} ${routePath}`;
      const merged = {
        ...inferRouteMeta(method, op),
        ...(ROUTE_OVERRIDES[key] ?? {}),
      };

      const sparse = {};
      if (merged.bodyEncoding && merged.bodyEncoding !== "json") {
        sparse.bodyEncoding = merged.bodyEncoding;
      }
      if (merged.responseKind && merged.responseKind !== "envelope") {
        sparse.responseKind = merged.responseKind;
      }
      if (merged.auth && merged.auth !== "auto") {
        sparse.auth = merged.auth;
      }

      if (Object.keys(sparse).length > 0) {
        entries.push([key, sparse]);
      }
    }
  }

  entries.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  const stats = computeStats(spec);

  const lines = [
    HEADER_COMMENT.trimEnd(),
    "",
    'import type { BodyEncoding, RequestAuthMode, ResponseKind } from "../core/types";',
    "",
    "export interface OpenApiRouteMeta {",
    "  readonly bodyEncoding?: BodyEncoding;",
    "  readonly responseKind?: ResponseKind;",
    "  readonly auth?: RequestAuthMode;",
    "}",
    "",
    "export const OPENAPI_SPEC_INFO = {",
    `  openapiVersion: ${JSON.stringify(stats.openapiVersion)},`,
    `  apiVersion: ${JSON.stringify(stats.apiVersion)},`,
    `  pathCount: ${stats.pathCount},`,
    `  operationCount: ${stats.operationCount},`,
    `  schemaCount: ${stats.schemaCount},`,
    "} as const;",
    "",
    "export const OPENAPI_ROUTE_META: Readonly<Record<string, OpenApiRouteMeta>> = {",
  ];

  for (const [key, sparse] of entries) {
    const props = Object.entries(sparse)
      .map(([k, v]) => `${k}: ${JSON.stringify(v)}`)
      .join(", ");
    lines.push(`  ${JSON.stringify(key)}: { ${props} },`);
  }

  lines.push("};", "");
  return { content: normalizeEol(lines.join("\n")), overrideCount: entries.length };
}

async function fetchCommitSha(ref) {
  try {
    const res = await fetch(
      `https://api.github.com/repos/MHSanaei/3x-ui/commits/${encodeURIComponent(ref)}`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "3x-ui-js-sync-script",
        },
      },
    );
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data?.sha === "string" ? data.sha : null;
  } catch {
    return null;
  }
}

function diffSpecs(oldSpec, newSpec) {
  const oldOps = collectOperations(oldSpec);
  const newOps = collectOperations(newSpec);
  const oldSchemas = collectSchemas(oldSpec);
  const newSchemas = collectSchemas(newSpec);

  const addedOps = [...newOps].filter((op) => !oldOps.has(op)).sort();
  const removedOps = [...oldOps].filter((op) => !newOps.has(op)).sort();
  const addedSchemas = [...newSchemas].filter((s) => !oldSchemas.has(s)).sort();
  const removedSchemas = [...oldSchemas].filter((s) => !newSchemas.has(s)).sort();

  return { addedOps, removedOps, addedSchemas, removedSchemas };
}

function printDiffList(label, items) {
  if (items.length === 0) return;
  console.log(`  ${label} (${items.length}):`);
  for (const item of items.slice(0, 20)) {
    console.log(`    - ${item}`);
  }
  if (items.length > 20) {
    console.log(`    ... and ${items.length - 20} more`);
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  let spec;
  let diffReport = null;

  if (args.local) {
    if (!existsSync(SPEC_PATH)) {
      throw new Error(`Missing local OpenAPI snapshot at ${SPEC_PATH}. Run npm run sync:api first.`);
    }
    spec = JSON.parse(await readFile(SPEC_PATH, "utf8"));
  } else {
    const sourceUrl =
      args.customUrl ??
      `https://raw.githubusercontent.com/MHSanaei/3x-ui/${args.ref}/docs/public/openapi.json`;
    console.log(`Fetching OpenAPI spec from ${sourceUrl} ...`);
    const response = await fetch(sourceUrl, {
      headers: { Accept: "application/json", "User-Agent": "3x-ui-js-sync-script" },
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch OpenAPI spec: HTTP ${response.status} ${response.statusText}`);
    }
    spec = await response.json();

    if (existsSync(SPEC_PATH)) {
      const previousSpec = JSON.parse(await readFile(SPEC_PATH, "utf8"));
      diffReport = diffSpecs(previousSpec, spec);
    }

    if (!args.check) {
      const commitSha = args.customUrl ? null : await fetchCommitSha(args.ref);
      const stats = computeStats(spec);
      const meta = {
        source: sourceUrl,
        ref: args.customUrl ? null : args.ref,
        commitSha,
        ...stats,
        syncedAt: new Date().toISOString(),
      };
      await mkdir(OPENAPI_DIR, { recursive: true });
      await writeFile(SPEC_PATH, `${JSON.stringify(spec, null, 2)}\n`, "utf8");
      await writeFile(META_PATH, `${JSON.stringify(meta, null, 2)}\n`, "utf8");
    }
  }

  const ast = await openapiTS(spec);
  const dtsContent = normalizeEol(`${HEADER_COMMENT}${astToString(ast)}`);
  const { content: routesContent, overrideCount } = generateRoutesSource(spec);
  const stats = computeStats(spec);

  if (args.check) {
    const stale = [];
    const currentDts = existsSync(OPENAPI_DTS_PATH)
      ? normalizeEol(await readFile(OPENAPI_DTS_PATH, "utf8"))
      : null;
    const currentRoutes = existsSync(ROUTES_TS_PATH)
      ? normalizeEol(await readFile(ROUTES_TS_PATH, "utf8"))
      : null;

    if (currentDts !== dtsContent) stale.push(path.relative(ROOT_DIR, OPENAPI_DTS_PATH));
    if (currentRoutes !== routesContent) stale.push(path.relative(ROOT_DIR, ROUTES_TS_PATH));

    if (stale.length > 0) {
      console.error(`Generated OpenAPI files are out of date: ${stale.join(", ")}`);
      console.error("Run `npm run generate:api` to regenerate them.");
      process.exitCode = 1;
      return;
    }

    console.log(
      `OpenAPI check passed (${stats.operationCount} operations, ${stats.schemaCount} schemas, ${overrideCount} route overrides).`,
    );
    return;
  }

  await mkdir(GENERATED_DIR, { recursive: true });
  await writeFile(OPENAPI_DTS_PATH, dtsContent, "utf8");
  await writeFile(ROUTES_TS_PATH, routesContent, "utf8");

  console.log(
    `Generated OpenAPI types and route metadata: ${stats.pathCount} paths, ${stats.operationCount} operations, ${stats.schemaCount} schemas, ${overrideCount} sparse route entries.`,
  );

  if (diffReport) {
    const totalChanges =
      diffReport.addedOps.length +
      diffReport.removedOps.length +
      diffReport.addedSchemas.length +
      diffReport.removedSchemas.length;
    if (totalChanges === 0) {
      console.log("Diff vs previous snapshot: no added/removed operations or schemas.");
    } else {
      console.log("Diff vs previous snapshot:");
      printDiffList("Added operations", diffReport.addedOps);
      printDiffList("Removed operations", diffReport.removedOps);
      printDiffList("Added schemas", diffReport.addedSchemas);
      printDiffList("Removed schemas", diffReport.removedSchemas);
    }
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exitCode = 1;
});
