import {
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { createHmrContext } from '../utils/hmrContext';

interface SettingsUiContextValue {
  open: boolean;
  openSettings: () => void;
  closeSettings: () => void;
}

const SettingsUiContext = createHmrContext<SettingsUiContextValue | null>(
  'settingsUi',
  null,
);

export function SettingsUiProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  const openSettings = useCallback(() => setOpen(true), []);
  const closeSettings = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ open, openSettings, closeSettings }),
    [open, openSettings, closeSettings],
  );

  return (
    <SettingsUiContext.Provider value={value}>
      {children}
    </SettingsUiContext.Provider>
  );
}

export function useSettingsUi() {
  const ctx = useContext(SettingsUiContext);
  if (!ctx) {
    throw new Error('useSettingsUi must be used inside SettingsUiProvider');
  }
  return ctx;
}
