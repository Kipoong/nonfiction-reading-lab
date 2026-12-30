-- 지문과 문제를 한 트랜잭션으로 저장한다. 같은 자리에 지문이 이미 있으면 null을 돌려준다.
create function public.save_generated_passage(payload jsonb)
returns uuid
language plpgsql
set search_path = ''
as $$
declare
  new_id uuid;
begin
  insert into public.passages (
    study_date, language, level, slot_no, topic_category, title, body,
    translation_ko, key_vocab, word_or_char_count, est_read_sec
  )
  values (
    (payload->>'study_date')::date, payload->>'language', payload->>'level',
    (payload->>'slot_no')::smallint, payload->>'topic_category', payload->>'title', payload->>'body',
    payload->>'translation_ko', payload->'key_vocab',
    (payload->>'word_or_char_count')::int, (payload->>'est_read_sec')::int
  )
  on conflict (study_date, language, level, slot_no) do nothing
  returning id into new_id;

  if new_id is null then
    return null;
  end if;

  insert into public.questions (
    passage_id, question_no, question_type, prompt, choices, answer_index, explanation, evidence_quote
  )
  select new_id, item.no, item.q->>'question_type', item.q->>'prompt', item.q->'choices',
    (item.q->>'answer_index')::smallint, item.q->>'explanation', item.q->>'evidence_quote'
  from jsonb_array_elements(payload->'questions') with ordinality as item (q, no);

  return new_id;
end;
$$;

revoke all on function public.save_generated_passage(jsonb) from public, anon, authenticated;
grant execute on function public.save_generated_passage(jsonb) to service_role;
