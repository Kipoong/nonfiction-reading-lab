import { estimateReadSec, measureLength, type Passage, type PassageDraft } from "./schema";
import { seedPassages } from "./seed/index";

// Phase 1: 시드를 읽는다. Phase 3에서 이 파일의 함수 본문만 Supabase 쿼리로 바꾼다.

function toPassage(draft: PassageDraft): Passage {
  const id = `${draft.study_date}-${draft.language}-${draft.level}-${draft.slot_no}`;
  const count = measureLength(draft.language, draft.body);
  return {
    ...draft,
    id,
    word_or_char_count: count,
    est_read_sec: estimateReadSec(draft.language, count),
    questions: draft.questions.map((q, i) => ({
      ...q,
      id: `${id}-q${i + 1}`,
      passage_id: id,
      question_no: i + 1,
    })),
  };
}

const passages = seedPassages.map(toPassage);

export async function listPassages(): Promise<Passage[]> {
  return passages;
}

export async function getPassage(id: string): Promise<Passage | null> {
  return passages.find((p) => p.id === id) ?? null;
}

/** 해당 날짜에 풀 세트. 새 세트는 3일마다 나오므로 없으면 그 이전(그것도 없으면 전체) 중 가장 최근 날짜의 지문. */
export async function getDailyPassages(date: string): Promise<{ date: string; passages: Passage[] }> {
  const dates = [...new Set(passages.map((p) => p.study_date))].sort();
  const found = dates.filter((d) => d <= date).at(-1) ?? dates.at(-1) ?? date;
  return { date: found, passages: passages.filter((p) => p.study_date === found) };
}
