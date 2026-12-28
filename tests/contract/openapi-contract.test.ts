import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { OPENAPI_ROUTE_META } from "../../src/generated/routes";

const SPEC_PATH = path.resolve(process.cwd(), "openapi", "openapi.json");
const RESOURCES_DIR = path.resolve(process.cwd(), "src", "resources");
const HTTP_METHODS = new Set(["get", "post", "put", "patch", "delete", "head"]);

function normalizeTemplate(rawPath: string): string {
  return rawPath.replace(/\{[^}]+\}/g, "{param}");
}

function loadSpecOperations(): Set<string> {
  const spec = JSON.parse(readFileSync(SPEC_PATH, "utf8")) as {
    paths: Record<string, Record<string, unknown>>;
  };
  const ops = new Set<string>();
  for (const [routePath, item] of Object.entries(spec.paths)) {
    for (const key of Object.keys(item)) {
      if (HTTP_METHODS.has(key)) {
        ops.add(`${key.toUpperCase()} ${routePath}`);
      }
    }
  }
  return ops;
}

function extractResourcePaths(filePath: string): string[] {
  const source = readFileSync(filePath, "utf8");
  const prefixMatch = /private readonly prefix\s*=\s*"([^"]+)"/.exec(source);
  const prefix = prefixMatch?.[1] ?? "";
  const paths: string[] = [];

  const pathPropRegex = /\bpath:\s*(?:"([^"]+)"|`([^`]+)`|this\.prefix\b)/g;
  let match: RegExpExecArray | null;
  while ((match = pathPropRegex.exec(source)) !== null) {
    if (match[1]) {
      paths.push(match[1]);
    } else if (match[2]) {
      let raw = match[2];
      raw = raw.replace(/\$\{this\.prefix\}/g, prefix);
      raw = raw.replace(/\$\{[^}]+\}/g, "{param}");
      paths.push(raw);
    } else {
      paths.push(prefix);
    }
  }

  // Handle conditional path variable in ServerResource.updateGeofile
  if (filePath.endsWith("server.ts")) {
    paths.push(`${prefix}/updateGeofile`, `${prefix}/updateGeofile/{param}`);
  }

  return paths;
}

describe("OpenAPI contract alignment", () => {
  const specOps = loadSpecOperations();
  const normalizedSpecPaths = new Set<string>();
  for (const op of specOps) {
    const spaceIdx = op.indexOf(" ");
    const routePath = op.slice(spaceIdx + 1);
    normalizedSpecPaths.add(normalizeTemplate(routePath));
  }

  it("ensures every entry in OPENAPI_ROUTE_META exists in openapi/openapi.json", () => {
    const unknown = Object.keys(OPENAPI_ROUTE_META).filter((key) => !specOps.has(key));
    expect(unknown).toEqual([]);
  });

  it("ensures every endpoint path used in src/resources/*.ts exists in openapi/openapi.json", () => {
    const missing: string[] = [];
    for (const entry of readdirSync(RESOURCES_DIR)) {
      if (!entry.endsWith(".ts") || entry === "api.ts") continue;
      const fullPath = path.join(RESOURCES_DIR, entry);
      const extracted = extractResourcePaths(fullPath);

      for (const rawPath of extracted) {
        if (!rawPath) continue;
        // Skip dynamic local variable `path` inside updateGeofile (handled explicitly above)
        if (entry === "server.ts" && rawPath === "path") continue;
        // Normalize subscription resource dynamic prefixes to OpenAPI templates
        let candidate = normalizeTemplate(rawPath);
        if (entry === "subscriptions.ts") {
          const subCandidate = candidate.startsWith("/") ? candidate : `/${candidate}`;
          if (!normalizedSpecPaths.has(subCandidate)) {
            missing.push(`${entry}: ${rawPath} (normalized: ${subCandidate})`);
          }
          continue;
        }

        if (!normalizedSpecPaths.has(candidate)) {
          missing.push(`${entry}: ${rawPath} (normalized: ${candidate})`);
        }
      }
    }

    expect(missing).toEqual([]);
  });
});
