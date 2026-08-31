import styled, { keyframes } from 'styled-components';

const appear = keyframes`
  0% { opacity: 0; transform: translateY(16px) scale(0.96); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
`;

const floatSpark = keyframes`
  0%, 100% { transform: translateY(0) scale(1); opacity: 0.55; }
  50% { transform: translateY(-10px) scale(1.15); opacity: 1; }
`;

const crownPulse = keyframes`
  0%, 100% { filter: drop-shadow(0 0 14px rgba(162, 255, 0, 0.55)); transform: scale(1); }
  50% { filter: drop-shadow(0 0 28px rgba(162, 255, 0, 0.95)); transform: scale(1.04); }
`;

export const VictoryWrap = styled.section`
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-bottom: 12px;
  animation: ${appear} 0.45s ease;
`;

export const VictoryHero = styled.div`
  text-align: center;
  padding-top: 4px;
`;

export const VictoryTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 34px;
  font-weight: 800;
  letter-spacing: 1px;
  background: linear-gradient(180deg, #d9ff6a, #a2ff00 55%, #70d000);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  text-shadow: 0 0 28px rgba(162, 255, 0, 0.35);
  filter: drop-shadow(0 0 18px rgba(162, 255, 0, 0.45));
`;

export const VictorySubtitle = styled.p`
  margin-top: 8px;
  font-size: 13px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};

  strong {
    color: #a2ff00;
  }
`;

export const BrainStage = styled.div`
  position: relative;
  height: 140px;
  margin: 2px 0;
  display: grid;
  place-items: center;
`;

export const BrainGlow = styled.div`
  position: absolute;
  width: 130px;
  height: 130px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(162, 255, 0, 0.32), transparent 70%);
`;

export const BrainEmoji = styled.div`
  font-size: 78px;
  line-height: 1;
  z-index: 1;
  animation: ${crownPulse} 2.2s ease-in-out infinite;
`;

export const Spark = styled.span<{ $x: string; $y: string; $delay: string }>`
  position: absolute;
  left: ${({ $x }) => $x};
  top: ${({ $y }) => $y};
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #a2ff00;
  box-shadow: 0 0 10px #a2ff00;
  animation: ${floatSpark} 2.2s ease-in-out infinite;
  animation-delay: ${({ $delay }) => $delay};
`;

export const VsRow = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 8px;
  align-items: center;
`;

export const FighterCard = styled.div<{ $tone: 'you' | 'rival' }>`
  padding: 12px 8px;
  border-radius: ${({ theme }) => theme.radii.md};
  text-align: center;
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid
    ${({ $tone }) =>
      $tone === 'you'
        ? 'rgba(162, 255, 0, 0.55)'
        : 'rgba(167, 139, 250, 0.55)'};
  box-shadow: 0 0 18px
    ${({ $tone }) =>
      $tone === 'you' ? 'rgba(162, 255, 0, 0.18)' : 'rgba(139, 92, 246, 0.2)'};
`;

export const FighterAvatar = styled.div<{ $tone: 'you' | 'rival' }>`
  width: 52px;
  height: 52px;
  margin: 0 auto 8px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  overflow: hidden;
  padding: 0;
  font-size: 28px;
  background: ${({ $tone }) =>
    $tone === 'you'
      ? 'linear-gradient(145deg, #84cc16, #365314)'
      : 'linear-gradient(145deg, #7c3aed, #312e81)'};
  border: 2px solid ${({ $tone }) => ($tone === 'you' ? '#a2ff00' : '#a78bfa')};
`;

export const FighterName = styled.div`
  font-size: 12px;
  font-weight: 800;
`;

export const FighterRank = styled.div<{ $tone: 'you' | 'rival' }>`
  font-size: 10px;
  font-weight: 700;
  margin-top: 2px;
  color: ${({ $tone }) => ($tone === 'you' ? '#bef264' : '#c4b5fd')};
`;

export const FighterScore = styled.div`
  margin-top: 6px;
  font-size: 13px;
  font-weight: 800;
`;

export const VsBadge = styled.div`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 14px;
  font-weight: 800;
  color: #d9ff6a;
  text-shadow: 0 0 12px rgba(162, 255, 0, 0.7);
`;

export const ScoreBoard = styled.section`
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

export const ScoreHeadline = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: end;
  gap: 8px;
  margin-bottom: 12px;
`;

