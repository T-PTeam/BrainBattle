import type { BattleResult, PlayerState } from '../../../types/game';
import { wipeProgressForNewUserTest } from '../../auth/utils/account';
import {
  canClaimDaily,
  dailyRewardForStreak,
  nextDailyStreak,
  todayKey,
} from '../../quests/utils/dailyReward';
import {
  applyQuestBattleProgress,
  emptyQuestProgress,
  isQuestComplete,
  questsCatalog,
} from '../../quests/utils/quests';
import { QUEST_PERIOD_MS } from '../../quests/utils/questPeriod';
import { FREE_FRAME_ID, isKnownFrameId } from '../../shop/utils/frames';
import { FREE_STARTER_SKIN_ID } from '../../shop/utils/skins';

const STORAGE_KEY = 'brainbattle-player-v2';
const STARTER_MIGRATE_KEY = 'brainbattle-starter-novice-v1';

export const defaultPlayer: PlayerState = {
  name: 'BrainMaster',
  level: 1,
  xp: 0,
  xpToNext: 500,
  wins: 0,
  streak: 0,
  rating: 1000,
  dailyBest: 0,
  achievements: [],
  avatarId: 1,
  coins: 400,
  ownedSkins: [FREE_STARTER_SKIN_ID],
  equippedSkinId: FREE_STARTER_SKIN_ID,
  ownedFrames: [FREE_FRAME_ID],
  equippedFrameId: FREE_FRAME_ID,
  lastDailyClaim: null,
  dailyLoginStreak: 0,
  questProgress: emptyQuestProgress(),
  claimedQuests: [],
  questsPeriodStart: null,
};

export function loadPlayer(): PlayerState {
  try {
    wipeProgressForNewUserTest();
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const legacy = localStorage.getItem('brainbattle-player-v1');
      if (legacy) {
        const old = JSON.parse(legacy) as Partial<PlayerState>;
        return {
          ...defaultPlayer,
          ...old,
          coins: old.coins ?? defaultPlayer.coins,
          ownedSkins: old.ownedSkins ?? defaultPlayer.ownedSkins,
          equippedSkinId: old.equippedSkinId ?? defaultPlayer.equippedSkinId,
          ownedFrames: old.ownedFrames ?? defaultPlayer.ownedFrames,
          equippedFrameId: old.equippedFrameId ?? defaultPlayer.equippedFrameId,
        };
      }
      return { ...defaultPlayer };
    }
    const parsed = JSON.parse(raw) as Partial<PlayerState>;
    let ownedSkins =
      parsed.ownedSkins && parsed.ownedSkins.length > 0
        ? [...parsed.ownedSkins]
        : [...defaultPlayer.ownedSkins];
    let equippedSkinId = parsed.equippedSkinId ?? defaultPlayer.equippedSkinId;
    let ownedFrames =
      parsed.ownedFrames && parsed.ownedFrames.length > 0
        ? parsed.ownedFrames.filter((id) => isKnownFrameId(id))
        : [...defaultPlayer.ownedFrames];
    const hadPlain = Boolean(parsed.ownedFrames?.includes('plain'));
    if (hadPlain && !ownedFrames.includes('plain')) {
      ownedFrames = ['plain', ...ownedFrames];
    }
    if (!ownedFrames.includes(FREE_FRAME_ID)) {
      ownedFrames = [FREE_FRAME_ID, ...ownedFrames];
    }
    if (ownedFrames.length === 0) {
      ownedFrames = [FREE_FRAME_ID];
    }
    let equippedFrameId =
      parsed.equippedFrameId ?? defaultPlayer.equippedFrameId;
    if (equippedFrameId === 'plain' || hadPlain) {
      if (!ownedFrames.includes('plain')) {
        ownedFrames = ['plain', ...ownedFrames];
      }
    }
    if (!ownedFrames.includes(equippedFrameId)) {
      equippedFrameId = hadPlain ? 'plain' : FREE_FRAME_ID;
    }
    let coins = parsed.coins ?? defaultPlayer.coins;
    if (ownedSkins.length <= 1 && coins < 300) {
      coins = 400;
    }
    const shouldMigrateStarter = !localStorage.getItem(STARTER_MIGRATE_KEY);
    if (shouldMigrateStarter) {
      ownedSkins = ownedSkins.filter((id) => id !== 'ninja');
      if (!ownedSkins.includes(FREE_STARTER_SKIN_ID)) {
        ownedSkins = [FREE_STARTER_SKIN_ID, ...ownedSkins];
      }
      if (ownedSkins.length === 0) {
        ownedSkins = [FREE_STARTER_SKIN_ID];
      }
      if (equippedSkinId === 'ninja' || !ownedSkins.includes(equippedSkinId)) {
        equippedSkinId = FREE_STARTER_SKIN_ID;
      }
      localStorage.setItem(STARTER_MIGRATE_KEY, '1');
    }
    if (ownedSkins.includes('celestial')) {
      ownedSkins = ownedSkins.map((id) => (id === 'celestial' ? 'galaxy' : id));
    }
    if (equippedSkinId === 'celestial') {
      equippedSkinId = 'galaxy';
    }
    const grantKey = 'brainbattle-grant-test-1000';
    const shouldGrant = !localStorage.getItem(grantKey);
    if (shouldGrant) {
      coins += 1000;
      localStorage.setItem(grantKey, '1');
    }
    const grant10kKey = 'brainbattle-grant-test-10000';
    const shouldGrant10k = !localStorage.getItem(grant10kKey);
    if (shouldGrant10k) {
      coins += 10000;
      localStorage.setItem(grant10kKey, '1');
    }
    const grant30kKey = 'brainbattle-grant-test-30000';
    const shouldGrant30k = !localStorage.getItem(grant30kKey);
    if (shouldGrant30k) {
      coins += 30000;
      localStorage.setItem(grant30kKey, '1');
    }
    const grant50kKey = 'brainbattle-grant-test-50000';
    const shouldGrant50k = !localStorage.getItem(grant50kKey);
    if (shouldGrant50k) {
      coins += 50000;
      localStorage.setItem(grant50kKey, '1');
    }
    const next = {
      ...defaultPlayer,
      ...parsed,
      ownedSkins,
      equippedSkinId,
      ownedFrames,
      equippedFrameId,
      coins,
      lastDailyClaim: parsed.lastDailyClaim ?? null,
      dailyLoginStreak: parsed.dailyLoginStreak ?? 0,
      questProgress: {
        ...emptyQuestProgress(),
        ...(parsed.questProgress ?? {}),
        rating: parsed.rating ?? defaultPlayer.rating,
        skins_bought: Math.max(
          0,
          ownedSkins.filter((id) => id !== FREE_STARTER_SKIN_ID).length,
        ),
        frames_bought: Math.max(
          0,
          ownedFrames.filter((id) => id !== FREE_FRAME_ID).length,
        ),
      },
      claimedQuests: parsed.claimedQuests ?? [],
      questsPeriodStart: parsed.questsPeriodStart ?? null,
    };
    const refreshed = refreshQuestsIfNeeded(next);
    if (
      shouldGrant ||
      shouldGrant10k ||
      shouldGrant30k ||
      shouldGrant50k ||
      shouldMigrateStarter ||
      refreshed.questsPeriodStart !== next.questsPeriodStart
    ) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(refreshed));
    }
    return refreshed;
  } catch {
    return refreshQuestsIfNeeded({ ...defaultPlayer });
  }
}

