/**
 * GUARDRAIL (permanent): billing must never reference raise amounts. No
 * percentage-of-raise fees, no carry, no billing schema coupled to rounds,
 * commitments, or amounts. Failure = escalation, never fix-to-green.
 */
import { describe, expect, it } from "vitest";
import { migrations, rel } from "./helpers";

const BILLING_TABLE = /create\s+table[^(]*\b(billing|invoice|subscription|pricing|plan)\w*\s*\(([^;]*)\)/g;
const RAISE_COUPLING = /\b(raise|round_id|commitment|holding|target_amount|amount_committed|percent|pct|bps|carry)\b/;

describe("billing is decoupled from raise amounts", () => {
  it("no billing-family table references rounds, commitments, or amounts", () => {
    for (const m of migrations()) {
      for (const match of m.sql.matchAll(BILLING_TABLE)) {
        const body = match[2];
        expect(
          RAISE_COUPLING.test(body),
          `${rel(m.path)}: billing table "${match[1]}…" references raise data: ${body.match(RAISE_COUPLING)?.[0]}`,
        ).toBe(false);
      }
    }
  });

  it("no percentage/bps fee or carry column exists anywhere in the schema", () => {
    for (const m of migrations()) {
      expect(
        /\b(fee_percent\w*|fee_pct|fee_bps|percentage_fee|platform_fee_percent\w*|carry_percent\w*|carried_interest\w*)\b/.test(m.sql),
        `${rel(m.path)} defines a percentage-based fee or carry field`,
      ).toBe(false);
    }
  });
});
