import {
  DEFAULT_ENTRY_FILTERS,
  type StatementEntryFilters,
} from '@/features/statements/models/entryFilters.model';

/** Os quatro recortes do extrato do mês. */
export type StatementView = 'all' | 'income' | 'expense' | 'pending';

export const STATEMENT_VIEWS: { value: StatementView; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'income', label: 'Entradas' },
  { value: 'expense', label: 'Saídas' },
  { value: 'pending', label: 'A pagar' },
];

export function viewOf(filters: StatementEntryFilters): StatementView {
  if (filters.status === 'pending') return 'pending';
  if (filters.transaction_type === 'income') return 'income';
  if (filters.transaction_type === 'expense') return 'expense';
  return 'all';
}

export function applyView(
  filters: StatementEntryFilters,
  view: StatementView,
): StatementEntryFilters {
  const base = {
    ...filters,
    status: DEFAULT_ENTRY_FILTERS.status,
    transaction_type: DEFAULT_ENTRY_FILTERS.transaction_type,
  };

  switch (view) {
    case 'income':
      return { ...base, transaction_type: 'income' };
    case 'expense':
      return { ...base, transaction_type: 'expense' };
    case 'pending':
      return { ...base, status: 'pending' };
    case 'all':
      return base;
    default: {
      const exhaustive: never = view;
      return exhaustive;
    }
  }
}
