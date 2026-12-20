'use client';

import Link from 'next/link';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CheckIcon from '@mui/icons-material/CheckRounded';
import { DashboardCard } from '@/features/dashboard/components/DashboardCard';
import { FIRST_STEPS } from '@/features/engagement/constants/firstSteps';
import { useFirstSteps } from '@/features/engagement/hooks/useFirstSteps';
import type { Statement } from '@/features/statements/models/statement.model';

interface FirstStepsCardProps {
  statement?: Statement;
}

/** Some assim que os quatro passos estiverem cumpridos. */
export function FirstStepsCard({ statement }: FirstStepsCardProps) {
  const { doneIds, remaining } = useFirstSteps(statement);
  if (remaining === 0) return null;

  const total = FIRST_STEPS.length;
  const done = total - remaining;

  return (
    <DashboardCard
      title="Primeiros passos"
      subtitle={`${done} de ${total} concluídos`}
    >
      <Box sx={{ display: 'flex', gap: 0.75, mb: 1.5 }}>
        {FIRST_STEPS.map((step) => (
          <Box
            key={step.id}
            aria-hidden
            sx={{
              flex: 1,
              height: 3,
              bgcolor: doneIds.has(step.id) ? 'text.primary' : 'action.selected',
            }}
          />
        ))}
      </Box>

      <Box sx={{ borderTop: '1px solid', borderColor: 'divider' }}>
        {FIRST_STEPS.map((step) => {
          const isDone = doneIds.has(step.id);
          return (
            <Box
              key={step.id}
              component={Link}
              href={step.href}
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 1.5,
                py: 1.25,
                borderBottom: '1px solid',
                borderColor: 'divider',
                textDecoration: 'none',
                color: 'inherit',
                opacity: isDone ? 0.55 : 1,
                '&:hover': { bgcolor: 'action.hover' },
              }}
            >
              <Box
                aria-hidden
                sx={{
                  width: 20,
                  height: 20,
                  mt: '2px',
                  flexShrink: 0,
                  display: 'grid',
                  placeItems: 'center',
                  border: '1px solid',
                  borderColor: isDone ? 'text.primary' : 'divider',
                  bgcolor: isDone ? 'text.primary' : 'transparent',
                  color: 'background.paper',
                }}
              >
                {isDone && <CheckIcon sx={{ fontSize: 14 }} />}
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  sx={{
                    fontSize: 16,
                    lineHeight: 1.3,
                    textDecoration: isDone ? 'line-through' : 'none',
                  }}
                >
                  {step.label}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {step.hint}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Box>
    </DashboardCard>
  );
}
