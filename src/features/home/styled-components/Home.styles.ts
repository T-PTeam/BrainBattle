import styled, { keyframes } from 'styled-components';

const pulse = keyframes`
  0%, 100% { transform: scale(1); filter: brightness(1); }
  50% { transform: scale(1.03); filter: brightness(1.15); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
`;

export const TopBar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
`;

export const TopActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  margin-left: auto;
`;

export const Logo = styled.h1`
  font-family: ${({ theme }) => theme.fonts.display};
  display: flex;
  flex-direction: column;
  font-size: 18px;
  font-weight: 800;
  font-style: italic;
  line-height: 0.95;
  letter-spacing: 0.8px;
  background: linear-gradient(90deg, #c4b5fd, #ffffff 55%, #a78bfa);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  flex-shrink: 1;
  min-width: 0;

  span:first-child {
    color: #f8fafc;
  }

  span:last-child {
    color: #8b5cf6;
  }

  @media (max-width: 380px) {
    font-size: 15px;
  }
`;

export const SettingsBtn = styled.button`
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-size: 20px;
  line-height: 1;
  background: rgba(167, 139, 250, 0.22);
  border: 1px solid rgba(196, 181, 253, 0.65);
  color: #e9d5ff;
  box-shadow: 0 0 12px rgba(124, 58, 237, 0.35);
`;

export const SettingsRowBtn = styled.button`
  width: 100%;
  margin-bottom: 14px;
  padding: 14px 16px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: linear-gradient(135deg, #7c3aed, #4f46e5);
  border: 1px solid rgba(196, 181, 253, 0.55);
  color: #fff;
  font-weight: 800;
  font-size: 15px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 8px 24px rgba(109, 40, 217, 0.4);
`;

export const CoinsPillHome = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: rgba(251, 191, 36, 0.14);
  border: 1px solid rgba(251, 191, 36, 0.4);
  color: ${({ theme }) => theme.colors.gold};
  font-size: 11px;
  font-weight: 800;
  max-width: 140px;
  overflow: hidden;

  @media (max-width: 380px) {
    gap: 3px;
    padding: 5px 7px;
    font-size: 10px;
    max-width: 112px;
  }
`;

export const HexAvatar = styled.div`
  width: 72px;
  height: 72px;
  border-radius: 50%;
  overflow: hidden;
  display: grid;
  place-items: center;
  position: relative;
  animation: ${float} 4s ease-in-out infinite;
  box-shadow:
    0 0 0 3px rgba(167, 139, 250, 0.55),
    0 0 20px rgba(124, 58, 237, 0.45);
`;

export const AvatarMini = styled.button`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  padding: 0;
  overflow: hidden;
  display: grid;
  place-items: center;
  position: relative;
  border: 2px solid ${({ theme }) => theme.colors.neonBright};
  background: transparent;
`;

export const LevelBadge = styled.span`
  position: absolute;
  right: -4px;
  bottom: -4px;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.neon};
  font-size: 9px;
  font-weight: 800;
  display: grid;
  place-items: center;
  z-index: 2;
`;

export const ProfileCard = styled.section`
  display: grid;
  grid-template-columns: 104px 1fr;
  gap: 14px;
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.lg};
  background:
    radial-gradient(
      circle at 4% 15%,
      rgba(34, 211, 238, 0.18),
      transparent 34%
    ),
    linear-gradient(160deg, rgba(38, 28, 72, 0.98), rgba(14, 14, 28, 0.98));
  border: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow:
    ${({ theme }) => theme.shadows.soft},
    0 0 24px rgba(109, 40, 217, 0.16);
  margin-bottom: 18px;
  align-items: center;
`;

export const ProfileInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`;

export const PlayerName = styled.h2`
  font-size: 18px;
  font-weight: 800;
  line-height: 1.1;
`;

export const RankLabel = styled.p`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.neonBright};
  margin-top: -4px;
`;

export const XpRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const XpTrack = styled.div`
  height: 8px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
`;

export const XpFill = styled.div<{ $pct: number }>`
  height: 100%;
  width: ${({ $pct }) => `${Math.min(100, Math.max(0, $pct))}%`};
  border-radius: inherit;
  background: linear-gradient(90deg, #7c3aed, #c4b5fd);
  transition: width 0.4s ease;
`;

export const XpText = styled.span`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 600;
`;

export const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
  margin-top: 2px;
`;

export const Stat = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSoft};
  text-align: center;

  &:not(:last-child) {
    border-right: 1px solid rgba(196, 181, 253, 0.18);
  }

  strong {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.text};
  }
`;

export const SectionTitle = styled.h3`
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textSoft};
  margin-bottom: 10px;
`;

