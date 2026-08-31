import styled from 'styled-components';

export const RefreshTimer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 14px;
  padding: 12px 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(34, 211, 238, 0.1);
  border: 1px solid rgba(34, 211, 238, 0.35);
`;

export const RefreshLabel = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.35;
`;

export const RefreshValue = styled.strong`
  flex-shrink: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 14px;
  color: ${({ theme }) => theme.colors.cyan};
  letter-spacing: 0.4px;
`;

export const QuestCard = styled.div<{ $ready?: boolean; $done?: boolean }>`
  padding: 14px 14px 12px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid
    ${({ $ready, $done, theme }) =>
      $done
        ? 'rgba(148, 163, 184, 0.35)'
        : $ready
          ? 'rgba(52, 211, 153, 0.55)'
          : theme.colors.border};
  opacity: ${({ $done }) => ($done ? 0.72 : 1)};
`;

export const QuestTop = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 8px;
`;

export const QuestTitle = styled.div`
  font-weight: 800;
  font-size: 14px;
`;

export const QuestHint = styled.div`
  margin-top: 3px;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const QuestReward = styled.div`
  flex-shrink: 0;
  font-size: 12px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.gold};
`;

export const QuestBarTrack = styled.div`
  height: 8px;
  border-radius: 999px;
  background: rgba(148, 163, 184, 0.2);
  overflow: hidden;
  margin-bottom: 8px;
`;

export const QuestBarFill = styled.div<{ $pct: number }>`
  height: 100%;
  width: ${({ $pct }) => `${Math.min(100, Math.max(0, $pct))}%`};
  background: linear-gradient(90deg, #34d399, #22d3ee);
`;

export const QuestMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const ClaimBtn = styled.button`
  margin-top: 10px;
  width: 100%;
  padding: 10px 12px;
  border-radius: 12px;
  font-weight: 800;
  font-size: 13px;
  color: #042f2e;
  background: linear-gradient(135deg, #34d399, #22d3ee);
  border: none;

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;

export const DoneTag = styled.span`
  display: inline-block;
  margin-top: 10px;
  font-size: 12px;
  font-weight: 700;
  color: #94a3b8;
`;
