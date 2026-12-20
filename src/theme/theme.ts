'use client';

import { createTheme, Theme } from '@mui/material/styles';
import {
  FONT_BODY,
  FONT_LABEL,
  FONT_TITLE,
  ThemeMode,
  tokensFor,
} from '@/theme/tokens';

export type { ThemeMode };

const SMALL_LABEL = {
  fontFamily: FONT_LABEL,
  fontWeight: 600,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
} as const;

export function getTheme(mode: ThemeMode): Theme {
  const t = tokensFor(mode);

  return createTheme({
    cssVariables: true,
    palette: {
      mode,
      primary: {
        main: t.ink,
        dark: t.ink,
        light: t.muted,
        contrastText: t.onInk,
      },
      secondary: { main: t.band, contrastText: '#FFFFFF' },
      background: { default: t.page, paper: t.panel },
      text: { primary: t.ink, secondary: t.muted, disabled: t.muted },
      divider: t.line,
      error: { main: t.negative },
      warning: { main: t.negative },
      info: { main: t.muted },
      success: { main: t.positive },
      action: {
        hover: mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(26,20,22,0.04)',
        selected: mode === 'dark' ? 'rgba(255,255,255,0.09)' : 'rgba(26,20,22,0.07)',
      },
    },
    shape: { borderRadius: 0 },
    typography: {
      fontFamily: FONT_BODY,
      h1: { fontFamily: FONT_BODY, fontWeight: 400, lineHeight: 1.05, letterSpacing: 0 },
      h2: { fontFamily: FONT_BODY, fontWeight: 400, lineHeight: 1.1, letterSpacing: 0 },
      h3: { fontFamily: FONT_BODY, fontWeight: 400, lineHeight: 1.15 },
      h4: { fontFamily: FONT_BODY, fontWeight: 400, lineHeight: 1.2 },
      h5: { fontFamily: FONT_BODY, fontWeight: 400, lineHeight: 1.25 },
      h6: { fontFamily: FONT_BODY, fontWeight: 700, lineHeight: 1.3 },
      subtitle1: { fontFamily: FONT_BODY },
      subtitle2: { ...SMALL_LABEL, fontSize: 11 },
      body1: { fontFamily: FONT_BODY, fontSize: 16, lineHeight: 1.5 },
      body2: { fontFamily: FONT_BODY, fontSize: 14, lineHeight: 1.5 },
      overline: { ...SMALL_LABEL, fontSize: 11, lineHeight: 1.4 },
      caption: { fontFamily: FONT_LABEL, fontSize: 12 },
      button: {
        fontFamily: FONT_LABEL,
        fontWeight: 600,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        fontSize: 12,
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          ':root': { colorScheme: mode },
          body: {
            backgroundColor: t.page,
            color: t.ink,
            fontVariantNumeric: 'tabular-nums',
          },
          '.findu-title': {
            fontFamily: FONT_TITLE,
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true, disableRipple: false },
        styleOverrides: {
          root: { borderRadius: 0, paddingInline: 20, minHeight: 44 },
          contained: {
            backgroundColor: t.ink,
            color: t.onInk,
            '&:hover': { backgroundColor: t.ink, opacity: 0.88 },
          },
          outlined: {
            borderColor: t.line,
            color: t.ink,
            '&:hover': { borderColor: t.ink, backgroundColor: 'transparent' },
          },
          text: { color: t.ink },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: { borderRadius: 0 },
        },
      },
      MuiPaper: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backgroundColor: t.panel,
            border: `1px solid ${t.line}`,
            borderRadius: 0,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: { backgroundColor: t.panel, border: `1px solid ${t.line}`, borderRadius: 0 },
        },
      },
      MuiAppBar: {
        defaultProps: { elevation: 0, color: 'transparent' },
        styleOverrides: {
          root: { backgroundColor: t.page, borderBottom: `1px solid ${t.line}` },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundColor: t.page,
            backgroundImage: 'none',
            borderColor: t.line,
            borderRadius: 0,
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: { backgroundColor: t.panel, backgroundImage: 'none', border: `1px solid ${t.line}` },
        },
      },
      MuiPopover: {
        styleOverrides: { paper: { backgroundColor: t.panel, backgroundImage: 'none' } },
      },
      MuiMenu: {
        styleOverrides: { paper: { backgroundColor: t.panel, backgroundImage: 'none' } },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backgroundColor: t.ink,
            color: t.onInk,
            border: 'none',
            borderRadius: 0,
            fontFamily: FONT_LABEL,
            fontSize: 12,
          },
        },
      },
      MuiTextField: { defaultProps: { variant: 'outlined', size: 'medium' } },
      MuiInputLabel: {
        styleOverrides: { root: { fontFamily: FONT_LABEL, fontSize: 14 } },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 0,
            fontFamily: FONT_BODY,
            backgroundColor: 'transparent',
            '& .MuiOutlinedInput-notchedOutline': { borderColor: t.line },
            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: t.ink },
            // Sem borderWidth aqui: a largura é de quem desenha o campo,
            // senão o foco redesenha as quatro bordas do campo editorial.
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: t.ink },
          },
        },
      },
      MuiDivider: { styleOverrides: { root: { borderColor: t.line } } },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 0,
            backgroundColor: 'transparent',
            border: `1px solid ${t.line}`,
            fontFamily: FONT_LABEL,
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          },
          filled: { backgroundColor: t.ink, color: t.onInk, border: '1px solid transparent' },
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: { borderRadius: 0, height: 6, backgroundColor: t.track },
          bar: { borderRadius: 0, backgroundColor: t.ink },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: { borderBottomColor: t.line, fontFamily: FONT_BODY },
          head: { ...SMALL_LABEL, fontSize: 11, color: t.muted, backgroundColor: 'transparent' },
        },
      },
      MuiTableRow: {
        styleOverrides: {
          root: { '&:last-child td': { borderBottom: 0 } },
        },
      },
      MuiSkeleton: {
        styleOverrides: { root: { borderRadius: 0, backgroundColor: t.track } },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            borderRadius: 0,
            '&.Mui-selected': {
              backgroundColor: 'transparent',
              '&:hover': { backgroundColor: 'transparent' },
            },
          },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            ...SMALL_LABEL,
            fontSize: 11,
            minHeight: 44,
          },
        },
      },
      MuiAvatar: { styleOverrides: { root: { borderRadius: 0 } } },
      MuiToggleButton: {
        styleOverrides: {
          root: { ...SMALL_LABEL, fontSize: 11, borderRadius: 0, borderColor: t.line },
        },
      },
    },
  });
}

export default getTheme('dark');
