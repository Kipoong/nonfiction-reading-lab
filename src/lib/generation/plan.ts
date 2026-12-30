import { setIndex } from "../cycle.ts";
import { CATEGORIES, KOREAN_LEVEL, LEVELS, type Category, type Language, type Level } from "../schema.ts";

export type Slot = { language: Language; level: Level; slot_no: number; topic_category: Category };

export const slotKey = (s: Pick<Slot, "language" | "level" | "slot_no">) => `${s.language}-${s.level}-${s.slot_no}`;

/**
 * 한 세트 10편(국어 5 + 영어 5)의 난이도와 분야를 날짜만으로 정한다.
 * 같은 날짜는 언제나 같은 결과이므로, 다시 실행하면 빠진 자리만 채울 수 있다.
 */
export function planSet(studyDate: string): Slot[] {
  const index = setIndex(studyDate);
  const cycle = <T,>(list: readonly T[], i: number) => list[((i % list.length) + list.length) % list.length];
  // 10자리에 8개 분야를 이어서 배치하면 세트마다 모든 분야가 나오고, 과목 안에서는 겹치지 않는다.
  const category = (i: number) => cycle(CATEGORIES, index * 5 + i);

  const korean = [0, 1, 2, 3, 4].map((i): Slot => ({
    language: "ko",
    level: KOREAN_LEVEL,
    slot_no: i + 1,
    topic_category: category(i),
  }));
  // 네 수준을 한 편씩 넣고, 남는 한 편은 세트마다 돌아가며 정한다.
  const english = [...LEVELS, cycle(LEVELS, index)]
    .sort((a, b) => LEVELS.indexOf(a) - LEVELS.indexOf(b))
    .map((level, i): Slot => ({ language: "en", level, slot_no: i + 1, topic_category: category(5 + i) }));

  return [...korean, ...english];
}
