-- PROVISIONAL MIGRATION — guardrail spine only.
--
-- SPEC.md (§6 data model) was missing at session zero; see HUMAN.md ESCALATION.
-- This migration encodes ONLY the two schema constraints named verbatim in the
-- kickoff prompt, so the permanent guardrail tests assert against real DDL:
--   1. commitments.is_binding can never be true (legal guardrail).
--   2. events is append-only (event log integrity).
-- The full SPEC §6 data model will extend these tables in a later migration.
-- Nothing is deployed yet, so extending/reshaping here before first deploy is fine;
-- the two constraints themselves must never be weakened (SPEC §5 outranks all).

create extension if not exists pgcrypto;

-- Commitments: a commitment on FundMyFriends is an expression of intent, never
-- a binding obligation created by the platform. The CHECK is the legal floor.
create table public.commitments (
  id uuid primary key default gen_random_uuid(),
  -- LEGAL GUARDRAIL: the platform never creates a binding commitment.
  -- This constraint may not be weakened or dropped (SPEC §5).
  is_binding boolean not null default false,
  created_at timestamptz not null default now(),
  constraint commitments_never_binding check (is_binding = false)
);

-- Events: append-only audit log. Every state transition writes here.
create table public.events (
  id uuid primary key default gen_random_uuid(),
  occurred_at timestamptz not null default now(),
  actor_id uuid,
  event_type text not null,
  subject_type text not null,
  subject_id uuid,
  payload jsonb not null default '{}'::jsonb
);

-- Append-only enforcement, two layers:
-- 1) grants: client roles may only insert/select.
revoke all on table public.events from anon, authenticated;
grant select, insert on table public.events to authenticated;

-- 2) trigger: no role (service key included) may update or delete rows.
create or replace function public.events_block_mutation()
returns trigger
language plpgsql
as $$
begin
  raise exception 'events is append-only: % not allowed', tg_op;
end;
$$;

create trigger events_append_only
  before update or delete on public.events
  for each row execute function public.events_block_mutation();
