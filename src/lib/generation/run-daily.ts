import type { Language, Level, PassageDraft } from "../schema.ts";
import { generatePassage, type CallModel } from "./generate.ts";
import { planSet, slotKey, type Slot } from "./plan.ts";

export type GenerationLog = {
  study_date: string;
  language: Language;
  level: Level;
  status: "success" | "partial" | "failed";
  total_created: number;
  error_message: string | null;
};

export type GenerationStore = {
  existingSlots(studyDate: string): Promise<Pick<Slot, "language" | "level" | "slot_no">[]>;
  recentTitles(studyDate: string): Promise<{ topic_category: string; title: string }[]>;
  /** 같은 자리에 이미 지문이 있으면 아무것도 바꾸지 않고 false */
  savePassage(draft: PassageDraft): Promise<boolean>;
  saveLogs(logs: GenerationLog[]): Promise<void>;
};

export type DailyResult = {
  study_date: string;
  created: string[];
  skipped: string[];
  failed: { slot: string; error: string }[];
};

type Options = { studyDate: string; store: GenerationStore; callModel: CallModel; signal: AbortSignal };

/** 그 세트에서 비어 있는 자리만 만들어 저장한다. 여러 번 실행해도 결과가 같다. */
export async function runDaily({ studyDate, store, callModel, signal }: Options): Promise<DailyResult> {
  const [existing, recent] = await Promise.all([store.existingSlots(studyDate), store.recentTitles(studyDate)]);
  const taken = new Set(existing.map(slotKey));
  const plan = planSet(studyDate);
  const missing = plan.filter((slot) => !taken.has(slotKey(slot)));
  const result: DailyResult = {
    study_date: studyDate,
    created: [],
    skipped: plan.filter((slot) => taken.has(slotKey(slot))).map(slotKey),
    failed: [],
  };

  // 함수 실행 시간이 제한되어 있으므로 동시에 만들고, 한 편이 끝날 때마다 바로 저장한다.
  await Promise.all(
    missing.map(async (slot) => {
      const key = slotKey(slot);
      try {
        const avoidTitles = recent.filter((r) => r.topic_category === slot.topic_category).map((r) => r.title);
        const draft = await generatePassage({ slot, studyDate, avoidTitles, callModel, signal });
        const saved = await store.savePassage(draft);
        (saved ? result.created : result.skipped).push(key);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.error(`[generate] ${studyDate} ${key} 실패: ${message}`);
        result.failed.push({ slot: key, error: message });
      }
    }),
  );

  const logs = summarize(studyDate, missing, result);
  if (logs.length) await store.saveLogs(logs);
  return result;
}

function summarize(studyDate: string, attempted: Slot[], result: DailyResult): GenerationLog[] {
  const groups = new Map<string, Slot[]>();
  for (const slot of attempted) {
    const key = `${slot.language}-${slot.level}`;
    groups.set(key, [...(groups.get(key) ?? []), slot]);
  }
  return [...groups.values()].map((slots) => {
    const keys = slots.map(slotKey);
    const failed = result.failed.filter((f) => keys.includes(f.slot));
    return {
      study_date: studyDate,
      language: slots[0].language,
      level: slots[0].level,
      status: failed.length === 0 ? "success" : failed.length === slots.length ? "failed" : "partial",
      total_created: result.created.filter((k) => keys.includes(k)).length,
      error_message: failed.map((f) => `${f.slot}: ${f.error}`).join("\n") || null,
    };
  });
}
