import {
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  loadAccount,
  markNicknameSet,
  registerAccount,
  type AccountState,
  validateNickname,
} from '../features/auth/utils/account';
import { createHmrContext } from '../utils/hmrContext';
import { usePlayer } from './PlayerContext';

interface AccountContextValue {
  account: AccountState | null;
  register: (login: string, password: string, confirm: string) => string | null;
  completeNickname: (name: string) => string | null;
}

const AccountContext = createHmrContext<AccountContextValue | null>(
  'account',
  null,
);

export function AccountProvider({ children }: { children: ReactNode }) {
  const { setName } = usePlayer();
  const [account, setAccount] = useState<AccountState | null>(() =>
    loadAccount(),
  );

  const register = useCallback(
    (login: string, password: string, confirm: string) => {
      if (password !== confirm) {
        return 'passwordMismatch';
      }
      const result = registerAccount(login, password);
      if (!result.ok) {
        return result.messageKey;
      }
      setAccount(result.account);
      return null;
    },
    [],
  );

  const completeNickname = useCallback(
    (name: string) => {
      if (!account) {
        return 'loginTooShort';
      }
      const checked = validateNickname(name);
      if (!checked.ok) {
        return checked.messageKey;
      }
      setName(checked.name);
      const next = markNicknameSet(account);
      setAccount(next);
      return null;
    },
    [account, setName],
  );

  const value = useMemo(
    () => ({
      account,
      register,
      completeNickname,
    }),
    [account, register, completeNickname],
  );

  return (
    <AccountContext.Provider value={value}>{children}</AccountContext.Provider>
  );
}

export function useAccount() {
  const ctx = useContext(AccountContext);
  if (!ctx) throw new Error('useAccount must be used inside AccountProvider');
  return ctx;
}
