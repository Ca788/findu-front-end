import type { SxProps, Theme } from '@mui/material/styles';
import { FONT_BODY, FONT_LABEL } from '@/theme/tokens';

/** Campo editorial: só o fio de baixo, texto em Tinos, rótulo em Inter. */
export const editorialFieldSx: SxProps<Theme> = {
  '& .MuiInputLabel-root': {
    position: 'static',
    transform: 'none',
    fontFamily: FONT_LABEL,
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: 'text.secondary',
    mb: 0.75,
    '&.Mui-focused': { color: 'text.secondary' },
    '&.Mui-error': { color: 'error.main' },
  },
  '& .MuiOutlinedInput-root': {
    fontFamily: FONT_BODY,
    fontSize: 20,
    px: 0,
    '& .MuiOutlinedInput-notchedOutline': {
      border: 0,
      borderBottom: '1px solid',
      borderColor: 'text.primary',
      borderRadius: 0,
    },
    '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'text.primary' },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: 'text.primary',
      borderWidth: '0 0 2px',
    },
    '&.Mui-error .MuiOutlinedInput-notchedOutline': { borderColor: 'error.main' },
    '&.Mui-disabled .MuiOutlinedInput-notchedOutline': { borderColor: 'divider' },
    '& input': {
      padding: '8px 0 10px',
      // O autofill do Chrome pinta fundo e texto próprios: devolve os do tema.
      '&:-webkit-autofill': {
        WebkitTextFillColor: 'var(--mui-palette-text-primary)',
        WebkitBoxShadow: '0 0 0 1000px var(--mui-palette-background-paper) inset',
        caretColor: 'var(--mui-palette-text-primary)',
      },
    },
  },
  '& .MuiInputAdornment-root': { marginLeft: 0 },
  '& .MuiFormHelperText-root': { fontFamily: FONT_LABEL, mx: 0 },
};
