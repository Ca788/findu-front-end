'use client';

import { useCallback } from 'react';
import { AppStorageKeys } from '@/constants/AppStorageKeys';
import { usePersistedValue } from '@/hooks/usePersistedValue';

export const AUTO_DEPOSIT_CADENCES = ['weekly', 'monthly'] as const;
export type AutoDepositCadence = (typeof AUTO_DEPOSIT_CADENCES)[number];

export const AUTO_DEPOSIT_CADENCE_LABELS: Record<AutoDepositCadence, string> = {
  weekly: 'Toda semana',
  monthly: 'Todo mês',
};

export interface AutoDeposit {
  enabled: boolean;
  amount: number;
  cadence: AutoDepositCadence;
}

export const DEFAULT_AUTO_DEPOSIT: AutoDeposit = {
  enabled: false,
  amount: 100,
  cadence: 'monthly',
};

type AutoDepositMap = Record<string, AutoDeposit>;

const EMPTY: AutoDepositMap = {};

/**
 * Preferência de aporte automático por caixinha. Guardada no aparelho
 * enquanto a API não expõe o agendamento — nenhum depósito é criado aqui.
 */
export function useBoxAutoDeposit(boxId?: string) {
  const [all, setAll] = usePersistedValue<AutoDepositMap>(
    AppStorageKeys.BOX_AUTO_DEPOSITS,
    EMPTY,
  );

  const current = (boxId && all[boxId]) || DEFAULT_AUTO_DEPOSIT;

  const save = useCallback(
    (next: AutoDeposit) => {
      if (!boxId) return;
      setAll({ ...all, [boxId]: next });
    },
    [all, boxId, setAll],
  );

  return { autoDeposit: current, save };
}
