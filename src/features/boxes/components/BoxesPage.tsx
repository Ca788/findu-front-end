'use client';

import { useEffect, useMemo, useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import AddIcon from '@mui/icons-material/AddOutlined';
import { AxiosError } from 'axios';
import { EmptyState } from '@/components/common/EmptyState';
import IconButton from '@mui/material/IconButton';
import VisibilityIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOffOutlined';
import Typography from '@mui/material/Typography';
import { PageBand, bandButtonSx } from '@/components/layout/PageBand';
import { useHiddenValues } from '@/features/preferences/HiddenValuesProvider';
import { ListSkeleton } from '@/components/common/ListSkeleton';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { DataPagination } from '@/components/common/DataPagination';
import { useSnackbar } from '@/providers/SnackbarProvider';
import { AppErrorResultMapper, type ErrorResponse } from '@/infrastructure/AppResponse';
import { formatBRL } from '@/utils/currency';
import { useArchiveBox, useBoxDialogs, useBoxes } from '@/features/boxes/hooks/useBoxes';
import { BoxCard } from '@/features/boxes/components/BoxCard';
import { BoxDetailDialog } from '@/features/boxes/components/BoxDetailDialog';
import { BoxFormDialog } from '@/features/boxes/components/BoxFormDialog';
import { BoxMoveDialog } from '@/features/boxes/components/BoxMoveDialog';
import { BoxMilestoneDialog } from '@/features/engagement/components/BoxMilestoneDialog';
import { useBoxMilestone } from '@/features/engagement/hooks/useBoxMilestone';
import {
  BOX_KIND_LABELS,
  BOX_KINDS,
  type Box as BoxModel,
  type BoxKind,
} from '@/features/boxes/models/box.model';

const EMPTY_BOXES: BoxModel[] = [];

export function BoxesPage() {
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(12);
  const [kind, setKind] = useState<BoxKind | undefined>();
  const [archived, setArchived] = useState(false);
  const [celebratingId, setCelebratingId] = useState<string | undefined>();
  const dialogs = useBoxDialogs();
  const { hidden, toggleHidden, mask } = useHiddenValues();
  const { showSuccess, showError } = useSnackbar();
  const archiveMutation = useArchiveBox();
  const { data, isLoading, isError } = useBoxes({ page, perPage, kind, archived });

  const boxes = data?.data ?? EMPTY_BOXES;
  const milestone = useBoxMilestone(boxes);
  const totalCount = data?.pagination.totalCount ?? 0;
  const selected = useMemo(
    () => boxes.find((item) => item.id === dialogs.selected?.id) ?? dialogs.selected,
    [boxes, dialogs.selected],
  );

  const totals = useMemo(() => {
    const balance = boxes.reduce((sum, item) => sum + Number(item.balance), 0);
    const withTarget = boxes.filter((item) => item.target_amount && Number(item.target_amount) > 0);
    const completed = withTarget.filter((item) => (item.progress_percent ?? 0) >= 100).length;
    return { balance, withTarget: withTarget.length, completed };
  }, [boxes]);

  useEffect(() => {
    if (!celebratingId) return;
    const timer = window.setTimeout(() => setCelebratingId(undefined), 800);
    return () => window.clearTimeout(timer);
  }, [celebratingId]);

  const handleArchive = async () => {
    if (!dialogs.selected) return;
    try {
      const restore = dialogs.selected.archived;
      await archiveMutation.mutateAsync({ id: dialogs.selected.id, restore });
      showSuccess(restore ? 'Caixinha restaurada' : 'Caixinha arquivada');
      dialogs.close();
    } catch (err) {
      const mapped = AppErrorResultMapper.fromAxiosError(err as AxiosError<ErrorResponse>);
      showError(mapped.data.message ?? 'Erro ao arquivar caixinha');
    }
  };

  useEffect(() => {
    const onPopState = () => {
      setArchived(false);
      setPage(1);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const leaveArchived = () => {
    if (typeof window !== 'undefined' && window.history.state?.finduBoxesArchived) {
      window.history.back();
      return;
    }
    setArchived(false);
    setPage(1);
  };

  const changeFilter = (next: BoxKind | undefined) => {
    setKind(next);
    setPage(1);
    if (archived) leaveArchived();
  };

  const toggleArchived = () => {
    if (archived) {
      leaveArchived();
      return;
    }
    window.history.pushState({ finduBoxesArchived: true }, '');
    setArchived(true);
    setPage(1);
  };

  return (
    <>
      <PageBand
        breadcrumb="Finanças / Caixinhas"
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
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Typography component="h1" sx={{ fontSize: 'clamp(26px, 3vw, 42px)', lineHeight: 1 }}>
              Caixinhas
            </Typography>
            <Typography sx={{ fontSize: 16, fontStyle: 'italic' }}>
              {boxes.length} {boxes.length === 1 ? 'caixinha' : 'caixinhas'}
              {totals.withTarget > 0 && ` · ${totals.completed}/${totals.withTarget} metas atingidas`}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, alignItems: { sm: 'flex-end' } }}>
            <Typography variant="overline" sx={{ color: '#FFFFFF' }}>
              {archived ? 'Arquivadas nesta página' : 'Guardado nesta página'}
            </Typography>
            <Typography sx={{ fontSize: 'clamp(30px, 3.6vw, 52px)', lineHeight: 1 }}>
              {mask(formatBRL(totals.balance))}
            </Typography>
          </Box>
        </Box>
      </PageBand>

      <Stack spacing={3}>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button variant="contained" startIcon={<AddIcon />} onClick={dialogs.openCreate}>
          Nova caixinha
        </Button>
      </Box>

      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
        <Chip
          label="Todas"
          color={!kind ? 'primary' : 'default'}
          variant={!kind ? 'filled' : 'outlined'}
          onClick={() => changeFilter(undefined)}
        />
        {BOX_KINDS.map((item) => (
          <Chip
            key={item}
            label={BOX_KIND_LABELS[item]}
            color={kind === item ? 'primary' : 'default'}
            variant={kind === item ? 'filled' : 'outlined'}
            onClick={() => changeFilter(item)}
          />
        ))}
        <Chip
          label="Arquivadas"
          color={archived ? 'secondary' : 'default'}
          variant={archived ? 'filled' : 'outlined'}
          onClick={toggleArchived}
        />
      </Stack>

      {isError && <Alert severity="error">Erro ao carregar caixinhas.</Alert>}
      {isLoading ? (
        <ListSkeleton rows={6} height={180} columns={2} />
      ) : boxes.length === 0 ? (
        <EmptyState
          variant="card"
          illustration="piggy"
          title={archived ? 'Nenhuma caixinha arquivada' : 'Comece a guardar'}
          description={
            archived
              ? 'Caixinhas arquivadas aparecem aqui.'
              : 'Crie uma caixinha para a reserva de emergência, uma viagem ou qualquer objetivo.'
          }
          actionLabel={archived ? undefined : 'Criar primeira caixinha'}
          onAction={dialogs.openCreate}
        />
      ) : (
        <Box
          sx={{
            display: 'grid',
            gap: 2,
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))', xl: 'repeat(3, minmax(0, 1fr))' },
          }}
        >
          {boxes.map((item) => (
            <BoxCard
              key={item.id}
              box={item}
              celebrate={celebratingId === item.id}
              onOpen={dialogs.openDetail}
              onMove={dialogs.openMove}
            />
          ))}
        </Box>
      )}

      {totalCount > perPage && (
        <DataPagination
          page={page}
          perPage={perPage}
          totalCount={totalCount}
          onPageChange={setPage}
          onPerPageChange={(next) => {
            setPerPage(next);
            setPage(1);
          }}
          perPageOptions={[12, 24, 48]}
        />
      )}

      <BoxFormDialog
        open={dialogs.mode === 'form'}
        box={selected}
        onClose={dialogs.close}
        onCreated={(created) => setCelebratingId(created.id)}
      />
      <BoxMoveDialog
        open={dialogs.mode === 'move'}
        box={selected}
        onClose={dialogs.close}
        onMoved={(result) => {
          if (result.movement.kind === 'deposit') setCelebratingId(result.box.id);
        }}
      />
      <BoxDetailDialog
        open={dialogs.mode === 'detail' || dialogs.mode === 'archive'}
        box={selected}
        onClose={dialogs.close}
        onEdit={dialogs.openEdit}
        onMove={dialogs.openMove}
        onArchive={dialogs.openArchive}
      />
      <ConfirmDialog
        open={dialogs.mode === 'archive'}
        title={selected?.archived ? 'Restaurar caixinha' : 'Arquivar caixinha'}
        description={
          selected?.archived
            ? `Restaurar "${selected?.name}" para a lista de caixinhas ativas?`
            : `Arquivar "${selected?.name}"? Só é possível arquivar caixinhas com saldo zero.`
        }
        confirmLabel={selected?.archived ? 'Restaurar' : 'Arquivar'}
        confirmColor={selected?.archived ? 'primary' : 'warning'}
        isLoading={archiveMutation.isPending}
        onClose={() => (selected ? dialogs.openDetail(selected) : dialogs.close())}
        onConfirm={handleArchive}
      />
      <BoxMilestoneDialog pending={milestone.pending} onClose={milestone.dismiss} />
      </Stack>
    </>
  );
}
