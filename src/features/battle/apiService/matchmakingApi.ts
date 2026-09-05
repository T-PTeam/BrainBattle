const BASE_URL =
  (import.meta.env.VITE_API_URL as string | undefined) ??
  'http://localhost:4000';

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });
  const data = (await res.json()) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error ?? 'serverError');
  }
  return data;
}

export interface MatchmakingPresence {
  onlineCount: number;
  waitingCount: number;
}

export interface MatchmakingRival {
  playerId: string;
  name: string;
  skinId: string;
  level: number;
  rating: number;
}

export interface MatchmakingMatch {
  roomCode: string;
  role: 'host' | 'guest';
  rival: MatchmakingRival;
}

export interface MatchmakingJoinResult extends MatchmakingPresence {
  ticketId: string;
}

export interface MatchmakingPollResult extends MatchmakingPresence {
  status: 'waiting' | 'matched' | 'expired';
  match?: MatchmakingMatch;
}

export async function joinMatchmaking(payload: {
  playerId: string;
  name: string;
  skinId: string;
  level: number;
  rating: number;
  mode: string;
}): Promise<MatchmakingJoinResult> {
  return apiFetch<MatchmakingJoinResult>('/api/v1/matchmaking/join', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function leaveMatchmaking(ticketId: string): Promise<void> {
  await apiFetch<{ ok: boolean }>('/api/v1/matchmaking/leave', {
    method: 'POST',
    body: JSON.stringify({ ticketId }),
  });
}

export async function pollMatchmaking(
  ticketId: string,
): Promise<MatchmakingPollResult> {
  return apiFetch<MatchmakingPollResult>(
    `/api/v1/matchmaking/poll?ticketId=${encodeURIComponent(ticketId)}`,
  );
}

export async function fetchMatchmakingPresence(): Promise<MatchmakingPresence> {
  return apiFetch<MatchmakingPresence>('/api/v1/matchmaking/presence');
}
