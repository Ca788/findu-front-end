import { ReactNode } from 'react';
import { MuiProvider } from '@/providers/MuiProvider';
import { ReduxProvider } from '@/providers/ReduxProvider';
import { QueryProvider } from '@/providers/QueryProvider';
import { SnackbarProvider } from '@/providers/SnackbarProvider';
import { NativeAppEffects } from '@/providers/NativeAppEffects';
import { AuthBootstrap } from '@/features/auth/components/AuthBootstrap';
import { HiddenValuesProvider } from '@/features/preferences/HiddenValuesProvider';

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ReduxProvider>
      <QueryProvider>
        <MuiProvider>
          <SnackbarProvider>
            <HiddenValuesProvider>
              <NativeAppEffects />
              <AuthBootstrap />
              {children}
            </HiddenValuesProvider>
          </SnackbarProvider>
        </MuiProvider>
      </QueryProvider>
    </ReduxProvider>
  );
}
