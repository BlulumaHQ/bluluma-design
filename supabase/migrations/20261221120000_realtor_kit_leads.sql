-- /realtor-kit leads, consent record and unsubscribe (project bluluma-central-cms, uzdjwpkgldzhnoxjeyrw).
-- NOT applied yet. Run once in the Supabase SQL editor before the form can save anything.
-- RLS is on with no policies: only the service-role key (the Netlify functions) and the dashboard can read it.

create table if not exists public.realtor_kit_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  brand text not null default 'Bluluma',
  source text not null default 'realtor-kit',
  email text not null check (email = lower(email)),
  name text not null,
  brokerage text not null,
  consent_given boolean not null default false,
  consent_text text,
  consent_text_version text,
  consent_language text,
  consent_at timestamptz,
  unsubscribe_token uuid not null unique default gen_random_uuid(),
  unsubscribed_at timestamptz,
  email_0_sent_at timestamptz,
  email_3_sent_at timestamptz,
  email_7_sent_at timestamptz,
  unique (brand, source, email)
);

alter table public.realtor_kit_leads enable row level security;
revoke all on public.realtor_kit_leads from anon, authenticated;

-- The only rows that may ever receive follow-up or marketing email.
create or replace view public.realtor_kit_marketing_list with (security_invoker = true) as
  select id, created_at, brand, source, email, name, brokerage, consent_at, consent_text_version,
         consent_language, unsubscribe_token
  from public.realtor_kit_leads
  where consent_given and unsubscribed_at is null;

revoke all on public.realtor_kit_marketing_list from anon, authenticated;
