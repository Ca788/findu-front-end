'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Skeleton from '@mui/material/Skeleton';
import { formatBRL } from '@/utils/currency';
import { useHiddenValues } from '@/features/preferences/HiddenValuesProvider';
import type { Statement } from '@/features/statements/models/statement.model';
import type { CSSProperties, ReactNode } from 'react';

interface AccountBalanceProps {
  statement?: Statement;
  loading?: boolean;
}

function almostEqual(a: number, b: number): boolean {
  return Math.abs(a - b) < 0.009;
}

/** Entradas e saídas do mês, lado a lado, separadas por um fio. */
export function AccountBalanceMetrics({ statement, loading = false }: AccountBalanceProps) {
  const { mask } = useHiddenValues();
  const incomeForecast = Number(statement?.forecast?.income ?? 0);
  const expenseForecast = Number(statement?.forecast?.expense ?? 0);
  const incomePaid = Number(statement?.actual?.income_paid ?? 0);
  const expensePaid = Number(statement?.actual?.expense_paid ?? 0);

  if (loading && !statement) {
    return <Skeleton variant="rectangular" sx={{ height: '100%', minHeight: 120 }} />;
  }

  const used =
    incomePaid > 0 ? Math.min(100, Math.round((expensePaid / incomePaid) * 100)) : 0;

  return (
    <Box
      className="findu-anim-rise"
      style={{ '--findu-delay': '80ms' } as CSSProperties}
      sx={{
        height: '100%',
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        p: 2,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 1.75,
      }}
    >
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 1.5 }}>
        <Metric
          label="Entradas"
          value={mask(formatBRL(incomePaid))}
          hint={almostEqual(incomePaid, incomeForecast) ? undefined : `Previsto ${mask(formatBRL(incomeForecast))}`}
          tone="positive"
        />
        <Metric
          label="Saídas"
          value={mask(formatBRL(expensePaid))}
          hint={almostEqual(expensePaid, expenseForecast) ? undefined : `Previsto ${mask(formatBRL(expenseForecast))}`}
          divided
        />
      </Box>

      {incomePaid > 0 && (
        <Box>
          <Box sx={{ height: 6, bgcolor: 'action.selected' }}>
            <Box sx={{ height: 6, width: `${used}%`, bgcolor: 'text.primary' }} />
          </Box>
          <Typography variant="caption" sx={{ display: 'block', mt: 1, color: 'text.secondary' }}>
            Você já usou {used}% do que entrou este mês.
          </Typography>
        </Box>
      )}
    </Box>
  );
}

function Metric({
  label,
  value,
  hint,
  tone,
  divided,
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  tone?: 'positive';
  divided?: boolean;
}) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 0.5,
        minWidth: 0,
        pl: divided ? 1.5 : 0,
        borderLeft: divided ? '1px solid' : 0,
        borderColor: 'divider',
      }}
    >
      <Typography variant="overline" sx={{ color: 'text.secondary' }}>
        {label}
      </Typography>
      <Typography sx={{ fontSize: 22, lineHeight: 1.2, color: tone === 'positive' ? 'success.main' : 'text.primary' }}>
        {value}
      </Typography>
      {hint ? (
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          {hint}
        </Typography>
      ) : null}
    </Box>
  );
}

/** Usado no extrato: as mesmas métricas, sem a faixa. */
export function AccountBalanceCard({ statement, loading }: AccountBalanceProps) {
  return <AccountBalanceMetrics statement={statement} loading={loading} />;
}