export const BigScore = styled.div<{ $tone: 'you' | 'rival' }>`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 40px;
  font-weight: 800;
  line-height: 1;
  color: ${({ $tone }) => ($tone === 'you' ? '#a2ff00' : '#a78bfa')};
  text-align: ${({ $tone }) => ($tone === 'you' ? 'left' : 'right')};
  text-shadow: 0 0 16px
    ${({ $tone }) =>
      $tone === 'you'
        ? 'rgba(162, 255, 0, 0.45)'
        : 'rgba(167, 139, 250, 0.45)'};
`;

export const ScoreCenter = styled.div`
  text-align: center;
  padding-bottom: 6px;

  .label {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 11px;
    letter-spacing: 1px;
    color: ${({ theme }) => theme.colors.textMuted};
  }

  .hint {
    margin-top: 4px;
    font-size: 10px;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

export const CompareRow = styled.div`
  display: grid;
  grid-template-columns: 40px 1fr auto 1fr;
  align-items: center;
  gap: 8px;
  padding: 8px 0;

  &:not(:last-child) {
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  }
`;

export const CompareIcon = styled.span`
  font-size: 16px;
`;

export const CompareLabel = styled.span`
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textSoft};
`;

export const CompareYou = styled.strong`
  text-align: right;
  font-size: 13px;
  color: #a2ff00;
`;

export const CompareRival = styled.strong`
  text-align: right;
  font-size: 13px;
  color: #c4b5fd;
`;

export const Block = styled.section`
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

export const BlockTitle = styled.h3`
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1px;
  margin-bottom: 10px;
  color: ${({ theme }) => theme.colors.textSoft};
`;

export const RewardRow = styled.div`
  display: flex;
  gap: 10px;

  & + & {
    margin-top: 10px;
  }
`;

export const RewardChip = styled.div<{ $tone?: 'xp' | 'streak' }>`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 10px;
  border-radius: ${({ theme }) => theme.radii.md};
  font-size: 13px;
  font-weight: 800;
  background: ${({ $tone }) =>
    $tone === 'streak' ? 'rgba(251, 146, 60, 0.12)' : 'rgba(162, 255, 0, 0.1)'};
  border: 1px solid
    ${({ $tone }) =>
      $tone === 'streak'
        ? 'rgba(251, 146, 60, 0.4)'
        : 'rgba(162, 255, 0, 0.35)'};
  color: ${({ $tone }) => ($tone === 'streak' ? '#fb923c' : '#bef264')};
`;

export const LevelRow = styled.div`
  display: grid;
  grid-template-columns: 40px 1fr auto;
  gap: 10px;
  align-items: center;
`;

export const LevelBadge = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 14px;
  font-weight: 800;
  background: linear-gradient(145deg, #84cc16, #3f6212);
  box-shadow: 0 0 14px rgba(162, 255, 0, 0.35);
`;

export const LevelMeta = styled.div`
  min-width: 0;

  .title {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1px;
    color: ${({ theme }) => theme.colors.textMuted};
    margin-bottom: 6px;
  }
`;

export const LevelTrack = styled.div`
  height: 8px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
`;

export const LevelFill = styled.div<{ $pct: number }>`
  height: 100%;
  width: ${({ $pct }) => `${Math.min(100, Math.max(0, $pct))}%`};
  border-radius: inherit;
  background: linear-gradient(90deg, #84cc16, #a2ff00);
`;

export const LevelXp = styled.div`
  margin-top: 4px;
  font-size: 11px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textSoft};
`;

export const ChestHint = styled.div`
  width: 72px;
  text-align: center;
  font-size: 10px;
  font-weight: 700;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors.textMuted};

  .icon {
    display: block;
    font-size: 22px;
    margin-bottom: 4px;
  }
`;

export const VictoryActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 2px;
`;

export const VictoryHomeBtn = styled.button`
  width: 100%;
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: linear-gradient(135deg, #b6ff2e, #70d000);
  color: #102000;
  box-shadow: 0 0 24px rgba(162, 255, 0, 0.4);
  font-weight: 800;
  font-size: 13px;
  letter-spacing: 0.3px;
`;

export const VictoryRetryBtn = styled.button`
  width: 100%;
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.22);
  font-weight: 800;
  font-size: 13px;
`;
