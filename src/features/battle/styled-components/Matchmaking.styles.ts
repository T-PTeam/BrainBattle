import styled, { keyframes } from 'styled-components';

const pulse = keyframes`
  0% { transform: scale(0.7); opacity: 0.7; }
  70% { transform: scale(1.35); opacity: 0; }
  100% { transform: scale(1.35); opacity: 0; }
`;

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const pop = keyframes`
  0% { transform: scale(0.8); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
`;

export const MatchWrap = styled.section`
  min-height: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-bottom: 12px;
`;

export const MatchTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`;

export const TopSpacer = styled.span`
  width: 40px;
  flex-shrink: 0;
`;

export const MatchTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 18px;
  font-weight: 800;
  text-align: center;
`;

export const MatchHint = styled.p`
  text-align: center;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.4;
`;

export const RadarBox = styled.div`
  position: relative;
  width: 160px;
  height: 160px;
  margin: 12px auto;
  display: grid;
  place-items: center;
`;

export const RadarRing = styled.div<{ $delay: string }>`
  position: absolute;
  inset: 12px;
  border-radius: 50%;
  border: 2px solid rgba(167, 139, 250, 0.45);
  animation: ${pulse} 2s ease-out infinite;
  animation-delay: ${({ $delay }) => $delay};
`;

export const RadarCore = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 28px;
  background: linear-gradient(145deg, #8b5cf6, #4c1d95);
  box-shadow: 0 0 24px rgba(139, 92, 246, 0.55);
  z-index: 1;
`;

export const Spinner = styled.div`
  width: 22px;
  height: 22px;
  margin: 0 auto;
  border-radius: 50%;
  border: 3px solid rgba(255, 255, 255, 0.15);
  border-top-color: #a78bfa;
  animation: ${spin} 0.8s linear infinite;
`;

export const OnlineCount = styled.div`
  text-align: center;
  font-size: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.cyan};
`;

export const Slots = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const SlotCard = styled.div<{ $filled?: boolean }>`
  display: grid;
  grid-template-columns: 48px 1fr auto;
  gap: 12px;
  align-items: center;
  padding: 12px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid
    ${({ $filled, theme }) =>
      $filled ? 'rgba(52, 211, 153, 0.45)' : theme.colors.border};
  animation: ${pop} 0.35s ease;
  min-height: 72px;
`;

export const SlotAvatar = styled.div<{ $empty?: boolean }>`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  overflow: hidden;
  padding: 0;
  font-size: 24px;
  background: ${({ $empty }) =>
    $empty ? 'rgba(255,255,255,0.04)' : 'transparent'};
  border: 2px solid
    ${({ $empty, theme }) =>
      $empty ? 'rgba(255,255,255,0.1)' : theme.colors.neonBright};
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const SlotInfo = styled.div`
  min-width: 0;

  .name {
    font-size: 14px;
    font-weight: 800;
  }

  .meta {
    margin-top: 2px;
    font-size: 11px;
    color: ${({ theme }) => theme.colors.textMuted};
    font-weight: 600;
  }
`;

export const SlotStatus = styled.span<{ $ok?: boolean }>`
  font-size: 11px;
  font-weight: 800;
  color: ${({ $ok, theme }) =>
    $ok ? theme.colors.green : theme.colors.textMuted};
`;

export const MatchActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: auto;
`;

export const StartBtn = styled.button`
  width: 100%;
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: linear-gradient(135deg, #8b5cf6, #6d28d9);
  box-shadow: ${({ theme }) => theme.shadows.neon};
  font-family: ${({ theme }) => theme.fonts.display};
  font-weight: 700;
  letter-spacing: 1px;

  &:disabled {
    opacity: 0.4;
    box-shadow: none;
  }
`;

export const CancelBtn = styled.button`
  width: 100%;
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid ${({ theme }) => theme.colors.border};
  font-weight: 700;
`;
