import { useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { apiDeleteAccount } from '../../auth/apiService/authApi';
import {
  DangerActions,
  DangerCard,
  DangerCancelBtn,
  DangerConfirmBtn,
  DeleteBtn,
} from '../styled-components/Settings.styles';

const ACCOUNT_KEY = 'brainbattle-account-v1';
const PLAYER_KEY = 'brainbattle-player-v2';

interface DeleteAccountSectionProps {
  onDeleted: () => void;
}

export function DeleteAccountSection({ onDeleted }: DeleteAccountSectionProps) {
  const { t } = useLanguage();
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    setBusy(true);
    setError(null);
    try {
      await apiDeleteAccount();
    } catch {
      // If the backend is unavailable (local-only mode) we still wipe locally
    }
    localStorage.removeItem(ACCOUNT_KEY);
    localStorage.removeItem(PLAYER_KEY);
    localStorage.removeItem('brainbattle-player-v1');
    localStorage.removeItem('brainbattle-jwt');
    onDeleted();
  };

  if (confirming) {
    return (
      <DangerCard>
        <div className="label">{t('deleteAccount')}</div>
        <div className="hint">{t('deleteAccountHint')}</div>
        {error && <div className="hint">{error}</div>}
        <DangerActions>
          <DangerCancelBtn
            type="button"
            disabled={busy}
            onClick={() => setConfirming(false)}
          >
            {t('deleteAccountCancel')}
          </DangerCancelBtn>
          <DangerConfirmBtn
            type="button"
            disabled={busy}
            onClick={handleDelete}
          >
            {busy ? '…' : t('deleteAccountConfirm')}
          </DangerConfirmBtn>
        </DangerActions>
      </DangerCard>
    );
  }

  return (
    <DeleteBtn type="button" onClick={() => setConfirming(true)}>
      {t('deleteAccount')}
    </DeleteBtn>
  );
}
