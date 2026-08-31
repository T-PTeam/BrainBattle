import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAccount } from '../../../context/AccountContext';
import { useLanguage } from '../../../context/LanguageContext';
import {
  AuthAction,
  AuthBrand,
  AuthCard,
  AuthError,
  AuthHint,
  AuthInput,
  AuthLabel,
  AuthShell,
  AuthTitle,
} from '../styled-components/Auth.styles';

export function RegisterPage() {
  const navigate = useNavigate();
  const { account, register } = useAccount();
  const { t } = useLanguage();
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errorKey, setErrorKey] = useState<string | null>(null);

  if (account?.nicknameSet) {
    return <Navigate to="/" replace />;
  }
  if (account && !account.nicknameSet) {
    return <Navigate to="/nickname" replace />;
  }

  return (
    <AuthShell>
      <AuthCard>
        <AuthBrand>BrainBattle</AuthBrand>
        <AuthTitle>{t('createAccount')}</AuthTitle>
        <AuthHint>{t('createAccountHint')}</AuthHint>
        <AuthLabel>
          {t('login')}
          <AuthInput
            value={login}
            onChange={(event) => setLogin(event.target.value.slice(0, 32))}
            autoComplete="username"
            placeholder={t('loginPlaceholder')}
          />
        </AuthLabel>
        <AuthLabel>
          {t('password')}
          <AuthInput
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value.slice(0, 64))}
            autoComplete="new-password"
            placeholder={t('passwordPlaceholder')}
          />
        </AuthLabel>
        <AuthLabel>
          {t('confirmPassword')}
          <AuthInput
            type="password"
            value={confirm}
            onChange={(event) => setConfirm(event.target.value.slice(0, 64))}
            autoComplete="new-password"
            placeholder={t('confirmPasswordPlaceholder')}
          />
        </AuthLabel>
        <AuthError>{errorKey ? t(errorKey) : ' '}</AuthError>
        <AuthAction
          type="button"
          onClick={() => {
            const error = register(login, password, confirm);
            if (error) {
              setErrorKey(error);
              return;
            }
            navigate('/nickname', { replace: true });
          }}
        >
          {t('continue')}
        </AuthAction>
      </AuthCard>
    </AuthShell>
  );
}
