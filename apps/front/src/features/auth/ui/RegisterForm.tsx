import { useState, type FormEvent } from 'react';
import { RegisterSchema } from '@repo/shared';
import { sessionActions } from '@entities/sessions';
import { ApiError } from '@shared/api';

type FieldErrors = Record<string, string[] | undefined>;

export const RegisterForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const parsed = RegisterSchema.safeParse({ name, email, password });
    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      await sessionActions.register(parsed.data);
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.fieldErrors) setFieldErrors(err.fieldErrors);
        setFormError(err.message);
      } else {
        setFormError('Не удалось зарегистрироваться');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Регистрация</h2>

      <label>
        Имя
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
        />
        {fieldErrors.name?.[0] && <span>{fieldErrors.name[0]}</span>}
      </label>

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
          autoComplete="new-password"
        />
        {fieldErrors.password?.[0] && <span>{fieldErrors.password[0]}</span>}
      </label>

      {formError && <p role="alert">{formError}</p>}

      <button type="submit" disabled={submitting}>
        {submitting ? 'Создание...' : 'Создать аккаунт'}
      </button>
    </form>
  );
};
