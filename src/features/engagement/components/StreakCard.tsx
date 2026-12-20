'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { DashboardCard } from '@/features/dashboard/components/DashboardCard';
import { useDayStreak } from '@/features/engagement/hooks/useDayStreak';

const WEEKDAY_INITIALS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const WEEK_LENGTH = 7;

export function StreakCard() {
  const { current, best, usedGrace } = useDayStreak();
  const todayIndex = new Date().getDay();

  return (
    <DashboardCard title="Sua sequência" subtitle="Dias cuidando do dinheiro">
      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
        <Typography sx={{ fontSize: 46, lineHeight: 1 }}>{current}</Typography>
        <Typography variant="body2" color="text.secondary">
          {current === 1 ? 'dia' : 'dias'}
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: 0.75, mt: 1.5 }}>
        {Array.from({ length: WEEK_LENGTH }, (_, index) => {
          const daysAgo = todayIndex - index;
          const reached = daysAgo >= 0 && daysAgo < current;
          return (
            <Box
              key={index}
              aria-hidden
              sx={{
                flex: 1,
                height: 34,
                display: 'grid',
                placeItems: 'center',
                border: '1px solid',
                borderColor: reached ? 'text.primary' : 'divider',
                bgcolor: reached ? 'text.primary' : 'transparent',
                color: reached ? 'background.paper' : 'text.secondary',
                fontSize: 12,
              }}
            >
              {WEEKDAY_INITIALS[index]}
            </Box>
          );
        })}
      </Box>

      <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
        {usedGrace
          ? 'Você pulou um dia e a sequência continuou de pé. Dois dias seguidos de ausência é que recomeçam a conta.'
          : `Seu recorde é de ${best} ${best === 1 ? 'dia' : 'dias'}. Faltar um dia não zera a sequência.`}
      </Typography>
    </DashboardCard>
  );
}
