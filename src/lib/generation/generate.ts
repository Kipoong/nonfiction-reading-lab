import { passageDraftSchema, type PassageDraft } from "../schema.ts";
import { slotKey, type Slot } from "./plan.ts";
import { buildPrompt, buildRevisionPrompt, toDraft, type ModelOutput } from "./prompt.ts";

const MAX_RETRIES = 2;

/** 모델의 출력이 쓸 수 없는 상태. 다시 요청하면 나아질 수 있다. */
export class UnusableOutputError extends Error {}

/** 모델 호출. API 자체의 오류(인증·한도 등)는 그대로 던지고, 출력이 문제면 UnusableOutputError를 던진다. */
export type CallModel = (slot: Slot, prompt: string, signal: AbortSignal) => Promise<ModelOutput>;

type Options = { slot: Slot; studyDate: string; avoidTitles: string[]; callModel: CallModel; signal: AbortSignal };

/** 지문 1편을 만들고 검증한다. 검증에 걸리면 문제점을 알려 주며 최대 2회 다시 만든다. */
export async function generatePassage({ slot, studyDate, avoidTitles, callModel, signal }: Options): Promise<PassageDraft> {
  const basePrompt = buildPrompt(slot, avoidTitles, pickAnswerPositions(slot));
  let previous: ModelOutput | null = null;
  let problems: string[] = [];

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    if (signal.aborted) throw new Error(`시간 제한에 걸렸습니다. 마지막 문제: ${problems.join(", ") || "없음"}`);
    try {
      const output = await callModel(slot, buildRevisionPrompt(basePrompt, previous, problems), signal);
      const checked = passageDraftSchema.safeParse(toDraft(slot, studyDate, output));
      if (checked.success) return checked.data;
      previous = output;
      problems = checked.error.issues.map((i) => [i.path.join("."), i.message].filter(Boolean).join(": "));
    } catch (error) {
      if (!(error instanceof UnusableOutputError)) throw error;
      problems = [error.message];
    }
    console.warn(`[generate] ${studyDate} ${slotKey(slot)} 시도 ${attempt + 1} 실패: ${problems.join(" / ")}`);
  }
  throw new Error(`${MAX_RETRIES + 1}회 시도 모두 검증 실패: ${problems.join(" / ")}`);
}

/** 모델에게 맡기면 정답이 특정 번호로 쏠리므로 위치를 미리 정해 준다. */
function pickAnswerPositions(slot: Slot): number[] {
  const choices = slot.language === "ko" ? 5 : 4;
  const count = slot.language === "ko" || slot.level === "h3" || slot.level === "univ" ? 3 : 2;
  return Array.from({ length: count }, () => Math.floor(Math.random() * choices));
}
