import {
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import Peer, { type DataConnection } from 'peerjs';
import type { Question } from '../types/game';
import { pickQuestions } from '../features/battle/utils/questions';
import {
  parseFriendMessage,
  type FriendPlayerInfo,
  type FriendRoomMessage,
} from '../features/friends/utils/friendMessages';
import {
  generateRoomCode,
  normalizeRoomCode,
  peerIdFromCode,
} from '../features/friends/utils/roomCode';
import { createHmrContext } from '../utils/hmrContext';

export type FriendRoomRole = 'host' | 'guest' | null;
export type FriendRoomStatus =
  'idle' | 'creating' | 'waiting' | 'joining' | 'ready' | 'playing' | 'error';

interface FriendRoomContextValue {
  status: FriendRoomStatus;
  role: FriendRoomRole;
  code: string;
  error: string;
  rival: FriendPlayerInfo | null;
  questions: Question[] | null;
  createRoom: (me: FriendPlayerInfo, forcedCode?: string) => Promise<void>;
  joinRoom: (code: string, me: FriendPlayerInfo) => Promise<void>;
  startBattle: (questionCount?: number) => void;
  sendMessage: (msg: FriendRoomMessage) => void;
  subscribe: (handler: (msg: FriendRoomMessage) => void) => () => void;
  leaveRoom: () => void;
  clearError: () => void;
}

const FriendRoomContext = createHmrContext<FriendRoomContextValue | null>(
  'friendRoom',
  null,
);

export function FriendRoomProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<FriendRoomStatus>('idle');
  const [role, setRole] = useState<FriendRoomRole>(null);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [rival, setRival] = useState<FriendPlayerInfo | null>(null);
  const [questions, setQuestions] = useState<Question[] | null>(null);

  const peerRef = useRef<Peer | null>(null);
  const connRef = useRef<DataConnection | null>(null);
  const meRef = useRef<FriendPlayerInfo | null>(null);
  const listenersRef = useRef(new Set<(msg: FriendRoomMessage) => void>());

  const cleanup = useCallback(() => {
    try {
      connRef.current?.close();
    } catch {
      /* ignore */
    }
    connRef.current = null;
    try {
      peerRef.current?.destroy();
    } catch {
      /* ignore */
    }
    peerRef.current = null;
  }, []);

  const emitLocal = useCallback((msg: FriendRoomMessage) => {
    listenersRef.current.forEach((handler) => handler(msg));
  }, []);

  const handleMessage = useCallback(
    (raw: unknown) => {
      const msg = parseFriendMessage(raw);
      if (!msg) return;

      if (msg.type === 'hello' && meRef.current) {
        setRival(msg.player);
        setStatus('ready');
        connRef.current?.send({
          type: 'welcome',
          player: meRef.current,
        } satisfies FriendRoomMessage);
      } else if (msg.type === 'welcome') {
        setRival(msg.player);
        setStatus('ready');
      } else if (msg.type === 'start') {
        setQuestions(msg.questions);
        setStatus('playing');
      } else if (msg.type === 'leave') {
        setError('Друг вийшов з кімнати');
        setStatus('error');
        cleanup();
      }

      emitLocal(msg);
    },
    [cleanup, emitLocal],
  );

  const bindConnection = useCallback(
    (conn: DataConnection) => {
      connRef.current = conn;
      conn.on('data', (data) => handleMessage(data));
      conn.on('close', () => {
        setError((prev) => prev || 'Звʼязок із другом розірвано');
        setStatus((prev) =>
          prev === 'idle' || prev === 'error' ? prev : 'error',
        );
      });
    },
    [handleMessage],
  );

  const createRoom = useCallback(
    async (me: FriendPlayerInfo, forcedCode?: string) => {
      cleanup();
      meRef.current = me;
      setRival(null);
      setQuestions(null);
      setError('');
      setRole('host');
      setStatus('creating');

      const nextCode = forcedCode
        ? normalizeRoomCode(forcedCode)
        : generateRoomCode();
      if (nextCode.length < 4) {
        setError('Невірний код кімнати');
        setStatus('error');
        return;
      }
      setCode(nextCode);

      await new Promise<void>((resolve, reject) => {
        const peer = new Peer(peerIdFromCode(nextCode));
        peerRef.current = peer;

        peer.on('open', () => {
          setStatus('waiting');
          resolve();
        });

        peer.on('connection', (conn) => {
          bindConnection(conn);
        });

        peer.on('error', (err) => {
          setError(err.message || 'Не вдалося створити кімнату');
          setStatus('error');
          reject(err);
        });
      });
    },
    [bindConnection, cleanup],
  );

  const joinRoom = useCallback(
    async (rawCode: string, me: FriendPlayerInfo) => {
      cleanup();
      meRef.current = me;
      setRival(null);
      setQuestions(null);
      setError('');
      setRole('guest');
      setStatus('joining');

      const nextCode = normalizeRoomCode(rawCode);
      if (nextCode.length < 4) {
        setError('Введи код кімнати');
        setStatus('error');
        return;
      }
      setCode(nextCode);

      await new Promise<void>((resolve, reject) => {
        let settled = false;
        const peer = new Peer();
        peerRef.current = peer;

        const fail = (message: string) => {
          if (settled) return;
          settled = true;
          setError(message);
          setStatus('error');
          reject(new Error(message));
        };

        peer.on('open', () => {
          const conn = peer.connect(peerIdFromCode(nextCode), {
            reliable: true,
          });
          bindConnection(conn);
          conn.on('open', () => {
            conn.send({ type: 'hello', player: me });
            if (!settled) {
              settled = true;
              setStatus('ready');
              resolve();
            }
          });
          conn.on('error', () => {
            fail('Не вдалося підключитись. Перевір код.');
          });
        });

        peer.on('error', (err) => {
          fail(err.message || 'Не вдалося увійти в кімнату');
        });

        window.setTimeout(() => {
          if (!settled) {
            fail('Ніхто не відповідає. Перевір код і що друг чекає.');
          }
        }, 15000);
      });
    },
    [bindConnection, cleanup],
  );

  const startBattle = useCallback(
    (questionCount = 8) => {
      if (role !== 'host' || !connRef.current?.open) return;
      const rating = meRef.current?.rating ?? 1000;
      const count = Math.max(5, Math.min(15, questionCount));
      const round = pickQuestions(count, undefined, rating);
      setQuestions(round);
      setStatus('playing');
      connRef.current.send({ type: 'start', questions: round });
    },
    [role],
  );

  const sendMessage = useCallback((msg: FriendRoomMessage) => {
    if (connRef.current?.open) {
      connRef.current.send(msg);
    }
  }, []);

  const subscribe = useCallback((handler: (msg: FriendRoomMessage) => void) => {
    listenersRef.current.add(handler);
    return () => {
      listenersRef.current.delete(handler);
    };
  }, []);

  const leaveRoom = useCallback(() => {
    if (connRef.current?.open) {
      connRef.current.send({ type: 'leave' });
    }
    cleanup();
    setStatus('idle');
    setRole(null);
    setCode('');
    setRival(null);
    setQuestions(null);
    setError('');
    meRef.current = null;
  }, [cleanup]);

  const clearError = useCallback(() => setError(''), []);

  const value = useMemo(
    () => ({
      status,
      role,
      code,
      error,
      rival,
      questions,
      createRoom,
      joinRoom,
      startBattle,
      sendMessage,
      subscribe,
      leaveRoom,
      clearError,
    }),
    [
      status,
      role,
      code,
      error,
      rival,
      questions,
      createRoom,
      joinRoom,
      startBattle,
      sendMessage,
      subscribe,
      leaveRoom,
      clearError,
    ],
  );

  return (
    <FriendRoomContext.Provider value={value}>
      {children}
    </FriendRoomContext.Provider>
  );
}

export function useFriendRoom() {
  const ctx = useContext(FriendRoomContext);
  if (!ctx) {
    throw new Error('useFriendRoom must be used inside FriendRoomProvider');
  }
  return ctx;
}
