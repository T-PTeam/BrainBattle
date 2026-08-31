import styled, { css, keyframes } from 'styled-components';

const winPulse = keyframes`
  0% { transform: scale(0.9); opacity: 0; }
  60% { transform: scale(1.05); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
`;

const shake = keyframes`
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-4px); }
  75% { transform: translateX(4px); }
`;

export const BattleWrap = styled.div`
  min-height: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const BattleTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`;

export const BackBtn = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid ${({ theme }) => theme.colors.border};
  font-size: 18px;
`;

export const ModeBadge = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 11px;
  letter-spacing: 1px;
  color: ${({ theme }) => theme.colors.neonBright};
`;

export const ScoreChip = styled.div`
  padding: 8px 12px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: rgba(139, 92, 246, 0.18);
  border: 1px solid rgba(167, 139, 250, 0.35);
  font-weight: 800;
  font-size: 13px;
`;

export const ProgressRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 600;
`;

export const TimerBar = styled.div`
  height: 10px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
`;

export const TimerFill = styled.div<{ $pct: number; $danger: boolean }>`
  height: 100%;
  width: ${({ $pct }) => `${$pct}%`};
  border-radius: inherit;
  background: ${({ $danger, theme }) =>
    $danger
      ? `linear-gradient(90deg, ${theme.colors.red}, ${theme.colors.orange})`
      : `linear-gradient(90deg, ${theme.colors.cyan}, ${theme.colors.neon})`};
  transition: width 0.2s linear;
`;

export const BigTimer = styled.div<{ $danger: boolean }>`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 42px;
  font-weight: 800;
  text-align: center;
  color: ${({ $danger, theme }) =>
    $danger ? theme.colors.red : theme.colors.cyan};
  text-shadow: 0 0 24px
    ${({ $danger }) =>
      $danger ? 'rgba(248, 113, 113, 0.6)' : 'rgba(34, 211, 238, 0.55)'};
`;

export const Multiplier = styled.div`
  text-align: center;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 14px;
  color: ${({ theme }) => theme.colors.orange};
  letter-spacing: 1px;
`;

export const QuestionCard = styled.section`
  padding: 20px 16px;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: linear-gradient(160deg, #171528, #0e0e1a);
  border: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: ${({ theme }) => theme.shadows.soft};
`;

export const CategoryTag = styled.span`
  display: inline-block;
  margin-bottom: 12px;
  padding: 4px 10px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: rgba(34, 211, 238, 0.12);
  color: ${({ theme }) => theme.colors.cyan};
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.8px;
`;

export const QuestionText = styled.h2`
  font-size: 20px;
  font-weight: 800;
  line-height: 1.35;
`;

export const OptionsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 8px;
`;

export const OptionBtn = styled.button<{
  $state: 'idle' | 'correct' | 'wrong' | 'muted';
}>`
  width: 100%;
  text-align: left;
  padding: 14px 16px;
  border-radius: ${({ theme }) => theme.radii.md};
  font-size: 15px;
  font-weight: 700;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.card};
  transition:
    transform 0.12s ease,
    background 0.2s ease,
    border-color 0.2s ease;

  ${({ $state, theme }) => {
    if ($state === 'correct') {
      return css`
        background: rgba(52, 211, 153, 0.18);
        border-color: ${theme.colors.green};
        box-shadow: 0 0 18px rgba(52, 211, 153, 0.35);
      `;
    }
    if ($state === 'wrong') {
      return css`
        background: rgba(248, 113, 113, 0.16);
        border-color: ${theme.colors.red};
        animation: ${shake} 0.35s ease;
      `;
    }
    if ($state === 'muted') {
      return css`
        opacity: 0.45;
      `;
    }
    return css``;
  }}

  &:active {
    transform: scale(0.985);
  }

  &:disabled {
    cursor: default;
  }
`;

export const RivalBar = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid ${({ theme }) => theme.colors.border};
  font-size: 12px;
  font-weight: 700;
`;

export const RivalRight = styled.span`
  text-align: right;
`;

export const TournamentBoard = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
`;

export const TournamentPlayer = styled.div<{ $you?: boolean; $lead?: boolean }>`
  padding: 10px 8px;
  border-radius: ${({ theme }) => theme.radii.md};
  text-align: center;
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid
    ${({ $you, $lead, theme }) =>
      $you
        ? 'rgba(162, 255, 0, 0.55)'
        : $lead
          ? 'rgba(251, 191, 36, 0.45)'
          : theme.colors.border};
  box-shadow: ${({ $you, $lead }) =>
    $you
      ? '0 0 14px rgba(162, 255, 0, 0.2)'
      : $lead
        ? '0 0 12px rgba(251, 191, 36, 0.18)'
        : 'none'};

  .emoji {
    font-size: 22px;
    line-height: 1;
    margin-bottom: 4px;
    display: flex;
    justify-content: center;
  }

  .name {
    font-size: 11px;
    font-weight: 800;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .score {
    margin-top: 4px;
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 14px;
    font-weight: 800;
    color: ${({ $you, theme }) => ($you ? '#bef264' : theme.colors.neonBright)};
  }
`;

export const ResultScreen = styled.section`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 12px;
  padding: 24px 8px;
  animation: ${winPulse} 0.55s ease;
`;

export const ResultEmoji = styled.div`
  font-size: 72px;
  filter: drop-shadow(0 0 24px rgba(167, 139, 250, 0.7));
`;

export const ResultTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 28px;
  font-weight: 800;
  background: linear-gradient(90deg, #c4b5fd, #22d3ee);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`;

export const ResultStats = styled.div`
  display: grid;
  gap: 8px;
  width: 100%;
  max-width: 280px;
  margin: 8px 0 16px;
  padding: 16px;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textSoft};

  strong {
    color: ${({ theme }) => theme.colors.text};
  }
`;

export const ResultActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  max-width: 280px;
`;

export const PrimaryBtn = styled.button`
  width: 100%;
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: linear-gradient(135deg, #8b5cf6, #6d28d9);
  box-shadow: ${({ theme }) => theme.shadows.neon};
  font-family: ${({ theme }) => theme.fonts.display};
  font-weight: 700;
  letter-spacing: 1px;
`;

export const GhostBtn = styled.button`
  width: 100%;
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid ${({ theme }) => theme.colors.border};
  font-weight: 700;
`;
