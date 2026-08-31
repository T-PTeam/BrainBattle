import { useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { usePlayer } from '../../../context/PlayerContext';
import { CoinsBalance } from '../../shop/components/CoinIcon';
import { purchaseCoins } from '../../shop/apiService/iapService';
import { donatePacks, type DonatePack } from '../utils/donatePacks';
import {
  DonateClose,
  DonateCancelBtn,
  DonateConfirm,
  DonateConfirmActions,
  DonateConfirmBtn,
  DonateConfirmText,
  DonateHeader,
  DonateHint,
  DonateList,
  DonateOverlay,
  DonatePackBtn,
  DonatePanel,
  DonateStatus,
} from '../styled-components/Donate.styles';

interface DonateModalProps {
  onClose: () => void;
}

export function DonateModal({ onClose }: DonateModalProps) {
  const { t } = useLanguage();
  const { addCoins } = usePlayer();
  const [pendingPack, setPendingPack] = useState<DonatePack | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  const buyPack = (pack: DonatePack) => {
    setStatus(null);
    setPendingPack(pack);
  };

  const confirmPurchase = async () => {
    if (!pendingPack) return;
    const isNative =
      typeof window !== 'undefined' &&
      (window.navigator.userAgent.includes('Capacitor') ||
        window.location.protocol === 'capacitor:' ||
        window.location.protocol === 'ionic:');

    if (isNative) {
      setStatus('…');
      setPendingPack(null);
      const result = await purchaseCoins(pendingPack.id);
      if (result.ok) {
        addCoins(result.coins);
        setStatus(t('donateSuccess'));
      } else {
        setStatus(
          result.error === 'alreadyProcessed'
            ? t('donateSuccess')
            : result.error,
        );
      }
    } else {
      addCoins(pendingPack.coins);
      setPendingPack(null);
      setStatus(t('donateSuccess'));
    }
  };

  return (
    <DonateOverlay
      role="dialog"
      aria-modal="true"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <DonatePanel>
        <DonateHeader>
          <h2>{t('donateTitle')}</h2>
          <DonateClose type="button" onClick={onClose}>
            {t('close')}
          </DonateClose>
        </DonateHeader>
        <DonateHint>{t('donateHint')}</DonateHint>
        <DonateList>
          {donatePacks.map((pack) => (
            <DonatePackBtn
              key={pack.id}
              type="button"
              $accent={pack.accent}
              onClick={() => buyPack(pack)}
            >
              <div>
                <div className="title">{t(`donatePack_${pack.id}`)}</div>
                <div className="price">{pack.priceLabel}</div>
              </div>
              <div className="coins">
                <CoinsBalance amount={pack.coins} iconSize={16} />
              </div>
            </DonatePackBtn>
          ))}
        </DonateList>
        {pendingPack ? (
          <DonateConfirm>
            <DonateConfirmText>
              {t('donateConfirm')}: {pendingPack.priceLabel} → +
              {pendingPack.coins}?
            </DonateConfirmText>
            <DonateConfirmActions>
              <DonateCancelBtn
                type="button"
                onClick={() => setPendingPack(null)}
              >
                {t('close')}
              </DonateCancelBtn>
              <DonateConfirmBtn type="button" onClick={confirmPurchase}>
                {t('donateConfirm')}
              </DonateConfirmBtn>
            </DonateConfirmActions>
          </DonateConfirm>
        ) : null}
        {status ? <DonateStatus>{status}</DonateStatus> : null}
      </DonatePanel>
    </DonateOverlay>
  );
}
