"use client";

import { speakEnglish } from "@/lib/browser-speech";
import { EXPRESSION_KIND_LABEL, EXPRESSION_KINDS, type Passage } from "@/lib/schema";

export function ExpressionList({ passage }: { passage: Passage }) {
  const groups = EXPRESSION_KINDS.map((kind) => ({
    kind,
    items: passage.key_vocab.filter((v) => v.kind === kind),
  })).filter((g) => g.items.length > 0);

  return (
    <section aria-labelledby="expressions" className="border-t border-ink pt-6">
      <h2 id="expressions" className="font-serif text-xl font-semibold">
        지문 속 표현
      </h2>
      <div className="mt-4 grid gap-x-14 gap-y-8 md:grid-cols-2">
        {groups.map(({ kind, items }) => (
          <div key={kind}>
            <h3 className="text-sm font-semibold text-accent">{EXPRESSION_KIND_LABEL[kind]}</h3>
            <dl className="mt-1">
              {items.map((v) => (
                <div key={v.term} className="flex items-start justify-between gap-3 border-b border-rule py-2">
                  <div>
                    <dt lang={passage.language} className="font-semibold">
                      {v.term}
                    </dt>
                    <dd className="text-sm text-muted">{v.meaning}</dd>
                  </div>
                  {passage.language === "en" && (
                    <button
                      type="button"
                      aria-label={`${v.term} 듣기`}
                      onClick={() => speakEnglish(v.term)}
                      className="shrink-0 py-1 text-sm text-accent underline underline-offset-4"
                    >
                      듣기
                    </button>
                  )}
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
