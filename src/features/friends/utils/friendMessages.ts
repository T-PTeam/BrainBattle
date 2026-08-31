import type { Question } from '../../../types/game';

export interface FriendPlayerInfo {
  name: string;
  skinId: string;
  level: number;
  rating: number;
}

export type FriendRoomMessage =
  | { type: 'hello'; player: FriendPlayerInfo }
  | { type: 'welcome'; player: FriendPlayerInfo }
  | { type: 'start'; questions: Question[] }
  | { type: 'score'; score: number; questionIndex: number }
  | {
      type: 'finished';
      score: number;
      correct: number;
      maxStreak: number;
    }
  | { type: 'leave' };

export function parseFriendMessage(data: unknown): FriendRoomMessage | null {
  if (!data || typeof data !== 'object') return null;
  const msg = data as FriendRoomMessage;
  if (
    msg.type === 'hello' ||
    msg.type === 'welcome' ||
    msg.type === 'start' ||
    msg.type === 'score' ||
    msg.type === 'finished' ||
    msg.type === 'leave'
  ) {
    return msg;
  }
  return null;
}
