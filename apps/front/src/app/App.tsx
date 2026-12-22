import { useEffect, useState } from 'react';
import { sessionActions, useSession } from '@entities/sessions';
import { LoginForm, RegisterForm } from '@features/auth';

export const App = () => {
  const { user, status } = useSession();
  const [mode, setMode] = useState<'login' | 'register'>('login');

  useEffect(() => {
    void sessionActions.bootstrap();
  }, []);

  if (status === 'idle' || status === 'loading') {
    return <p>Проверка сессии...</p>;
  }

  if (status === 'authenticated' && user) {
    return (
      <main>
        <p>
          Вы вошли как <strong>{user.email}</strong> ({user.role})
        </p>
        <button type="button" onClick={() => void sessionActions.logout()}>
          Выйти
        </button>
      </main>
    );
  }

  return (
    <main>
      {mode === 'login' ? <LoginForm /> : <RegisterForm />}
      <button
        type="button"
        onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
      >
        {mode === 'login' ? 'Нет аккаунта? Регистрация' : 'Уже есть аккаунт? Войти'}
      </button>
    </main>
  );
};
