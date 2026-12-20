'use client';

import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import { useDashboardMonth } from '@/features/dashboard/hooks/useDashboardMonth';
import { DashboardBand } from '@/features/dashboard/components/DashboardBand';
import { DashboardQuickActions } from '@/features/dashboard/components/DashboardQuickActions';
import { DashboardBudgets } from '@/features/dashboard/components/DashboardBudgets';
import { DashboardBoxes } from '@/features/dashboard/components/DashboardBoxes';
import { DashboardRecentEntries } from '@/features/dashboard/components/DashboardRecentEntries';
import { DashboardCashflowChart } from '@/features/dashboard/components/DashboardCashflowChart';
import { CycleTransition } from '@/features/dashboard/components/CycleTransition';
import { useStatement } from '@/features/statements/hooks/useStatement';
import { AccountBalanceMetrics } from '@/features/statements/components/AccountBalanceCard';
import { DashboardInsights } from '@/features/insights/components/DashboardInsights';
import { FirstStepsCard } from '@/features/engagement/components/FirstStepsCard';
import { StreakCard } from '@/features/engagement/components/StreakCard';

export function DashboardMobileHome() {
  const cycle = useDashboardMonth();
  const statementQuery = useStatement(cycle.monthParam);
  const loading = statementQuery.isFetching && !statementQuery.data;

  return (
    <>
      <DashboardBand cycle={cycle} statement={statementQuery.data} loading={loading} />

      <Stack spacing={2.25} className="min-w-0">

      {statementQuery.isError && (
        <Alert severity="error">
          Erro ao carregar extrato do mês.
        </Alert>
      )}

      <FirstStepsCard statement={statementQuery.data} />
      <StreakCard />

      <CycleTransition cycle={cycle}>
        <Stack spacing={2.25} className="min-w-0">
          <DashboardQuickActions monthParam={cycle.monthParam} variant="icons" />
          <AccountBalanceMetrics statement={statementQuery.data} loading={loading} />
          <DashboardRecentEntries statement={statementQuery.data} monthParam={cycle.monthParam} limit={3} />
        </Stack>
      </CycleTransition>
      <DashboardBoxes limit={2} />
      <CycleTransition cycle={cycle}>
        <Stack spacing={2.25} className="min-w-0">
          <DashboardInsights period={cycle.monthParam} limit={1} />
          <DashboardCashflowChart height={200} monthParam={cycle.monthParam} />
          <DashboardBudgets referenceDate={cycle.referenceDate} />
        </Stack>
      </CycleTransition>
      </Stack>
    </>
  );
}
