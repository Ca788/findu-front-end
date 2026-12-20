'use client';

import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import ChevronLeftIcon from '@mui/icons-material/ArrowBackOutlined';
import ChevronRightIcon from '@mui/icons-material/ArrowForwardOutlined';
import VisibilityIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOffOutlined';
import { PageBand, bandButtonSx } from '@/components/layout/PageBand';
import { useCurrentUser } from '@/features/auth/hooks/useCurrentUser';
import { useHiddenValues } from '@/features/preferences/HiddenValuesProvider';
import { formatBRL } from '@/utils/currency';
import type { DashboardMonth } from '@/features/dashboard/hooks/useDashboardMonth';
import type { Statement } from '@/features/statements/models/statement.model';

interface DashboardBandProps {
  cycle: DashboardMonth;
  statement?: Statement;
  loading?: boolean;
}

function greetingForNow(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Bom dia';
  if (hour < 18) return 'Boa tarde';
  return 'Boa noite';
}

function almostEqual(a: number, b: number): boolean {
  return Math.abs(a - b) < 0.009;
}

export function DashboardBand({ cycle, statement, loading = false }: DashboardBandProps) {
  const { user } = useCurrentUser();
  const { hidden, toggleHidden, mask } = useHiddenValues();
  const firstName = (user?.name ?? '').split(' ')[0] || 'por aí';

  const balanceActual = Number(statement?.actual?.balance ?? 0);
  const balanceForecast = Number(statement?.forecast?.balance ?? 0);
  const showForecast = !almostEqual(balanceActual, balanceForecast);
  const monthAnimation =
    cycle.direction === 'next' ? 'findu-anim-cycle-next' : 'findu-anim-cycle-prev';

  return (
    <PageBand
      breadcrumb="Finanças / Dashboard"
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
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, minWidth: 0 }}>
          <Typography variant="overline" sx={{ color: '#FFFFFF' }}>
            {greetingForNow()}, {firstName}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
            <IconButton aria-label="Mês anterior" onClick={cycle.onPreviousMonth} sx={bandButtonSx}>
              <ChevronLeftIcon sx={{ fontSize: 18 }} />
            </IconButton>
            <Typography
              key={cycle.monthParam}
              component="h1"
              className={monthAnimation}
              sx={{ fontSize: 'clamp(26px, 3vw, 42px)', lineHeight: 1, whiteSpace: 'nowrap' }}
            >
              {cycle.monthLabel}
            </Typography>
            <IconButton aria-label="Próximo mês" onClick={cycle.onNextMonth} sx={bandButtonSx}>
              <ChevronRightIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Box>
          {!cycle.isCurrentMonth && (
            <Box
              component="button"
              type="button"
              onClick={cycle.onCurrentMonth}
              sx={{
                alignSelf: 'flex-start',
                bgcolor: 'transparent',
                color: '#FFFFFF',
                border: '1px solid rgba(255,255,255,0.55)',
                px: 1.25,
                minHeight: 32,
                cursor: 'pointer',
                font: 'inherit',
                fontSize: 14,
              }}
            >
              Voltar para hoje
            </Box>
          )}
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 0.75,
            alignItems: { xs: 'flex-start', sm: 'flex-end' },
            textAlign: { xs: 'left', sm: 'right' },
          }}
        >
          <Typography variant="overline" sx={{ color: '#FFFFFF' }}>
            Saldo do mês
          </Typography>
          {loading && !statement ? (
            <Skeleton variant="rectangular" width={240} height={56} sx={{ bgcolor: 'rgba(255,255,255,0.2)' }} />
          ) : (
            <Typography sx={{ fontSize: 'clamp(38px, 4.6vw, 68px)', lineHeight: 1 }}>
              {mask(formatBRL(balanceActual))}
            </Typography>
          )}
          {showForecast && (
            <Typography sx={{ fontSize: 16, fontStyle: 'italic' }}>
              Previsto no mês: {mask(formatBRL(balanceForecast))}
            </Typography>
          )}
        </Box>
      </Box>
    </PageBand>
  );
}
