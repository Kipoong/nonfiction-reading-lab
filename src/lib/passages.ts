import "server-only";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { z } from "zod";
import { toKstDate } from "./date";
import {
  estimateReadSec,
  measureLength,
  type Passage,
  type PassageDraft,
  type PassageSummary,
  type Question,
} from "./schema";
import { seedPassages } from "./seed/index";
import { supabaseConfig } from "./supabase/config";
import { serverClient } from "./supabase/server";

// Supabase가 설정되어 있으면 DB에서, 아니면 샘플 지문에서 읽는다.

const SUMMARY_COLUMNS =
  "id, study_date, language, level, slot_no, topic_category, title, word_or_char_count, est_read_sec, questions(id, question_no)";
const PAGE_SIZE = 1000;
const ID_CHUNK = 100;

type DbError = { code?: string; message: string };

/** 읽을 권한이 없거나 세션이 만료되었으면 로그인 화면으로 보낸다. */
function check(error: DbError | null) {
  if (!error) return;
  if (error.code === "42501" || error.code?.startsWith("PGRST30")) redirect("/login");
  throw new Error(`지문 조회 실패: ${error.message}`);
}

async function currentDate(): Promise<string> {
  await connection();
  return toKstDate(new Date());
}

/** 최근 날짜부터, 같은 날은 국어·영어 순서로. 미리 올려 둔 지문은 그 날짜(KST)가 되어야 나온다. */
export async function listPassages(): Promise<PassageSummary[]> {
  const today = await currentDate();
  if (!supabaseConfig) return samples.filter((p) => p.study_date <= today);
  const db = await serverClient();
  const all: PassageSummary[] = [];
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await db
      .from("passages")
      .select(SUMMARY_COLUMNS)
      .lte("study_date", today)
      .order("study_date", { ascending: false })
      .order("language", { ascending: false })
      .order("slot_no")
      .order("id")
      .range(from, from + PAGE_SIZE - 1);
    check(error);
    const rows = (data ?? []) as PassageSummary[];
    all.push(...rows);
    if (rows.length < PAGE_SIZE) return all;
  }
}

export async function getPassage(id: string): Promise<Passage | null> {
  const today = await currentDate();
  if (!supabaseConfig) return samples.find((p) => p.id === id && p.study_date <= today) ?? null;
  if (!z.uuid().safeParse(id).success) return null;
  const db = await serverClient();
  const { data, error } = await db
    .from("passages")
    .select("*, questions(*)")
    .eq("id", id)
    .lte("study_date", today)
    .order("question_no", { referencedTable: "questions" })
    .maybeSingle();
  check(error);
  return data as Passage | null;
}

export async function getQuestionsByIds(ids: string[]): Promise<Question[]> {
  if (!supabaseConfig) return samples.flatMap((p) => p.questions).filter((q) => ids.includes(q.id));
  const db = await serverClient();
  const chunks = Array.from({ length: Math.ceil(ids.length / ID_CHUNK) }, (_, i) =>
    ids.slice(i * ID_CHUNK, (i + 1) * ID_CHUNK),
  );
  const results = await Promise.all(chunks.map((chunk) => db.from("questions").select("*").in("id", chunk)));
  return results.flatMap(({ data, error }) => {
    check(error);
    return (data ?? []) as Question[];
  });
}

/** 본문에 키워드가 들어 있는 지문의 id */
export async function searchBodies(keyword: string): Promise<string[]> {
  const today = await currentDate();
  if (!supabaseConfig) {
    const needle = keyword.toLowerCase();
    return samples.filter((p) => p.study_date <= today && p.body.toLowerCase().includes(needle)).map((p) => p.id);
  }
  const db = await serverClient();
  const { data, error } = await db
    .from("passages")
    .select("id")
    .lte("study_date", today)
    .ilike("body", `%${keyword.replace(/[\\%_]/g, "\\$&")}%`);
  check(error);
  return (data ?? []).map((row) => row.id as string);
}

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

const samples = seedPassages.map(toPassage).sort((a, b) => b.study_date.localeCompare(a.study_date));
