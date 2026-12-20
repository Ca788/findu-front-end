'use client';

import NextLink from 'next/link';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { AppRoutePaths } from '@/constants/AppRoutePaths';
import { AuthScreenShell } from '@/features/auth/components/AuthScreenShell';
import { FONT_LABEL } from '@/theme/tokens';

export function AuthWelcomeScreen() {
  return (
    <AuthScreenShell>
      <Box
        sx={{
          width: '100%',
          maxWidth: 820,
          boxSizing: 'border-box',
          bgcolor: 'secondary.main',
          border: '1px solid rgba(255,255,255,0.7)',
          color: '#FFFFFF',
          px: { xs: 3, md: 8 },
          py: { xs: 5, md: 6.5 },
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 3.75,
          textAlign: 'center',
        }}
      >
        <Typography
          component="p"
          sx={{
            bgcolor: '#FFFFFF',
            color: '#1A1416',
            px: 1.5,
            py: 0.875,
            fontFamily: FONT_LABEL,
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          Finanças pessoais · Assistente
        </Typography>

        <Typography
          component="h1"
          sx={{ fontSize: 'clamp(34px, 4.4vw, 62px)', lineHeight: 1.08 }}
        >
          Suas finanças com clareza e um assistente que realmente ajuda.
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'center' }}>
          <Button
            component={NextLink}
            href={AppRoutePaths.REGISTER}
            sx={{
              height: 54,
              minWidth: 200,
              bgcolor: '#FFFFFF',
              color: '#1A1416',
              border: '1px solid #FFFFFF',
              '&:hover': { bgcolor: '#FFFFFF', opacity: 0.9 },
            }}
          >
            Cadastre-se
          </Button>
          <Button
            component={NextLink}
            href={AppRoutePaths.LOGIN}
            sx={{
              height: 54,
              minWidth: 200,
              color: '#FFFFFF',
              border: '1px solid rgba(255,255,255,0.55)',
              '&:hover': { borderColor: '#FFFFFF' },
            }}
          >
            Entrar
          </Button>
        </Box>
      </Box>
    </AuthScreenShell>
  );
}
