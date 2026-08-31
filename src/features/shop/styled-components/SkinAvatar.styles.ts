import styled from 'styled-components';

export const AvatarFrame = styled.div<{ $size: number; $framed?: boolean }>`
  position: relative;
  width: ${({ $size }) => `${$size}px`};
  height: ${({ $size }) => `${$size}px`};
  border-radius: 50%;
  overflow: hidden;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  background: ${({ $framed }) => ($framed ? '#0b0a1a' : 'transparent')};
  filter: none;

  svg {
    width: 100%;
    height: 100%;
    display: block;
    overflow: visible;
    filter: none;
    forced-color-adjust: none;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 2px;
    border: 2px solid rgba(196, 181, 253, 0.62);
    border-radius: 50%;
    display: ${({ $framed }) => ($framed ? 'none' : 'block')};
    box-shadow:
      0 0 8px rgba(167, 139, 250, 0.55),
      inset 0 0 8px rgba(34, 211, 238, 0.18);
    pointer-events: none;
  }

  .fallback {
    font-size: ${({ $size }) => `${Math.round($size * 0.55)}px`};
    line-height: 1;
    width: 100%;
    height: 100%;
    display: grid;
    place-items: center;
    background: radial-gradient(circle at 35% 25%, #7c3aed, #111827 72%);
  }
`;
