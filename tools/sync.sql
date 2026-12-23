create table if not exists public.study(
 owner uuid primary key references auth.users(id) on delete cascade,
 payload jsonb not null,
 updated_at timestamptz not null default now()
);
alter table public.study enable row level security;
revoke all on table public.study from public,anon,authenticated;
grant select, insert, update on table public.study to authenticated;
drop policy if exists own on public.study;
create policy own on public.study for all to authenticated using(auth.uid()=owner) with check(auth.uid()=owner);
