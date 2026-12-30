"use client";

import { LEVEL_LABEL, LEVELS } from "@/lib/schema";
import { clearRecords, updateSettings, useStore } from "@/lib/store";
import { AccountPanel } from "./account-panel";
import { GeneratePanel } from "./generate-panel";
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
  const { account, settings } = useStore();
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-serif text-3xl font-semibold">설정</h1>
      <div className="mt-6 border-t border-ink">
        {account.mode !== "sample" && (
          <Row title="계정" note={account.mode === "user" ? account.email : undefined}>
            <AccountPanel account={account} />
          </Row>
        )}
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
        <Row title="지문 수동 생성" note="3일마다 새벽 5시에 새 세트를 자동으로 만듭니다. 여기서는 이번 세트에서 빠진 지문만 채웁니다.">
          <GeneratePanel />
        </Row>
        <Row title="학습 기록" note={
            account.mode === "user"
              ? "답안과 북마크, 복습 날짜는 계정에 저장되어 어느 기기에서나 볼 수 있습니다."
              : "답안과 북마크, 복습 날짜는 이 브라우저에만 저장됩니다."
          }>
          <button
            type="button"
            className="btn text-bad"
            onClick={() => {
              if (confirm("모든 답안과 북마크, 복습 날짜를 지울까요? 되돌릴 수 없습니다.")) clearRecords();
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
