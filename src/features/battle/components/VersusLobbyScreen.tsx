import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFriendRoom } from '../../../context/FriendRoomContext';
import { usePlayer } from '../../../context/PlayerContext';
import { SkinAvatar } from '../../shop/components/SkinAvatar';
import {
  CodeBox,
  CodeInput,
  PrimaryBtn,
  SecondaryBtn,
} from '../../friends/styled-components/Friends.styles';
import { normalizeRoomCode } from '../../friends/utils/roomCode';
import { BackBtn } from '../styled-components/Battle.styles';
import {
  CancelBtn,
  MatchActions,
  MatchHint,
  MatchTitle,
  MatchTop,
  MatchWrap,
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

interface VersusLobbyScreenProps {
  onCancel: () => void;
}

export function VersusLobbyScreen({ onCancel }: VersusLobbyScreenProps) {
  const navigate = useNavigate();
  const { player } = usePlayer();
  const {
    status,
    role,
    code,
    error,
    rival,
    createRoom,
    joinRoom,
    startBattle,
    leaveRoom,
  } = useFriendRoom();
  const [joinCode, setJoinCode] = useState('');
  const [joiningOther, setJoiningOther] = useState(false);
  const goingToBattle = useRef(false);

  const me = {
    name: player.name,
    skinId: player.equippedSkinId,
    level: player.level,
    rating: player.rating,
  };

  useEffect(() => {
    void createRoom(me);
    return () => {
      if (!goingToBattle.current) {
        leaveRoom();
      }
    };
  }, []);

  useEffect(() => {
    if (status === 'playing') {
      goingToBattle.current = true;
      navigate('/battle/friend');
    }
  }, [navigate, status]);

  useEffect(() => {
    if (role === 'host' && status === 'ready' && rival) {
      const id = window.setTimeout(() => startBattle(), 600);
      return () => window.clearTimeout(id);
    }
  }, [rival, role, startBattle, status]);

  const handleCancel = () => {
    leaveRoom();
    onCancel();
  };

  const handleJoin = async () => {
    setJoiningOther(true);
    leaveRoom();
    try {
      await joinRoom(joinCode, me);
    } finally {
      setJoiningOther(false);
    }
  };

  return (
    <MatchWrap>
      <MatchTop>
        <BackBtn type="button" onClick={handleCancel} aria-label="Назад">
          ←
        </BackBtn>
        <MatchTitle>1 НА 1 · ГРАВЕЦЬ</MatchTitle>
        <TopSpacer />
      </MatchTop>

      <MatchHint>
        Справжня битва користувач проти користувача. Дай код другу або введи
        його код.
      </MatchHint>

      <RadarBox>
        <RadarRing $delay="0s" />
        <RadarRing $delay="0.7s" />
        <RadarCore>👥</RadarCore>
      </RadarBox>

      {(status === 'creating' ||
        status === 'waiting' ||
        status === 'joining') && <Spinner />}

      {code && role === 'host' && status !== 'joining' && (
        <CodeBox>
          <div className="label">Твій код для друга</div>
          <div className="code">{code}</div>
        </CodeBox>
      )}

      {error && <MatchHint>{error}</MatchHint>}

      <Slots>
        <SlotCard $filled>
          <SlotAvatar>
            <SkinAvatar skinId={player.equippedSkinId} size={48} />
          </SlotAvatar>
          <SlotInfo>
            <div className="name">{player.name} (ти)</div>
            <div className="meta">Рівень {player.level} · готовий</div>
          </SlotInfo>
          <SlotStatus $ok>✓</SlotStatus>
        </SlotCard>

        {rival ? (
          <SlotCard $filled>
            <SlotAvatar>
              <SkinAvatar skinId={rival.skinId} size={48} />
            </SlotAvatar>
            <SlotInfo>
              <div className="name">{rival.name}</div>
              <div className="meta">Рівень {rival.level} · ONLINE</div>
            </SlotInfo>
            <SlotStatus $ok>ONLINE</SlotStatus>
          </SlotCard>
        ) : (
          <SlotCard>
            <SlotAvatar $empty>?</SlotAvatar>
            <SlotInfo>
              <div className="name">Чекаємо гравця…</div>
              <div className="meta">Друг вводить твій код</div>
            </SlotInfo>
            <SlotStatus>…</SlotStatus>
          </SlotCard>
        )}
      </Slots>

      {!rival && (
        <>
          <MatchHint>Або ввійди в кімнату іншого гравця:</MatchHint>
          <CodeInput
            value={joinCode}
            onChange={(event) =>
              setJoinCode(normalizeRoomCode(event.target.value).slice(0, 6))
            }
            placeholder="КОД ГРАВЦЯ"
            maxLength={6}
            autoCapitalize="characters"
            autoCorrect="off"
          />
          <SecondaryBtn
            type="button"
            disabled={joinCode.length < 4 || joiningOther}
            onClick={() => {
              void handleJoin();
            }}
          >
            Приєднатись до гравця
          </SecondaryBtn>
        </>
      )}

      <MatchActions>
        {role === 'host' && status === 'ready' && rival && (
          <StartBtn type="button" onClick={() => startBattle()}>
            ПОЧАТИ БИТВУ
          </StartBtn>
        )}
        {role === 'guest' && status === 'ready' && (
          <MatchHint>Суперник підключений. Чекай старту битви…</MatchHint>
        )}
        {role === 'host' && status === 'waiting' && (
          <PrimaryBtn type="button" disabled>
            Чекаємо другого гравця…
          </PrimaryBtn>
        )}
        <CancelBtn type="button" onClick={handleCancel}>
          Скасувати
        </CancelBtn>
      </MatchActions>
    </MatchWrap>
  );
}
