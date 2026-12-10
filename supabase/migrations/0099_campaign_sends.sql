-- Remembers who has already been sent a one-off message, so nobody is ever emailed twice. Safe to run twice.
create table if not exists campaign_sends (
  campaign text not null,
  business_id uuid not null references businesses(id) on delete cascade,
  channel text not null default 'email',
  created_at timestamptz not null default now(),
  primary key (campaign, business_id, channel)
);
alter table campaign_sends enable row level security; -- no policies: only the admin client touches it
