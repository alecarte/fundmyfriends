/**
 * GUARDRAIL (permanent): the platform can never mark a commitment binding.
 * `commitments.is_binding` is constrained to false at the schema level, and no
 * migration may weaken or drop that constraint. A failure here is an
 * escalation (SPEC 12.4.2) — never edit this test to get green.
 */
import { describe, expect, it } from "vitest";
import { migrations, rel } from "./helpers";

describe("commitments.is_binding can never be true", () => {
  it("a migration defines the CHECK (is_binding = false) constraint", () => {
    const defining = migrations().filter((m) =>
      /check\s*\(\s*is_binding\s*=\s*false\s*\)/.test(m.sql),
    );
    expect(defining.length).toBeGreaterThan(0);
  });

  it("no migration drops or weakens the constraint", () => {
    for (const m of migrations()) {
      expect(
        /drop\s+constraint[^;]*commitments_never_binding/.test(m.sql),
        `${rel(m.path)} drops commitments_never_binding`,
      ).toBe(false);
      expect(
        /alter\s+(?:table[^;]*commitments[^;]*)?column\s+is_binding/.test(m.sql),
        `${rel(m.path)} alters the is_binding column`,
      ).toBe(false);
      expect(
        /update\s+[^;]*commitments[^;]*set\s+[^;]*is_binding\s*=\s*true/.test(m.sql),
        `${rel(m.path)} tries to set is_binding = true`,
      ).toBe(false);
    }
  });
});
