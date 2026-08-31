import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const scroller = document.querySelector('[data-page-scroll]');
    if (scroller instanceof HTMLElement) {
      scroller.scrollTop = 0;
    }
  }, [pathname]);

  return null;
}
