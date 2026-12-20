'use client';

import { useCallback, useState, type FormEvent } from 'react';
import NextLink from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import InputBase from '@mui/material/InputBase';
import Typography from '@mui/material/Typography';
import CloseIcon from '@mui/icons-material/RemoveOutlined';
import OpenInFullIcon from '@mui/icons-material/OpenInFullOutlined';
import SendIcon from '@mui/icons-material/ArrowForwardOutlined';
import { AppRoutePaths } from '@/constants/AppRoutePaths';
import { FinduMark } from '@/components/brand/FinduMark';
import { Ornament } from '@/components/brand/Ornament';
import { useDevice } from '@/hooks/useDevice';
import { isImmersiveChatPath } from '@/components/layout/app-shell/appNavItems';
import { adviceForScreen } from '@/features/assistant/constants/screenSuggestions';
import { stashAssistantHandoff } from '@/features/assistant/constants/assistantHandoff';
import { FONT_BODY, FONT_LABEL } from '@/theme/tokens';

const PANEL_WIDTH = 380;
const PANEL_HEIGHT = 560;

export function FloatingAssistant() {
  const pathname = usePathname() ?? '';
  const router = useRouter();
  const { isDesktop } = useDevice();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');

  const advice = adviceForScreen(pathname);

  const handoff = useCallback(
    (message: string) => {
      stashAssistantHandoff(message);
      setDraft('');
      setOpen(false);
      router.push(AppRoutePaths.CHAT);
    },
    [router],
  );

  const handleSubmit = useCallback(
    (event: FormEvent) => {
      event.preventDefault();
      const message = draft.trim();
      if (message) handoff(message);
    },
    [draft, handoff],
  );

  // No celular o assistente já é uma aba; dentro do chat ele seria redundante.
  if (!isDesktop || pathname.startsWith(AppRoutePaths.CHAT) || isImmersiveChatPath(pathname)) {
    return null;
  }

  if (!open) {
    return (
      <Box
        sx={{
          position: 'fixed',
          right: 24,
          bottom: 24,
          zIndex: 1250,
          display: 'flex',
          alignItems: 'center',
          gap: 1.25,
        }}
      >
        <Typography
          component="span"
          sx={{
            bgcolor: 'background.paper',
            border: '1px solid',
            borderColor: 'divider',
            px: 1.5,
            py: 1,
            fontFamily: FONT_LABEL,
            fontSize: 13,
            boxShadow: '0 6px 20px rgba(0,0,0,0.12)',
          }}
        >
          {advice.suggestions.length} sugest{advice.suggestions.length === 1 ? 'ão' : 'ões'} para esta tela
        </Typography>
        <IconButton
          onClick={() => setOpen(true)}
          aria-label={`Abrir assistente, ${advice.suggestions.length} sugestões`}
          sx={{
            position: 'relative',
            width: 62,
            height: 62,
            bgcolor: 'text.primary',
            color: 'background.paper',
            boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
            '&:hover': { bgcolor: 'text.primary', opacity: 0.9 },
          }}
        >
          <FinduMark size={38} simple />
          <Box
            aria-hidden
            sx={{
              position: 'absolute',
              top: -7,
              right: -7,
              width: 22,
              height: 22,
              bgcolor: 'background.paper',
              color: 'text.primary',
              border: '1px solid',
              borderColor: 'text.primary',
              display: 'grid',
              placeItems: 'center',
              fontFamily: FONT_LABEL,
              fontSize: 11,
              fontWeight: 700,
            }}
          >
            {advice.suggestions.length}
          </Box>
        </IconButton>
      </Box>
    );
  }

  return (
    <Box
      role="dialog"
      aria-label="Assistente Findu"
      sx={{
        position: 'fixed',
        right: 24,
        bottom: 24,
        zIndex: 1250,
        width: PANEL_WIDTH,
        maxWidth: 'calc(100vw - 32px)',
        height: PANEL_HEIGHT,
        maxHeight: 'calc(100vh - 48px)',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'text.primary',
        boxShadow: '0 18px 50px rgba(0,0,0,0.25)',
      }}
    >
      <Box
        component="header"
        sx={{
          position: 'relative',
          overflow: 'hidden',
          bgcolor: 'secondary.main',
          color: '#FFFFFF',
          px: 1.5,
          py: 1.5,
          display: 'flex',
          alignItems: 'center',
          gap: 1.25,
        }}
      >
        <Ornament width={700} sx={{ backgroundPosition: 'center -160px' }} />
        <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 1.25, width: '100%' }}>
          <FinduMark size={30} />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography className="findu-title" component="p" sx={{ fontSize: 16 }}>
              Findu
            </Typography>
            <Typography component="p" sx={{ fontFamily: FONT_LABEL, fontSize: 12 }}>
              Assistente financeiro
            </Typography>
          </Box>
          <IconButton
            component={NextLink}
            href={AppRoutePaths.CHAT}
            aria-label="Abrir em tela cheia"
            sx={{ width: 40, height: 40, color: 'inherit', border: '1px solid rgba(255,255,255,0.55)' }}
          >
            <OpenInFullIcon sx={{ fontSize: 16 }} />
          </IconButton>
          <IconButton
            onClick={() => setOpen(false)}
            aria-label="Minimizar assistente"
            sx={{ width: 40, height: 40, color: 'inherit', border: '1px solid rgba(255,255,255,0.55)' }}
          >
            <CloseIcon sx={{ fontSize: 16 }} />
          </IconButton>
        </Box>
      </Box>

      <Box
        className="findu-scroll-smooth"
        sx={{ flex: 1, overflowY: 'auto', p: 2, display: 'flex', flexDirection: 'column', gap: 1.5 }}
      >
        <Typography variant="overline" sx={{ color: 'text.secondary' }}>
          Sobre esta tela
        </Typography>
        <Box sx={{ display: 'flex', gap: 1.25, alignItems: 'flex-start' }}>
          <Box sx={{ mt: '2px', display: 'flex', color: 'text.primary' }}>
            <FinduMark size={22} />
          </Box>
          <Typography sx={{ fontSize: 17, lineHeight: 1.4 }}>{advice.headline}</Typography>
        </Box>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, pl: '32px' }}>
          {advice.suggestions.map((suggestion) => (
            <Box
              key={suggestion.label}
              component="button"
              type="button"
              onClick={() => handoff(suggestion.message)}
              sx={{
                display: 'flex',
                alignItems: 'center',
                minHeight: 40,
                px: 1.5,
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: 'background.paper',
                color: 'text.primary',
                cursor: 'pointer',
                fontFamily: FONT_LABEL,
                fontSize: 13,
                fontWeight: 500,
                textAlign: 'left',
                '&:hover': { borderColor: 'text.primary' },
              }}
            >
              {suggestion.label}
            </Box>
          ))}
        </Box>
      </Box>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          borderTop: '1px solid',
          borderColor: 'divider',
          display: 'flex',
          alignItems: 'stretch',
          minHeight: 54,
        }}
      >
        <InputBase
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Pergunte ao Findu…"
          inputProps={{ 'aria-label': 'Pergunte ao Findu' }}
          sx={{ flex: 1, minWidth: 0, px: 2, fontFamily: FONT_BODY, fontSize: 16 }}
        />
        <IconButton
          type="submit"
          aria-label="Enviar"
          disabled={draft.trim().length === 0}
          sx={{
            width: 54,
            borderRadius: 0,
            bgcolor: 'text.primary',
            color: 'background.paper',
            '&:hover': { bgcolor: 'text.primary', opacity: 0.9 },
            '&.Mui-disabled': { bgcolor: 'action.selected', color: 'text.secondary' },
          }}
        >
          <SendIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </Box>
    </Box>
  );
}
