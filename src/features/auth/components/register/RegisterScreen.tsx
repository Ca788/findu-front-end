import { AuthFormShell } from '@/features/auth/components/AuthFormShell';
import { RegisterForm } from '@/features/auth/components/register/RegisterForm';

export function RegisterScreen() {
  return (
    <AuthFormShell
      eyebrow="Criar conta"
      title="Comece pelo básico"
      description="Leva menos de um minuto. Depois o assistente cuida do resto."
    >
      <RegisterForm />
    </AuthFormShell>
  );
}
