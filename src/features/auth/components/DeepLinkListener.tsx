import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { App } from '@capacitor/app';

function pathFromDeepLink(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'brainbattle:') return null;
    const host = parsed.host;
    const pathname = parsed.pathname;
    if (host && pathname && pathname !== '/') {
      return `/${host}${pathname}`;
    }
    if (host) return `/${host}`;
    if (pathname) return pathname.startsWith('/') ? pathname : `/${pathname}`;
    return '/';
  } catch {
    return null;
  }
}

export function DeepLinkListener() {
  const navigate = useNavigate();

  useEffect(() => {
    let removeListener: (() => void) | undefined;

    void App.addListener('appUrlOpen', ({ url }) => {
      try {
        const parsed = new URL(url);
        if (parsed.protocol === 'brainbattle:' && parsed.host === 'donate') {
          navigate({ pathname: '/', search: '?donate=1' });
          return;
        }
      } catch {
        return;
      }
      const path = pathFromDeepLink(url);
      if (path) navigate(path);
    }).then((handle) => {
      removeListener = () => void handle.remove();
    });

    return () => {
      removeListener?.();
    };
  }, [navigate]);

  return null;
}
