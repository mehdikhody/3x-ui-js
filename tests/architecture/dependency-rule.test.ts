import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const SRC_DIR = path.resolve(process.cwd(), "src");

function collectTsFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      results.push(...collectTsFiles(full));
    } else if (entry.endsWith(".ts")) {
      results.push(full);
    }
  }
  return results;
}

function extractSpecifiers(source: string): string[] {
  const specs: string[] = [];
  const patterns = [
    /(?:import|export)\s+(?:type\s+)?(?:[\s\S]*?\s+from\s+)?["']([^"']+)["']/g,
    /import\s*\(\s*["']([^"']+)["']\s*\)/g,
  ];
  for (const re of patterns) {
    let match: RegExpExecArray | null;
    while ((match = re.exec(source)) !== null) {
      if (match[1]) specs.push(match[1]);
    }
  }
  return specs;
}

function classifyLayer(absPath: string): string {
  const rel = path.relative(SRC_DIR, absPath).replace(/\\/g, "/");
  if (rel.startsWith("core/")) return "core";
  if (rel.startsWith("transport/")) return "transport";
  if (rel.startsWith("resources/")) return "resources";
  if (rel.startsWith("generated/")) return "generated";
  if (rel.startsWith("types/")) return "types";
  if (rel === "client.ts") return "client";
  if (rel === "index.ts") return "index";
  return rel;
}

const FORBIDDEN_IMPORTS: Record<string, Set<string>> = {
  core: new Set(["transport", "resources", "generated", "types", "client", "index"]),
  transport: new Set(["resources", "generated", "client", "index"]),
  resources: new Set(["transport", "client", "index"]),
  generated: new Set(["transport", "resources", "client", "index"]),
};

describe("Clean Architecture dependency rule", () => {
  it("enforces inward-only layer imports across src/", () => {
    const violations: string[] = [];
    for (const file of collectTsFiles(SRC_DIR)) {
      const fromLayer = classifyLayer(file);
      const forbidden = FORBIDDEN_IMPORTS[fromLayer];
      if (!forbidden) continue;

      const source = readFileSync(file, "utf8");
      for (const specifier of extractSpecifiers(source)) {
        if (!specifier.startsWith(".")) continue;
        const resolved = path.resolve(path.dirname(file), specifier);
        const toLayer = classifyLayer(resolved);
        if (forbidden.has(toLayer)) {
          violations.push(
            `${path.relative(process.cwd(), file)} (${fromLayer}) -> ${specifier} (${toLayer})`,
          );
        }
      }
    }

    expect(violations).toEqual([]);
  });
});
