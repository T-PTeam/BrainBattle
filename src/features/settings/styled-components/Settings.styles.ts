import styled from 'styled-components';

export const SettingsOverlay = styled.div`
  position: absolute;
  inset: 0;
  z-index: 40;
  background: rgba(5, 5, 10, 0.72);
  display: flex;
  align-items: flex-end;
  justify-content: center;
`;

export const SettingsPanel = styled.div`
  width: 100%;
  max-height: 88%;
  overflow-y: auto;
  padding: calc(18px + env(safe-area-inset-top, 0px)) 16px
    calc(28px + env(safe-area-inset-bottom, 0px));
  border-radius: 22px 22px 0 0;
  background: linear-gradient(180deg, #1a1430 0%, #0b0b16 100%);
  border: 1px solid rgba(167, 139, 250, 0.35);
  border-bottom: none;
  box-shadow: 0 -12px 40px rgba(0, 0, 0, 0.45);
`;

export const SettingsHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;

  h2 {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 20px;
    font-weight: 800;
  }
`;

export const CloseBtn = styled.button`
  padding: 8px 12px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: rgba(248, 113, 113, 0.16);
  border: 1px solid rgba(248, 113, 113, 0.4);
  color: #fecaca;
  font-weight: 800;
  font-size: 12px;
`;

export const SettingsStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const SettingsCard = styled.div`
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};

  .label {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.textMuted};
    margin-bottom: 8px;
    font-weight: 700;
  }
`;

export const NameInput = styled.input`
  width: 100%;
  padding: 12px 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(15, 15, 30, 0.65);
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 10px;
`;

export const SettingsAction = styled.button`
  width: 100%;
  padding: 12px 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: linear-gradient(135deg, #7c3aed, #4f46e5);
  color: #fff;
  font-weight: 800;
  font-size: 13px;
  border: 1px solid rgba(196, 181, 253, 0.4);
`;

export const LangGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
`;

export const LangBtn = styled.button<{ $active?: boolean }>`
  padding: 12px 10px;
  border-radius: ${({ theme }) => theme.radii.md};
  font-weight: 800;
  font-size: 13px;
  background: ${({ $active }) =>
    $active ? 'rgba(52, 211, 153, 0.18)' : 'rgba(15, 15, 30, 0.65)'};
  border: 1px solid
    ${({ $active }) =>
      $active ? 'rgba(52, 211, 153, 0.55)' : 'rgba(148, 163, 184, 0.25)'};
  color: ${({ $active, theme }) => ($active ? '#6ee7b7' : theme.colors.text)};
`;

export const DangerCard = styled.div`
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(248, 113, 113, 0.08);
  border: 1px solid rgba(248, 113, 113, 0.35);

  .label {
    font-size: 12px;
    color: #fca5a5;
    margin-bottom: 6px;
    font-weight: 700;
  }

  .hint {
    font-size: 11px;
    color: rgba(252, 165, 165, 0.7);
    margin-bottom: 10px;
    line-height: 1.4;
  }
`;

export const DangerActions = styled.div`
  display: flex;
  gap: 8px;
`;

export const DangerConfirmBtn = styled.button`
  flex: 1;
  padding: 11px 12px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(220, 38, 38, 0.22);
  border: 1px solid rgba(248, 113, 113, 0.6);
  color: #fca5a5;
  font-weight: 800;
  font-size: 12px;
`;

export const DangerCancelBtn = styled.button`
  flex: 1;
  padding: 11px 12px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(15, 15, 30, 0.65);
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  font-weight: 800;
  font-size: 12px;
`;

export const DeleteBtn = styled.button`
  width: 100%;
  padding: 12px 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(220, 38, 38, 0.14);
  border: 1px solid rgba(248, 113, 113, 0.45);
  color: #fca5a5;
  font-weight: 800;
  font-size: 13px;
`;

export const SettingsLink = styled.button`
  width: 100%;
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  font-weight: 800;
  font-size: 14px;
  text-align: left;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
