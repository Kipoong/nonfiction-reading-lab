/** 영어 문단을 문장으로 나눈다. */
export function splitSentences(text: string): string[] {
  return text.split(/(?<=[.!?][”’"')]*)\s+(?=[“‘"'(]*[A-Z0-9])/).filter(Boolean);
}

const normalize = (word: string) =>
  word
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/[^a-z0-9']/g, "")
    .replace(/^'+|'+$/g, "");

const toWords = (text: string) => text.split(/[\s\-–—]+/).filter((w) => normalize(w));

export type WordMatch = { word: string; matched: boolean };

/** 원문의 각 단어가 말한 내용에 순서대로 들어 있는지 표시한다(최장 공통 부분 수열). */
export function compareSpeech(expected: string, spoken: string): WordMatch[] {
  const words = toWords(expected);
  const a = words.map(normalize);
  const b = toWords(spoken).map(normalize);
  const length = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      length[i][j] = a[i] === b[j] ? length[i + 1][j + 1] + 1 : Math.max(length[i + 1][j], length[i][j + 1]);
    }
  }
  const result: WordMatch[] = [];
  let j = 0;
  for (let i = 0; i < a.length; i++) {
    while (j < b.length && a[i] !== b[j] && length[i][j + 1] === length[i][j]) j++;
    const matched = j < b.length && a[i] === b[j] && length[i][j] === length[i + 1][j + 1] + 1;
    result.push({ word: words[i], matched });
    if (matched) j++;
  }
  return result;
}
