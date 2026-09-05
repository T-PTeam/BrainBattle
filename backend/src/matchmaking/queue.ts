export interface QueuePlayer {
  ticketId: string;
  playerId: string;
  name: string;
  skinId: string;
  level: number;
  rating: number;
  mode: string;
  joinedAt: number;
  lastSeenAt: number;
}

export interface MatchRival {
  playerId: string;
  name: string;
  skinId: string;
  level: number;
  rating: number;
}

export interface MatchResult {
  roomCode: string;
  role: 'host' | 'guest';
  rival: MatchRival;
}

interface WaitingEntry extends QueuePlayer {
  match?: MatchResult;
}

const STALE_MS = 20_000;
const waiting = new Map<string, WaitingEntry>();

function prune() {
  const now = Date.now();
  for (const [id, entry] of waiting) {
    if (now - entry.lastSeenAt > STALE_MS) {
      waiting.delete(id);
    }
  }
}

function makeRoomCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i += 1) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return code;
}

function makeTicketId(): string {
  return `t_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

export function getPresence() {
  prune();
  const waitingCount = [...waiting.values()].filter((e) => !e.match).length;
  const onlineCount = Math.max(waiting.size, waitingCount);
  return { onlineCount, waitingCount };
}

export function joinQueue(input: {
  playerId: string;
  name: string;
  skinId: string;
  level: number;
  rating: number;
  mode: string;
}): { ticketId: string; onlineCount: number; waitingCount: number } {
  prune();

  for (const [id, entry] of waiting) {
    if (entry.playerId === input.playerId && !entry.match) {
      waiting.delete(id);
    }
  }

  const ticketId = makeTicketId();
  const now = Date.now();
  const entry: WaitingEntry = {
    ticketId,
    playerId: input.playerId,
    name: input.name.slice(0, 32),
    skinId: input.skinId.slice(0, 64),
    level: Math.max(1, Math.floor(input.level) || 1),
    rating: Math.max(0, Math.floor(input.rating) || 1000),
    mode: input.mode || 'quick',
    joinedAt: now,
    lastSeenAt: now,
  };
  waiting.set(ticketId, entry);

  const candidate = [...waiting.values()].find(
    (other) =>
      other.ticketId !== ticketId &&
      !other.match &&
      other.mode === entry.mode &&
      other.playerId !== entry.playerId,
  );

  if (candidate) {
    const roomCode = makeRoomCode();
    const host = candidate;
    const guest = entry;

    host.match = {
      roomCode,
      role: 'host',
      rival: {
        playerId: guest.playerId,
        name: guest.name,
        skinId: guest.skinId,
        level: guest.level,
        rating: guest.rating,
      },
    };
    guest.match = {
      roomCode,
      role: 'guest',
      rival: {
        playerId: host.playerId,
        name: host.name,
        skinId: host.skinId,
        level: host.level,
        rating: host.rating,
      },
    };
    host.lastSeenAt = now;
    guest.lastSeenAt = now;
  }

  const presence = getPresence();
  return { ticketId, ...presence };
}

export function leaveQueue(ticketId: string): void {
  waiting.delete(ticketId);
}

export function pollQueue(ticketId: string): {
  status: 'waiting' | 'matched' | 'expired';
  onlineCount: number;
  waitingCount: number;
  match?: MatchResult;
} {
  prune();
  const entry = waiting.get(ticketId);
  const presence = getPresence();

  if (!entry) {
    return { status: 'expired', ...presence };
  }

  entry.lastSeenAt = Date.now();

  if (entry.match) {
    const match = entry.match;
    waiting.delete(ticketId);
    return { status: 'matched', ...presence, match };
  }

  return { status: 'waiting', ...presence };
}
