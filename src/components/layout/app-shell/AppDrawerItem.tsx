'use client';

import NextLink from 'next/link';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import {
  navItemNumber,
  type AppNavItem,
} from '@/components/layout/app-shell/appNavItems';
import { FONT_LABEL } from '@/theme/tokens';

interface AppDrawerItemProps {
  item: AppNavItem;
  active: boolean;
  collapsed: boolean;
  onSelect?: () => void;
}

/** Linha da tracklist: o número em Inter, o nome em Tinos. */
export function AppDrawerItem({ item, active, collapsed, onSelect }: AppDrawerItemProps) {
  const Icon = item.icon;

  return (
    <ListItem disablePadding>
      <Tooltip
        title={item.label}
        placement="right"
        disableHoverListener={!collapsed}
        disableFocusListener={!collapsed}
        disableTouchListener={!collapsed}
      >
        <ListItemButton
          component={NextLink}
          href={item.href}
          selected={active}
          onClick={onSelect}
          aria-label={item.label}
          aria-current={active ? 'page' : undefined}
          sx={{
            minHeight: 40,
            py: 1.125,
            px: 1.5,
            gap: 1.5,
            alignItems: 'baseline',
            justifyContent: collapsed ? 'center' : 'flex-start',
            bgcolor: active ? 'text.primary' : 'transparent',
            color: active ? 'background.paper' : 'text.primary',
            '&.Mui-selected': {
              bgcolor: 'text.primary',
              color: 'background.paper',
              '&:hover': { bgcolor: 'text.primary' },
            },
            '&:hover': { bgcolor: active ? 'text.primary' : 'action.hover' },
          }}
        >
          {collapsed ? (
            <ListItemIcon sx={{ minWidth: 0, color: 'inherit', justifyContent: 'center' }}>
              <Icon fontSize="small" />
            </ListItemIcon>
          ) : (
            <>
              <Typography
                component="span"
                aria-hidden
                sx={{
                  fontFamily: FONT_LABEL,
                  fontSize: 11,
                  fontWeight: 500,
                  width: 18,
                  flexShrink: 0,
                  opacity: 0.7,
                }}
              >
                {navItemNumber(item)}
              </Typography>
              <Typography component="span" sx={{ fontSize: 17, lineHeight: 1.2 }}>
                {item.label}
              </Typography>
            </>
          )}
        </ListItemButton>
      </Tooltip>
    </ListItem>
  );
}
