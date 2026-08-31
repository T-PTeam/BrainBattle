import { NavLink } from 'react-router-dom';
import styled from 'styled-components';

export const NavBar = styled.nav`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: calc(78px + env(safe-area-inset-bottom));
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  align-items: end;
  padding: 0 8px calc(10px + env(safe-area-inset-bottom));
  background: linear-gradient(180deg, transparent, rgba(5, 5, 10, 0.95) 28%);
  backdrop-filter: blur(8px);
  z-index: 20;
`;

export const NavItem = styled(NavLink)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding-bottom: 6px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 10px;
  font-weight: 600;
  transition: color 0.2s ease;

  span.icon {
    font-size: 18px;
    line-height: 1;
  }

  &.active {
    color: ${({ theme }) => theme.colors.neonBright};
  }
`;

export const MenuBtn = styled(NavLink)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding-bottom: 6px;
  color: #fde68a;
  font-size: 10px;
  font-weight: 800;

  span.icon {
    font-size: 20px;
    line-height: 1;
  }

  &.active {
    color: #fbbf24;
  }
`;

export const BattleButton = styled(NavLink)`
  width: 58px;
  height: 58px;
  margin: 0 auto 8px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: linear-gradient(145deg, #a78bfa, #6d28d9);
  box-shadow:
    0 0 0 4px rgba(139, 92, 246, 0.25),
    0 10px 28px rgba(109, 40, 217, 0.55);
  font-size: 22px;
  transform: translateY(-14px);
  transition: transform 0.15s ease;

  &:active {
    transform: translateY(-10px) scale(0.96);
  }
`;
