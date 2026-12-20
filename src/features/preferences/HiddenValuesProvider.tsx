'use client';

import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { AppStorageKeys } from '@/constants/AppStorageKeys';
import { usePersistedBoolean } from '@/hooks/usePersistedBoolean';

interface HiddenValuesContextValue {
  hidden: boolean;
  toggleHidden: () => void;
  /** Troca o valor pelo marcador quando os valores estão ocultos. */
  mask: (formatted: string) => string;
}

const MASK = '••••••';

const HiddenValuesContext = createContext<HiddenValuesContextValue | null>(null);

export function HiddenValuesProvider({ children }: { children: ReactNode }) {
  const [hidden, setHidden] = usePersistedBoolean(AppStorageKeys.HIDDEN_VALUES, false);

  const value = useMemo<HiddenValuesContextValue>(
    () => ({
      hidden,
      toggleHidden: () => setHidden(!hidden),
      mask: (formatted: string) => (hidden ? MASK : formatted),
    }),
    [hidden, setHidden],
  );

  return <HiddenValuesContext.Provider value={value}>{children}</HiddenValuesContext.Provider>;
}

export function useHiddenValues(): HiddenValuesContextValue {
  const ctx = useContext(HiddenValuesContext);
  if (!ctx) {
    throw new Error('useHiddenValues must be used within a HiddenValuesProvider');
  }
  return ctx;
}
