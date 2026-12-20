'use client';

import { useCallback } from 'react';
import { AppStorageKeys } from '@/constants/AppStorageKeys';
import { usePersistedValue } from '@/hooks/usePersistedValue';
import { useBoxes } from '@/features/boxes/hooks/useBoxes';
import { useCurrentBudgets } from '@/features/budgets/hooks/useCurrentBudgets';
import { FIRST_STEPS } from '@/features/engagement/constants/firstSteps';
import type { Statement } from '@/features/statements/models/statement.model';

const EMPTY: string[] = [];

export function useFirstSteps(statement?: Statement) {
  const [marked] = usePersistedValue<string[]>(AppStorageKeys.FIRST_STEPS_DONE, EMPTY);
  const boxesQuery = useBoxes({ perPage: 1 });
  const budgetsQuery = useCurrentBudgets();

  const doneIds = new Set<string>(marked);
  if ((statement?.entries.length ?? 0) > 0) doneIds.add('first-entry');
  if ((boxesQuery.data?.pagination.totalCount ?? 0) > 0) doneIds.add('first-box');
  if ((budgetsQuery.data?.length ?? 0) > 0) doneIds.add('first-budget');

  return { doneIds, remaining: FIRST_STEPS.filter((s) => !doneIds.has(s.id)).length };
}

/** Marca um passo que não dá para inferir dos dados, como a primeira conversa. */
export function useMarkFirstStep() {
  const [marked, setMarked] = usePersistedValue<string[]>(
    AppStorageKeys.FIRST_STEPS_DONE,
    EMPTY,
  );

  return useCallback(
    (stepId: string) => {
      if (marked.includes(stepId)) return;
      setMarked([...marked, stepId]);
    },
    [marked, setMarked],
  );
}
