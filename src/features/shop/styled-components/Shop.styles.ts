import styled from 'styled-components';

export const CoinsPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: rgba(251, 191, 36, 0.14);
  border: 1px solid rgba(251, 191, 36, 0.4);
  color: ${({ theme }) => theme.colors.gold};
  font-size: 12px;
  font-weight: 800;
`;

export const ShopHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 8px;
`;

export const ShopCard = styled.button<{
  $accent: string;
  $owned?: boolean;
  $equipped?: boolean;
}>`
  padding: 14px 12px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid
    ${({ $equipped, $accent, theme }) =>
      $equipped ? $accent : theme.colors.border};
  box-shadow: ${({ $equipped, $accent }) =>
    $equipped ? `0 0 18px ${$accent}66` : '0 8px 20px rgba(0, 0, 0, 0.2)'};
  text-align: center;
  opacity: 1;

  .emoji {
    font-size: 40px;
    margin-bottom: 8px;
    display: flex;
    justify-content: center;
  }

  .title {
    font-weight: 800;
    font-size: 13px;
    margin-bottom: 4px;
  }

  .rarity {
    font-size: 11px;
    font-weight: 700;
    color: ${({ $accent }) => $accent};
    margin-bottom: 6px;
  }

  .price {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 800;
    color: ${({ theme }) => theme.colors.gold};
  }

  .status {
    margin-top: 6px;
    font-size: 11px;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textSoft};
  }
`;

export const InventoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
`;

export const InventoryCard = styled.button<{
  $accent: string;
  $equipped?: boolean;
}>`
  padding: 14px 12px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid
    ${({ $equipped, $accent, theme }) =>
      $equipped ? $accent : theme.colors.border};
  box-shadow: ${({ $equipped, $accent }) =>
    $equipped ? `0 0 18px ${$accent}66` : 'none'};
  text-align: center;

  .emoji {
    font-size: 42px;
    margin-bottom: 8px;
    display: flex;
    justify-content: center;
  }

  .title {
    font-weight: 800;
    font-size: 13px;
  }

  .rarity {
    margin-top: 4px;
    font-size: 11px;
    font-weight: 700;
    color: ${({ $accent }) => $accent};
  }

  .action {
    margin-top: 8px;
    font-size: 11px;
    font-weight: 800;
    color: ${({ theme }) => theme.colors.textSoft};
  }
`;

export const LinkRow = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 14px;
`;

export const SoftLink = styled.button`
  flex: 1;
  padding: 10px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(139, 92, 246, 0.12);
  border: 1px solid ${({ theme }) => theme.colors.border};
  font-size: 12px;
  font-weight: 700;
`;

export const FramesShopLink = styled.button`
  width: 100%;
  padding: 16px 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: linear-gradient(
    135deg,
    rgba(167, 139, 250, 0.28),
    rgba(34, 211, 238, 0.16)
  );
  border: 1px solid rgba(196, 181, 253, 0.55);
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 18px;
  font-weight: 800;
  letter-spacing: 0.4px;
  box-shadow: 0 8px 22px rgba(109, 40, 217, 0.28);
`;

export const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 50;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(5, 5, 10, 0.72);
  backdrop-filter: blur(6px);
`;

export const ModalCard = styled.div`
  width: min(360px, 100%);
  padding: 20px 16px;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: linear-gradient(160deg, #171528, #0e0e1a);
  border: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: ${({ theme }) => theme.shadows.soft};
  text-align: center;
`;

export const ModalTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 16px;
  font-weight: 800;
  margin: 12px 0 8px;
`;

export const ModalText = styled.p`
  font-size: 13px;
  line-height: 1.45;
  color: ${({ theme }) => theme.colors.textSoft};
  margin-bottom: 8px;
`;

export const ModalPrice = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 18px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.gold};
  margin-bottom: 16px;
`;

export const ModalActions = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
`;

export const ModalCancel = styled.button`
  padding: 12px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid ${({ theme }) => theme.colors.border};
  font-weight: 800;
  font-size: 13px;
`;

export const ModalConfirm = styled.button`
  padding: 12px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: linear-gradient(135deg, #8b5cf6, #6d28d9);
  box-shadow: ${({ theme }) => theme.shadows.neon};
  font-weight: 800;
  font-size: 13px;
`;
