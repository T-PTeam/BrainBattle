import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useLanguage } from '../../../context/LanguageContext';
import { usePlayer } from '../../../context/PlayerContext';
import {
  canClaimDaily,
  dailyRewardForStreak,
  DAILY_REWARDS,
  nextDailyStreak,
} from '../../quests/utils/dailyReward';
import { CoinsBalance } from '../../shop/components/CoinIcon';
import { FramedAvatar } from '../../shop/components/FramedAvatar';
import { SkinAvatar } from '../../shop/components/SkinAvatar';
import { DonateModal } from '../components/DonateModal';
import { CoinsGroup, CoinsPlusBtn } from '../styled-components/Donate.styles';
import {
  BrainArt,
  BrainVisual,
  CoinsPillHome,
  Countdown,
  DailyCard,
  DailyHeader,
  DailyLabel,
  DailyText,
  AvatarMini,
  LoginClaimBtn,
  LoginRewardActions,
  LoginRewardCard,
  LoginRewardText,
  LoginRewardTitle,
  Logo,
  ModeCard,
  ModeDesc,
  ModeIcon,
  ModesGrid,
  ModeTitle,
  ModeWide,
  PlayButton,
  PlayerName,
  ProfileCard,
  ProfileInfo,
  QuestsLinkBtn,
  RankLabel,
  SectionTitle,
  SettingsBtn,
  Stat,
  StatsRow,
  TopActions,
  TopBar,
  XpFill,
  XpRow,
  XpText,
  XpTrack,
} from '../styled-components/Home.styles';
import { rankTitle } from '../utils/player';

function useDailyCountdown() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return useMemo(() => {
    const end = new Date();
    end.setHours(24, 0, 0, 0);
    const diff = Math.max(0, end.getTime() - now);
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    return [h, m, s].map((n) => String(n).padStart(2, '0')).join(':');
  }, [now]);
}

