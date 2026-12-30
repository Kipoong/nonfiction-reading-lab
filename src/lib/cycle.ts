/** 새 지문은 3일마다 한 세트(국어 5 + 영어 5) 나온다. 기준일부터 3일 간격으로 센다. */
export const CYCLE_DAYS = 3;
const FIRST_SET_DATE = "2026-12-30";
const DAY_MS = 86_400_000;

const dayNumber = (date: string) => Date.parse(`${date}T00:00:00Z`) / DAY_MS;

export function addDays(date: string, days: number): string {
  return new Date((dayNumber(date) + days) * DAY_MS).toISOString().slice(0, 10);
}

/** 기준일의 세트가 0번. 이전 세트는 음수. */
export function setIndex(date: string): number {
  return Math.floor((dayNumber(date) - dayNumber(FIRST_SET_DATE)) / CYCLE_DAYS);
}

/** 그날 풀 세트가 나온 날짜 */
export function setDateFor(date: string): string {
  return addDays(FIRST_SET_DATE, setIndex(date) * CYCLE_DAYS);
}
