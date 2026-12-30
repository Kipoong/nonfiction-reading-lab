import type { PassageDraft } from "../schema";
import { passages as en0102 } from "./2027-01-02-en.ts";
import { passages as ko0102 } from "./2027-01-02-ko.ts";
import { passages as en0105 } from "./2027-01-05-en.ts";
import { passages as ko0105 } from "./2027-01-05-ko.ts";
import { englishPassages } from "./en.ts";
import { koreanPassages } from "./ko.ts";

// 날짜가 되지 않은 세트도 미리 넣어 둔다. 화면에는 그 날짜부터 나온다.
export const seedPassages: PassageDraft[] = [
  ...koreanPassages,
  ...englishPassages,
  ...ko0102,
  ...en0102,
  ...ko0105,
  ...en0105,
];
