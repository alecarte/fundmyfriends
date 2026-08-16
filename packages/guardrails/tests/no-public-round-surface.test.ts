/**
 * GUARDRAIL (permanent): public-capable surfaces can never reference round
 * objects. All round/commitment/holding/document data access lives in the
 * round domain module (apps/web/lib/rounds); no file outside the protected
 * route trees (/app/*, /r/*) or the domain module itself may import it.
 * Failure = escalation, never fix-to-green.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { listFiles, rel, repoRoot } from "./helpers";

const ROUNDS_IMPORT = /from\s+["'](?:@\/lib\/rounds|\.{1,2}\/(?:\.\.\/)*lib\/rounds)/;

describe("no public surface references round objects", () => {
  it("only protected trees import the round domain module", () => {
    const web = join(repoRoot(), "apps/web");
    const offenders = listFiles(web, [".ts", ".tsx"])
      .map((f) => rel(f))
      .filter((f) => {
        const inProtected =
          f.startsWith("apps/web/app/app/") ||
          f.startsWith("apps/web/app/r/") ||
          f.startsWith("apps/web/app/api/") ||
          f.startsWith("apps/web/lib/rounds/") ||
          f === "apps/web/middleware.ts";
        if (inProtected) return false;
        return ROUNDS_IMPORT.test(readFileSync(join(repoRoot(), f), "utf8"));
      });
    expect(offenders, `public files importing round domain: ${offenders}`).toEqual([]);
  });
});
