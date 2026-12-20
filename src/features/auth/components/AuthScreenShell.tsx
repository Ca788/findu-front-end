'use client';

import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import LightModeIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeIcon from '@mui/icons-material/DarkModeOutlined';
import { FinduMark } from '@/components/brand/FinduMark';
import { ORNAMENT_ON_BAND } from '@/theme/tokens';
import { FONT_LABEL, FONT_TITLE } from '@/theme/tokens';
import { useThemeMode } from '@/providers/MuiProvider';

interface AuthScreenShellProps {
  children: ReactNode;
}

const OUTLINE_BUTTON = {
  width: 44,
  height: 44,
  flex: 'none',
  color: '#FFFFFF',
  border: '1px solid rgba(255,255,255,0.55)',
  '&:hover': { borderColor: '#FFFFFF' },
} as const;

export function AuthScreenShell({ children }: AuthScreenShellProps) {
  const { mode, toggleMode } = useThemeMode();
  const isDark = mode === 'dark';

  return (
    <Box
      sx={{
        minHeight: '100dvh',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'secondary.main',
        backgroundImage: `url(${ORNAMENT_ON_BAND})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        color: 'text.primary',
        px: { xs: 2, md: 3 },
        pt: 'calc(20px + var(--app-safe-top))',
        pb: 'calc(24px + var(--app-safe-bottom))',
      }}
    >
      <Box component="header" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
        <Box sx={{ width: 44, height: 44 }} />

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: { xs: 1.25, md: 1.75 },
            bgcolor: 'secondary.main',
            color: '#FFFFFF',
            px: 1.5,
            py: 0.75,
          }}
        >
          <FinduMark size={44} title="Findu" />
          <Typography
            component="span"
            sx={{
              fontFamily: FONT_TITLE,
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              fontSize: 'clamp(30px, 4vw, 52px)',
              lineHeight: 1.1,
            }}
          >
            Findu
          </Typography>
        </Box>

        <IconButton
          onClick={toggleMode}
          aria-label={isDark ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
          sx={OUTLINE_BUTTON}
        >
          {isDark ? <LightModeIcon sx={{ fontSize: 18 }} /> : <DarkModeIcon sx={{ fontSize: 18 }} />}
        </IconButton>
      </Box>

      <Box
        component="main"
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          py: { xs: 3, md: 5 },
        }}
      >
        {children}
      </Box>

      <Box
        component="footer"
        sx={{ display: 'flex', justifyContent: 'center' }}
      >
        <Box
          sx={{
            display: { xs: 'none', sm: 'flex' },
            alignItems: 'center',
            gap: 1.5,
            px: 1.75,
            minHeight: 44,
            maxWidth: '100%',
            bgcolor: 'background.paper',
            border: '1px solid',
            borderColor: 'divider',
            color: 'text.primary',
          }}
        >
          <FinduMark size={20} />
          <Typography component="span" sx={{ fontFamily: FONT_LABEL, fontSize: 12, fontWeight: 600 }}>
            Assistente Findu
          </Typography>
          <Typography component="span" sx={{ fontStyle: 'italic', fontSize: 15, color: 'text.secondary' }}>
            “Quanto gastei com mercado este mês?”
          </Typography>
        </Box>
      </Box>

    </Box>
  );
}
