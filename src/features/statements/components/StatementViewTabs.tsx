'use client';

import Box from '@mui/material/Box';
import {
  STATEMENT_VIEWS,
  type StatementView,
} from '@/features/statements/models/entryView.model';
import { FONT_LABEL } from '@/theme/tokens';

interface StatementViewTabsProps {
  value: StatementView;
  onChange: (next: StatementView) => void;
}

/** Recortes do extrato, em fio contínuo: Todos · Entradas · Saídas · A pagar. */
export function StatementViewTabs({ value, onChange }: StatementViewTabsProps) {
  return (
    <Box
      role="tablist"
      aria-label="Filtrar lançamentos"
      sx={{ display: 'flex', flexWrap: 'wrap', gap: 0, border: '1px solid', borderColor: 'divider' }}
    >
      {STATEMENT_VIEWS.map((view, index) => {
        const selected = view.value === value;
        return (
          <Box
            key={view.value}
            component="button"
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(view.value)}
            sx={{
              flex: 1,
              minWidth: 96,
              minHeight: 44,
              px: 1.5,
              cursor: 'pointer',
              border: 0,
              borderLeft: index === 0 ? 0 : '1px solid',
              borderColor: 'divider',
              bgcolor: selected ? 'text.primary' : 'background.paper',
              color: selected ? 'background.paper' : 'text.primary',
              fontFamily: FONT_LABEL,
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            {view.label}
          </Box>
        );
      })}
    </Box>
  );
}
