import type { GameMode, Question } from '../../../types/game';
import { pickQuestions } from '../utils/questions';

export const modeLabels: Record<GameMode, string> = {
  quick: 'ШВИДКА БИТВА',
  versus: '1 НА 1',
  tournament: 'ТУРНІР',
  duel: 'КОМПʼЮТЕР',
  series: 'СЕРІЯ',
  daily: 'БИТВА ДНЯ',
};

export const categoryLabels: Record<Question['category'], string> = {
  math: 'Математика',
  logic: 'Логіка',
  memory: 'Памʼять',
  reaction: 'Реакція',
  general: 'Знання',
};

export function buildRound(
  mode: GameMode,
  _round = 1,
  rating = 1000,
): Question[] {
  if (mode === 'quick') return pickQuestions(10, undefined, rating);
  if (mode === 'series') return pickQuestions(12, undefined, rating);
  if (mode === 'duel') {
    return pickQuestions(8, ['math', 'logic', 'memory', 'reaction'], rating);
  }
  if (mode === 'versus') return pickQuestions(8, undefined, rating);
  if (mode === 'tournament') return pickQuestions(9, undefined, rating);
  if (mode === 'daily') {
    const seed = new Date().toISOString().slice(0, 10);
    const all = pickQuestions(20, undefined, rating);
    let hash = 0;
    for (let i = 0; i < seed.length; i += 1) {
      hash = (hash + seed.charCodeAt(i) * (i + 1)) % all.length;
    }
    return [...all.slice(hash), ...all.slice(0, hash)].slice(0, 10);
  }
  return pickQuestions(10, undefined, rating);
}

export function calcPoints(
  mode: GameMode,
  timeLeft: number,
  timeLimit: number,
  streak: number,
): number {
  const speedBonus = Math.round((timeLeft / timeLimit) * 40);
  const base = 60 + speedBonus;
  if (mode === 'series') {
    const mult = Math.min(5, 1 + streak * 0.5);
    return Math.round(base * mult);
  }
  return base + Math.min(40, streak * 8);
}

export function botScoreForQuestion(timeLimit: number): {
  correct: boolean;
  points: number;
} {
  const correct = Math.random() > 0.32;
  if (!correct) return { correct: false, points: 0 };
  const timeLeft = Math.floor(Math.random() * timeLimit * 0.7);
  return {
    correct: true,
    points: 60 + Math.round((timeLeft / timeLimit) * 40),
  };
}
