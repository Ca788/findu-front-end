import { ReactNode } from 'react';
import { AuthScreenShell } from '@/features/auth/components/AuthScreenShell';
import { AuthCard } from '@/features/auth/components/AuthCard';

interface AuthFormShellProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthFormShell({
  eyebrow,
  title,
  description,
  children,
  footer,
}: AuthFormShellProps) {
  return (
    <AuthScreenShell>
      <AuthCard eyebrow={eyebrow} title={title} description={description} footer={footer}>
        {children}
      </AuthCard>
    </AuthScreenShell>
  );
}
