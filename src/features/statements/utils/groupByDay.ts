import type { Transaction } from '@/features/transactions/models/transaction.model';

export interface EntryDayGroup {
  /** "YYYY-MM-DD" do dia. */
  key: string;
  label: string;
  entries: Transaction[];
  /** Soma do dia: entradas positivas, saídas negativas. */
  total: number;
}

const DAY_LABEL = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'long',
  weekday: 'long',
});

function dayKey(entry: Transaction): string {
  const raw = entry.occurred_at ?? entry.competency_month;
  return (raw ?? '').slice(0, 10);
}

function labelFor(key: string, today: string, yesterday: string): string {
  if (!key) return 'Sem data';
  if (key === today) return 'Hoje';
  if (key === yesterday) return 'Ontem';
  const [year, month, day] = key.split('-').map(Number);
  const label = DAY_LABEL.format(new Date(year, month - 1, day));
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function isoDay(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/** Agrupa os lançamentos por dia, do mais recente para o mais antigo. */
export function groupEntriesByDay(entries: Transaction[]): EntryDayGroup[] {
  const today = isoDay(new Date());
  const yesterday = isoDay(new Date(Date.now() - 86_400_000));
  const buckets = new Map<string, Transaction[]>();

  for (const entry of entries) {
    const key = dayKey(entry);
    const bucket = buckets.get(key);
    if (bucket) bucket.push(entry);
    else buckets.set(key, [entry]);
  }

  return [...buckets.entries()]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([key, dayEntries]) => ({
      key,
      label: labelFor(key, today, yesterday),
      entries: dayEntries,
      total: dayEntries.reduce((sum, entry) => {
        const amount = Number(entry.amount);
        return sum + (entry.transaction_type === 'income' ? amount : -amount);
      }, 0),
    }));
}
