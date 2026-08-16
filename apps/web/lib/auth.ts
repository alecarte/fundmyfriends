/**
 * BetterAuth server instance — STUB until a Supabase project exists.
 *
 * HUMAN queue: create the Supabase project and set DATABASE_URL +
 * BETTER_AUTH_SECRET (see HUMAN.md). Until then this throws at first use,
 * never at import time, so builds stay green without faking auth.
 */
import { betterAuth } from "better-auth";
import { Pool } from "pg";

function createAuth(url: string) {
  return betterAuth({
    database: new Pool({ connectionString: url }),
    emailAndPassword: { enabled: true },
  });
}

let _auth: ReturnType<typeof createAuth> | null = null;

export function getAuth() {
  if (_auth) return _auth;
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "STUB: auth is not configured. Set DATABASE_URL and BETTER_AUTH_SECRET (see HUMAN.md).",
    );
  }
  _auth = createAuth(url);
  return _auth;
}
