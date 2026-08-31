import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../../context/LanguageContext';
import { usePlayer } from '../../../context/PlayerContext';
import { useSettingsUi } from '../../../context/SettingsUiContext';
import { CoinsBalance } from '../../shop/components/CoinIcon';
import { DeleteAccountSection } from './DeleteAccountSection';
import { languageOptions } from '../utils/i18n';
import {
  CloseBtn,
  LangBtn,
  LangGrid,
  NameInput,
  SettingsAction,
  SettingsCard,
  SettingsHeader,
  SettingsLink,
  SettingsOverlay,
  SettingsPanel,
  SettingsStack,
} from '../styled-components/Settings.styles';

const NAME_PRICE = 500;

export function SettingsModal() {
  const navigate = useNavigate();
  const { open, closeSettings } = useSettingsUi();
  const { player, changeNameForCoins } = usePlayer();
  const { lang, setLang, t } = useLanguage();
  const [nameDraft, setNameDraft] = useState(player.name);

  useEffect(() => {
    if (open) setNameDraft(player.name);
  }, [open, player.name]);

  if (!open) return null;

  const go = (path: string) => {
    closeSettings();
    navigate(path);
  };

  return (
    <SettingsOverlay onClick={closeSettings} role="presentation">
      <SettingsPanel
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={t('settings')}
      >
        <SettingsHeader>
          <h2>{t('settings')}</h2>
          <CloseBtn type="button" onClick={closeSettings}>
            {t('close')}
          </CloseBtn>
        </SettingsHeader>

        <SettingsStack>
          <SettingsCard>
            <div className="label">
              {t('yourCoins')}:{' '}
              <CoinsBalance amount={player.coins} iconSize={14} />
            </div>
          </SettingsCard>

          <SettingsCard>
            <div className="label">
              {t('nickname')}: {player.name}
            </div>
            <NameInput
              value={nameDraft}
              onChange={(event) =>
                setNameDraft(event.target.value.slice(0, 16))
              }
              maxLength={16}
              placeholder={t('nickname')}
            />
            <SettingsAction
              type="button"
              onClick={() => {
                window.alert(t(changeNameForCoins(nameDraft, NAME_PRICE)));
              }}
            >
              {t('saveName')}
            </SettingsAction>
          </SettingsCard>

          <SettingsCard>
            <div className="label">{t('language')}</div>
            <LangGrid>
              {languageOptions.map((option) => (
                <LangBtn
                  key={option.id}
                  type="button"
                  $active={lang === option.id}
                  onClick={() => setLang(option.id)}
                >
                  {option.label}
                </LangBtn>
              ))}
            </LangGrid>
          </SettingsCard>

          <SettingsLink type="button" onClick={() => go('/rating')}>
            <span>{t('rating')}</span>
            <span>→</span>
          </SettingsLink>
          <SettingsLink type="button" onClick={() => go('/friends')}>
            <span>{t('friends')}</span>
            <span>→</span>
          </SettingsLink>
          <SettingsLink type="button" onClick={() => go('/inventory')}>
            <span>{t('inventory')}</span>
            <span>→</span>
          </SettingsLink>
          <SettingsLink type="button" onClick={() => go('/shop')}>
            <span>{t('shop')}</span>
            <span>→</span>
          </SettingsLink>
          <SettingsLink type="button" onClick={() => go('/privacy')}>
            <span>{t('privacyPolicy')}</span>
            <span>→</span>
          </SettingsLink>
          <DeleteAccountSection
            onDeleted={() => {
              closeSettings();
              window.location.replace('/');
            }}
          />
        </SettingsStack>
      </SettingsPanel>
    </SettingsOverlay>
  );
}
