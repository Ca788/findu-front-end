'use client';

import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { formatBRL } from '@/utils/currency';
import {
  AUTO_DEPOSIT_CADENCES,
  AUTO_DEPOSIT_CADENCE_LABELS,
  useBoxAutoDeposit,
  type AutoDepositCadence,
} from '@/features/engagement/hooks/useBoxAutoDeposit';

interface BoxAutoDepositSectionProps {
  boxId?: string;
}

/** Aporte automático: a preferência fica no aparelho até a API agendá-lo. */
export function BoxAutoDepositSection({ boxId }: BoxAutoDepositSectionProps) {
  const { autoDeposit, save } = useBoxAutoDeposit(boxId);

  return (
    <Stack spacing={1.5}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="subtitle2">Aporte automático</Typography>
          <Typography variant="body2" color="text.secondary">
            {autoDeposit.enabled
              ? `${AUTO_DEPOSIT_CADENCE_LABELS[autoDeposit.cadence]}, ${formatBRL(autoDeposit.amount)}.`
              : 'Combine um valor fixo para guardar sem precisar lembrar.'}
          </Typography>
        </Box>
        <Switch
          checked={autoDeposit.enabled}
          onChange={(event) => save({ ...autoDeposit, enabled: event.target.checked })}
          slotProps={{ input: { 'aria-label': 'Ativar aporte automático' } }}
        />
      </Box>

      {autoDeposit.enabled && (
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
          <TextField
            label="Valor"
            type="number"
            value={autoDeposit.amount}
            onChange={(event) =>
              save({ ...autoDeposit, amount: Math.max(0, Number(event.target.value)) })
            }
            slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: 0, step: 10 } }}
            fullWidth
          />
          <TextField
            select
            label="Frequência"
            value={autoDeposit.cadence}
            onChange={(event) =>
              save({ ...autoDeposit, cadence: event.target.value as AutoDepositCadence })
            }
            slotProps={{ inputLabel: { shrink: true } }}
            fullWidth
          >
            {AUTO_DEPOSIT_CADENCES.map((cadence) => (
              <MenuItem key={cadence} value={cadence}>
                {AUTO_DEPOSIT_CADENCE_LABELS[cadence]}
              </MenuItem>
            ))}
          </TextField>
        </Stack>
      )}

      {autoDeposit.enabled && (
        <Typography variant="caption" color="text.secondary">
          A combinação fica guardada neste aparelho. O depósito ainda não é feito
          sozinho: a API não tem agendamento de aporte.
        </Typography>
      )}
    </Stack>
  );
}
