-- Ratings of Yebo itself: one from each business owner, and one from each client link. Safe to run twice.
create table if not exists yebo_ratings (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('owner', 'client')),
  stars int not null check (stars between 1 and 5),
  comment text check (comment is null or char_length(comment) <= 500),
  business_id uuid references businesses(id) on delete cascade,
  document_id uuid references documents(id) on delete cascade,
  created_at timestamptz not null default now(),
  check ((kind = 'owner' and business_id is not null) or (kind = 'client' and document_id is not null))
);
-- The database itself stops anyone rating twice: one owner rating per business, one client rating per quote or invoice link.
create unique index if not exists yebo_ratings_owner_once on yebo_ratings (business_id) where kind = 'owner';
create unique index if not exists yebo_ratings_client_once on yebo_ratings (document_id) where kind = 'client';
alter table yebo_ratings enable row level security; -- no policies: only server code using the admin client reads or writes it
