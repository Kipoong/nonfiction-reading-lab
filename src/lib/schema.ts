import { z } from "zod";

export const LEVELS = ["h1", "h2", "h3", "univ"] as const;
export const LANGUAGES = ["ko", "en"] as const;
export const CATEGORIES = ["인문", "사회", "경제", "법", "과학", "기술", "예술", "철학"] as const;
export const QUESTION_TYPES = ["main_idea", "detail", "inference", "vocab"] as const;

export const EXPRESSION_KINDS = ["word", "phrase", "idiom", "collocation", "phrasal_verb", "slang"] as const;

export type Level = (typeof LEVELS)[number];
export type Language = (typeof LANGUAGES)[number];
export type Category = (typeof CATEGORIES)[number];
export type QuestionType = (typeof QUESTION_TYPES)[number];
export type ExpressionKind = (typeof EXPRESSION_KINDS)[number];

/** 하루 세트: 국어는 고3 수능형으로 고정, 영어는 네 수준을 섞는다. */
export const KOREAN_LEVEL: Level = "h3";

export const LEVEL_LABEL: Record<Level, string> = { h1: "고1", h2: "고2", h3: "고3", univ: "수능" };
export const LANGUAGE_LABEL: Record<Language, string> = { ko: "국어", en: "영어" };
export const QUESTION_TYPE_LABEL: Record<QuestionType, string> = {
  main_idea: "주제·요지",
  detail: "세부 정보",
  inference: "추론",
  vocab: "어휘·문맥",
};

export const EXPRESSION_KIND_LABEL: Record<ExpressionKind, string> = {
  word: "단어",
  phrase: "구문",
  idiom: "숙어·관용 표현",
  collocation: "콜로케이션",
  phrasal_verb: "구동사",
  slang: "슬랭",
};

/** 틀려도 문제마다 이 횟수까지 답을 고를 수 있다. */
export const MAX_TRIES = 3;

/** 국어는 공백 포함 글자 수(문단 구분 제외), 영어는 단어 수. */
export const LENGTH_RANGE: Record<Language, Record<Level, readonly [number, number]>> = {
  ko: { h1: [700, 900], h2: [950, 1200], h3: [1300, 1700], univ: [1800, 2500] },
  en: { h1: [150, 200], h2: [220, 280], h3: [300, 400], univ: [450, 650] },
};

export function splitParagraphs(text: string): string[] {
  return text.split(/\n{2,}/);
}

export function measureLength(language: Language, body: string): number {
  return language === "ko"
    ? splitParagraphs(body).join("").length
    : body.trim().split(/\s+/).length;
}

export function estimateReadSec(language: Language, length: number): number {
  // 국어 분당 약 480자, 영어 분당 약 140단어 기준
  return Math.round((length / (language === "ko" ? 480 : 140)) * 60);
}

export const questionDraftSchema = z
  .object({
    question_type: z.enum(QUESTION_TYPES),
    prompt: z.string().min(1),
    choices: z.array(z.string().min(1)).min(4).max(5),
    answer_index: z.int().min(0),
    explanation: z.string().min(1),
    evidence_quote: z.string().min(1),
  })
  .refine((q) => q.answer_index < q.choices.length, "answer_index가 선택지 범위를 벗어났습니다")
  .refine((q) => new Set(q.choices).size === q.choices.length, "중복된 선택지가 있습니다");

/** 시드와 LLM 응답(Phase 2)이 함께 통과해야 하는 규칙. */
export const passageDraftSchema = z
  .object({
    study_date: z.iso.date(),
    language: z.enum(LANGUAGES),
    level: z.enum(LEVELS),
    slot_no: z.int().min(1).max(5),
    topic_category: z.enum(CATEGORIES),
    title: z.string().min(1),
    body: z.string().min(1),
    translation_ko: z.string().min(1).nullable(),
    key_vocab: z
      .array(z.object({ kind: z.enum(EXPRESSION_KINDS), term: z.string().min(1), meaning: z.string().min(1) }))
      .min(5)
      .max(10),
    questions: z.array(questionDraftSchema).min(2).max(3),
  })
  .superRefine((p, ctx) => {
    const fail = (message: string) => ctx.addIssue({ code: "custom", message });
    const paragraphs = splitParagraphs(p.body);

    const [min, max] = LENGTH_RANGE[p.language][p.level];
    const length = measureLength(p.language, p.body);
    if (length < min || length > max) fail(`분량 ${length}이(가) ${min}~${max} 범위를 벗어났습니다`);

    p.questions.forEach((q, i) => {
      if (!paragraphs.some((text) => text.includes(q.evidence_quote))) {
        fail(`${i + 1}번 문제의 evidence_quote가 지문의 한 문단 안에 없습니다`);
      }
    });

    if (p.language === "ko" && p.questions.some((q) => q.choices.length !== 5)) {
      fail("국어는 수능 형식에 맞춰 5지선다여야 합니다");
    }

    if (p.language === "en") {
      if (!p.translation_ko || splitParagraphs(p.translation_ko).length !== paragraphs.length) {
        fail("한국어 해석의 문단 수가 원문과 다릅니다");
      }
    }
  });

export type PassageDraft = z.infer<typeof passageDraftSchema>;

export type Question = PassageDraft["questions"][number] & {
  id: string;
  passage_id: string;
  question_no: number;
};

/** 목록과 통계에 필요한 정보. 본문과 문제 내용은 담지 않는다. */
export type PassageSummary = Pick<
  Passage,
  | "id"
  | "study_date"
  | "language"
  | "level"
  | "slot_no"
  | "topic_category"
  | "title"
  | "word_or_char_count"
  | "est_read_sec"
> & { questions: Pick<Question, "id" | "question_no">[] };

export type Passage = Omit<PassageDraft, "questions"> & {
  id: string;
  word_or_char_count: number;
  est_read_sec: number;
  questions: Question[];
};
