import Link from "next/link";
import { formatMinutes } from "@/lib/date";
import { LANGUAGE_LABEL, LEVEL_LABEL, type PassageSummary } from "@/lib/schema";
import type { PassageResult } from "@/lib/store";

type Props = {
  passage: PassageSummary;
  result: PassageResult;
  bookmarked: boolean;
  showDate?: boolean;
  action?: React.ReactNode;
};

export function PassageRow({ passage, result, bookmarked, showDate, action }: Props) {
  const total = passage.questions.length;
  const unit = passage.language === "ko" ? "자" : "단어";
  const status = { new: "읽기 전", started: "푸는 중", done: `${result.correct} / ${total} 정답` }[result.status];
  return (
    <li className="flex flex-wrap items-center gap-x-4 border-b border-rule">
      <Link
        href={`/passages/${passage.id}`}
        className="group grid min-w-0 flex-1 basis-64 grid-cols-[1fr_auto] items-center gap-4 py-5"
      >
        <span className="min-w-0">
          <span className="block text-sm text-muted">
            {showDate && `${passage.study_date} · `}
            {LANGUAGE_LABEL[passage.language]} {LEVEL_LABEL[passage.level]} · {passage.topic_category}
            {bookmarked && " · 북마크"}
          </span>
          <span className="mt-1 block font-serif text-lg font-semibold group-hover:text-accent sm:text-xl">
            {passage.title}
          </span>
          <span className="mt-1 block text-sm text-muted">
            {passage.word_or_char_count.toLocaleString("ko-KR")}
            {unit} · {formatMinutes(passage.est_read_sec)} · 문제 {total}개
          </span>
        </span>
        <span className={`text-sm tabular-nums ${result.status === "done" ? "font-semibold text-good" : "text-muted"}`}>
          {status}
        </span>
      </Link>
      {action && <div className="pb-4 sm:pb-0">{action}</div>}
    </li>
  );
}
