"use client";

import { LEVEL_LABEL, LEVELS } from "@/lib/schema";
import { clearRecords, updateSettings, useStore } from "@/lib/store";
import { Segmented } from "./segmented";

const LEVEL_OPTIONS = [
  { value: "all" as const, label: "골고루" },
  ...LEVELS.map((value) => ({ value, label: LEVEL_LABEL[value] })),
];

const THEME_OPTIONS = [
  { value: "system", label: "기기 설정" },
  { value: "light", label: "밝게" },
  { value: "dark", label: "어둡게" },
] as const;

const GOALS = [20, 30, 40, 60, 90];

export function SettingsView() {
  const { settings } = useStore();
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-serif text-3xl font-semibold">설정</h1>
      <div className="mt-6 border-t border-ink">
        <Row title="영어 난이도" note="오늘의 지문에서 처음 보여 줄 수준입니다. 국어는 고3 수능형으로 고정됩니다.">
          <Segmented
            label="영어 난이도"
            options={LEVEL_OPTIONS}
            value={settings.englishLevel}
            onChange={(englishLevel) => updateSettings({ englishLevel })}
          />
        </Row>
        <Row title="하루 목표 시간">
          <select
            aria-label="하루 목표 시간"
            className="field"
            value={settings.dailyGoalMin}
            onChange={(e) => updateSettings({ dailyGoalMin: Number(e.target.value) })}
          >
            {GOALS.map((m) => (
              <option key={m} value={m}>
                {m}분
              </option>
            ))}
          </select>
        </Row>
        <Row title="화면 테마">
          <Segmented label="화면 테마" options={THEME_OPTIONS} value={settings.theme} onChange={(theme) => updateSettings({ theme })} />
        </Row>
        <Row title="지문 수동 생성" note="AI 생성기를 연결하는 Phase 2에서 켜집니다. 지금은 샘플 지문을 사용합니다.">
          <button type="button" className="btn" disabled>
            오늘 지문 생성
          </button>
        </Row>
        <Row title="학습 기록" note="답안과 북마크는 이 브라우저에만 저장됩니다.">
          <button
            type="button"
            className="btn text-bad"
            onClick={() => {
              if (confirm("모든 답안과 북마크를 지울까요? 되돌릴 수 없습니다.")) clearRecords();
            }}
          >
            기록 지우기
          </button>
        </Row>
      </div>
    </div>
  );
}

function Row({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-wrap items-center justify-between gap-4 border-b border-rule py-5">
      <div className="max-w-sm">
        <h2 className="font-semibold">{title}</h2>
        {note && <p className="mt-1 text-sm text-muted">{note}</p>}
      </div>
      {children}
    </section>
  );
}
