'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { formatBRL } from '@/utils/currency';
import { useHiddenValues } from '@/features/preferences/HiddenValuesProvider';
import type { EntryDayGroup } from '@/features/statements/utils/groupByDay';
import type { ReactNode } from 'react';

interface EntryDaySectionProps {
  group: EntryDayGroup;
  children: ReactNode;
}

/** Um dia do extrato: data à esquerda, saldo do dia à direita. */
export function EntryDaySection({ group, children }: EntryDaySectionProps) {
  const { mask } = useHiddenValues();
  const sign = group.total > 0 ? '+ ' : group.total < 0 ? '− ' : '';

  return (
    <Box component="section" sx={{ display: 'flex', flexDirection: 'column' }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: 1.5,
          pb: 1,
        }}
      >
        <Typography variant="overline" sx={{ color: 'text.secondary' }}>
          {group.label}
        </Typography>
        <Typography
          sx={{
            fontSize: 15,
            color: group.total > 0 ? 'success.main' : 'text.secondary',
            whiteSpace: 'nowrap',
          }}
        >
          {mask(`${sign}${formatBRL(Math.abs(group.total)).replace('-', '')}`)}
        </Typography>
      </Box>
      <Box sx={{ borderTop: '1px solid', borderColor: 'divider' }}>{children}</Box>
    </Box>
  );
}
