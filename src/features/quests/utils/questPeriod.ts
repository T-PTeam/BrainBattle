export const QUEST_PERIOD_MS = 2 * 24 * 60 * 60 * 1000;

export function questPeriodEnd(periodStart: number): number {
  return periodStart + QUEST_PERIOD_MS;
}

export function msUntilQuestRefresh(
  periodStart: number | null | undefined,
  now = Date.now(),
): number {
  const start = periodStart && periodStart > 0 ? periodStart : now;
  return Math.max(0, questPeriodEnd(start) - now);
}

export function formatQuestCountdown(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  const hh = String(hours).padStart(2, '0');
  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');
  if (days > 0) {
    return `${days}д ${hh}:${mm}:${ss}`;
  }
  return `${hh}:${mm}:${ss}`;
}
