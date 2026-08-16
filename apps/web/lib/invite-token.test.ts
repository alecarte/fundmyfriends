import { describe, expect, it } from "vitest";
import { isPlausibleInviteToken } from "./invite-token";

describe("isPlausibleInviteToken", () => {
  it("accepts url-safe tokens of 20+ chars", () => {
    expect(isPlausibleInviteToken("abcDEF123456789_-abcd")).toBe(true);
  });
  it("rejects short, empty, or unsafe values", () => {
    expect(isPlausibleInviteToken("")).toBe(false);
    expect(isPlausibleInviteToken("short")).toBe(false);
    expect(isPlausibleInviteToken("has spaces here padded out")).toBe(false);
    expect(isPlausibleInviteToken("semi;colon".padEnd(25, "x"))).toBe(false);
  });
});
