import { useEffect, useMemo, useRef, useState } from 'react';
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

interface MatchmakingScreenProps {
  needed: number;
  youName: string;
  youEmoji: string;
  youLevel: number;
  onCancel: () => void;
  onReady: (rivals: OnlineRival[]) => void;
}

export function MatchmakingScreen({
  needed,
  youName,
  youEmoji,
  youLevel,
  onCancel,
  onReady,
}: MatchmakingScreenProps) {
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
