# HUMAN.md — things only you can do

## ESCALATION — SPEC.md is missing (blocking nearly everything)

**Context.** The kickoff prompt says to place `fundmyfriends-v1-spec-final.md` at the
repo root as `SPEC.md` before starting. The repo, the remote, and this container were
all completely empty — no spec anywhere. SPEC.md is the single source of truth and it
outranks the kickoff prompt; without it I cannot read:

- §5 legal guardrails (inviolable — I will not guess at securities-law constraints)
- §6 data model (the first real migration)
- §7 build sequencing, §4.5 cut list
- §12.2 pre-resolved decisions, §12.4 escalation triggers, §12.5 human queue, §12.6 definition of done

**Options.**
1. **Commit `fundmyfriends-v1-spec-final.md` as `SPEC.md` at the repo root** (or paste it
   into a session). *Recommended.*
2. Tell me to proceed on the kickoff prompt alone — I'd advise against it: every
   legally significant decision would be a guess the spec was written to prevent.

**What I did meanwhile** (all specified verbatim in the kickoff prompt, none of it
guesses at the spec): full repo scaffold, operating files, CI, the five enumerated
guardrail tests, and a provisional migration containing only the two schema
constraints the kickoff prompt names (`is_binding` CHECK, append-only `events`).
Everything else is parked. **Next session with SPEC.md present resumes at
`STATE.md` → "Next tasks".**

---

## Credentials / accounts queue

Each unblocks a stubbed adapter or a deploy step. Set secrets in Vercel + GitHub
Actions (`Settings → Secrets`) — never commit them.

1. **Supabase project** — create at supabase.com, then provide `DATABASE_URL`,
   `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_ANON_KEY`. Unblocks: auth,
   migrations against a real database, RLS work.
2. **Vercel project** — import `alecarte/fundmyfriends`, root directory `apps/web`.
   Unblocks: the deployed preview URL the v0 definition requires.
3. **BetterAuth secret** — generate one: `openssl rand -base64 32` → `BETTER_AUTH_SECRET`.
4. **Dropbox Sign** — account + API key. Until then signing runs against a `STUB`
   adapter that is loudly non-real.
5. **Postmark** — account + server token + verified sender domain. Same: `STUB` until then.
6. **Network policy allowance (nice-to-have)** — this remote environment's proxy
   denies `ui.shadcn.com`, so the shadcn CLI can't fetch components; I laid the
   foundation manually and can vendor components by hand, but allowing that domain
   in the Claude environment's network policy makes UI work faster.

## Outreach drafts (kickoff says draft these in session zero)

> Drafted from the kickoff prompt's product description alone; **verify against
> SPEC §5 language before sending any of them** — especially risk phrasing.

### 1. Escrow / banking outreach email

> Subject: Escrow-style account setup for small private friends-and-family rounds
>
> Hi —
>
> I'm building FundMyFriends, software that helps founders run small, private,
> invite-only friends-and-family financing rounds (SAFE-based, no public
> solicitation, no pooled funds held by us). I'm looking for a banking partner for
> per-round wire handling: investors wire directly per instructions, and we need
> clean account structures founders can use — we never want to touch or hold funds
> ourselves.
>
> Could we set up 20 minutes to talk about whether your escrow/FBO products fit,
> and what compliance requirements you'd have for us?
>
> Thanks, Alec

### 2. Counsel referral ask

> Subject: Referral ask — startup/securities counsel for a friends-and-family
> fundraising tool
>
> Hi — I'm building a product that generates SAFEs and manages invite-only
> friends-and-family rounds for founders. I need ongoing securities counsel to
> review: our platform guardrails (no public solicitation, no transaction-based
> fees, no investment advice), our SAFE generation flow, and our terms of service.
> Do you know a lawyer who works with early-stage fintech-adjacent products and
> takes small ongoing engagements? Happy to be introduced.

### 3. Design-partner DM

> Hey — you mentioned raising a small friends-and-family round. I'm building a tool
> that handles the annoying parts: invites, commitments, generating and signing the
> SAFE, wire instructions, and keeping your backers updated afterward. Private and
> invite-only by design. Want to be one of the first founders to run a real round
> on it? You'd get white-glove help from me, and you'd shape what gets built.
