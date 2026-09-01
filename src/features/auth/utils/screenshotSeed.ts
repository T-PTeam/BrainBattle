import { todayKey } from '../../quests/utils/dailyReward';
import { defaultPlayer, savePlayer } from '../../home/utils/player';
import { hashPassword, saveAccount } from './account';

const FORCE_NEW_USER_KEY = 'brainbattle-force-new-user-v3';

export function applyScreenshotSeedIfNeeded(): void {
  if (import.meta.env.VITE_SCREENSHOT_SEED !== 'true') return;
  localStorage.setItem(FORCE_NEW_USER_KEY, '1');
  saveAccount({
    login: 'hero1',
    passwordHash: hashPassword('test1234'),
    nicknameSet: true,
  });
  savePlayer({
    ...defaultPlayer,
    name: 'BrainHero',
    lastDailyClaim: todayKey(),
    dailyLoginStreak: 1,
  });
}
