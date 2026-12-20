import Box from '@mui/material/Box';
import { FinduMark } from '@/components/brand/FinduMark';
import { FONT_TITLE } from '@/theme/tokens';

interface FinduWordmarkProps {
  /** Tamanho da palavra FINDU em px; o símbolo acompanha. */
  fontSize?: number;
  markSize?: number;
  showMark?: boolean;
  component?: 'div' | 'span' | 'h1';
}

export function FinduWordmark({
  fontSize = 24,
  markSize,
  showMark = true,
  component = 'span',
}: FinduWordmarkProps) {
  return (
    <Box
      component={component}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: `${Math.round(fontSize * 0.42)}px`,
        color: 'inherit',
        m: 0,
      }}
    >
      {showMark ? <FinduMark size={markSize ?? Math.round(fontSize * 1.35)} /> : null}
      <Box
        component="span"
        sx={{
          fontFamily: FONT_TITLE,
          fontWeight: 600,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          fontSize,
          lineHeight: 1.1,
        }}
      >
        Findu
      </Box>
    </Box>
  );
}
