'use client';

import { useCallback } from 'react';
import { AppStorageKeys } from '@/constants/AppStorageKeys';
import { usePersistedValue } from '@/hooks/usePersistedValue';
import {
  milestoneKey,
  reachedMilestone,
  type BoxMilestone,
} from '@/features/engagement/utils/boxMilestones';
import type { Box } from '@/features/boxes/models/box.model';

const EMPTY: string[] = [];

export interface PendingMilestone {
  box: Box;
  milestone: BoxMilestone;
}

/**
 * Descobre o marco ainda não comemorado de uma lista de caixinhas e guarda
 * os que já foram vistos, para a comemoração não se repetir.
 */
export function useBoxMilestone(boxes: Box[] | undefined) {
  const [seen, setSeen] = usePersistedValue<string[]>(
    AppStorageKeys.BOX_MILESTONES_SEEN,
    EMPTY,
  );

  const pending = (boxes ?? []).reduce<PendingMilestone | null>((found, box) => {
    if (found) return found;
    const milestone = reachedMilestone(box);
    if (!milestone) return null;
    return seen.includes(milestoneKey(box.id, milestone)) ? null : { box, milestone };
  }, null);

  const dismiss = useCallback(
    ({ box, milestone }: PendingMilestone) => {
      const key = milestoneKey(box.id, milestone);
      if (seen.includes(key)) return;
      setSeen([...seen, key]);
    },
    [seen, setSeen],
  );

  return { pending, dismiss };
}
