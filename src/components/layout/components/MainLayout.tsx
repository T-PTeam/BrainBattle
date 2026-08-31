import { Outlet } from 'react-router-dom';
import { AppShell, PageScroll } from '../styled-components/Layout.styles';
import { BottomNav } from './BottomNav';
import { ScrollToTop } from './ScrollToTop';

export function MainLayout() {
  return (
    <AppShell>
      <ScrollToTop />
      <PageScroll data-page-scroll>
        <Outlet />
      </PageScroll>
      <BottomNav />
    </AppShell>
  );
}
