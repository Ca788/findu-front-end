'use client';

import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import ArrowBackIcon from '@mui/icons-material/ArrowBackOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForwardOutlined';
import VisibilityIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOffOutlined';
import { PageBand, bandButtonSx } from '@/components/layout/PageBand';
import { useHiddenValues } from '@/features/preferences/HiddenValuesProvider';
import { addMonths, formatMonthLabel } from '@/features/statements/utils/month';
import { formatBRL } from '@/utils/currency';
import type { Statement } from '@/features/statements/models/statement.model';

interface StatementBandProps {
  month: string;
  statement?: Statement;
  onChangeMonth: (month: string) => void;
}

export function StatementBand({ month, statement, onChangeMonth }: StatementBandProps) {
  const { hidden, toggleHidden, mask } = useHiddenValues();
  const balance = Number(statement?.actual?.balance ?? 0);

  return (
    <PageBand
      breadcrumb="Finanças / Extrato do mês"
      actions={
        <IconButton
          onClick={toggleHidden}
          aria-label={hidden ? 'Mostrar valores' : 'Ocultar valores'}
          sx={bandButtonSx}
        >
          {hidden ? <VisibilityOffIcon sx={{ fontSize: 18 }} /> : <VisibilityIcon sx={{ fontSize: 18 }} />}
        </IconButton>
      }
    >
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 3,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
          <IconButton
            aria-label="Mês anterior"
            onClick={() => onChangeMonth(addMonths(month, -1))}
            sx={bandButtonSx}
          >
            <ArrowBackIcon sx={{ fontSize: 18 }} />
          </IconButton>
          <Typography component="h1" sx={{ fontSize: 'clamp(26px, 3vw, 42px)', lineHeight: 1, whiteSpace: 'nowrap' }}>
            {formatMonthLabel(month)}
          </Typography>
          <IconButton
            aria-label="Próximo mês"
            onClick={() => onChangeMonth(addMonths(month, 1))}
            sx={bandButtonSx}
          >
            <ArrowForwardIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 0.5,
            alignItems: { xs: 'flex-start', sm: 'flex-end' },
          }}
        >
          <Typography variant="overline" sx={{ color: '#FFFFFF' }}>
            Saldo do mês
          </Typography>
          <Typography sx={{ fontSize: 'clamp(30px, 3.6vw, 52px)', lineHeight: 1 }}>
            {mask(formatBRL(balance))}
          </Typography>
        </Box>
      </Box>
    </PageBand>
  );
}
