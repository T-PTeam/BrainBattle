import styled from 'styled-components';

export const AuthShell = styled.div`
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
  background:
    radial-gradient(
      ellipse at 20% 0%,
      rgba(124, 58, 237, 0.28),
      transparent 55%
    ),
    radial-gradient(
      ellipse at 90% 100%,
      rgba(14, 165, 233, 0.18),
      transparent 50%
    ),
    linear-gradient(180deg, #0b0b16 0%, #12101f 100%);
`;

export const AuthCard = styled.div`
  width: 100%;
  max-width: 420px;
  padding: 22px 18px 20px;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const AuthBrand = styled.div`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 28px;
  font-weight: 900;
  letter-spacing: 0.02em;
  text-align: center;
  margin-bottom: 4px;
`;

export const AuthTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 20px;
  font-weight: 800;
  text-align: center;
`;

export const AuthHint = styled.p`
  text-align: center;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.4;
  margin-bottom: 4px;
`;

export const AuthLabel = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const AuthInput = styled.input`
  width: 100%;
  padding: 12px 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(15, 15, 30, 0.65);
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  font-size: 15px;
  font-weight: 700;
`;

export const AuthError = styled.p`
  min-height: 18px;
  font-size: 12px;
  font-weight: 700;
  color: #fecaca;
  text-align: center;
`;

export const AuthAction = styled.button`
  width: 100%;
  margin-top: 4px;
  padding: 14px 16px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: linear-gradient(135deg, #7c3aed, #4f46e5);
  color: #fff;
  font-weight: 800;
  font-size: 14px;
  border: 1px solid rgba(196, 181, 253, 0.4);
`;
