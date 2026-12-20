'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Typography from '@mui/material/Typography';
import { FinduMark } from '@/components/brand/FinduMark';
import { Ornament } from '@/components/brand/Ornament';
import { formatBRL } from '@/utils/currency';
import {
  MILESTONE_HEADLINES,
  MILESTONE_MESSAGES,
} from '@/features/engagement/utils/boxMilestones';
import type { PendingMilestone } from '@/features/engagement/hooks/useBoxMilestone';

interface BoxMilestoneDialogProps {
  pending: PendingMilestone | null;
  onClose: (pending: PendingMilestone) => void;
}

/** Tela de comemoração quando a caixinha cruza um marco da meta. */
export function BoxMilestoneDialog({ pending, onClose }: BoxMilestoneDialogProps) {
  if (!pending) return null;
  const { box, milestone } = pending;

  return (
    <Dialog
      open
      fullScreen
      onClose={() => onClose(pending)}
      slotProps={{ paper: { sx: { bgcolor: 'secondary.main', color: '#FFFFFF' } } }}
    >
      <Ornament tone="band" width={1100} sx={{ opacity: 0.9 }} />

      <Box
        sx={{
          position: 'relative',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          gap: 2,
          px: 3,
          py: 6,
        }}
      >
        <FinduMark size={56} />

        <Typography variant="overline" sx={{ opacity: 0.85 }}>
          {milestone}% · {box.name}
        </Typography>

        <Typography
          component="h2"
          sx={{ m: 0, fontSize: { xs: 34, sm: 46 }, lineHeight: 1.05, maxWidth: 520 }}
        >
          {MILESTONE_HEADLINES[milestone]}
        </Typography>

        <Box sx={{ width: 64, borderTop: '1px solid', borderColor: 'rgba(255,255,255,0.55)' }} />

        <Typography sx={{ fontSize: 30, lineHeight: 1.1 }}>
          {formatBRL(box.balance)}
        </Typography>

        <Typography sx={{ maxWidth: 420, opacity: 0.88 }}>
          {MILESTONE_MESSAGES[milestone]}
        </Typography>

        <Button
          variant="contained"
          onClick={() => onClose(pending)}
          sx={{
            mt: 2,
            minWidth: 220,
            height: 52,
            bgcolor: '#FFFFFF',
            color: 'secondary.main',
            '&:hover': { bgcolor: '#FFFFFF', opacity: 0.9 },
          }}
        >
          Continuar
        </Button>
      </Box>
    </Dialog>
  );
}
