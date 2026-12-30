import type { PassageDraft } from "../schema";
import { englishPassages } from "./en.ts";
import { koreanPassages } from "./ko.ts";

export const seedPassages: PassageDraft[] = [...koreanPassages, ...englishPassages];
