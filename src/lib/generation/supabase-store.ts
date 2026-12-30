import "server-only";
import { createClient } from "@supabase/supabase-js";
import { estimateReadSec, measureLength } from "../schema";
import type { GenerationStore } from "./run-daily";

/** service_role 키를 쓰므로 RLS를 우회한다. 서버 라우트에서만 사용한다. */
export function createSupabaseStore(url: string, serviceRoleKey: string): GenerationStore {
  const db = createClient(url, serviceRoleKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const check = (step: string, error: { message: string } | null) => {
    if (error) throw new Error(`DB ${step} 실패: ${error.message}`);
  };

  return {
    async existingSlots(studyDate) {
      const { data, error } = await db.from("passages").select("language, level, slot_no").eq("study_date", studyDate);
      check("조회", error);
      return data ?? [];
    },

    async recentTitles(studyDate) {
      const { data, error } = await db
        .from("passages")
        .select("topic_category, title")
        .lte("study_date", studyDate)
        .order("study_date", { ascending: false })
        .limit(300);
      check("조회", error);
      return data ?? [];
    },

    async savePassage(draft) {
      const count = measureLength(draft.language, draft.body);
      const { data, error } = await db.rpc("save_generated_passage", {
        payload: { ...draft, word_or_char_count: count, est_read_sec: estimateReadSec(draft.language, count) },
      });
      check("저장", error);
      return data !== null;
    },

    async saveLogs(logs) {
      const { error } = await db.from("generation_logs").insert(logs);
      check("로그 저장", error);
    },
  };
}
