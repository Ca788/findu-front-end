import { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

interface AuthCardProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthCard({ eyebrow, title, description, children, footer }: AuthCardProps) {
  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 460,
        boxSizing: 'border-box',
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        px: { xs: 3, md: 5 },
        py: { xs: 4, md: 5 },
        display: 'flex',
        flexDirection: 'column',
        gap: 3.25,
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        {eyebrow ? (
          <Typography variant="overline" sx={{ color: 'text.secondary' }}>
            {eyebrow}
          </Typography>
        ) : null}
        <Typography component="h1" sx={{ fontSize: { xs: 30, md: 38 }, lineHeight: 1.05 }}>
          {title}
        </Typography>
        {description ? (
          <Typography sx={{ fontSize: 17, lineHeight: 1.45, color: 'text.secondary' }}>
            {description}
          </Typography>
        ) : null}
      </Box>
      {children}
      {footer}
    </Box>
  );
}
