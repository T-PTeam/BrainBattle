import type { Question } from '../../../types/game';
import { questionsBank as generatedBank } from './questionsData';

export const questionsBank: Question[] = generatedBank;
export const QUESTION_TIME_LIMIT = 30;

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function withShuffledOptions(question: Question): Question {
  const correct = question.options[question.correctIndex];
  const options = shuffle(question.options);
  return {
    ...question,
    options,
    correctIndex: options.indexOf(correct),
  };
}

export function targetDifficultyForRating(rating: number): 1 | 2 | 3 {
  if (rating >= 1150) return 3;
  return 2;
}

function questionDifficulty(question: Question): 1 | 2 | 3 {
  if (
    question.difficulty === 1 ||
    question.difficulty === 2 ||
    question.difficulty === 3
  ) {
    return question.difficulty;
  }
  return 2;
}

function weightedPick(
  pool: Question[],
  count: number,
  target: 1 | 2 | 3,
): Question[] {
  const remaining = [...pool];
  const picked: Question[] = [];

  while (picked.length < count && remaining.length > 0) {
    const weights = remaining.map((question) => {
      const dist = Math.abs(questionDifficulty(question) - target);
      if (dist === 0) return 12;
      if (dist === 1) return 4;
      return 1;
    });
    const total = weights.reduce((sum, weight) => sum + weight, 0);
    let roll = Math.random() * total;
    let index = 0;
    for (; index < remaining.length; index += 1) {
      roll -= weights[index];
      if (roll <= 0) break;
    }
    const safeIndex = Math.min(index, remaining.length - 1);
    picked.push(remaining[safeIndex]);
    remaining.splice(safeIndex, 1);
  }

  return picked;
}

export function pickQuestions(
  count: number,
  categories?: Question['category'][],
  rating = 1000,
): Question[] {
  const pool = categories?.length
    ? questionsBank.filter((q) => categories.includes(q.category))
    : questionsBank;
  const target = targetDifficultyForRating(rating);
  const selected = weightedPick(
    shuffle(pool),
    Math.min(count, pool.length),
    target,
  );

  return selected.map((question) => {
    const next = withShuffledOptions(question);
    return {
      ...next,
      timeLimit: QUESTION_TIME_LIMIT,
    };
  });
}
