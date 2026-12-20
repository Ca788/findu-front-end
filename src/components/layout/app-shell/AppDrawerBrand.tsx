'use client';

import Link from 'next/link';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { AppRoutePaths } from '@/constants/AppRoutePaths';
import { FinduMark } from '@/components/brand/FinduMark';
import { FinduWordmark } from '@/components/brand/FinduWordmark';

interface AppDrawerBrandProps {
  collapsed: boolean;
  onClose?: () => void;
}

export function AppDrawerBrand({ collapsed, onClose }: AppDrawerBrandProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        px: collapsed ? 0 : 1.5,
        justifyContent: collapsed ? 'center' : 'flex-start',
        height: 'var(--app-header-height)',
        flexShrink: 0,
      }}
    >
      <Box
        component={Link}
        href={AppRoutePaths.DASHBOARD}
        aria-label="Findu"
        sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'text.primary' }}
      >
        {collapsed ? <FinduMark size={30} /> : <FinduWordmark fontSize={22} markSize={30} />}
      </Box>
      {onClose && (
        <Tooltip title="Fechar menu">
          <IconButton onClick={onClose} aria-label="Fechar menu" size="small" sx={{ ml: 'auto' }}>
            <CloseRoundedIcon />
          </IconButton>
        </Tooltip>
      )}
    </Box>
  );
}
