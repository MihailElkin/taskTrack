import { z } from 'zod';

export const RoleEnum = z.enum(['USER', 'ADMIN']);
export type Role = z.infer<typeof RoleEnum>;

export const RegisterSchema = z.object({
  email: z.string().email('Некорректный формат email'),
  password: z.string().min(6, 'Минимум 6 символов'),
  name: z.string().min(2, 'Минимум 2 символа'),
});

export const LoginSchema = z.object({
  email: z.string().email('Некорректный формат email'),
  password: z.string().min(1, 'Введите пароль'),
});

export type RegisterDto = z.infer<typeof RegisterSchema>;
export type LoginDto = z.infer<typeof LoginSchema>;
