'use client';

import { useCallback, useRef, useSyncExternalStore } from 'react';
import { appStorage } from '@/infrastructure/storage/StorageBuilder';

/**
 * Lê e grava um valor serializável no armazenamento do app, mantendo as
 * abas abertas em sincronia pelo evento `storage`.
 */
export function usePersistedValue<T>(
  key: string,
  fallback: T,
): readonly [T, (next: T) => void] {
  const cache = useRef<{ raw: string; parsed: T } | null>(null);

  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const handler = (event: StorageEvent) => {
        if (event.key === key) onStoreChange();
      };
      window.addEventListener('storage', handler);
      return () => window.removeEventListener('storage', handler);
    },
    [key],
  );

  const getSnapshot = useCallback(() => {
    const stored = appStorage.get<T>(key);
    if (stored === undefined || stored === null) return fallback;
    // useSyncExternalStore exige identidade estável entre leituras iguais.
    const raw = JSON.stringify(stored);
    if (!cache.current || cache.current.raw !== raw) {
      cache.current = { raw, parsed: stored };
    }
    return cache.current.parsed;
  }, [key, fallback]);

  const getServerSnapshot = useCallback(() => fallback, [fallback]);

  const value = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setValue = useCallback(
    (next: T) => {
      appStorage.set(key, next);
      window.dispatchEvent(new StorageEvent('storage', { key }));
    },
    [key],
  );

  return [value, setValue] as const;
}
