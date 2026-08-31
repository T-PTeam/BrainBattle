import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../../context/LanguageContext';
import { usePlayer } from '../../../context/PlayerContext';
import { CoinsBalance } from '../../shop/components/CoinIcon';
import { DeleteAccountSection } from '../components/DeleteAccountSection';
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
  SettingsStack,
} from '../styled-components/Settings.styles';

const NAME_PRICE = 500;

export function SettingsPage() {
  const navigate = useNavigate();
  const { player, changeNameForCoins } = usePlayer();
  const { lang, setLang, t } = useLanguage();
  const [nameDraft, setNameDraft] = useState(player.name);

  return (
    <SettingsStack>
      <SettingsHeader>
        <h2>{t('settings')}</h2>
        <CloseBtn type="button" onClick={() => navigate('/')}>
          {t('close')}
        </CloseBtn>
      </SettingsHeader>

      <SettingsCard>
        <div className="label">
          {t('yourCoins')}: <CoinsBalance amount={player.coins} iconSize={14} />
        </div>
      </SettingsCard>

      <SettingsCard>
        <div className="label">
          {t('nickname')}: {player.name}
        </div>
        <NameInput
          value={nameDraft}
          onChange={(event) => setNameDraft(event.target.value.slice(0, 16))}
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

      <SettingsLink type="button" onClick={() => navigate('/rating')}>
        <span>{t('rating')}</span>
        <span>→</span>
      </SettingsLink>
      <SettingsLink type="button" onClick={() => navigate('/friends')}>
        <span>{t('friends')}</span>
        <span>→</span>
      </SettingsLink>
      <SettingsLink type="button" onClick={() => navigate('/inventory')}>
        <span>{t('inventory')}</span>
        <span>→</span>
      </SettingsLink>
      <SettingsLink type="button" onClick={() => navigate('/shop')}>
        <span>{t('shop')}</span>
        <span>→</span>
      </SettingsLink>
      <SettingsLink type="button" onClick={() => navigate('/privacy')}>
        <span>{t('privacyPolicy')}</span>
        <span>→</span>
      </SettingsLink>
      <DeleteAccountSection
        onDeleted={() => {
          window.location.replace('/');
        }}
      />
    </SettingsStack>
  );
}
