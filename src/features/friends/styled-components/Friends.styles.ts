import styled from 'styled-components';

export const ActionStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 18px;
`;

export const PrimaryBtn = styled.button`
  width: 100%;
  padding: 14px 16px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: linear-gradient(135deg, #7c3aed, #4f46e5);
  color: #fff;
  font-weight: 800;
  font-size: 14px;
  border: 1px solid rgba(196, 181, 253, 0.45);
`;

export const SecondaryBtn = styled.button`
  width: 100%;
  padding: 14px 16px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  color: ${({ theme }) => theme.colors.text};
  font-weight: 800;
  font-size: 14px;
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

export const DangerBtn = styled.button`
  width: 100%;
  padding: 12px 16px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(248, 113, 113, 0.12);
  color: #fca5a5;
  font-weight: 800;
  font-size: 13px;
  border: 1px solid rgba(248, 113, 113, 0.35);
`;

export const CodeBox = styled.div`
  margin: 12px 0 16px;
  padding: 18px 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(124, 58, 237, 0.16);
  border: 1px dashed rgba(167, 139, 250, 0.55);
  text-align: center;

  .label {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.textMuted};
    margin-bottom: 8px;
  }

  .code {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 32px;
    font-weight: 800;
    letter-spacing: 6px;
    color: ${({ theme }) => theme.colors.neonBright};
  }
`;

export const CodeInput = styled.input`
  width: 100%;
  padding: 14px 16px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  font-size: 20px;
  font-weight: 800;
  letter-spacing: 4px;
  text-align: center;
  text-transform: uppercase;
  margin-bottom: 10px;

  &::placeholder {
    letter-spacing: 1px;
    font-size: 14px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

export const LobbyCard = styled.div`
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  margin-bottom: 12px;

  .title {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.textMuted};
    margin-bottom: 10px;
  }

  .row {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .name {
    font-weight: 800;
    font-size: 15px;
  }

  .meta {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

export const StatusText = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textSoft};
  margin-bottom: 12px;
  line-height: 1.4;
`;

export const ErrorText = styled.p`
  font-size: 13px;
  color: #fca5a5;
  margin-bottom: 12px;
  line-height: 1.4;
`;

export const WaitingPulse = styled.div`
  font-size: 13px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.neonBright};
  margin-bottom: 14px;
  animation: pulse 1.4s ease-in-out infinite;

  @keyframes pulse {
    0%,
    100% {
      opacity: 0.55;
    }
    50% {
      opacity: 1;
    }
  }
`;
