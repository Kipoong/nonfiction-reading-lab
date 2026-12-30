-- 선택: 공개 데모 모드. 로그인하지 않은 방문자도 지문과 문제를 읽을 수 있게 한다.
-- 필요할 때만 Supabase SQL Editor에서 직접 실행한다.
grant select on public.passages, public.questions to anon;
create policy "passages: 공개 데모 읽기" on public.passages for select to anon using (true);
create policy "questions: 공개 데모 읽기" on public.questions for select to anon using (true);
