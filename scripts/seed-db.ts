// 샘플 지문을 Supabase에 넣는다. 이미 지문이 있는 자리는 건너뛴다. 실행: npm run seed:db
import { createClient } from "@supabase/supabase-js";
import { estimateReadSec, measureLength } from "../src/lib/schema.ts";
import { seedPassages } from "../src/lib/seed/index.ts";

const { NEXT_PUBLIC_SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: key } = process.env;
if (!url || !key) throw new Error(".env.local에 NEXT_PUBLIC_SUPABASE_URL과 SUPABASE_SERVICE_ROLE_KEY를 넣어 주세요");

const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
let created = 0;
for (const draft of seedPassages) {
  const count = measureLength(draft.language, draft.body);
  const { data, error } = await db.rpc("save_generated_passage", {
    payload: { ...draft, word_or_char_count: count, est_read_sec: estimateReadSec(draft.language, count) },
  });
  if (error) throw new Error(`${draft.title}: ${error.message}`);
  if (data !== null) created++;
}
console.log(`새로 넣은 지문 ${created}편, 이미 있던 자리 ${seedPassages.length - created}편`);