export function savePlayer(player: PlayerState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(player));
}

export function xpForLevel(level: number): number {
  return 400 + level * 100;
}

export function rankTitle(level: number): string {
  if (level < 5) return 'Новачок';
  if (level < 10) return 'Шукач знань';
  if (level < 15) return 'Майстер битв';
  if (level < 25) return 'Геній арени';
  return 'Легенда BrainBattle';
}

export function rollWinCoins(rating = 1000): number {
  const roll = 10 + Math.floor(Math.random() * 21);
  const scale = Math.max(0.75, rating / 1000);
  const flat = Math.max(0, Math.floor((rating - 900) / 40));
  return Math.max(5, Math.round(roll * scale) + flat);
}

export function refreshQuestsIfNeeded(
  player: PlayerState,
  now = Date.now(),
): PlayerState {
  if (!player.questsPeriodStart) {
    return { ...player, questsPeriodStart: now };
  }
  if (now < player.questsPeriodStart + QUEST_PERIOD_MS) {
    return player;
  }
  return {
    ...player,
    questsPeriodStart: now,
    claimedQuests: [],
    questProgress: {
      ...emptyQuestProgress(),
      rating: player.rating,
      skins_bought: Math.max(
        0,
        player.ownedSkins.filter((id) => id !== FREE_STARTER_SKIN_ID).length,
      ),
      frames_bought: Math.max(
        0,
        player.ownedFrames.filter((id) => id !== FREE_FRAME_ID).length,
      ),
      best_streak: player.streak,
    },
  };
}

export function applyBattleResult(
  player: PlayerState,
  result: BattleResult,
): PlayerState {
  let next = refreshQuestsIfNeeded(player);
  next.xp += result.xpGained;
  next.coins += result.coinsGained;

  if (result.won) {
    next.wins += 1;
    next.streak += 1;
    next.rating += 12 + Math.floor(result.score / 50);
  } else {
    next.streak = 0;
    next.rating = Math.max(800, next.rating - 6);
  }

  if (result.mode === 'daily' && result.score > next.dailyBest) {
    next.dailyBest = result.score;
  }

  while (next.xp >= next.xpToNext) {
    next.xp -= next.xpToNext;
    next.level += 1;
    next.xpToNext = xpForLevel(next.level);
  }

  const unlocked = [...next.achievements];
  if (next.wins >= 1 && !unlocked.includes('first-win')) {
    unlocked.push('first-win');
  }
  if (next.wins >= 10 && !unlocked.includes('ten-wins')) {
    unlocked.push('ten-wins');
  }
  if (next.streak >= 5 && !unlocked.includes('streak-5')) {
    unlocked.push('streak-5');
  }
  if (result.maxStreak >= 5 && !unlocked.includes('combo-king')) {
    unlocked.push('combo-king');
  }
  next.achievements = unlocked;

  next.questProgress = applyQuestBattleProgress(
    next.questProgress ?? emptyQuestProgress(),
    result,
    next.streak,
    next.rating,
  );

  return next;
}

