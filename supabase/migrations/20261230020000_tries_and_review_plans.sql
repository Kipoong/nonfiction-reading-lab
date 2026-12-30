-- 문제마다 최대 3번 풀 수 있다. 몇 번째 시도인지 기록한다.
alter table public.user_attempts
  add column try_no smallint not null default 1 check (try_no between 1 and 3);

-- 달력에서 고른 복습 날짜
create table public.review_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  passage_id uuid not null references public.passages (id) on delete cascade,
  review_date date not null,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (user_id, passage_id, review_date)
);
create index review_plans_user_date_idx on public.review_plans (user_id, review_date);

revoke all on public.review_plans from anon, authenticated;
grant select, insert, update, delete on public.review_plans to authenticated;
grant all on public.review_plans to service_role;

alter table public.review_plans enable row level security;
create policy "review_plans: 본인만" on public.review_plans
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
