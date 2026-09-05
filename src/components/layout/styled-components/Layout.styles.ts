import styled from 'styled-components';

export const AppShell = styled.div`
  width: 100%;
  max-width: 430px;
  height: 100vh;
  height: 100dvh;
  margin: 0 auto;
  position: relative;
  background:
    radial-gradient(
      ellipse 80% 50% at 50% -10%,
      rgba(109, 40, 217, 0.35),
      transparent
    ),
    radial-gradient(
      ellipse 60% 40% at 100% 20%,
      rgba(34, 211, 238, 0.08),
      transparent
    ),
    ${({ theme }) => theme.colors.bg};
  overflow: hidden;

  @media (max-width: 600px) {
    max-width: none;
  }
`;

export const PageScroll = styled.main`
  height: calc(100% - 78px);
  min-height: 0;
  overflow-y: auto;
  padding: calc(18px + env(safe-area-inset-top, 0px)) 16px
    calc(100px + env(safe-area-inset-bottom, 0px));
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
`;

export const FullPage = styled.main`
  height: 100%;
  overflow-y: auto;
  padding: calc(18px + env(safe-area-inset-top, 0px)) 16px
    calc(28px + env(safe-area-inset-bottom, 0px));
`;
