/**
 * Invite tokens gate all /r/<token>/... round surfaces.
 * Structural plausibility check only — middleware uses it as a coarse gate;
 * real validation (lookup, expiry, revocation) happens server-side in the
 * route once SPEC §6 lands. Token shape: >=20 chars of url-safe base64.
 */
const TOKEN_SHAPE = /^[A-Za-z0-9_-]{20,}$/;

export function isPlausibleInviteToken(token: string): boolean {
  return TOKEN_SHAPE.test(token);
}
