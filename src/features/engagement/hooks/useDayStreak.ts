'use client';

import { useEffect } from 'react';
import { AppStorageKeys } from '@/constants/AppStorageKeys';
import { usePersistedValue } from '@/hooks/usePersistedValue';
import {
  computeStreak,
  registerVisit,
  toDayKey,
  type StreakSummary,
  type VisitedDays,
} from '@/features/engagement/utils/dayStreak';

const EMPTY: VisitedDays = [];

export function useDayStreak(): StreakSummary & { today: string } {
  const [days, setDays] = usePersistedValue<VisitedDays>(
    AppStorageKeys.VISITED_DAYS,
    EMPTY,
  );
  const today = toDayKey(new Date());

  useEffect(() => {
    const next = registerVisit(days, today);
    if (next !== days) setDays(next);
  }, [days, setDays, today]);

  return { ...computeStreak(days, today), today };
}
