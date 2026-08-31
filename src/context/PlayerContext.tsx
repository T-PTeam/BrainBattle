import {
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { BattleResult, PlayerState } from '../types/game';
import {
  applyBattleResult,
  buyFrame,
  buySkin,
  changeNameForCoins,
  claimDailyReward,
  claimQuestReward,
  equipFrame,
  equipSkin,
  grantCoins,
  loadPlayer,
  refreshQuestsIfNeeded,
  savePlayer,
} from '../features/home/utils/player';
import { createHmrContext } from '../utils/hmrContext';

interface PlayerContextValue {
  player: PlayerState;
  finishBattle: (result: BattleResult) => void;
  addCoins: (amount: number) => void;
  setName: (name: string) => void;
  changeNameForCoins: (name: string, price: number) => string;
  purchaseSkin: (skinId: string, price: number) => string;
  selectSkin: (skinId: string) => string;
  purchaseFrame: (frameId: string, price: number) => string;
  selectFrame: (frameId: string) => string;
  claimDaily: () => string;
  claimQuest: (questId: string) => string;
  syncQuestsPeriod: () => void;
}

const PlayerContext = createHmrContext<PlayerContextValue | null>(
  'player',
  null,
);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [player, setPlayer] = useState<PlayerState>(() => loadPlayer());

  const update = useCallback((next: PlayerState) => {
    setPlayer(next);
    savePlayer(next);
  }, []);

  const finishBattle = useCallback(
    (result: BattleResult) => {
      update(applyBattleResult(player, result));
    },
    [player, update],
  );

  const addCoins = useCallback(
    (amount: number) => {
      update(grantCoins(player, amount));
    },
    [player, update],
  );

  const setName = useCallback(
    (name: string) => {
      const nextName = name.trim().slice(0, 16);
      if (!nextName) return;
      update({ ...player, name: nextName });
    },
    [player, update],
  );

  const changeNamePaid = useCallback(
    (name: string, price: number) => {
      const result = changeNameForCoins(player, name, price);
      if (result.ok) update(result.player);
      return result.messageKey;
    },
    [player, update],
  );

  const purchaseSkin = useCallback(
    (skinId: string, price: number) => {
      const result = buySkin(player, skinId, price);
      if (result.ok) update(result.player);
      return result.message;
    },
    [player, update],
  );

  const selectSkin = useCallback(
    (skinId: string) => {
      const result = equipSkin(player, skinId);
      if (result.ok) update(result.player);
      return result.message;
    },
    [player, update],
  );

  const purchaseFrame = useCallback(
    (frameId: string, price: number) => {
      const result = buyFrame(player, frameId, price);
      if (result.ok) update(result.player);
      return result.message;
    },
    [player, update],
  );

  const selectFrame = useCallback(
    (frameId: string) => {
      const result = equipFrame(player, frameId);
      if (result.ok) update(result.player);
      return result.message;
    },
    [player, update],
  );

  const claimDaily = useCallback(() => {
    const result = claimDailyReward(player);
    if (result.ok) update(result.player);
    return result.message;
  }, [player, update]);

  const claimQuest = useCallback(
    (questId: string) => {
      const result = claimQuestReward(player, questId);
      if (result.ok) update(result.player);
      return result.message;
    },
    [player, update],
  );

  const syncQuestsPeriod = useCallback(() => {
    const next = refreshQuestsIfNeeded(player);
    if (
      next.questsPeriodStart !== player.questsPeriodStart ||
      next.claimedQuests !== player.claimedQuests ||
      next.questProgress !== player.questProgress
    ) {
      update(next);
    }
  }, [player, update]);

  const value = useMemo(
    () => ({
      player,
      finishBattle,
      addCoins,
      setName,
      changeNameForCoins: changeNamePaid,
      purchaseSkin,
      selectSkin,
      purchaseFrame,
      selectFrame,
      claimDaily,
      claimQuest,
      syncQuestsPeriod,
    }),
    [
      player,
      finishBattle,
      addCoins,
      setName,
      changeNamePaid,
      purchaseSkin,
      selectSkin,
      purchaseFrame,
      selectFrame,
      claimDaily,
      claimQuest,
      syncQuestsPeriod,
    ],
  );

  return (
    <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used inside PlayerProvider');
  return ctx;
}
