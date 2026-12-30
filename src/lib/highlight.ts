export type Evidence = { no: number; quote: string };
export type Segment = { text: string; nos: number[] };

/** 문단을 근거 문장 경계로 나눈다. 근거끼리 겹쳐도 각 조각에 해당 문제 번호가 모두 붙는다. */
export function splitByEvidence(paragraph: string, evidence: Evidence[]): Segment[] {
  const ranges = evidence
    .map(({ no, quote }) => ({ no, start: paragraph.indexOf(quote), length: quote.length }))
    .filter((r) => r.start >= 0)
    .map((r) => ({ no: r.no, start: r.start, end: r.start + r.length }));

  const cuts = [...new Set([0, paragraph.length, ...ranges.flatMap((r) => [r.start, r.end])])].sort((a, b) => a - b);

  return cuts.slice(1).map((end, i) => ({
    text: paragraph.slice(cuts[i], end),
    nos: ranges.filter((r) => r.start <= cuts[i] && r.end >= end).map((r) => r.no),
  }));
}
