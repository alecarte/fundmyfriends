# DECISIONS.md — decision log

Format: date | question | choice | reasoning | reversibility.

## 2026-08-16 — SPEC.md missing at session zero

- **Question:** SPEC.md (single source of truth) was never committed; repo, remote, and container are empty. Proceed how?
- **Choice:** Escalate in HUMAN.md; build only what the kickoff prompt itself specifies verbatim (scaffold, operating files, CI, the five enumerated guardrail tests, provisional migration with the two named constraints). Do **not** guess at §5 semantics, the §6 data model, the state machine, or SAFE logic.
- **Reasoning:** The kickoff's own rule hierarchy makes SPEC §5 inviolable and orders "read SPEC.md fully before writing any code." Inventing legal guardrails for a securities-adjacent product is the exact failure mode the spec exists to prevent.
- **Reversibility:** Fully — nothing is deployed; the provisional migration can be reshaped before first deploy (its two constraints excepted).

## 2026-08-16 — Route-tree convention for protected surfaces

- **Question:** Where do round surfaces live so guardrail tests can enforce "no public surface references rounds"?
- **Choice:** `/app/*` = session-gated founder/owner surfaces; `/r/<token>/*` = invite-tokenized surfaces; all round data access lives in `apps/web/lib/rounds/`. Middleware denies by default and stamps `X-Robots-Tag: noindex` on both trees; `robots.txt` disallows them.
- **Reasoning:** A crisp structural boundary makes the "no public round surface" guardrail statically checkable and keeps the noindex rule un-forgettable.
- **Reversibility:** Medium — renaming trees later means updating middleware, tests, and links; do it before real invite links exist.

## 2026-08-16 — Guardrail tests as static architecture checks first

- **Question:** How to make the five kickoff guardrail tests real before a database harness exists?
- **Choice:** `packages/guardrails` (Vitest) asserts against real artifacts: migration DDL text, middleware source, route tree, robots. Runtime layer: Playwright smoke asserts the deny/noindex behavior over HTTP. DB-level tests (constraint firing, RLS) get added when local Supabase (docker) or a real project exists.
- **Reasoning:** Static checks are permanent, deterministic, CI-cheap, and can't be skipped for lack of infra; the e2e layer proves behavior, not just text.
- **Reversibility:** Additive — later layers extend, never replace, these.

## 2026-08-16 — shadcn foundation laid by hand

- **Question:** The remote environment's network policy 403s `ui.shadcn.com`, so `shadcn init/add` fails. 
- **Choice:** Hand-write `components.json`, `cn()`, and the standard Tailwind v4 CSS-variable theme; install primitive deps (clsx, tailwind-merge, cva, lucide, tw-animate-css) from npm (allowed). Vendor components manually as needed; asked for the domain allowance in HUMAN.md.
- **Reversibility:** Fully — once the domain is allowed, `shadcn add` works against this foundation unchanged.

## 2026-08-16 — Auth stub shape

- **Question:** BetterAuth is mandated but no database exists yet.
- **Choice:** `lib/auth.ts` exports `getAuth()` which throws a clear `STUB:` error at first use (never at import), constructed from `DATABASE_URL` when present.
- **Reasoning:** Honest stub rule — builds stay green, nothing fakes an auth check.
- **Reversibility:** Fully.