export const DailyCard = styled.section`
  position: relative;
  overflow: hidden;
  padding: 16px;
  border-radius: ${({ theme }) => theme.radii.lg};
  background:
    radial-gradient(
      circle at 85% 40%,
      rgba(34, 211, 238, 0.28),
      transparent 42%
    ),
    linear-gradient(145deg, #1a1240, #0c0c18 70%);
  border: 1px solid rgba(167, 139, 250, 0.35);
  box-shadow:
    0 12px 28px rgba(76, 29, 149, 0.28),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
  margin-bottom: 20px;
`;

export const DailyHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

export const DailyLabel = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: ${({ theme }) => theme.colors.neonBright};
`;

export const Countdown = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 12px;
  color: ${({ theme }) => theme.colors.cyan};
`;

export const DailyText = styled.p`
  font-size: 13px;
  line-height: 1.45;
  color: ${({ theme }) => theme.colors.textSoft};
  max-width: 62%;
  margin-bottom: 14px;
`;

export const BrainVisual = styled.div`
  position: absolute;
  right: -12px;
  top: 20px;
  width: 136px;
  height: 136px;
  border-radius: 50%;
  background:
    radial-gradient(
      circle at 40% 40%,
      rgba(34, 211, 238, 0.72),
      transparent 55%
    ),
    radial-gradient(
      circle at 60% 60%,
      rgba(167, 139, 250, 0.68),
      transparent 50%
    );
  filter: none;
  animation: ${pulse} 3s ease-in-out infinite;
  pointer-events: none;
`;

export const BrainArt = styled.svg`
  position: absolute;
  inset: 10px;
  width: 116px;
  height: 116px;
  overflow: visible;
  filter: drop-shadow(0 0 18px rgba(34, 211, 238, 0.9));

  .brain-shell {
    fill: url(#brainGradient);
    stroke: #c4b5fd;
    stroke-width: 2;
  }

  .brain-line {
    fill: none;
    stroke: #67e8f9;
    stroke-width: 2;
    stroke-linecap: round;
    opacity: 0.9;
  }

  .brain-node {
    fill: #fef08a;
    filter: drop-shadow(0 0 4px #fef08a);
  }
`;

export const PlayButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 120px;
  padding: 12px 22px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: linear-gradient(135deg, #8b5cf6, #6d28d9);
  box-shadow: ${({ theme }) => theme.shadows.neon};
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 1px;
  transition: transform 0.15s ease;

  &:active {
    transform: scale(0.97);
  }

  &:disabled {
    opacity: 0.45;
    box-shadow: none;
  }
`;

export const ModesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
`;

export const ModeCard = styled.button<{ $accent: string }>`
  position: relative;
  overflow: hidden;
  text-align: left;
  padding: 14px 34px 14px 14px;
  min-height: 104px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.2);
  transition:
    transform 0.15s ease,
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &:active {
    transform: scale(0.98);
  }

  &:hover {
    border-color: ${({ $accent }) => $accent};
    box-shadow: 0 0 20px ${({ $accent }) => `${$accent}33`};
  }

  &::after {
    content: '›';
    position: absolute;
    right: 12px;
    top: 50%;
    color: ${({ $accent }) => $accent};
    font-size: 24px;
    font-weight: 400;
    transform: translateY(-50%);
  }
`;

export const ModeWide = styled(ModeCard)`
  grid-column: 1 / -1;
`;

export const ModeIcon = styled.div<{ $accent: string }>`
  width: 36px;
  height: 36px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  margin-bottom: 10px;
  font-size: 18px;
  background: ${({ $accent }) => `${$accent}22`};
  color: ${({ $accent }) => $accent};
`;

export const ModeTitle = styled.h4`
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.4px;
  margin-bottom: 4px;
`;

export const ModeDesc = styled.p`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.35;
`;

export const LoginRewardCard = styled.section`
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: linear-gradient(145deg, rgba(251, 191, 36, 0.16), #12101c);
  border: 1px solid rgba(251, 191, 36, 0.4);
  margin-bottom: 14px;
`;

export const LoginRewardTitle = styled.div`
  font-weight: 800;
  font-size: 14px;
  margin-bottom: 4px;
`;

export const LoginRewardText = styled.p`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: 10px;
  line-height: 1.4;
`;

export const LoginRewardActions = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

export const LoginClaimBtn = styled.button`
  padding: 10px 14px;
  border-radius: 12px;
  font-weight: 800;
  font-size: 13px;
  color: #1c1917;
  background: linear-gradient(135deg, #fde68a, #f59e0b);
  border: none;

  &:disabled {
    opacity: 0.5;
  }
`;

export const QuestsLinkBtn = styled.button`
  padding: 10px 14px;
  border-radius: 12px;
  font-weight: 800;
  font-size: 13px;
  color: #e2e8f0;
  background: rgba(148, 163, 184, 0.16);
  border: 1px solid rgba(148, 163, 184, 0.35);
`;
