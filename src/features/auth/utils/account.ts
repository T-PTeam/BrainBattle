const ACCOUNT_KEY = 'brainbattle-account-v1';
const PLAYER_KEY = 'brainbattle-player-v2';
const FORCE_NEW_USER_KEY = 'brainbattle-force-new-user-v3';

export interface AccountState {
  login: string;
  passwordHash: string;
  nicknameSet: boolean;
}

export function wipeProgressForNewUserTest(): void {
  if (localStorage.getItem(FORCE_NEW_USER_KEY)) return;
  localStorage.removeItem(ACCOUNT_KEY);
  localStorage.removeItem(PLAYER_KEY);
  localStorage.removeItem('brainbattle-player-v1');
  localStorage.setItem(FORCE_NEW_USER_KEY, '1');
}

export function hashPassword(password: string): string {
  let hash = 2166136261;
  for (let i = 0; i < password.length; i += 1) {
    hash ^= password.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `h${(hash >>> 0).toString(16)}`;
}

export function loadAccount(): AccountState | null {
  try {
    wipeProgressForNewUserTest();
    const raw = localStorage.getItem(ACCOUNT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AccountState>;
      if (
        typeof parsed.login === 'string' &&
        typeof parsed.passwordHash === 'string'
      ) {
        return {
          login: parsed.login,
          passwordHash: parsed.passwordHash,
          nicknameSet: Boolean(parsed.nicknameSet),
        };
      }
    }
    if (localStorage.getItem(PLAYER_KEY)) {
      const migrated: AccountState = {
        login: 'legacy',
        passwordHash: '',
        nicknameSet: true,
      };
      saveAccount(migrated);
      return migrated;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveAccount(account: AccountState): void {
  localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account));
}

export function registerAccount(
  login: string,
  password: string,
): { ok: true; account: AccountState } | { ok: false; messageKey: string } {
  const cleanLogin = login.trim();
  if (cleanLogin.length < 3) {
    return { ok: false, messageKey: 'loginTooShort' };
  }
  if (password.length < 4) {
    return { ok: false, messageKey: 'passwordTooShort' };
  }
  const account: AccountState = {
    login: cleanLogin.slice(0, 32),
    passwordHash: hashPassword(password),
    nicknameSet: false,
  };
  saveAccount(account);
  return { ok: true, account };
}

export function markNicknameSet(account: AccountState): AccountState {
  const next = { ...account, nicknameSet: true };
  saveAccount(next);
  return next;
}

export function validateNickname(
  rawName: string,
): { ok: true; name: string } | { ok: false; messageKey: string } {
  const name = rawName.trim().slice(0, 16);
  if (!name) {
    return { ok: false, messageKey: 'nameEmpty' };
  }
  return { ok: true, name };
}
