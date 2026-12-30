import { z } from "zod";
import { EXPRESSION_KINDS, LENGTH_RANGE, QUESTION_TYPES, type PassageDraft } from "../schema.ts";
import type { Slot } from "./plan.ts";

const questionSchema = z.object({
  question_type: z.enum(QUESTION_TYPES),
  prompt: z.string(),
  choices: z.array(z.string()),
  answer_index: z.int().describe("정답 선택지의 0부터 시작하는 순번"),
  explanation: z.string(),
  evidence_quote: z.string().describe("지문의 한 문단에서 글자 그대로 옮긴 연속된 구절"),
});

const expressionsSchema = z.array(
  z.object({ kind: z.enum(EXPRESSION_KINDS), term: z.string(), meaning: z.string() }),
);

const koreanOutput = z.object({
  title: z.string(),
  paragraphs: z.array(z.string()),
  key_vocab: expressionsSchema,
  questions: z.array(questionSchema),
});

const englishOutput = z.object({
  title: z.string(),
  paragraphs: z.array(z.object({ en: z.string(), ko: z.string().describe("이 문단의 한국어 해석") })),
  key_vocab: expressionsSchema,
  questions: z.array(questionSchema),
});

export type ModelOutput = z.infer<typeof koreanOutput> | z.infer<typeof englishOutput>;

export const outputSchemaFor = (slot: Slot): z.ZodType<ModelOutput> =>
  slot.language === "ko" ? koreanOutput : englishOutput;

const oneLine = (text: string) => text.replace(/\s+/g, " ").trim();

export function toDraft(slot: Slot, studyDate: string, output: ModelOutput): PassageDraft {
  const join = (paragraphs: string[]) => paragraphs.map(oneLine).join("\n\n");
  return {
    ...slot,
    study_date: studyDate,
    title: oneLine(output.title),
    body: join(output.paragraphs.map((p) => (typeof p === "string" ? p : p.en))),
    translation_ko:
      slot.language === "en" ? join(output.paragraphs.map((p) => (typeof p === "string" ? "" : p.ko))) : null,
    key_vocab: output.key_vocab,
    questions: output.questions.map((q) => ({ ...q, evidence_quote: oneLine(q.evidence_quote) })),
  };
}

export const SYSTEM_PROMPT = `당신은 한국 고등학생을 위한 독해 지문과 문제를 만드는 출제자입니다.

지문
- 모든 지문은 새로 씁니다. 수능·모의평가·학력평가·교재의 지문이나 문제를 옮기거나 바꿔 쓰지 않습니다.
- 널리 확립된 사실만 다룹니다. 확실하지 않은 수치, 연도, 인용, 연구 결과는 넣지 않습니다.
- 하나의 중심 물음을 두고 개념, 원리, 비교, 한계가 이어지도록 전개합니다. 제목·소제목·목록·마크업은 본문에 넣지 않습니다.

문제
- 지문만 읽고 풀 수 있어야 하고, 정답은 하나뿐이어야 합니다. 오답은 지문을 잘못 읽었을 때 고를 만한 내용으로 만듭니다.
- 선택지끼리 길이와 어투를 비슷하게 맞춥니다. 선택지 앞에 번호를 붙이지 않습니다.
- explanation은 한국어 존댓말로 정답의 이유와 오답이 틀린 이유를 설명합니다. 선택지를 번호가 아니라 내용으로 가리킵니다.
- evidence_quote는 정답의 근거가 되는 구절을 지문의 한 문단에서 글자 하나 바꾸지 않고 옮깁니다. 문단을 넘어가거나 중간을 생략하지 않습니다.

표현 정리(key_vocab)
- 지문에 실제로 나온 표현 7~9개를 고르고 뜻은 한국어로 풀이합니다.
- kind는 word(단어), phrase(구문), idiom(숙어·관용 표현), collocation(콜로케이션), phrasal_verb(구동사), slang(슬랭) 가운데 고르고 여러 종류를 섞습니다.
- 슬랭은 지문에 자연스럽게 쓰였을 때만 넣고, 넣으려고 지문을 억지로 바꾸지 않습니다.`;

const LEVEL_GUIDE = {
  h1: "고등학교 1학년 수준. 일상적이거나 익숙한 소재, 짧고 분명한 문장, 기본 어휘.",
  h2: "고등학교 2학년 수준. 설명문 중심, 관계절과 분사구문을 섞고 추상적인 개념을 한두 개 다룸.",
  h3: "고등학교 3학년 수준. 논지가 분명한 논설·설명문, 추상적 어휘와 복합적인 문장 구조.",
  univ: "대학수학능력시험 고난도 문항에 준하는 수준. 학술적인 소재, 서로 다른 관점의 비교, 함축적인 표현.",
} as const;

export function buildPrompt(slot: Slot, avoidTitles: string[], answerPositions: number[]): string {
  const [min, max] = LENGTH_RANGE[slot.language][slot.level];
  const target = Math.round((min + max) / 2 / 10) * 10;
  const positions = answerPositions.map((p, i) => `${i + 1}번 문제는 ${p}`).join(", ");

  const lines =
    slot.language === "ko"
      ? [
          "국어 비문학 지문 1편과 문제 3개를 만들어 주세요.",
          `- 분야: ${slot.topic_category}`,
          "- 형식: 대학수학능력시험 국어 독서 영역. 정보가 촘촘하고 개념 사이의 관계를 따져야 풀리는 고3 수준",
          `- 분량: 공백을 포함해 ${min}~${max}자, 목표 ${target}자. 5문단으로 나누고 한 문단을 ${Math.round(target / 5)}자 안팎으로 씁니다.`,
          "- 문제: 모두 5지선다. 내용 일치 또는 전개 방식 1개, 추론 1개, 지문의 원리를 새로운 사례에 적용하는 문제 1개",
          "- key_vocab: 어려운 단어·개념어, 독해에 도움이 되는 구문, 관용 표현, 자주 함께 쓰이는 말",
        ]
      : [
          "영어 독해 지문 1편과 문제를 만들어 주세요.",
          `- 분야: ${slot.topic_category}`,
          `- 난이도: ${LEVEL_GUIDE[slot.level]}`,
          `- 분량: 영어 ${min}~${max}단어, 목표 ${target}단어`,
          `- 문제: ${answerPositions.length}개, 모두 4지선다. prompt와 choices는 영어, explanation은 한국어로 씁니다.`,
          "- paragraphs의 ko에는 같은 문단의 자연스러운 한국어 해석을 씁니다.",
          "- key_vocab: 구동사·콜로케이션·숙어를 우선하고 핵심 단어도 두 개쯤 넣습니다.",
        ];

  lines.push(`- 정답 위치(answer_index): ${positions}`);
  if (avoidTitles.length) {
    lines.push("- 최근에 나온 다음 지문과 소재가 겹치지 않게 합니다:", ...avoidTitles.map((t) => `  - ${t}`));
  }
  return lines.join("\n");
}

export function buildRevisionPrompt(basePrompt: string, previous: ModelOutput | null, problems: string[]): string {
  if (!previous) return basePrompt;
  return [
    basePrompt,
    "",
    "아래는 앞서 만든 결과입니다. 잘된 부분은 살리고 문제점을 고쳐 전체를 다시 출력해 주세요.",
    "본문을 고치면 evidence_quote도 고친 본문과 글자 그대로 일치해야 합니다.",
    "",
    "문제점",
    ...problems.map((p) => `- ${p}`),
    "",
    "앞선 결과",
    JSON.stringify(previous),
  ].join("\n");
}
