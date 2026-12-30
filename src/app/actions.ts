"use server";

import { z } from "zod";
import { getQuestionsByIds, searchBodies } from "@/lib/passages";
import type { Question } from "@/lib/schema";

/** 오답노트에서 다시 풀 문제를 가져온다. */
export async function fetchQuestions(ids: string[]): Promise<Question[]> {
  return getQuestionsByIds(z.array(z.string().max(64)).max(5000).parse(ids));
}

export async function searchPassages(keyword: string): Promise<string[]> {
  return searchBodies(z.string().min(1).max(100).parse(keyword));
}
