'use client';

import { useEffect, useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import NextLink from 'next/link';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import FormControlLabel from '@mui/material/FormControlLabel';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Link from '@mui/material/Link';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import FingerprintIcon from '@mui/icons-material/Fingerprint';
import VisibilityIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOffOutlined';
import { EmailField } from '@/components/common/EmailField';
import { AuthScreenShell } from '@/features/auth/components/AuthScreenShell';
import { AuthCard } from '@/features/auth/components/AuthCard';
import { editorialFieldSx } from '@/features/auth/components/authFieldSx';
import { requiredEmailSchema } from '@/utils/maskedInput';
import { useLogin } from '@/features/auth/hooks/useLogin';
import { useSnackbar } from '@/providers/SnackbarProvider';
import { AppRoutePaths } from '@/constants/AppRoutePaths';
import { AppStorageKeys } from '@/constants/AppStorageKeys';
import type { AppErrorResult } from '@/infrastructure/AppResponse';
import { appStorage } from '@/infrastructure/storage/StorageBuilder';
import {
  disableBiometricLogin,
  enableBiometricLogin,
  isBiometricAvailable,
  isBiometricEnabled,
  loginWithBiometric,
} from '@/features/auth/services/biometric.service';

const emailSchema = z.object({
  email: requiredEmailSchema,
});

const passwordSchema = z.object({
  password: z.string().min(1, 'Senha obrigatória'),
});

type EmailValues = z.infer<typeof emailSchema>;
type PasswordValues = z.infer<typeof passwordSchema>;
type LoginStep = 'email' | 'password';

export function LoginForm() {
  const router = useRouter();
  const { login, isLoading } = useLogin();
  const { showError, showSuccess } = useSnackbar();
  const [step, setStep] = useState<LoginStep>('email');
  const [email, setEmail] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [bioAvailable, setBioAvailable] = useState(false);
  const [bioEnabled, setBioEnabled] = useState(false);
  const [bioLoading, setBioLoading] = useState(false);
  const [enableDialogOpen, setEnableDialogOpen] = useState(false);
  const [pendingPassword, setPendingPassword] = useState<string | null>(null);

  const emailForm = useForm<EmailValues>({
    resolver: zodResolver(emailSchema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: { email: '' },
  });

  const passwordForm = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { password: '' },
  });

  useEffect(() => {
    void (async () => {
      const saved = appStorage.get<string>(AppStorageKeys.REMEMBER_EMAIL);
      if (saved) {
        emailForm.setValue('email', saved);
        setRemember(true);
      }

      const available = await isBiometricAvailable();
      setBioAvailable(available);
      setBioEnabled(available && isBiometricEnabled());
    })();
  }, [emailForm]);

  const finishLogin = () => {
    showSuccess('Login realizado com sucesso');
    const next = new URLSearchParams(window.location.search).get('next');
    router.replace(AppRoutePaths.safeNext(next));
  };

  const handleEmailContinue = emailForm.handleSubmit((data) => {
    setEmail(data.email.trim());
    if (remember) {
      appStorage.set(AppStorageKeys.REMEMBER_EMAIL, data.email.trim());
    } else {
      appStorage.remove(AppStorageKeys.REMEMBER_EMAIL);
    }
    setStep('password');
  });

  const handlePasswordContinue = passwordForm.handleSubmit(async (data) => {
    try {
      await login({ email, password: data.password }).unwrap();

      if (bioAvailable && !isBiometricEnabled()) {
        setPendingPassword(data.password);
        setEnableDialogOpen(true);
        return;
      }

      if (bioAvailable) {
        try {
          await enableBiometricLogin(email, data.password);
        } catch (err) {
          const message =
            (err as AppErrorResult)?.data?.message ??
            'Login feito, mas não foi possível atualizar a digital';
          showError(message);
        }
      }

      finishLogin();
    } catch (err) {
      const message =
        (err as AppErrorResult)?.data?.message ?? 'Erro ao fazer login';
      showError(message);
    }
  });

  const handleEnableBiometric = async () => {
    if (!pendingPassword) return;
    try {
      await enableBiometricLogin(email, pendingPassword);
      showSuccess('Digital ativada');
    } catch {
      showError('Não foi possível ativar a digital');
    } finally {
      setEnableDialogOpen(false);
      setPendingPassword(null);
      finishLogin();
    }
  };

  const handleSkipBiometric = () => {
    setEnableDialogOpen(false);
    setPendingPassword(null);
    finishLogin();
  };

  const handleBiometricLogin = async () => {
    setBioLoading(true);
    try {
      const result = await loginWithBiometric();

      switch (result.status) {
        case 'cancelled':
          return;
        case 'unavailable':
          setBioEnabled(false);
          showError('Biometria indisponível neste aparelho. Entre com sua senha.');
          return;
        case 'not_enrolled':
          setBioEnabled(false);
          showError('Digital desativada. Entre com sua senha para ativar novamente.');
          return;
        case 'success':
          break;
        default: {
          const exhaustive: never = result;
          return exhaustive;
        }
      }

      try {
        await login(result.credentials).unwrap();
      } catch (err) {
        if ((err as AppErrorResult)?.httpStatusCode === 401) {
          await disableBiometricLogin();
          setBioEnabled(false);
          showError('Suas credenciais mudaram. Entre com a senha para reativar a digital.');
          return;
        }
        throw err;
      }

      finishLogin();
    } catch (err) {
      const message =
        (err as AppErrorResult)?.data?.message ??
        'Não foi possível entrar com a digital';
      showError(message);
    } finally {
      setBioLoading(false);
    }
  };

  const handleBack = () => {
    if (step === 'password') {
      setStep('email');
      passwordForm.reset({ password: '' });
      return;
    }
    router.push(AppRoutePaths.ROOT);
  };

  const emailValue = useWatch({ control: emailForm.control, name: 'email' });
  const passwordValue = useWatch({ control: passwordForm.control, name: 'password' });
  const canContinueEmail = requiredEmailSchema.safeParse(emailValue ?? '').success;
  const canContinuePassword = !!passwordValue?.trim();

  const stepIndex = step === 'email' ? 1 : 2;

  return (
    <>
      <AuthScreenShell>
        <Box key={step} className="findu-anim-tab-enter" sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
          {step === 'email' ? (
            <AuthCard
              eyebrow={`Entrar · ${stepIndex} de 2`}
              title="Digite seu e-mail"
              description="Suas finanças com clareza e um assistente que realmente ajuda."
              footer={
                <Typography sx={{ textAlign: 'center', fontSize: 16, color: 'text.secondary' }}>
                  Não tem conta?{' '}
                  <Link
                    component={NextLink}
                    href={AppRoutePaths.REGISTER}
                    sx={{ color: 'text.primary', textUnderlineOffset: 3 }}
                  >
                    Cadastre-se
                  </Link>
                </Typography>
              }
            >
              <Box
                component="form"
                onSubmit={handleEmailContinue}
                noValidate
                sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}
              >
                <Controller
                  name="email"
                  control={emailForm.control}
                  render={({ field, fieldState }) => (
                    <EmailField
                      label="Seu e-mail"
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      autoFocus
                      error={!!fieldState.error}
                      helperText={fieldState.error?.message}
                      slotProps={{ inputLabel: { shrink: true } }}
                      sx={editorialFieldSx}
                    />
                  )}
                />

                <FormControlLabel
                  sx={{ ml: -0.5, minHeight: 44 }}
                  control={
                    <Checkbox
                      checked={remember}
                      onChange={(_, checked) => setRemember(checked)}
                      sx={{ color: 'text.secondary', '&.Mui-checked': { color: 'text.primary' } }}
                    />
                  }
                  label="Lembrar meu e-mail"
                />

                {bioEnabled && (
                  <Button
                    type="button"
                    variant="outlined"
                    fullWidth
                    startIcon={<FingerprintIcon />}
                    disabled={isLoading || bioLoading}
                    onClick={() => void handleBiometricLogin()}
                    sx={{ height: 54 }}
                  >
                    {bioLoading ? 'Validando…' : 'Entrar com digital'}
                  </Button>
                )}

                <Button type="submit" variant="contained" fullWidth disabled={!canContinueEmail} sx={{ height: 54 }}>
                  Continuar
                </Button>
              </Box>
            </AuthCard>
          ) : (
            <AuthCard
              eyebrow={`Entrar · ${stepIndex} de 2`}
              title="Digite sua senha"
              description={email}
              footer={
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25, alignItems: 'center' }}>
                  <Link
                    component={NextLink}
                    href={AppRoutePaths.FORGOT_PASSWORD}
                    sx={{ color: 'text.primary', fontSize: 15, textUnderlineOffset: 3 }}
                  >
                    Esqueci minha senha
                  </Link>
                  <Link
                    component="button"
                    type="button"
                    onClick={handleBack}
                    sx={{ color: 'text.secondary', fontSize: 15, textUnderlineOffset: 3 }}
                  >
                    Trocar e-mail
                  </Link>
                </Box>
              }
            >
              <Box
                component="form"
                onSubmit={handlePasswordContinue}
                noValidate
                sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}
              >
                <TextField
                  label="Sua senha"
                  placeholder="Digite sua senha"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  autoFocus
                  fullWidth
                  {...passwordForm.register('password')}
                  error={!!passwordForm.formState.errors.password}
                  helperText={passwordForm.formState.errors.password?.message}
                  slotProps={{
                    inputLabel: { shrink: true },
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                            onClick={() => setShowPassword((v) => !v)}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                  sx={editorialFieldSx}
                />

                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  disabled={!canContinuePassword || isLoading || bioLoading}
                  sx={{ height: 54 }}
                >
                  {isLoading ? 'Entrando…' : 'Continuar'}
                </Button>
              </Box>
            </AuthCard>
          )}
        </Box>
      </AuthScreenShell>

      <Dialog open={enableDialogOpen} onClose={handleSkipBiometric}>
        <DialogTitle>Usar digital?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Na próxima vez você poderá entrar no Findu com a digital do celular.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleSkipBiometric}>Agora não</Button>
          <Button variant="contained" onClick={() => void handleEnableBiometric()}>
            Ativar
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

