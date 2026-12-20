'use client';

import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Ornament } from '@/components/brand/Ornament';

interface PageBandProps {
  /** Trilha de navegação, em caixa alta — "Finanças / Dashboard". */
  breadcrumb?: string;
  actions?: ReactNode;
  children: ReactNode;
}

/**
 * Faixa do topo da tela: cor chapada, guilhochê suave e texto branco.
 * Sangra até as bordas da área de conteúdo, compensando o padding do
 * `PageContent`.
 */
export function PageBand({ breadcrumb, actions, children }: PageBandProps) {
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        bgcolor: 'secondary.main',
        color: '#FFFFFF',
        mx: { xs: -2, sm: -2.5, md: -4 },
        mt: { xs: -2, sm: -2.5, md: -4 },
        mb: { xs: 2, md: 3 },
        px: { xs: 2, sm: 2.5, md: 5 },
        pt: { xs: 2, md: 2.5 },
        pb: { xs: 3, md: 3.75 },
      }}
    >
      <Ornament width={1500} sx={{ backgroundPosition: 'center -300px' }} />

      <Box sx={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 3.25 }}>
        {(breadcrumb || actions) && (
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1.5 }}>
            <Typography variant="overline" sx={{ color: '#FFFFFF' }}>
              {breadcrumb}
            </Typography>
            {actions && <Box sx={{ display: 'flex', gap: 1 }}>{actions}</Box>}
          </Box>
        )}
        {children}
      </Box>
    </Box>
  );
}

/** Botão de contorno fino usado sobre a faixa. */
export const bandButtonSx = {
  width: 44,
  height: 44,
  flex: 'none',
  color: '#FFFFFF',
  border: '1px solid rgba(255,255,255,0.55)',
  '&:hover': { borderColor: '#FFFFFF', bgcolor: 'transparent' },
} as const;
