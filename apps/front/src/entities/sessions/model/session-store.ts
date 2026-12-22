import { useSyncExternalStore } from 'react';
import type { LoginDto, RegisterDto } from '@repo/shared';
import { tokenStorage } from '../../../shared/api';
import { sessionApi, type SessionUser } from '../api/session-api';

export type SessionStatus = 'idle' | 'loading' | 'authenticated' | 'guest';

interface SessionState {
  user: SessionUser | null;
  status: SessionStatus;
}

let state: SessionState = { user: null, status: 'idle' };
const listeners = new Set<() => void>();

function setState(next: SessionState) {
  state = next;
  listeners.forEach((listener) => listener());
}

export const sessionActions = {
  async bootstrap() {
    setState({ user: null, status: 'loading' });
    try {
      const user = await sessionApi.me();
      setState({ user, status: 'authenticated' });
    } catch {
      tokenStorage.set(null);
      setState({ user: null, status: 'guest' });
    }
  },

  async login(dto: LoginDto) {
    const { user, accessToken } = await sessionApi.login(dto);
    tokenStorage.set(accessToken);
    setState({ user, status: 'authenticated' });
  },

  async register(dto: RegisterDto) {
    const { user, accessToken } = await sessionApi.register(dto);
    tokenStorage.set(accessToken);
    setState({ user, status: 'authenticated' });
  },

  async logout() {
    try {
      await sessionApi.logout();
    } finally {
      tokenStorage.set(null);
      setState({ user: null, status: 'guest' });
    }
  },
};

export function useSession() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => state,
  );
}
