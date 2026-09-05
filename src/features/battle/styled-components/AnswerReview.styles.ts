import styled from 'styled-components';

export const ReviewWrap = styled.section`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const ReviewTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.6px;
  color: ${({ theme }) => theme.colors.textSoft};
`;

export const ReviewList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const ReviewItem = styled.article<{ $ok: boolean }>`
  padding: 12px;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid
    ${({ $ok }) =>
      $ok ? 'rgba(74, 222, 128, 0.35)' : 'rgba(248, 113, 113, 0.35)'};
`;

export const ReviewMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textSoft};
`;

export const ReviewMark = styled.span<{ $ok: boolean }>`
  color: ${({ $ok }) => ($ok ? '#4ade80' : '#f87171')};
`;

export const ReviewQuestion = styled.p`
  margin-bottom: 10px;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.35;
  color: ${({ theme }) => theme.colors.text};
`;

export const ReviewOptions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const ReviewOption = styled.div<{
  $tone: 'idle' | 'correct' | 'wrong' | 'muted';
}>`
  padding: 8px 10px;
  border-radius: ${({ theme }) => theme.radii.md};
  font-size: 13px;
  font-weight: 600;
  border: 1px solid
    ${({ $tone, theme }) => {
      if ($tone === 'correct') return 'rgba(74, 222, 128, 0.55)';
      if ($tone === 'wrong') return 'rgba(248, 113, 113, 0.55)';
      return theme.colors.border;
    }};
  background: ${({ $tone }) => {
    if ($tone === 'correct') return 'rgba(74, 222, 128, 0.16)';
    if ($tone === 'wrong') return 'rgba(248, 113, 113, 0.14)';
    return 'rgba(255, 255, 255, 0.03)';
  }};
  color: ${({ $tone, theme }) => {
    if ($tone === 'muted') return theme.colors.textMuted;
    return theme.colors.text;
  }};
  opacity: ${({ $tone }) => ($tone === 'muted' ? 0.55 : 1)};
`;
