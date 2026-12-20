'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Fab from '@mui/material/Fab';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/AddOutlined';
import { AxiosError } from 'axios';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { useDevice } from '@/hooks/useDevice';
import { useSnackbar } from '@/providers/SnackbarProvider';
import {
  AppErrorResultMapper,
  type ErrorResponse,
} from '@/infrastructure/AppResponse';
import { AppRoutePaths } from '@/constants/AppRoutePaths';
import { useStatement } from '@/features/statements/hooks/useStatement';
import {
  useDeleteEntry,
  useMarkEntryPaid,
  useMarkEntryPending,
} from '@/features/statements/hooks/useEntryMutations';
import { EntryRow } from '@/features/statements/components/EntryRow';
import { EntryFormDialog } from '@/features/statements/components/EntryFormDialog';
import { StatementEntriesFilters } from '@/features/statements/components/StatementEntriesFilters';
import { StatementKpis } from '@/features/statements/components/StatementKpis';
import { StatementViewTabs } from '@/features/statements/components/StatementViewTabs';
import { EntryDaySection } from '@/features/statements/components/EntryDaySection';
import { StatementSideLists } from '@/features/statements/components/StatementSideLists';
import { StatementBand } from '@/features/statements/components/StatementBand';
import { applyView, viewOf } from '@/features/statements/models/entryView.model';
import { groupEntriesByDay } from '@/features/statements/utils/groupByDay';
import {
  DEFAULT_ENTRY_FILTERS,
  filterStatementEntries,
  type StatementEntryFilters,
} from '@/features/statements/models/entryFilters.model';
import type { Transaction } from '@/features/transactions/models/transaction.model';

interface StatementDetailPageProps {
  month: string;
}

export function StatementDetailPage({ month }: StatementDetailPageProps) {
  const router = useRouter();
  const { isMobile } = useDevice();
  const { showSuccess, showError } = useSnackbar();
  const query = useStatement(month);
  const markPaid = useMarkEntryPaid(month);
  const markPending = useMarkEntryPending(month);
  const deleteEntry = useDeleteEntry(month);

  const [isFormOpen, setFormOpen] = useState(false);
  const [selected, setSelected] = useState<Transaction | null>(null);
  const [deleting, setDeleting] = useState<Transaction | null>(null);
  const [filtersState, setFiltersState] = useState<{
    month: string;
    value: StatementEntryFilters;
  }>(() => ({ month, value: DEFAULT_ENTRY_FILTERS }));

  const statement = query.data;

  if (filtersState.month !== month) {
    setFiltersState({ month, value: DEFAULT_ENTRY_FILTERS });
  }

  const filters =
    filtersState.month === month ? filtersState.value : DEFAULT_ENTRY_FILTERS;

  const setFilters = (
    next:
      | StatementEntryFilters
      | ((prev: StatementEntryFilters) => StatementEntryFilters),
  ) => {
    setFiltersState((prev) => {
      const current = prev.month === month ? prev.value : DEFAULT_ENTRY_FILTERS;
      return {
        month,
        value: typeof next === 'function' ? next(current) : next,
      };
    });
  };

  const goToMonth = (nextMonth: string) => {
    router.push(AppRoutePaths.statementDetail(nextMonth));
  };

  const openCreate = () => {
    setSelected(null);
    setFormOpen(true);
  };

  const openEdit = (entry: Transaction) => {
    setSelected(entry);
    setFormOpen(true);
  };

  const handleToggle = async (entry: Transaction) => {
    try {
      if (entry.status === 'paid') {
        await markPending.mutateAsync(entry.id);
      } else {
        await markPaid.mutateAsync({ id: entry.id });
      }
    } catch (err) {
      const mapped = AppErrorResultMapper.fromAxiosError(
        err as AxiosError<ErrorResponse>,
      );
      showError(mapped.data.message ?? 'Erro ao atualizar status');
    }
  };

  const confirmDelete = async () => {
    if (!deleting) return;
    try {
      await deleteEntry.mutateAsync(deleting.id);
      showSuccess('Lançamento removido');
      setDeleting(null);
    } catch (err) {
      const mapped = AppErrorResultMapper.fromAxiosError(
        err as AxiosError<ErrorResponse>,
      );
      showError(mapped.data.message ?? 'Erro ao remover lançamento');
    }
  };

  const entries = useMemo(() => statement?.entries ?? [], [statement?.entries]);
  const filteredEntries = useMemo(
    () => filterStatementEntries(entries, filters),
    [entries, filters],
  );
  const dayGroups = useMemo(() => groupEntriesByDay(filteredEntries), [filteredEntries]);

  return (
    <>
      <StatementBand month={month} statement={statement} onChangeMonth={goToMonth} />

      <Stack spacing={{ xs: 2.5, sm: 3 }} className="pb-24 sm:pb-0">
      {!isMobile && (
        <div className="flex justify-end">
          <Button variant="contained" startIcon={<AddIcon />} onClick={openCreate}>
            Novo lançamento
          </Button>
        </div>
      )}

      {query.isError && <Alert severity="error">Erro ao carregar o extrato.</Alert>}

      <StatementKpis statement={statement} />

      <Stack spacing={2}>
        <StatementViewTabs
          value={viewOf(filters)}
          onChange={(next) => setFilters((current) => applyView(current, next))}
        />

        <StatementEntriesFilters
          filters={filters}
          onChange={setFilters}
          resultCount={filteredEntries.length}
          totalCount={entries.length}
        />

        {entries.length === 0 && !query.isLoading && (
          <Typography variant="body2" color="text.secondary">
            Nenhum lançamento neste mês.
          </Typography>
        )}

        {entries.length > 0 && filteredEntries.length === 0 && (
          <Typography variant="body2" color="text.secondary">
            Nada encontrado com esses filtros.
          </Typography>
        )}

        {dayGroups.map((group) => (
          <EntryDaySection key={group.key} group={group}>
            {group.entries.map((entry) => (
              <EntryRow
                key={entry.id}
                entry={entry}
                onToggle={handleToggle}
                onEdit={openEdit}
                onDelete={setDeleting}
                isToggling={markPaid.isPending || markPending.isPending}
              />
            ))}
          </EntryDaySection>
        ))}

      </Stack>

      {!isMobile && <StatementSideLists statement={statement} />}

      <EntryFormDialog
        open={isFormOpen}
        month={month}
        entry={selected}
        onClose={() => {
          setFormOpen(false);
          setSelected(null);
        }}
      />

      <ConfirmDialog
        open={!!deleting}
        title="Remover lançamento"
        description={`Deseja remover "${deleting?.description || 'este lançamento'}"?`}
        confirmColor="error"
        confirmLabel="Remover"
        isLoading={deleteEntry.isPending}
        onClose={() => setDeleting(null)}
        onConfirm={confirmDelete}
      />

      {isMobile && (
        <Fab
          color="primary"
          aria-label="Novo lançamento"
          onClick={openCreate}
          sx={{
            position: 'fixed',
            right: 16,
            bottom: 'calc(var(--app-bottom-nav-space, 80px) + 8px)',
            zIndex: (theme) => theme.zIndex.speedDial,
          }}
        >
          <AddIcon />
        </Fab>
      )}
      </Stack>
    </>
  );
}
