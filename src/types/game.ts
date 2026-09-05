export type GameMode =
  'quick' | 'duel' | 'series' | 'tournament' | 'versus' | 'daily';

export type QuestionCategory =
  'math' | 'logic' | 'memory' | 'reaction' | 'general';

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  category: QuestionCategory;
  timeLimit: number;
  difficulty: 1 | 2 | 3;
}

export interface PlayerState {
  name: string;
  level: number;
  xp: number;
  xpToNext: number;
  wins: number;
  streak: number;
  rating: number;
  dailyBest: number;
  achievements: string[];
  avatarId: number;
  coins: number;
  ownedSkins: string[];
  equippedSkinId: string;
  ownedFrames: string[];
  equippedFrameId: string;
  lastDailyClaim: string | null;
  dailyLoginStreak: number;
  questProgress: Record<string, number>;
  claimedQuests: string[];
  questsPeriodStart: number | null;
}

export interface AnswerReviewItem {
  questionId: string;
  text: string;
  options: string[];
  selectedIndex: number | null;
  correctIndex: number;
  correct: boolean;
}

export interface BattleResult {
  mode: GameMode;
  score: number;
  correct: number;
  total: number;
  maxStreak: number;
  won: boolean;
  xpGained: number;
  coinsGained: number;
  answers?: AnswerReviewItem[];
}
