/**
 * GUARDRAIL (permanent): round paths are never indexable. Middleware sets
 * X-Robots-Tag on every protected path and robots.txt disallows the trees.
 * Failure = escalation, never fix-to-green.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { repoRoot } from "./helpers";

describe("round paths are noindexed", () => {
  it("middleware stamps X-Robots-Tag: noindex on matched paths", () => {
    const src = readFileSync(join(repoRoot(), "apps/web/middleware.ts"), "utf8");
    expect(src).toMatch(/X-Robots-Tag/);
    expect(src).toMatch(/noindex,\s*nofollow/);
  });

  it("robots.ts disallows /r/ and /app/", () => {
    const src = readFileSync(join(repoRoot(), "apps/web/app/robots.ts"), "utf8");
    expect(src).toContain('"/r/"');
    expect(src).toContain('"/app/"');
    expect(src).toMatch(/disallow/i);
  });
});
