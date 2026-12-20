'use client';

import Box from '@mui/material/Box';
import type { SxProps, Theme } from '@mui/material/styles';
import { ORNAMENT_ON_BAND, ORNAMENT_ON_SURFACE } from '@/theme/tokens';

interface OrnamentProps {
  /** `band` = traço claro sobre a faixa escura; `surface` = traço escuro. */
  tone?: 'band' | 'surface';
  /** Largura do guilhochê em px; ele fica centralizado e não recorta o conteúdo. */
  width?: number;
  opacity?: number;
  sx?: SxProps<Theme>;
}

/** Guilhochê decorativo das cédulas, usado atrás da faixa do topo. */
export function Ornament({ tone = 'band', width = 1500, opacity = 1, sx }: OrnamentProps) {
  return (
    <Box
      aria-hidden
      sx={[
        {
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity,
          backgroundImage: `url(${tone === 'band' ? ORNAMENT_ON_BAND : ORNAMENT_ON_SURFACE})`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          backgroundSize: `${width}px auto`,
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    />
  );
}
