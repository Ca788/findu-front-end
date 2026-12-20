import type { Box } from '@/features/boxes/models/box.model';

/** Marcos comemorados no caminho até a meta da caixinha. */
export const BOX_MILESTONES = [25, 50, 75, 100] as const;
export type BoxMilestone = (typeof BOX_MILESTONES)[number];

export const MILESTONE_HEADLINES: Record<BoxMilestone, string> = {
  25: 'Um quarto do caminho',
  50: 'Metade da meta',
  75: 'Três quartos guardados',
  100: 'Meta alcançada',
};

export const MILESTONE_MESSAGES: Record<BoxMilestone, string> = {
  25: 'O começo é o que mais custa, e ele já ficou para trás.',
  50: 'Daqui em diante falta menos do que você já guardou.',
  75: 'A reta final é curta. Mantenha o ritmo.',
  100: 'A caixinha chegou onde você combinou com você mesmo.',
};

export function milestoneKey(boxId: string, milestone: BoxMilestone): string {
  return `${boxId}:${milestone}`;
}

/** Maior marco já atingido por uma caixinha com meta, ou null. */
export function reachedMilestone(box: Box): BoxMilestone | null {
  if (!box.target_amount) return null;
  const target = Number(box.target_amount);
  if (!Number.isFinite(target) || target <= 0) return null;

  const percent = (Number(box.balance) / target) * 100;
  if (!Number.isFinite(percent)) return null;

  let reached: BoxMilestone | null = null;
  for (const milestone of BOX_MILESTONES) {
    if (percent >= milestone) reached = milestone;
  }
  return reached;
}
