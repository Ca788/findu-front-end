'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { FinduMark } from '@/components/brand/FinduMark';
import { useCurrentUser } from '@/features/auth/hooks/useCurrentUser';

export function ChatGreeting() {
  const { user } = useCurrentUser();
  const firstName = (user?.name ?? '').trim().split(/\s+/)[0] || '';

  return (
    <Box
      className="findu-anim-fade-in"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 1.5,
        textAlign: 'center',
        px: 2,
        width: '100%',
        maxWidth: 520,
      }}
    >
      <FinduMark size={46} />

      <Typography variant="overline" sx={{ color: 'text.secondary' }}>
        {firstName ? `Assistente Findu · ${firstName}` : 'Assistente Findu'}
      </Typography>

      <Typography
        component="h2"
        sx={{
          m: 0,
          fontSize: { xs: 30, sm: 38 },
          lineHeight: 1.1,
          color: 'text.primary',
        }}
      >
        Como posso ajudar?
      </Typography>

      <Box sx={{ width: 56, borderTop: '1px solid', borderColor: 'divider' }} />

      <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 340 }}>
        Escolha uma sugestão abaixo ou escreva a sua pergunta.
      </Typography>
    </Box>
  );
}
