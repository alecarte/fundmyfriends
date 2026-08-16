# STATE.md — living checkpoint

**Phase:** Session zero (partial) — **BLOCKED on SPEC.md** (see HUMAN.md ESCALATION).

## Current state

Done, verified locally, pushed to `claude/fundmyfriends-v0-kickoff-gexjpm`:

- Turborepo + pnpm workspace: `apps/web` (Next.js 16 App Router, TS, Tailwind v4), `packages/db`, `packages/guardrails`.
- shadcn foundation laid by hand (network policy blocks `ui.shadcn.com` — see DECISIONS.md); components get vendored as needed.
- Provisional migration `20260816000000_provisional_guardrail_spine.sql`: `commitments.is_binding` CHECK-false + append-only `events` (revoke + trigger). Everything else awaits SPEC §6.
- Guardrail suite `packages/guardrails` (5 permanent tests) + runtime guardrail smoke in `apps/web/e2e/guardrails.spec.ts`.
- Middleware: deny-by-default on `/app/*` (session) and `/r/*` (token), noindex both trees; robots.txt disallows.
- BetterAuth stub (`lib/auth.ts`, throws until DATABASE_URL exists), CI workflow (guardrails → lint → typecheck → unit → build; separate e2e job).
- Operating files: DECISIONS.md, HUMAN.md, CLAUDE.md.

## Next 3 tasks (in order, once SPEC.md lands)

1. Read SPEC.md end to end; reconcile everything above against §5/§6/§12 (esp. the five guardrail tests' exact semantics and the route conventions); log corrections in DECISIONS.md.
2. Replace the provisional migration with the full SPEC §6 data model (strong-model task: commitments/holdings/documents/events + RLS), keeping the two guardrail constraints intact; add DB-level guardrail tests.
3. Begin SPEC §7 week-1: auth (needs Supabase creds from HUMAN queue) + org/round CRUD + state machine skeleton.

## Blockers

- **SPEC.md missing** — blocks all product decisions. HUMAN.md has the escalation.
- Supabase project + env vars (HUMAN queue #1) — blocks live auth/migrations.
- Vercel project (HUMAN queue #2) — blocks the deployed preview URL.

## Awaiting human

See HUMAN.md: SPEC.md (escalation), Supabase, Vercel, BetterAuth secret, Dropbox Sign, Postmark, shadcn domain allowance; outreach drafts ready for review.
