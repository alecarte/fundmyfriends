/**
 * GUARDRAIL (permanent): no round route renders without valid auth or a valid
 * invite token. Round surfaces live ONLY under /app/* (session-gated) and
 * /r/<token>/* (token-gated); middleware must cover both, deny by default.
 * Failure = escalation, never fix-to-green.
 */
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { appDir, listFiles, rel, repoRoot } from "./helpers";

const ROUND_SEGMENT = /^(r|round|rounds|raise|raises)$/;

describe("round routes are auth/token gated", () => {
  const middlewarePath = join(repoRoot(), "apps/web/middleware.ts");

  it("middleware exists and matches both protected prefixes", () => {
    expect(existsSync(middlewarePath)).toBe(true);
    const src = readFileSync(middlewarePath, "utf8");
    expect(src).toContain('"/app/:path*"');
    expect(src).toContain('"/r/:path*"');
  });

  it("middleware denies /app without a session and /r without a token", () => {
    const src = readFileSync(middlewarePath, "utf8");
    expect(src).toMatch(/hasSession/);
    expect(src).toMatch(/redirect/);
    expect(src).toMatch(/404/);
  });

  it("no round-flavored route exists outside the protected prefixes", () => {
    const offenders = listFiles(appDir(), [".tsx", ".ts"])
      .map((f) => rel(f))
      .filter((f) => {
        const segments = f.replace(/^apps\/web\/app\//, "").split("/");
        const inProtectedTree =
          segments[0] === "app" || segments[0] === "r";
        return (
          !inProtectedTree &&
          segments.slice(0, -1).some((s) => ROUND_SEGMENT.test(s))
        );
      });
    expect(offenders, `round routes outside /app|/r: ${offenders}`).toEqual([]);
  });
});
