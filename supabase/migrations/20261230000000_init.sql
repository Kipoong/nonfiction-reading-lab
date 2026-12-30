-- 일일 독해 훈련: 초기 스키마 + RLS

create table public.passages (
  id uuid primary key default gen_random_uuid(),
  study_date date not null,
  language text not null check (language in ('ko', 'en')),
  level text not null check (level in ('h1', 'h2', 'h3', 'univ')),
  slot_no smallint not null check (slot_no between 1 and 5),
  topic_category text not null,
  title text not null,
  body text not null,
  translation_ko text,
  key_vocab jsonb not null default '[]'::jsonb check (jsonb_typeof(key_vocab) = 'array'),
  word_or_char_count int not null check (word_or_char_count > 0),
  est_read_sec int not null check (est_read_sec > 0),
  created_at timestamptz not null default now(),
  unique (study_date, language, level, slot_no)
);

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  passage_id uuid not null references public.passages (id) on delete cascade,
  question_no smallint not null check (question_no between 1 and 3),
  question_type text not null,
  prompt text not null,
  choices jsonb not null check (jsonb_typeof(choices) = 'array'),
  answer_index smallint not null,
  explanation text not null,
  evidence_quote text not null,
  unique (passage_id, question_no),
  -- user_attempts의 복합 FK 대상
  unique (id, passage_id),
  check (answer_index >= 0 and answer_index < jsonb_array_length(choices))
);

create table public.user_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  question_id uuid not null,
  passage_id uuid not null,
  selected_index smallint not null check (selected_index >= 0),
  is_correct boolean not null,
  read_duration_sec int not null default 0 check (read_duration_sec >= 0),
  attempted_at timestamptz not null default now(),
  -- 문제와 지문이 서로 맞는 조합만 허용
  foreign key (question_id, passage_id) references public.questions (id, passage_id) on delete cascade
);
create index user_attempts_user_idx on public.user_attempts (user_id, attempted_at desc);
create index user_attempts_question_idx on public.user_attempts (question_id);

create table public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  passage_id uuid not null references public.passages (id) on delete cascade,
  memo text not null default '',
  created_at timestamptz not null default now(),
  unique (user_id, passage_id)
);

create table public.generation_logs (
  id uuid primary key default gen_random_uuid(),
  study_date date not null,
  language text not null check (language in ('ko', 'en')),
  level text not null check (level in ('h1', 'h2', 'h3', 'univ')),
  status text not null check (status in ('success', 'partial', 'failed')),
  total_created int not null default 0,
  error_message text,
  created_at timestamptz not null default now()
);

-- 정답 여부는 클라이언트 값을 믿지 않고 DB에서 계산한다.
create function public.set_attempt_correctness()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  select q.answer_index = new.selected_index into new.is_correct
  from public.questions q
  where q.id = new.question_id;
  return new;
end;
$$;

create trigger user_attempts_correctness
before insert or update on public.user_attempts
for each row execute function public.set_attempt_correctness();

-- 권한: 기본 권한에 기대지 않고 명시한다.
revoke all on public.passages, public.questions, public.user_attempts,
  public.bookmarks, public.generation_logs from anon, authenticated;
grant select on public.passages, public.questions to authenticated;
grant select, insert, update, delete on public.user_attempts, public.bookmarks to authenticated;
grant all on public.passages, public.questions, public.user_attempts,
  public.bookmarks, public.generation_logs to service_role;

alter table public.passages enable row level security;
alter table public.questions enable row level security;
alter table public.user_attempts enable row level security;
alter table public.bookmarks enable row level security;
-- 정책이 없으므로 service_role만 접근 가능
alter table public.generation_logs enable row level security;

create policy "passages: 로그인 사용자 읽기" on public.passages
  for select to authenticated using (true);
create policy "questions: 로그인 사용자 읽기" on public.questions
  for select to authenticated using (true);

create policy "user_attempts: 본인만" on public.user_attempts
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "bookmarks: 본인만" on public.bookmarks
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
