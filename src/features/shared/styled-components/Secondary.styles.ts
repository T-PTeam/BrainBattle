import styled from 'styled-components';

export const PageTitle = styled.h2<{ $spaced?: boolean }>`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 20px;
  font-weight: 800;
  margin-bottom: 6px;
  margin-top: ${({ $spaced }) => ($spaced ? '24px' : '0')};
`;

export const PageSubtitle = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: 18px;
`;

export const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const ListCard = styled.div`
  display: grid;
  grid-template-columns: 36px 1fr auto;
  gap: 12px;
  align-items: center;
  padding: 12px 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

export const RankNum = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 14px;
  color: ${({ theme }) => theme.colors.neonBright};
`;

export const ListName = styled.div`
  font-weight: 800;
  font-size: 14px;

  span {
    display: block;
    font-size: 11px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textMuted};
    margin-top: 2px;
  }
`;

export const ListValue = styled.strong`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.gold};
`;

export const ShopGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
`;

export const ShopCard = styled.div`
  padding: 16px 12px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  text-align: center;

  .emoji {
    font-size: 36px;
    margin-bottom: 8px;
  }

  .title {
    font-weight: 800;
    font-size: 13px;
    margin-bottom: 4px;
  }

  .price {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.neonBright};
  }
`;

export const EmptyHint = styled.div`
  padding: 20px 16px;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: rgba(139, 92, 246, 0.08);
  border: 1px dashed ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.textSoft};
  font-size: 13px;
  line-height: 1.5;
`;

export const AchieveList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
`;

export const AchieveChip = styled.span`
  padding: 6px 10px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: rgba(52, 211, 153, 0.12);
  border: 1px solid rgba(52, 211, 153, 0.35);
  color: ${({ theme }) => theme.colors.green};
  font-size: 11px;
  font-weight: 700;
`;
