'use client';

import type { ReactNode } from 'react';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { BoxIllustrationView } from '@/features/boxes/components/BoxIllustrationView';
import type { BoxIllustrationKey } from '@/features/boxes/models/box.model';

interface SummaryHeroProps {
  illustration: BoxIllustrationKey;
  label: string;
  value: ReactNode;
  caption?: ReactNode;
  aside?: ReactNode;
  animate?: boolean;
}

export function SummaryHero({
  illustration,
  label,
  value,
  caption,
  aside,
  animate = true,
}: SummaryHeroProps) {
  return (
    <Paper
      variant="outlined"
      className="findu-anim-fade-in-soft"
      sx={{ p: 2.5 }}
    >
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ alignItems: { sm: 'center' } }}>
        <BoxIllustrationView illustrationKey={illustration} size={88} animate={animate} />
        <Stack spacing={0.25} sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="overline" color="text.secondary">
            {label}
          </Typography>
          <Typography sx={{ fontSize: 34, lineHeight: 1.1 }}>
            {value}
          </Typography>
          {caption && (
            <Typography variant="body2" color="text.secondary">
              {caption}
            </Typography>
          )}
        </Stack>
        {aside}
      </Stack>
    </Paper>
  );
}
