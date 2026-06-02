import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/auth/AuthLayout';
import AuthField from '../components/auth/AuthField';
import { registerWithEmail, loginWithGoogle, getAuthErrorMessage } from '../services/authService';

const ADMIN_EMAIL = 'kottpkamal@gmail.com';

const registerSchema = z
  .object({
    firstName: z.string().min(2, 'firstNameMin'),
    lastName: z.string().min(2, 'lastNameMin'),
    phone: z
      .string()
      .min(10, 'phoneMin')
      .regex(/^[\d\s+\-()]+$/, 'phoneInvalid'),
    email: z.string().email('emailInvalid'),
    password: z.string().min(6, 'passwordMin'),
    confirmPassword: z.string().min(1, 'confirmPasswordRequired'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'passwordMismatch',
    path: ['confirmPassword'],
  });

export default function RegisterPage({ t, lang, setLang }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [submitError, setSubmitError] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const getFieldError = (key) => (errors[key]?.message ? t(errors[key].message) : undefined);

  const onSubmit = async (data) => {
    setSubmitError('');
    try {
      await registerWithEmail(data);
      // Redirect based on email
      if (data.email === ADMIN_EMAIL) {
        navigate('/admin');
      } else {
        navigate('/home');
      }
    } catch (error) {
      setSubmitError(getAuthErrorMessage(error.code, t));
    }
  };

  const handleGoogleSignUp = async () => {
    setSubmitError('');
    setGoogleLoading(true);
    try {
      const user = await loginWithGoogle();
      // Redirect based on email
      if (user.email === ADMIN_EMAIL) {
        navigate('/admin');
      } else {
        navigate('/home');
      }
    } catch (error) {
      setSubmitError(getAuthErrorMessage(error.code, t));
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <AuthLayout title={t('registerTitle')} subtitle={t('registerSubtitle')} t={t} lang={lang} setLang={setLang}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AuthField
            label={t('firstName')}
            id="firstName"
            registration={register('firstName')}
            error={getFieldError('firstName')}
            placeholder={t('firstNamePlaceholder')}
            autoComplete="given-name"
          />
          <AuthField
            label={t('lastName')}
            id="lastName"
            registration={register('lastName')}
            error={getFieldError('lastName')}
            placeholder={t('lastNamePlaceholder')}
            autoComplete="family-name"
          />
        </div>

        <AuthField
          label={t('phone')}
          id="phone"
          type="tel"
          registration={register('phone')}
          error={getFieldError('phone')}
          placeholder={t('phonePlaceholder')}
          autoComplete="tel"
        />

        <AuthField
          label={t('email')}
          id="email"
          type="email"
          registration={register('email')}
          error={getFieldError('email')}
          placeholder={t('emailPlaceholder')}
          autoComplete="email"
        />

        <AuthField
          label={t('password')}
          id="password"
          type="password"
          registration={register('password')}
          error={getFieldError('password')}
          placeholder={t('passwordPlaceholder')}
          autoComplete="new-password"
        />

        <AuthField
          label={t('confirmPassword')}
          id="confirmPassword"
          type="password"
          registration={register('confirmPassword')}
          error={getFieldError('confirmPassword')}
          placeholder={t('confirmPasswordPlaceholder')}
          autoComplete="new-password"
        />

        {submitError && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
            {submitError}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 bg-teal-500 hover:bg-teal-400 disabled:opacity-60 disabled:cursor-not-allowed text-slate-950 font-bold rounded-xl transition active:scale-[0.98] cursor-pointer"
        >
          {isSubmitting ? t('registering') : t('registerButton')}
        </button>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-800" />
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="px-3 bg-slate-950/80 text-slate-500 font-semibold">{t('orContinueWith')}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={handleGoogleSignUp}
        disabled={googleLoading || isSubmitting}
        className="w-full py-3 bg-slate-900 hover:bg-slate-800 disabled:opacity-60 border border-slate-800 text-slate-100 font-bold rounded-xl transition flex items-center justify-center gap-3 cursor-pointer"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
        {googleLoading ? t('signingIn') : t('continueWithGoogle')}
      </button>

      <p className="text-center text-sm text-slate-400 mt-6">
        {t('alreadyHaveAccount')}{' '}
        <Link to="/login" className="text-teal-400 hover:text-teal-300 font-semibold">
          {t('loginLink')}
        </Link>
      </p>
    </AuthLayout>
  );
}
