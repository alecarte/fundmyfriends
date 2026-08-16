# CLAUDE.md — operating rules for FundMyFriends sessions

Read STATE.md first — it is the resume point. Do not re-derive context from the repo.

## Rule hierarchy

1. **SPEC §5 legal guardrails** — inviolable. Encoded as schema constraints + the
   permanent tests in `packages/guardrails`. Never weakened to make anything work.
   **A failing guardrail test is an escalation (SPEC §12.4.2), never a fix-to-green.**
2. SPEC §12.2 pre-resolved decisions — binding defaults.
3. Anything unlisted — decide like a competent senior engineer, log in DECISIONS.md, keep moving.

> SPEC.md was missing at session zero (see HUMAN.md ESCALATION). Until it lands,
> nothing legally significant gets built. When it lands: read it end to end,
> reconcile session-zero output against it, then follow §7 sequencing.

## Hard prohibitions (from the kickoff; SPEC §5 may add more)

Never add: a payment processor; a percentage-based fee field; a public round
surface; evaluative copy about any round. Needing one = escalation, not workaround.

## Escalation protocol

SPEC §12.4 triggers only. Write to HUMAN.md under `## ESCALATION` (context, options,
recommendation), continue non-blocked work; halt only if nothing can proceed.

## Conventions

- `/app/*` = session-gated surfaces; `/r/<token>/*` = invite-tokenized surfaces.
- All round/commitment/holding/document data access lives in `apps/web/lib/rounds/`.
- Middleware denies by default and noindexes both trees; guardrail tests enforce all of this.
- Migrations live in `packages/db/supabase/migrations`. `events` is append-only;
  every state transition writes an event.
- Stubs are honest: adapters marked `STUB` throw loudly; never fake a signature or send.

## Checkpoint discipline

Every session end or pause: update STATE.md so the next session resumes verbatim,
commit, push to the designated branch. Definition of done per SPEC §12.6 (code +
migration + tests + event coverage + empty/error states + mobile check + decision
log + preview link).

## Compute routing (summary — full protocol in kickoff prompt)

Strong model: state machine, tokens/RLS, SAFE + money math, guardrails, legal-table
migrations, arch decisions, twice-failed debugging. Mid: ordinary features. Cheap:
boilerplate from an exemplar, copy, housekeeping. Escalate a task one tier after two
failures; log it. Deterministic tools before reasoning: tsc/eslint/tests,
scaffolding CLIs, `supabase gen types`.

## Commands

`pnpm guardrails` · `pnpm lint` · `pnpm typecheck` · `pnpm test` · `pnpm build` ·
`pnpm test:e2e` (in apps/web; needs `pnpm build` first)
