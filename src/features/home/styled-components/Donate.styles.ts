import styled from 'styled-components';

export const DonateOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(5, 5, 10, 0.78);
  display: flex;
  align-items: flex-end;
  justify-content: center;
`;

export const DonatePanel = styled.div`
  width: 100%;
  max-height: 88%;
  overflow-y: auto;
  padding: calc(18px + env(safe-area-inset-top, 0px)) 16px
    calc(28px + env(safe-area-inset-bottom, 0px));
  border-radius: 22px 22px 0 0;
  background: linear-gradient(180deg, #1a1430 0%, #0b0b16 100%);
  border: 1px solid rgba(251, 191, 36, 0.35);
  border-bottom: none;
  box-shadow: 0 -12px 40px rgba(0, 0, 0, 0.45);
`;

export const DonateHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 8px;

  h2 {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 18px;
    font-weight: 800;
  }
`;

export const DonateHint = styled.p`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.4;
  margin-bottom: 14px;
`;

export const DonateClose = styled.button`
  padding: 8px 12px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: rgba(248, 113, 113, 0.16);
  border: 1px solid rgba(248, 113, 113, 0.4);
  color: #fecaca;
  font-weight: 800;
  font-size: 12px;
`;

export const DonateList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const DonatePackBtn = styled.button<{ $accent: string }>`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ $accent }) => `${$accent}66`};
  text-align: left;

  .title {
    font-size: 14px;
    font-weight: 800;
    color: ${({ theme }) => theme.colors.text};
  }

  .price {
    font-size: 12px;
    font-weight: 700;
    color: ${({ $accent }) => $accent};
    margin-top: 4px;
  }

  .coins {
    font-size: 15px;
    font-weight: 800;
    color: ${({ theme }) => theme.colors.gold};
    white-space: nowrap;
  }
`;

export const DonateConfirm = styled.div`
  margin-top: 14px;
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(139, 92, 246, 0.14);
  border: 1px solid rgba(167, 139, 250, 0.45);
`;

export const DonateConfirmText = styled.p`
  font-size: 13px;
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.textSoft};
  margin-bottom: 12px;
`;

export const DonateConfirmActions = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
`;

export const DonateConfirmBtn = styled.button`
  min-height: 42px;
  padding: 10px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: linear-gradient(135deg, #8b5cf6, #6d28d9);
  color: #fff;
  font-size: 13px;
  font-weight: 800;
`;

export const DonateCancelBtn = styled(DonateConfirmBtn)`
  background: rgba(148, 163, 184, 0.16);
  border: 1px solid rgba(148, 163, 184, 0.35);
`;

export const DonateStatus = styled.div`
  margin-top: 14px;
  padding: 12px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(52, 211, 153, 0.14);
  border: 1px solid rgba(52, 211, 153, 0.42);
  color: #6ee7b7;
  font-size: 13px;
  font-weight: 800;
  text-align: center;
`;

export const CoinsPlusBtn = styled.button`
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 18px;
  font-weight: 900;
  line-height: 1;
  background: linear-gradient(135deg, #fbbf24, #f59e0b);
  border: 1px solid rgba(253, 230, 138, 0.7);
  color: #1c1917;
  box-shadow: 0 0 12px rgba(251, 191, 36, 0.45);
`;

export const CoinsGroup = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
`;
