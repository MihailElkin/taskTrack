import { useState, type FormEvent } from 'react';
import { LoginSchema } from '@repo/shared';
import { sessionActions } from '@entities/sessions';
import { ApiError } from '@shared/api';

type FieldErrors = Record<string, string[] | undefined>;

export const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const parsed = LoginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      await sessionActions.login(parsed.data);
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.fieldErrors) setFieldErrors(err.fieldErrors);
        setFormError(err.message);
      } else {
        setFormError('Не удалось выполнить вход');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Вход</h2>

      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
        />
        {fieldErrors.email?.[0] && <span>{fieldErrors.email[0]}</span>}
      </label>

      <label>
        Пароль
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
        />
        {fieldErrors.password?.[0] && <span>{fieldErrors.password[0]}</span>}
      </label>

      {formError && <p role="alert">{formError}</p>}

      <button type="submit" disabled={submitting}>
        {submitting ? 'Вход...' : 'Войти'}
      </button>
    </form>
  );
};
