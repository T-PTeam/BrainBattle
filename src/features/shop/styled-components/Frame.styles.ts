import styled, { keyframes } from 'styled-components';

const shimmer = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.015); }
`;

const ultraPulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.03); }
`;

const mythicGlow = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.025); }
`;

const divineAura = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

export const FrameShell = styled.div<{
  $size: number;
  $glow: string;
  $rarity: string;
}>`
  position: relative;
  width: ${({ $size }) => `${$size + 28}px`};
  height: ${({ $size }) => `${$size + 28}px`};
  flex-shrink: 0;
  display: grid;
  place-items: center;
  filter: drop-shadow(0 0 12px ${({ $glow }) => $glow});
  animation: ${({ $rarity }) =>
    $rarity === 'divine'
      ? divineAura
      : $rarity === 'ultramythical'
        ? ultraPulse
        : $rarity === 'mythical'
          ? mythicGlow
          : shimmer}
    ${({ $rarity }) =>
      $rarity === 'divine'
        ? '2s'
        : $rarity === 'ultramythical'
          ? '2.4s'
          : $rarity === 'mythical'
            ? '4s'
            : '3.2s'}
    ease-in-out infinite;
`;

export const FrameDecorLayer = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;

  svg {
    width: 100%;
    height: 100%;
    display: block;
  }
`;

export const FrameAvatarCircle = styled.div<{
  $size: number;
  $ring: string;
  $border: string;
}>`
  position: relative;
  z-index: 2;
  width: ${({ $size }) => `${$size}px`};
  height: ${({ $size }) => `${$size}px`};
  border-radius: 50%;
  padding: 3px;
  background: ${({ $ring }) => $ring};
  box-shadow: 0 0 0 2px ${({ $border }) => $border};
  overflow: hidden;
  display: grid;
  place-items: center;

  > * {
    border-radius: 50%;
  }
`;
