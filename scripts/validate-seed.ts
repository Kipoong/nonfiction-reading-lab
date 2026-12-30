import { measureLength, passageDraftSchema } from "../src/lib/schema.ts";
import { seedPassages } from "../src/lib/seed/index.ts";

let failed = false;
const seen = new Set<string>();

for (const p of seedPassages) {
  const key = `${p.study_date} ${p.language} ${p.level} #${p.slot_no}`;
  const messages = passageDraftSchema.safeParse(p).error?.issues.map((i) => `${i.path.join(".")} ${i.message}`) ?? [];
  if (seen.has(key)) messages.push("(study_date, language, level, slot_no) 중복");
  seen.add(key);
  if (messages.length) failed = true;
  console.log(`${messages.length ? "FAIL" : "ok  "} ${key} 분량 ${measureLength(p.language, p.body)} ${messages.join(" / ")}`);
}

process.exit(failed ? 1 : 0);
