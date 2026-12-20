'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import SwapVertIcon from '@mui/icons-material/SwapVertOutlined';
import { formatBRL } from '@/utils/currency';
import { useHiddenValues } from '@/features/preferences/HiddenValuesProvider';
import { BoxIllustrationView } from '@/features/boxes/components/BoxIllustrationView';
import { BoxProgressBar, boxProgress } from '@/features/boxes/components/BoxProgressBar';
import { BOX_KIND_LABELS, type Box as BoxModel } from '@/features/boxes/models/box.model';

interface BoxCardProps {
  box: BoxModel;
  celebrate?: boolean;
  onOpen: (box: BoxModel) => void;
  onMove: (box: BoxModel) => void;
}

export function BoxCard({ box, celebrate = false, onOpen, onMove }: BoxCardProps) {
  const { mask } = useHiddenValues();
  const { hasTarget, percent, completed } = boxProgress(box);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: completed ? 'text.primary' : 'divider',
        transition: 'border-color 180ms ease',
        '&:hover': { borderColor: 'text.primary' },
      }}
    >
      <ButtonBase
        onClick={() => onOpen(box)}
        aria-label={`Abrir caixinha ${box.name}`}
        sx={{ display: 'block', width: '100%', textAlign: 'left', p: 2 }}
      >
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <Box
            sx={{
              flexShrink: 0,
              width: 88,
              height: 88,
              bgcolor: 'action.hover',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <BoxIllustrationView illustrationKey={box.illustration_key} size={80} celebrate={celebrate} />
          </Box>
          <Stack spacing={0.75} sx={{ minWidth: 0, flex: 1 }}>
            <Typography noWrap sx={{ fontSize: 19 }}>
              {box.name}
            </Typography>
            <Typography variant="overline" sx={{ color: 'text.secondary' }}>
              {completed ? 'Meta atingida' : BOX_KIND_LABELS[box.kind]}
            </Typography>
            <Typography sx={{ fontSize: 24, lineHeight: 1.1 }}>
              {mask(formatBRL(box.balance))}
            </Typography>
            {hasTarget && (
              <Stack spacing={0.75}>
                <BoxProgressBar box={box} />
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {percent.toFixed(0)}% de {mask(formatBRL(box.target_amount))}
                  {!completed && ` · faltam ${mask(formatBRL(box.remaining_amount))}`}
                </Typography>
              </Stack>
            )}
          </Stack>
        </Stack>
      </ButtonBase>
      <Box sx={{ px: 2, pb: 2 }}>
        <Button fullWidth variant="outlined" startIcon={<SwapVertIcon />} onClick={() => onMove(box)}>
          Guardar ou resgatar
        </Button>
      </Box>
    </Box>
  );
}
