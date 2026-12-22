import type { LoginDto, RegisterDto, Role } from '@repo/shared';
import { apiRequest } from '@shared/api';

export interface SessionUser {
  id: string;
  email: string;
  role: Role;
  name?: string;
}

interface AuthResponse {
  user: Required<SessionUser>;
  accessToken: string;
}

interface MePayload {
  sub: string;
  email: string;
  role: Role;
}

export const sessionApi = {
  login: (dto: LoginDto) =>
    apiRequest<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(dto),
      skipAuthRefresh: true,
    }),

  register: (dto: RegisterDto) =>
    apiRequest<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(dto),
      skipAuthRefresh: true,
    }),

  logout: () =>
    apiRequest<{ ok: boolean }>('/auth/logout', {
      method: 'POST',
    }),

  me: async (): Promise<SessionUser> => {
    const payload = await apiRequest<MePayload>('/auth/me');
    return {
      id: payload.sub,
      email: payload.email,
      role: payload.role,
    };
  },
};
