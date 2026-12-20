import { AuthFormShell } from '@/features/auth/components/AuthFormShell';
import { ForgotPasswordForm } from '@/features/auth/components/forgotPassword/ForgotPasswordForm';

export default function ForgotPasswordPage() {
  return (
    <AuthFormShell
      eyebrow="Recuperar acesso"
      title="Esqueceu a senha?"
      description="Informe seu e-mail para receber as instruções de redefinição."
    >
      <ForgotPasswordForm />
    </AuthFormShell>
  );
}
