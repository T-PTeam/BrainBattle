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

export function NicknamePage() {
  const navigate = useNavigate();
  const { account, completeNickname } = useAccount();
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [errorKey, setErrorKey] = useState<string | null>(null);

  if (!account) {
    return <Navigate to="/register" replace />;
  }
  if (account.nicknameSet) {
    return <Navigate to="/" replace />;
  }

  return (
    <AuthShell>
      <AuthCard>
        <AuthBrand>BrainBattle</AuthBrand>
        <AuthTitle>{t('chooseNickname')}</AuthTitle>
        <AuthHint>{t('chooseNicknameHint')}</AuthHint>
        <AuthLabel>
          {t('nickname')}
          <AuthInput
            value={name}
            onChange={(event) => setName(event.target.value.slice(0, 16))}
            maxLength={16}
            autoComplete="nickname"
            placeholder={t('nicknamePlaceholder')}
          />
        </AuthLabel>
        <AuthError>{errorKey ? t(errorKey) : ' '}</AuthError>
        <AuthAction
          type="button"
          onClick={() => {
            const error = completeNickname(name);
            if (error) {
              setErrorKey(error);
              return;
            }
            navigate('/', { replace: true });
          }}
        >
          {t('startPlaying')}
        </AuthAction>
      </AuthCard>
    </AuthShell>
  );
}
