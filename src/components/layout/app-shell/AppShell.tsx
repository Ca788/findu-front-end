'use client';

import { ReactNode, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Box from '@mui/material/Box';
import {
  AppShellProvider,
  useAppShell,
} from '@/components/layout/app-shell/AppShellContext';
import { AppDrawer } from '@/components/layout/app-shell/AppDrawer';
import { AppHeader } from '@/components/layout/app-shell/AppHeader';
import { AppBottomNav } from '@/components/layout/app-shell/AppBottomNav';
import { GlobalProgress } from '@/components/layout/app-shell/GlobalProgress';
import { isImmersiveChatPath } from '@/components/layout/app-shell/appNavItems';
import { AppRoutePaths } from '@/constants/AppRoutePaths';
import { RecentConversationsDrawer } from '@/features/chat/components/conversations/RecentConversationsDrawer';
import { useChatInboxChannel } from '@/features/chat/hooks/useChatInboxChannel';
import { FloatingAssistant } from '@/features/assistant/components/FloatingAssistant';

interface AppShellProps {
  children: ReactNode;
}

function AppShellLayout({ children }: AppShellProps) {
  useChatInboxChannel();
  const pathname = usePathname() ?? '';
  const { isDesktop, recentOpen, closeRecent, keyboardOpen, keyboardInset } =
    useAppShell();
  const chatPath = isImmersiveChatPath(pathname);
  const immersiveChat = !isDesktop && chatPath;
  const screenKey = chatPath ? AppRoutePaths.CHAT : pathname;

  useEffect(() => {
    document.documentElement.dataset.keyboard = keyboardOpen ? 'open' : 'closed';
  }, [keyboardOpen]);

  useEffect(() => {
    document.documentElement.dataset.immersive = immersiveChat ? 'true' : 'false';
    return () => {
      delete document.documentElement.dataset.immersive;
    };
  }, [immersiveChat]);

  return (
    <Box
      sx={{
        height: keyboardOpen ? `calc(100dvh - ${keyboardInset}px)` : '100dvh',
        bgcolor: 'background.default',
        display: 'flex',
        overflow: 'hidden',
      }}
    >
      <AppDrawer />
      <RecentConversationsDrawer open={recentOpen} onClose={closeRecent} />
      <Box
        component="div"
        sx={{
          position: 'relative',
          flex: 1,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <GlobalProgress />
        <AppHeader />
        <Box
          component="main"
          sx={{
            flex: 1,
            minHeight: 0,
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          <Box
            key={screenKey}
            className="findu-anim-tab-enter"
            sx={{
              flex: 1,
              minHeight: 0,
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {children}
          </Box>
        </Box>
        <AppBottomNav />
      </Box>
      <FloatingAssistant />
    </Box>
  );
}

export function AppShell({ children }: AppShellProps) {
  return (
    <AppShellProvider>
      <AppShellLayout>{children}</AppShellLayout>
    </AppShellProvider>
  );
}
