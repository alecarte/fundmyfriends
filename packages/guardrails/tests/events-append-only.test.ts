/**
 * GUARDRAIL (permanent): the events log is append-only. Client roles get only
 * INSERT/SELECT, and a trigger blocks UPDATE/DELETE for every role. No
 * migration may drop either layer. Failure = escalation, never fix-to-green.
 */
import { describe, expect, it } from "vitest";
import { migrations, rel } from "./helpers";

describe("events table is append-only", () => {
  it("grants are revoked down to select+insert", () => {
    const all = migrations().map((m) => m.sql).join("\n");
    expect(all).toMatch(/revoke\s+all\s+on\s+table\s+public\.events/);
    expect(all).toMatch(/grant\s+select,\s*insert\s+on\s+table\s+public\.events/);
  });

  it("a BEFORE UPDATE OR DELETE trigger blocks mutation for all roles", () => {
    const all = migrations().map((m) => m.sql).join("\n");
    expect(all).toMatch(
      /create\s+trigger\s+events_append_only\s+before\s+update\s+or\s+delete\s+on\s+public\.events/,
    );
  });

  it("no migration re-opens update/delete or drops the enforcement", () => {
    for (const m of migrations()) {
      expect(
        /grant\s+[^;]*\b(update|delete|all)\b[^;]*on\s+table\s+public\.events/.test(m.sql),
        `${rel(m.path)} grants mutation on events`,
      ).toBe(false);
      expect(
        /drop\s+trigger[^;]*events_append_only/.test(m.sql),
        `${rel(m.path)} drops the append-only trigger`,
      ).toBe(false);
      expect(
        /drop\s+function[^;]*events_block_mutation/.test(m.sql),
        `${rel(m.path)} drops the append-only trigger function`,
      ).toBe(false);
    }
  });
});
