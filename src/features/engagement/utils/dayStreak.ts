/** Dias guardados como `YYYY-MM-DD`, do mais antigo para o mais recente. */
export type VisitedDays = string[];

/** Quantos dias seguidos podem ser pulados sem quebrar a sequência. */
export const STREAK_GRACE_DAYS = 1;

const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_STORED_DAYS = 120;

export function toDayKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function toTimestamp(dayKey: string): number {
  const [year, month, day] = dayKey.split('-').map(Number);
  return new Date(year, month - 1, day).getTime();
}

function daysBetween(from: string, to: string): number {
  return Math.round((toTimestamp(to) - toTimestamp(from)) / DAY_MS);
}

/** Acrescenta o dia de hoje, sem duplicar, mantendo a lista ordenada e curta. */
export function registerVisit(days: VisitedDays, today: string): VisitedDays {
  if (days.includes(today)) return days;
  return [...days, today].sort().slice(-MAX_STORED_DAYS);
}

export interface StreakSummary {
  /** Dias contados na sequência corrente. */
  current: number;
  /** Maior sequência já alcançada. */
  best: number;
  /** A sequência sobreviveu porque um dia foi pulado dentro da tolerância. */
  usedGrace: boolean;
}

/**
 * Conta a sequência corrente aceitando até `STREAK_GRACE_DAYS` dia pulado
 * entre duas visitas — faltar um dia não zera o que já foi construído.
 */
export function computeStreak(days: VisitedDays, today: string): StreakSummary {
  if (days.length === 0) return { current: 0, best: 0, usedGrace: false };

  const sorted = [...new Set(days)].sort();
  const last = sorted[sorted.length - 1];
  const sinceLastVisit = daysBetween(last, today);

  let best = 1;
  let run = 1;
  let runStart = 0;

  for (let index = 1; index < sorted.length; index += 1) {
    const gap = daysBetween(sorted[index - 1], sorted[index]);
    if (gap <= STREAK_GRACE_DAYS + 1) {
      run += 1;
    } else {
      run = 1;
      runStart = index;
    }
    if (run > best) best = run;
  }

  const alive = sinceLastVisit <= STREAK_GRACE_DAYS + 1;
  const currentRun = sorted.slice(runStart);
  const skippedInsideRun = currentRun.some(
    (day, index) => index > 0 && daysBetween(currentRun[index - 1], day) > 1,
  );

  return {
    current: alive ? run : 0,
    best,
    usedGrace: alive && (sinceLastVisit > 1 || skippedInsideRun),
  };
}
