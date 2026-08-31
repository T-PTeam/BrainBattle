import styled, { keyframes } from 'styled-components';

const appear = keyframes`
  0% { opacity: 0; transform: translateY(16px) scale(0.96); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
`;

const floatShard = keyframes`
  0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.7; }
  50% { transform: translateY(-8px) rotate(6deg); opacity: 1; }
`;

const glowPulse = keyframes`
  0%, 100% { filter: drop-shadow(0 0 12px rgba(248, 113, 113, 0.55)); }
  50% { filter: drop-shadow(0 0 28px rgba(244, 63, 94, 0.9)); }
`;

export const DefeatWrap = styled.section`
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-bottom: 12px;
  animation: ${appear} 0.45s ease;
`;

export const DefeatHero = styled.div`
  text-align: center;
  padding-top: 4px;
`;

export const DefeatBolt = styled.div`
  font-size: 22px;
  color: #f43f5e;
  text-shadow: 0 0 16px rgba(244, 63, 94, 0.8);
  margin-bottom: 4px;
`;

export const DefeatTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 34px;
  font-weight: 800;
  letter-spacing: 1px;
  color: #fff;
  text-shadow: 0 0 24px rgba(244, 63, 94, 0.45);
`;

export const DefeatFailText = styled.p`
  margin-top: 6px;
  font-size: 13px;
  font-weight: 700;
  color: #fb7185;
`;

export const DefeatEncourage = styled.p`
  margin-top: 4px;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const SkullStage = styled.div`
  position: relative;
  height: 140px;
  margin: 4px 0 2px;
  display: grid;
  place-items: center;
`;

export const SkullGlow = styled.div`
  position: absolute;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(244, 63, 94, 0.35), transparent 70%);
`;

export const SkullEmoji = styled.div`
  font-size: 78px;
  line-height: 1;
  animation: ${glowPulse} 2.2s ease-in-out infinite;
  z-index: 1;
`;

export const Shard = styled.span<{ $x: string; $y: string; $delay: string }>`
  position: absolute;
  left: ${({ $x }) => $x};
  top: ${({ $y }) => $y};
  width: 10px;
  height: 10px;
  background: linear-gradient(135deg, #fb7185, #7f1d1d);
  clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
  animation: ${floatShard} 2.4s ease-in-out infinite;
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
        ? 'rgba(167, 139, 250, 0.55)'
        : 'rgba(244, 63, 94, 0.55)'};
  box-shadow: 0 0 18px
    ${({ $tone }) =>
      $tone === 'you' ? 'rgba(139, 92, 246, 0.2)' : 'rgba(244, 63, 94, 0.22)'};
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
      ? 'linear-gradient(145deg, #7c3aed, #312e81)'
      : 'linear-gradient(145deg, #be123c, #450a0a)'};
  border: 2px solid ${({ $tone }) => ($tone === 'you' ? '#a78bfa' : '#fb7185')};
`;

export const FighterName = styled.div`
  font-size: 12px;
  font-weight: 800;
`;

export const FighterRank = styled.div<{ $tone: 'you' | 'rival' }>`
  font-size: 10px;
  font-weight: 700;
  margin-top: 2px;
  color: ${({ $tone }) => ($tone === 'you' ? '#c4b5fd' : '#fb7185')};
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
  color: #fda4af;
  text-shadow: 0 0 12px rgba(244, 63, 94, 0.7);
`;

export const Block = styled.section`
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

export const BlockTitle = styled.h3`
  font-size: 13px;
  font-weight: 800;
  margin-bottom: 10px;
  color: ${({ theme }) => theme.colors.textSoft};
`;

export const StatRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 0;

  &:not(:last-child) {
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  }
`;

export const StatLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textSoft};
`;

export const StatValue = styled.strong<{ $accent?: boolean }>`
  font-size: 13px;
  color: ${({ $accent, theme }) =>
    $accent ? theme.colors.orange : theme.colors.text};
`;

export const RewardRow = styled.div`
  display: flex;
  gap: 10px;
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
    $tone === 'streak' ? 'rgba(244, 63, 94, 0.1)' : 'rgba(139, 92, 246, 0.12)'};
  border: 1px solid
    ${({ $tone }) =>
      $tone === 'streak'
        ? 'rgba(244, 63, 94, 0.35)'
        : 'rgba(167, 139, 250, 0.35)'};
  color: ${({ $tone }) => ($tone === 'streak' ? '#fb7185' : '#c4b5fd')};
`;

export const MotivateBanner = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(244, 63, 94, 0.08);
  border: 1px solid rgba(244, 63, 94, 0.28);
  font-size: 12px;
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.textSoft};

  span.icon {
    font-size: 22px;
    filter: drop-shadow(0 0 8px rgba(244, 63, 94, 0.7));
  }
`;

export const DefeatHomeBtn = styled.button`
  width: 100%;
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: linear-gradient(135deg, #fb7185, #e11d48);
  box-shadow: 0 0 24px rgba(244, 63, 94, 0.45);
  font-weight: 800;
  font-size: 14px;
`;

export const DefeatRetryBtn = styled.button`
  width: 100%;
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.22);
  font-weight: 800;
  font-size: 14px;
`;

export const DefeatActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 2px;
`;
