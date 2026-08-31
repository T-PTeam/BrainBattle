import type { BattleResult, GameMode, PlayerState } from '../../../types/game';

export type QuestMetric =
  | 'wins_tournament'
  | 'wins_quick'
  | 'wins_duel'
  | 'wins_series'
  | 'wins_daily'
  | 'wins_total'
  | 'battles_played'
  | 'best_streak'
  | 'rating'
  | 'skins_bought'
  | 'frames_bought';

export interface QuestDef {
  id: string;
  title: string;
  hint: string;
  metric: QuestMetric;
  target: number;
  reward: number;
}

export const questsCatalog: QuestDef[] = [
  {
    id: 'q-tourney-5',
    title: 'Турнірний старт',
    hint: 'Виграй 5 турнірів',
    metric: 'wins_tournament',
    target: 5,
    reward: 200,
  },
  {
    id: 'q-quick-10',
    title: 'Швидка серія',
    hint: 'Виграй 10 швидких битв',
    metric: 'wins_quick',
    target: 10,
    reward: 300,
  },
  {
    id: 'q-duel-5',
    title: 'Майстер дуелі',
    hint: 'Виграй 5 дуелей',
    metric: 'wins_duel',
    target: 5,
    reward: 400,
  },
  {
    id: 'q-series-5',
    title: 'Комбо-мисливець',
    hint: 'Виграй 5 битв у режимі Серія',
    metric: 'wins_series',
    target: 5,
    reward: 450,
  },
  {
    id: 'q-daily-3',
    title: 'Гравець дня',
    hint: 'Виграй 3 денні битви',
    metric: 'wins_daily',
    target: 3,
    reward: 350,
  },
  {
    id: 'q-wins-25',
    title: '25 перемог',
    hint: 'Набери 25 перемог загалом',
    metric: 'wins_total',
    target: 25,
    reward: 500,
  },
  {
    id: 'q-battles-40',
    title: 'Активний боєць',
    hint: 'Зіграй 40 битв',
    metric: 'battles_played',
    target: 40,
    reward: 400,
  },
  {
    id: 'q-streak-5',
    title: 'Гаряча рука',
    hint: 'Досягни серії 5 перемог',
    metric: 'best_streak',
    target: 5,
    reward: 300,
  },
  {
    id: 'q-streak-10',
    title: 'Непереможний',
    hint: 'Досягни серії 10 перемог',
    metric: 'best_streak',
    target: 10,
    reward: 600,
  },
  {
    id: 'q-rating-1200',
    title: 'Рейтинг 1200',
    hint: 'Підніми рейтинг до 1200',
    metric: 'rating',
    target: 1200,
    reward: 500,
  },
  {
    id: 'q-rating-1400',
    title: 'Рейтинг 1400',
    hint: 'Підніми рейтинг до 1400',
    metric: 'rating',
    target: 1400,
    reward: 700,
  },
  {
    id: 'q-skins-3',
    title: 'Колекціонер скінів',
    hint: 'Купи 3 скіни (окрім стартового)',
    metric: 'skins_bought',
    target: 3,
    reward: 250,
  },
  {
    id: 'q-frames-2',
    title: 'Стильна рамка',
    hint: 'Купи 2 рамки (окрім базової)',
    metric: 'frames_bought',
    target: 2,
    reward: 300,
  },
  {
    id: 'q-tourney-15',
    title: 'Король арени',
    hint: 'Виграй 15 турнірів',
    metric: 'wins_tournament',
    target: 15,
    reward: 800,
  },
];

export function emptyQuestProgress(): Record<string, number> {
  return {
    wins_tournament: 0,
    wins_quick: 0,
    wins_duel: 0,
    wins_series: 0,
    wins_daily: 0,
    wins_total: 0,
    battles_played: 0,
    best_streak: 0,
    rating: 1000,
    skins_bought: 0,
    frames_bought: 0,
  };
}

function modeWinKey(mode: GameMode): QuestMetric | null {
  if (mode === 'tournament') return 'wins_tournament';
  if (mode === 'quick') return 'wins_quick';
  if (mode === 'duel') return 'wins_duel';
  if (mode === 'series') return 'wins_series';
  if (mode === 'daily') return 'wins_daily';
  return null;
}

export function metricValue(
  progress: Record<string, number>,
  metric: QuestMetric,
  player: PlayerState,
): number {
  if (metric === 'rating') return player.rating;
  if (metric === 'skins_bought') {
    return Math.max(0, player.ownedSkins.length - 1);
  }
  if (metric === 'frames_bought') {
    return Math.max(0, player.ownedFrames.length - 1);
  }
  if (metric === 'wins_total') return player.wins;
  if (metric === 'best_streak') {
    return Math.max(progress.best_streak ?? 0, player.streak);
  }
  return progress[metric] ?? 0;
}

export function applyQuestBattleProgress(
  progress: Record<string, number>,
  result: BattleResult,
  nextStreak: number,
  nextRating: number,
): Record<string, number> {
  const next = { ...progress };
  next.battles_played = (next.battles_played ?? 0) + 1;
  next.rating = nextRating;
  next.best_streak = Math.max(next.best_streak ?? 0, nextStreak);
  if (result.won) {
    next.wins_total = (next.wins_total ?? 0) + 1;
    const key = modeWinKey(result.mode);
    if (key) {
      next[key] = (next[key] ?? 0) + 1;
    }
  }
  return next;
}

export function isQuestComplete(
  quest: QuestDef,
  progress: Record<string, number>,
  player: PlayerState,
): boolean {
  return metricValue(progress, quest.metric, player) >= quest.target;
}

export function claimableQuests(
  progress: Record<string, number>,
  claimed: string[],
  player: PlayerState,
): QuestDef[] {
  return questsCatalog.filter(
    (quest) =>
      !claimed.includes(quest.id) && isQuestComplete(quest, progress, player),
  );
}