export function HomePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { player, claimDaily } = usePlayer();
  const { t } = useLanguage();
  const countdown = useDailyCountdown();
  const xpPct = (player.xp / player.xpToNext) * 100;
  const [donateOpen, setDonateOpen] = useState(false);

  useEffect(() => {
    if (searchParams.get('donate') === '1') {
      setDonateOpen(true);
    }
  }, [searchParams]);

  const dailyAvailable = canClaimDaily(player.lastDailyClaim);
  const previewStreak = nextDailyStreak(
    player.lastDailyClaim,
    player.dailyLoginStreak,
  );
  const previewAmount = dailyRewardForStreak(
    dailyAvailable ? previewStreak : Math.max(1, player.dailyLoginStreak),
  );

  const goMode = (mode: string) => {
    navigate(`/battle/${mode}`);
  };

  const handleDailyClaim = () => {
    const message = claimDaily();
    window.alert(message);
  };

  return (
    <>
      <TopBar>
        <Logo>
          <span>BRAIN</span>
          <span>BATTLE</span>
        </Logo>
        <TopActions>
          <CoinsGroup>
            <CoinsPillHome type="button" onClick={() => navigate('/shop')}>
              <CoinsBalance amount={player.coins} iconSize={16} />
            </CoinsPillHome>
            <CoinsPlusBtn
              type="button"
              aria-label={t('donateTitle')}
              title={t('donateTitle')}
              onClick={() => setDonateOpen(true)}
            >
              +
            </CoinsPlusBtn>
          </CoinsGroup>
          <AvatarMini
            type="button"
            aria-label="Відкрити інвентар"
            onClick={() => navigate('/inventory')}
          >
            <SkinAvatar skinId={player.equippedSkinId} size={32} />
          </AvatarMini>
          <SettingsBtn
            type="button"
            aria-label={t('settings')}
            title={t('settings')}
            onClick={() => navigate('/settings')}
          >
            ⚙
          </SettingsBtn>
        </TopActions>
      </TopBar>

      <ProfileCard>
        <FramedAvatar
          skinId={player.equippedSkinId}
          frameId={player.equippedFrameId}
          size={72}
        />
        <ProfileInfo>
          <div>
            <PlayerName>{player.name}</PlayerName>
            <RankLabel>{rankTitle(player.level)}</RankLabel>
          </div>
          <XpRow>
            <XpTrack>
              <XpFill $pct={xpPct} />
            </XpTrack>
            <XpText>
              {player.xp} / {player.xpToNext} XP ·{' '}
              <CoinsBalance amount={player.coins} iconSize={14} />
            </XpText>
          </XpRow>
          <StatsRow>
            <Stat>
              🏆 <strong>{player.wins}</strong>
            </Stat>
            <Stat>
              🔥 <strong>{player.streak}</strong>
            </Stat>
            <Stat>
              ⭐ <strong>{player.rating}</strong>
            </Stat>
          </StatsRow>
        </ProfileInfo>
      </ProfileCard>

      <LoginRewardCard>
        <LoginRewardTitle>Щоденна нагорода</LoginRewardTitle>
        <LoginRewardText>
          {dailyAvailable
            ? `День ${previewStreak}: +${previewAmount} монет. Серія: ${DAILY_REWARDS.join(' → ')}.`
            : `Уже забрано (день ${player.dailyLoginStreak}). Завтра знову!`}
        </LoginRewardText>
        <LoginRewardActions>
          <LoginClaimBtn
            type="button"
            disabled={!dailyAvailable}
            onClick={handleDailyClaim}
          >
            {dailyAvailable ? 'Забрати' : 'Забрано'}
          </LoginClaimBtn>
          <QuestsLinkBtn type="button" onClick={() => navigate('/quests')}>
            Квести
          </QuestsLinkBtn>
        </LoginRewardActions>
      </LoginRewardCard>

      <DailyCard>
        <DailyHeader>
          <DailyLabel>{t('battleDay')}</DailyLabel>
          <Countdown>{countdown}</Countdown>
        </DailyHeader>
        <DailyText>
          Доведи, що ти найрозумніший! Грай проти всіх і отримай нагороду!
        </DailyText>
        <PlayButton type="button" onClick={() => goMode('daily')}>
          {t('play')}
        </PlayButton>
        <BrainVisual>
          <BrainArt viewBox="0 0 128 128" fill="none" aria-hidden="true">
            <defs>
              <linearGradient
                id="brainGradient"
                x1="22"
                y1="20"
                x2="110"
                y2="112"
              >
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="48%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
            <path
              className="brain-shell"
              d="M64 30c-7-11-25-10-30 3-13-2-23 11-18 23-9 9-4 25 9 28-1 13 12 23 24 18 7 10 20 9 27-1 7 10 20 11 27 1 12 5 25-5 24-18 13-3 18-19 9-28 5-12-5-25-18-23-5-13-23-14-30-3z"
            />
            <path
              className="brain-line"
              d="M64 31v68M51 35c-7 5-7 13-2 18M45 56c-7 4-7 12 0 16M51 74c-7 5-5 14 2 17M77 35c7 5 7 13 2 18M83 56c7 4 7 12 0 16M77 74c7 5 5 14-2 17M64 45c-6 4-7 10-2 15M64 69c6 4 7 10 2 15"
            />
            <circle className="brain-node" cx="42" cy="43" r="2.5" />
            <circle className="brain-node" cx="86" cy="43" r="2.5" />
            <circle className="brain-node" cx="40" cy="76" r="2.5" />
            <circle className="brain-node" cx="88" cy="76" r="2.5" />
            <circle className="brain-node" cx="64" cy="63" r="3" />
          </BrainArt>
        </BrainVisual>
      </DailyCard>

      <SectionTitle>{t('modes')}</SectionTitle>
      <ModesGrid>
        <ModeCard
          $accent="#a78bfa"
          type="button"
          onClick={() => goMode('quick')}
        >
          <ModeIcon $accent="#a78bfa">⚡</ModeIcon>
          <ModeTitle>{t('quick')}</ModeTitle>
          <ModeDesc>10 питань на швидкість</ModeDesc>
        </ModeCard>
        <ModeCard
          $accent="#34d399"
          type="button"
          onClick={() => goMode('versus')}
        >
          <ModeIcon $accent="#34d399">👥</ModeIcon>
          <ModeTitle>{t('versus')}</ModeTitle>
          <ModeDesc>Гравець проти гравця за кодом</ModeDesc>
        </ModeCard>
        <ModeCard
          $accent="#fbbf24"
          type="button"
          onClick={() => goMode('tournament')}
        >
          <ModeIcon $accent="#fbbf24">🏆</ModeIcon>
          <ModeTitle>{t('tournament')}</ModeTitle>
          <ModeDesc>Пошук 2 гравців онлайн</ModeDesc>
        </ModeCard>
        <ModeCard
          $accent="#f472b6"
          type="button"
          onClick={() => goMode('duel')}
        >
          <ModeIcon $accent="#f472b6">🧩</ModeIcon>
          <ModeTitle>{t('duel')}</ModeTitle>
          <ModeDesc>Гра проти компʼютера · логіка і памʼять</ModeDesc>
        </ModeCard>
        <ModeWide
          $accent="#f87171"
          type="button"
          onClick={() => goMode('series')}
        >
          <ModeIcon $accent="#f87171">🎯</ModeIcon>
          <ModeTitle>{t('series')}</ModeTitle>
          <ModeDesc>Правильні відповіді поспіль дають множник очок!</ModeDesc>
        </ModeWide>
      </ModesGrid>

      {donateOpen ? <DonateModal onClose={() => setDonateOpen(false)} /> : null}
    </>
  );
}
