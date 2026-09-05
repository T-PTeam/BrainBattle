import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFriendRoom } from '../../../context/FriendRoomContext';
import { usePlayer } from '../../../context/PlayerContext';
import {
  EmptyHint,
  PageSubtitle,
  PageTitle,
} from '../../shared/styled-components/Secondary.styles';
import { SkinAvatar } from '../../shop/components/SkinAvatar';
import {
  ActionStack,
  CodeBox,
  CodeInput,
  DangerBtn,
  ErrorText,
  LobbyCard,
  PrimaryBtn,
  SecondaryBtn,
  StatusText,
  WaitingPulse,
} from '../styled-components/Friends.styles';
import { normalizeRoomCode } from '../utils/roomCode';

type View = 'menu' | 'join';

export function FriendsPage() {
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
    clearError,
  } = useFriendRoom();
  const [view, setView] = useState<View>('menu');
  const [joinCode, setJoinCode] = useState('');

  const me = {
    name: player.name,
    skinId: player.equippedSkinId,
    level: player.level,
    rating: player.rating,
  };

  useEffect(() => {
    if (status === 'playing') {
      navigate('/battle/friend');
    }
  }, [navigate, status]);

  const inLobby =
    status === 'creating' ||
    status === 'waiting' ||
    status === 'joining' ||
    status === 'ready';

  return (
    <>
      <PageTitle>Друзі</PageTitle>
      <PageSubtitle>
        Створи кімнату або введи код друга — і грайте один проти одного.
      </PageSubtitle>

      {error && (
        <ErrorText>
          {error}{' '}
          <button
            type="button"
            onClick={() => {
              clearError();
              leaveRoom();
              setView('menu');
            }}
          >
            Ок
          </button>
        </ErrorText>
      )}

      {!inLobby && view === 'menu' && (
        <>
          <EmptyHint>
            Обидва мають бути в грі й мати інтернет. Один створює кімнату,
            другий вводить код.
          </EmptyHint>
          <ActionStack>
            <PrimaryBtn
              type="button"
              onClick={() => {
                void createRoom(me);
              }}
            >
              Створити кімнату
            </PrimaryBtn>
            <SecondaryBtn type="button" onClick={() => setView('join')}>
              Приєднатись за кодом
            </SecondaryBtn>
          </ActionStack>
        </>
      )}

      {!inLobby && view === 'join' && (
        <>
          <StatusText>Введи код, який показав друг:</StatusText>
          <CodeInput
            value={joinCode}
            onChange={(event) =>
              setJoinCode(normalizeRoomCode(event.target.value).slice(0, 6))
            }
            placeholder="КОД"
            maxLength={6}
            autoCapitalize="characters"
            autoCorrect="off"
          />
          <ActionStack>
            <PrimaryBtn
              type="button"
              disabled={joinCode.length < 4}
              onClick={() => {
                void joinRoom(joinCode, me);
              }}
            >
              Увійти в кімнату
            </PrimaryBtn>
            <SecondaryBtn type="button" onClick={() => setView('menu')}>
              Назад
            </SecondaryBtn>
          </ActionStack>
        </>
      )}

      {inLobby && (
        <>
          <CodeBox>
            <div className="label">Код кімнати</div>
            <div className="code">{code || '······'}</div>
          </CodeBox>

          {(status === 'creating' ||
            status === 'waiting' ||
            status === 'joining') && (
            <WaitingPulse>
              {status === 'joining'
                ? 'Підключаємось до друга…'
                : 'Чекаємо друга…'}
            </WaitingPulse>
          )}

          <LobbyCard>
            <div className="title">Ти</div>
            <div className="row">
              <SkinAvatar skinId={player.equippedSkinId} size={44} />
              <div>
                <div className="name">{player.name}</div>
                <div className="meta">Рівень {player.level}</div>
              </div>
            </div>
          </LobbyCard>

          <LobbyCard>
            <div className="title">Друг</div>
            {rival ? (
              <div className="row">
                <SkinAvatar skinId={rival.skinId} size={44} />
                <div>
                  <div className="name">{rival.name}</div>
                  <div className="meta">Рівень {rival.level}</div>
                </div>
              </div>
            ) : (
              <StatusText>Ще не зайшов</StatusText>
            )}
          </LobbyCard>

          <ActionStack>
            {role === 'host' && status === 'ready' && (
              <PrimaryBtn type="button" onClick={() => startBattle()}>
                Почати битву
              </PrimaryBtn>
            )}
            {role === 'guest' && status === 'ready' && (
              <StatusText>Чекай, поки друг натисне «Почати битву»</StatusText>
            )}
            <DangerBtn
              type="button"
              onClick={() => {
                leaveRoom();
                setView('menu');
                setJoinCode('');
              }}
            >
              Вийти з кімнати
            </DangerBtn>
          </ActionStack>
        </>
      )}
    </>
  );
}
