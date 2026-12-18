-- "Did they pay you?" check-ins: remembers when Yebo asked an owner about an unpaid quote or invoice, and what they said.
create table if not exists public.payment_checks (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null references public.documents(id) on delete cascade,
  business_id uuid not null,
  channel text not null default 'email',
  asked_at timestamptz not null default now(),
  answered text,
  answered_at timestamptz
);
create index if not exists payment_checks_document_idx on public.payment_checks (document_id, asked_at desc);
create index if not exists payment_checks_business_idx on public.payment_checks (business_id, asked_at desc);
alter table public.payment_checks enable row level security;

drop policy if exists "owners read their payment checks" on public.payment_checks;
create policy "owners read their payment checks" on public.payment_checks for select
  using (exists (select 1 from public.documents d join public.businesses b on b.id = d.business_id where d.id = payment_checks.document_id and b.owner_id = auth.uid()));
drop policy if exists "owners add their payment checks" on public.payment_checks;
create policy "owners add their payment checks" on public.payment_checks for insert
  with check (exists (select 1 from public.documents d join public.businesses b on b.id = d.business_id where d.id = payment_checks.document_id and b.owner_id = auth.uid()));
