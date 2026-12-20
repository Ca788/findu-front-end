'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import {
  isImmersiveChatPath,
  mobileTabNavItems,
} from '@/components/layout/app-shell/appNavItems';
import { useAppShell } from '@/components/layout/app-shell/AppShellContext';
import { useDevice } from '@/hooks/useDevice';
import { FinduMark } from '@/components/brand/FinduMark';
import { FONT_LABEL } from '@/theme/tokens';

export function AppBottomNav() {
  const pathname = usePathname() ?? '';
  const { isDesktop } = useDevice();
  const { keyboardOpen } = useAppShell();

  if (isDesktop || keyboardOpen || isImmersiveChatPath(pathname)) return null;

  return (
    <Box
      component="nav"
      aria-label="Navegação principal"
      sx={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 30,
        bgcolor: 'background.paper',
        borderTop: '1px solid',
        borderColor: 'divider',
        display: 'grid',
        gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
        alignItems: 'end',
        px: 0.75,
        pt: 1,
        pb: 'calc(10px + var(--app-safe-bottom))',
      }}
    >
      {mobileTabNavItems.map((item) => {
        const active = item.isActive(pathname);
        const Icon = item.icon;

        return (
          <Box
            key={item.href}
            component={Link}
            href={item.href}
            aria-label={item.label}
            aria-current={active ? 'page' : undefined}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 0.5,
              minHeight: 52,
              textDecoration: 'none',
              WebkitTapHighlightColor: 'transparent',
              color: active || item.featured ? 'text.primary' : 'text.secondary',
            }}
          >
            {item.featured ? (
              <Box
                sx={{
                  width: 54,
                  height: 54,
                  mt: '-24px',
                  flexShrink: 0,
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: 'text.primary',
                  color: 'background.paper',
                }}
              >
                <FinduMark size={34} simple />
              </Box>
            ) : (
              <Icon sx={{ fontSize: 22 }} />
            )}
            <Typography
              component="span"
              sx={{
                fontFamily: FONT_LABEL,
                fontSize: 11,
                fontWeight: active ? 600 : 500,
                lineHeight: 1.2,
                maxWidth: '100%',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {item.label}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
}
