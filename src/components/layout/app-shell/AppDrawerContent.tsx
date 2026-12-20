'use client';

import { usePathname } from 'next/navigation';
import NextLink from 'next/link';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/AddOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForwardOutlined';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightIcon from '@mui/icons-material/ChevronRightRounded';
import { AppRoutePaths } from '@/constants/AppRoutePaths';
import { useAppShell } from '@/components/layout/app-shell/AppShellContext';
import { AppDrawerBrand } from '@/components/layout/app-shell/AppDrawerBrand';
import { AppDrawerItem } from '@/components/layout/app-shell/AppDrawerItem';
import {
  appNavItems,
  findActiveNavItem,
  type AppNavItem,
} from '@/components/layout/app-shell/appNavItems';
import { FONT_LABEL } from '@/theme/tokens';

interface AppDrawerContentProps {
  collapsed: boolean;
  onNavigate?: () => void;
  onClose?: () => void;
}

const SECTIONS: { title: string; section: NonNullable<AppNavItem['section']> }[] = [
  { title: 'Assistente', section: 'primary' },
  { title: 'Finanças', section: 'secondary' },
];

function SectionTitle({ children }: { children: string }) {
  return (
    <Typography
      component="p"
      sx={{
        fontFamily: FONT_LABEL,
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: 'text.secondary',
        px: 1.5,
        pt: 2.25,
        pb: 0.75,
      }}
    >
      {children}
    </Typography>
  );
}

export function AppDrawerContent({ collapsed, onNavigate, onClose }: AppDrawerContentProps) {
  const pathname = usePathname() ?? '';
  const { isDesktop, toggleCollapsed } = useAppShell();
  const active = findActiveNavItem(pathname);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', px: collapsed ? 0.5 : 1.75, py: 1 }}>
      <AppDrawerBrand collapsed={collapsed} onClose={onClose} />

      {collapsed ? (
        <Tooltip title="Nova conversa" placement="right">
          <IconButton
            component={NextLink}
            href={AppRoutePaths.CHAT}
            onClick={onNavigate}
            aria-label="Nova conversa"
            sx={{
              width: 46,
              height: 46,
              mx: 'auto',
              mt: 1,
              bgcolor: 'text.primary',
              color: 'background.paper',
              '&:hover': { bgcolor: 'text.primary', opacity: 0.88 },
            }}
          >
            <AddIcon />
          </IconButton>
        </Tooltip>
      ) : (
        <Button
          component={NextLink}
          href={AppRoutePaths.CHAT}
          onClick={onNavigate}
          variant="contained"
          endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
          sx={{ mt: 1, width: '100%', height: 46, justifyContent: 'space-between' }}
        >
          Nova conversa
        </Button>
      )}

      <Box
        component="nav"
        aria-label="Seções"
        className="findu-scroll-smooth"
        sx={{ flex: 1, overflowY: 'auto', pb: 1.5 }}
      >
        {SECTIONS.map(({ title, section }) => {
          const items = appNavItems.filter(
            (item) => (item.section ?? 'secondary') === section,
          );
          if (items.length === 0) return null;

          return (
            <Box key={section}>
              {collapsed ? (
                <Divider sx={{ my: 1.25, mx: 'auto', width: 28 }} />
              ) : (
                <SectionTitle>{title}</SectionTitle>
              )}
              <List disablePadding>
                {items.map((item) => (
                  <AppDrawerItem
                    key={item.href}
                    item={item}
                    collapsed={collapsed}
                    active={active?.href === item.href}
                    onSelect={onNavigate}
                  />
                ))}
              </List>
            </Box>
          );
        })}
      </Box>

      {isDesktop && (
        <Box
          sx={{
            borderTop: '1px solid',
            borderColor: 'divider',
            pt: 1,
            display: 'flex',
            justifyContent: collapsed ? 'center' : 'flex-end',
          }}
        >
          <Tooltip title={collapsed ? 'Expandir menu' : 'Recolher menu'} placement="right">
            <IconButton
              onClick={toggleCollapsed}
              aria-label={collapsed ? 'Expandir menu' : 'Recolher menu'}
              size="small"
            >
              {collapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
            </IconButton>
          </Tooltip>
        </Box>
      )}
    </Box>
  );
}
