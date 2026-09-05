import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFriendRoom } from '../../../context/FriendRoomContext';
import {
  joinMatchmaking,
  leaveMatchmaking,
  pollMatchmaking,
} from '../apiService/matchmakingApi';
import {
  CancelBtn,
  MatchActions,
  MatchHint,
  MatchTitle,
  MatchTop,
  MatchWrap,
  OnlineCount,
  RadarBox,
  RadarCore,
  RadarRing,
  SlotAvatar,
  SlotCard,
  SlotInfo,
  Slots,
  SlotStatus,
  Spinner,
  StartBtn,
  TopSpacer,
} from '../styled-components/Matchmaking.styles';
import { BackBtn } from '../styled-components/Battle.styles';
import { SkinAvatar } from '../../shop/components/SkinAvatar';
import {
  createOnlineLobby,
  createOnlineRival,
  type OnlineRival,
} from '../utils/onlinePlayers';

export const MATCH_BOT_FALLBACK_MS = 12000;

const PLAYER_ID_KEY = 'brainbattle-matchmaking-id';

function getStablePlayerId(): string {
  const existing = localStorage.getItem(PLAYER_ID_KEY);
  if (existing) return existing;
  const next = `p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  localStorage.setItem(PLAYER_ID_KEY, next);
  return next;
}

interface MatchmakingScreenProps {
  needed: number;
  youName: string;
  youEmoji: string;
  youLevel: number;
  youRating?: number;
  mode?: string;
  realOnline?: boolean;
  onCancel: () => void;
  onReady: (rivals: OnlineRival[]) => void;
}

export function MatchmakingScreen({
  needed,
  youName,
  youEmoji,
  youLevel,
  youRating = 1000,
  mode = 'quick',
  realOnline = false,
  onCancel,
  onReady,
}: MatchmakingScreenProps) {
  if (realOnline) {
    return (
      <RealOnlineMatchmaking
        youName={youName}
        youEmoji={youEmoji}
        youLevel={youLevel}
        youRating={youRating}
        mode={mode}
        onCancel={onCancel}
      />
    );
  }

  return (
    <BotMatchmaking
      needed={needed}
      youName={youName}
      youEmoji={youEmoji}
      youLevel={youLevel}
      onCancel={onCancel}
      onReady={onReady}
    />
  );
}

function RealOnlineMatchmaking({
  youName,
  youEmoji,
  youLevel,
  youRating,
  mode,
  onCancel,
}: {
  youName: string;
  youEmoji: string;
  youLevel: number;
  youRating: number;
  mode: string;
  onCancel: () => void;
}) {
  const navigate = useNavigate();
  const { createRoom, joinRoom, startBattle, status, rival, leaveRoom } =
    useFriendRoom();
  const [onlineNow, setOnlineNow] = useState(0);
  const [waitingNow, setWaitingNow] = useState(0);
  const [statusText, setStatusText] = useState('Підключення до сервера…');
  const [foundRival, setFoundRival] = useState<OnlineRival | null>(null);
  const [error, setError] = useState('');
  const [ticketId, setTicketId] = useState<string | null>(null);
  const connectingRef = useRef(false);
  const startedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    const playerId = getStablePlayerId();

    const run = async () => {
      try {
        const joined = await joinMatchmaking({
          playerId,
          name: youName,
          skinId: youEmoji,
          level: youLevel,
          rating: youRating,
          mode,
        });
        if (cancelled) {
          await leaveMatchmaking(joined.ticketId);
          return;
        }
        setTicketId(joined.ticketId);
        setOnlineNow(joined.onlineCount);
        setWaitingNow(joined.waitingCount);
        setStatusText('Шукаємо реального суперника онлайн…');
      } catch {
        if (!cancelled) {
          setError('Не вдалося підключитись до сервера матчів');
          setStatusText('Помилка сервера матчів');
        }
      }
    };

    void run();

    return () => {
      cancelled = true;
    };
  }, [mode, youEmoji, youLevel, youName, youRating]);

  useEffect(() => {
    if (!ticketId) return;
    return () => {
      void leaveMatchmaking(ticketId);
    };
  }, [ticketId]);

  useEffect(() => {
    if (!ticketId || error || connectingRef.current) return;

    const id = window.setInterval(() => {
      if (connectingRef.current) return;

      void pollMatchmaking(ticketId)
        .then(async (result) => {
          setOnlineNow(result.onlineCount);
          setWaitingNow(result.waitingCount);

          if (result.status === 'expired') {
            setError('Час очікування вичерпано. Спробуй ще раз.');
            setStatusText('Пошук зупинено');
            setTicketId(null);
            return;
          }

          if (result.status !== 'matched' || !result.match) return;
          if (connectingRef.current) return;
          connectingRef.current = true;
          setTicketId(null);

          const match = result.match;
          setFoundRival({
            name: match.rival.name,
            emoji: '🧠',
            skinId: match.rival.skinId,
            level: match.rival.level,
            rating: match.rival.rating,
            city: 'Онлайн',
          });
          setStatusText('Суперника знайдено! Зʼєднуємо…');

          const me = {
            name: youName,
            skinId: youEmoji,
            level: youLevel,
            rating: youRating,
          };

          try {
            if (match.role === 'host') {
              await createRoom(me, match.roomCode);
            } else {
              await joinRoom(match.roomCode, me);
            }
          } catch {
            setError('Не вдалося зʼєднати гравців');
            setStatusText('Помилка зʼєднання');
            connectingRef.current = false;
          }
        })
        .catch(() => {
          /* keep polling */
        });
    }, 1200);

    return () => window.clearInterval(id);
  }, [
    createRoom,
    error,
    joinRoom,
    ticketId,
    youEmoji,
    youLevel,
    youName,
    youRating,
  ]);

  useEffect(() => {
    if (status !== 'ready' || !rival || startedRef.current) return;
    startedRef.current = true;
    setStatusText('Суперник на місці! Старт…');
    startBattle(10);
  }, [rival, startBattle, status]);

  useEffect(() => {
    if (status !== 'playing') return;
    navigate('/battle/friend');
  }, [navigate, status]);

  const handleCancel = () => {
    if (ticketId) void leaveMatchmaking(ticketId);
    setTicketId(null);
    leaveRoom();
    onCancel();
  };

  return (
    <MatchWrap>
      <MatchTop>
        <BackBtn type="button" onClick={handleCancel} aria-label="Назад">
          ←
        </BackBtn>
        <MatchTitle>ПОШУК ГРАВЦІВ</MatchTitle>
        <TopSpacer />
      </MatchTop>

      <MatchHint>{error || statusText}</MatchHint>

      <RadarBox>
        <RadarRing $delay="0s" />
        <RadarRing $delay="0.7s" />
        <RadarCore>📡</RadarCore>
      </RadarBox>

      {!foundRival && !error && <Spinner />}
      <OnlineCount>
        Онлайн зараз: {Math.max(0, onlineNow)} · у черзі:{' '}
        {Math.max(0, waitingNow)}
      </OnlineCount>

      <Slots>
        <SlotCard $filled>
          <SlotAvatar>
            <SkinAvatar skinId={youEmoji} size={48} />
          </SlotAvatar>
          <SlotInfo>
            <div className="name">{youName} (ти)</div>
            <div className="meta">Рівень {youLevel} · готовий</div>
          </SlotInfo>
          <SlotStatus $ok>✓</SlotStatus>
        </SlotCard>

        {foundRival ? (
          <SlotCard $filled>
            <SlotAvatar>
              <SkinAvatar skinId={foundRival.skinId} size={48} />
            </SlotAvatar>
            <SlotInfo>
              <div className="name">{foundRival.name}</div>
              <div className="meta">
                Lv {foundRival.level} · {foundRival.city} · ⭐{' '}
                {foundRival.rating}
              </div>
            </SlotInfo>
            <SlotStatus $ok>ONLINE</SlotStatus>
          </SlotCard>
        ) : (
          <SlotCard>
            <SlotAvatar $empty>?</SlotAvatar>
            <SlotInfo>
              <div className="name">Шукаємо гравця…</div>
              <div className="meta">Реальні гравці в черзі</div>
            </SlotInfo>
            <SlotStatus>…</SlotStatus>
          </SlotCard>
        )}
      </Slots>

      <MatchActions>
        <StartBtn type="button" disabled>
          {foundRival ? 'ЗʼЄДНУЄМО…' : 'ЧЕКАЄМО ОПОНЕНТА…'}
        </StartBtn>
        <CancelBtn type="button" onClick={handleCancel}>
          Скасувати пошук
        </CancelBtn>
      </MatchActions>
    </MatchWrap>
  );
}

function BotMatchmaking({
  needed,
  youName,
  youEmoji,
  youLevel,
  onCancel,
  onReady,
}: {
  needed: number;
  youName: string;
  youEmoji: string;
  youLevel: number;
  onCancel: () => void;
  onReady: (rivals: OnlineRival[]) => void;
}) {
  const lobby = useMemo(() => createOnlineLobby(needed), [needed]);
  const [found, setFound] = useState<OnlineRival[]>([]);
  const [onlineNow, setOnlineNow] = useState(
    1200 + Math.floor(Math.random() * 800),
  );
  const [status, setStatus] = useState('Шукаємо гравців онлайн…');
  const startedRef = useRef(false);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  useEffect(() => {
    const tick = window.setInterval(() => {
      setOnlineNow((n) => n + Math.floor(Math.random() * 7) - 2);
    }, 700);
    return () => window.clearInterval(tick);
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setFound((prev) => {
        if (prev.length >= needed) return prev;
        const filled = [...prev];
        const used = filled.map((rival) => rival.name);
        while (filled.length < needed) {
          const next = lobby[filled.length] ?? createOnlineRival(used);
          used.push(next.name);
          filled.push(next);
        }
        setStatus('Суперників знайдено!');
        return filled;
      });
    }, MATCH_BOT_FALLBACK_MS);
    return () => window.clearTimeout(id);
  }, [lobby, needed]);

  const ready = found.length >= needed;

  useEffect(() => {
    if (!ready || startedRef.current) return;
    let cancelled = false;
    const id = window.setTimeout(() => {
      if (cancelled || startedRef.current) return;
      startedRef.current = true;
      onReadyRef.current(found.slice(0, needed));
    }, 900);
    return () => {
      cancelled = true;
      window.clearTimeout(id);
    };
  }, [found, needed, ready]);

  return (
    <MatchWrap>
      <MatchTop>
        <BackBtn type="button" onClick={onCancel} aria-label="Назад">
          ←
        </BackBtn>
        <MatchTitle>ПОШУК ГРАВЦІВ</MatchTitle>
        <TopSpacer />
      </MatchTop>

      <MatchHint>{status}</MatchHint>

      <RadarBox>
        <RadarRing $delay="0s" />
        <RadarRing $delay="0.7s" />
        <RadarCore>📡</RadarCore>
      </RadarBox>

      {!ready && <Spinner />}
      <OnlineCount>Онлайн зараз: {Math.max(900, onlineNow)}</OnlineCount>

      <Slots>
        <SlotCard $filled>
          <SlotAvatar>
            <SkinAvatar skinId={youEmoji} size={48} />
          </SlotAvatar>
          <SlotInfo>
            <div className="name">{youName} (ти)</div>
            <div className="meta">Рівень {youLevel} · готовий</div>
          </SlotInfo>
          <SlotStatus $ok>✓</SlotStatus>
        </SlotCard>

        {Array.from({ length: needed }).map((_, i) => {
          const rival = found[i];
          if (!rival) {
            return (
              <SlotCard key={`empty-${i}`}>
                <SlotAvatar $empty>?</SlotAvatar>
                <SlotInfo>
                  <div className="name">Шукаємо гравця…</div>
                  <div className="meta">Підключення до сервера</div>
                </SlotInfo>
                <SlotStatus>…</SlotStatus>
              </SlotCard>
            );
          }
          return (
            <SlotCard key={rival.name} $filled>
              <SlotAvatar>
                <SkinAvatar skinId={rival.skinId} size={48} />
              </SlotAvatar>
              <SlotInfo>
                <div className="name">{rival.name}</div>
                <div className="meta">
                  Lv {rival.level} · {rival.city} · ⭐ {rival.rating}
                </div>
              </SlotInfo>
              <SlotStatus $ok>ONLINE</SlotStatus>
            </SlotCard>
          );
        })}
      </Slots>

      <MatchActions>
        <StartBtn
          type="button"
          disabled={!ready}
          onClick={() => {
            if (!ready || startedRef.current) return;
            startedRef.current = true;
            onReady(found.slice(0, needed));
          }}
        >
          {ready ? 'ПОЧАТИ БИТВУ' : 'ЧЕКАЄМО…'}
        </StartBtn>
        <CancelBtn type="button" onClick={onCancel}>
          Скасувати пошук
        </CancelBtn>
      </MatchActions>
    </MatchWrap>
  );
}
