export function todayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function yesterdayKey(date = new Date()): string {
  const prev = new Date(date);
  prev.setDate(prev.getDate() - 1);
  return todayKey(prev);
}

export const DAILY_REWARDS = [50, 80, 120, 160, 200, 250, 400] as const;

export function dailyRewardForStreak(streakDay: number): number {
  const index = Math.min(Math.max(streakDay, 1), DAILY_REWARDS.length) - 1;
  return DAILY_REWARDS[index];
}

export function nextDailyStreak(
  lastClaim: string | null | undefined,
  currentStreak: number,
  now = new Date(),
): number {
  const today = todayKey(now);
  if (lastClaim === today) return currentStreak;
  if (lastClaim === yesterdayKey(now)) {
    return Math.min(currentStreak + 1, DAILY_REWARDS.length);
  }
  return 1;
}

export function canClaimDaily(
  lastClaim: string | null | undefined,
  now = new Date(),
): boolean {
  return lastClaim !== todayKey(now);
}