export function claimDailyReward(player: PlayerState): {
  ok: boolean;
  player: PlayerState;
  amount: number;
  streak: number;
  message: string;
} {
  if (!canClaimDaily(player.lastDailyClaim)) {
    return {
      ok: false,
      player,
      amount: 0,
      streak: player.dailyLoginStreak,
      message: 'Сьогоднішню нагороду вже забрано',
    };
  }
  const streak = nextDailyStreak(
    player.lastDailyClaim,
    player.dailyLoginStreak,
  );
  const amount = dailyRewardForStreak(streak);
  return {
    ok: true,
    player: {
      ...player,
      coins: player.coins + amount,
      lastDailyClaim: todayKey(),
      dailyLoginStreak: streak,
    },
    amount,
    streak,
    message: `День ${streak}: +${amount} монет`,
  };
}

export function claimQuestReward(
  player: PlayerState,
  questId: string,
): { ok: boolean; player: PlayerState; message: string } {
  const current = refreshQuestsIfNeeded(player);
  const quest = questsCatalog.find((item) => item.id === questId);
  if (!quest) {
    return { ok: false, player: current, message: 'Квест не знайдено' };
  }
  if (current.claimedQuests.includes(questId)) {
    return { ok: false, player: current, message: 'Нагороду вже забрано' };
  }
  const progress = current.questProgress ?? emptyQuestProgress();
  if (!isQuestComplete(quest, progress, current)) {
    return { ok: false, player: current, message: 'Квест ще не виконано' };
  }
  return {
    ok: true,
    player: {
      ...current,
      coins: current.coins + quest.reward,
      claimedQuests: [...current.claimedQuests, questId],
    },
    message: `+${quest.reward} монет за «${quest.title}»`,
  };
}

export function grantCoins(player: PlayerState, amount: number): PlayerState {
  if (amount <= 0) return player;
  return { ...player, coins: player.coins + amount };
}

export function changeNameForCoins(
  player: PlayerState,
  rawName: string,
  price: number,
): { ok: boolean; player: PlayerState; messageKey: string } {
  const name = rawName.trim();
  if (!name) {
    return { ok: false, player, messageKey: 'nameEmpty' };
  }
  if (name === player.name) {
    return { ok: false, player, messageKey: 'nameSame' };
  }
  if (player.coins < price) {
    return { ok: false, player, messageKey: 'notEnoughCoins' };
  }
  return {
    ok: true,
    player: {
      ...player,
      name: name.slice(0, 16),
      coins: player.coins - price,
    },
    messageKey: 'nameSaved',
  };
}

export function buySkin(
  player: PlayerState,
  skinId: string,
  price: number,
): { ok: boolean; player: PlayerState; message: string } {
  if (player.ownedSkins.includes(skinId)) {
    return { ok: false, player, message: 'Скін уже куплений' };
  }
  if (player.coins < price) {
    return { ok: false, player, message: 'Недостатньо монет' };
  }
  return {
    ok: true,
    player: {
      ...player,
      coins: player.coins - price,
      ownedSkins: [...player.ownedSkins, skinId],
      equippedSkinId: skinId,
    },
    message: 'Скін куплено і одягнено!',
  };
}

export function equipSkin(
  player: PlayerState,
  skinId: string,
): { ok: boolean; player: PlayerState; message: string } {
  if (!player.ownedSkins.includes(skinId)) {
    return { ok: false, player, message: 'Спочатку купи скін' };
  }
  if (player.equippedSkinId === skinId) {
    return { ok: false, player, message: 'Цей скін уже одягнений' };
  }
  return {
    ok: true,
    player: { ...player, equippedSkinId: skinId },
    message: 'Скін одягнено!',
  };
}

export function buyFrame(
  player: PlayerState,
  frameId: string,
  price: number,
): { ok: boolean; player: PlayerState; message: string } {
  if (player.ownedFrames.includes(frameId)) {
    return { ok: false, player, message: 'Рамка вже куплена' };
  }
  if (player.coins < price) {
    return { ok: false, player, message: 'Недостатньо монет' };
  }
  return {
    ok: true,
    player: {
      ...player,
      coins: player.coins - price,
      ownedFrames: [...player.ownedFrames, frameId],
      equippedFrameId: frameId,
    },
    message: 'Рамку куплено і одягнено!',
  };
}

export function equipFrame(
  player: PlayerState,
  frameId: string,
): { ok: boolean; player: PlayerState; message: string } {
  if (!player.ownedFrames.includes(frameId)) {
    return { ok: false, player, message: 'Спочатку купи рамку' };
  }
  if (player.equippedFrameId === frameId) {
    return { ok: false, player, message: 'Ця рамка вже одягнена' };
  }
  return {
    ok: true,
    player: { ...player, equippedFrameId: frameId },
    message: 'Рамку одягнено!',
  };
}
