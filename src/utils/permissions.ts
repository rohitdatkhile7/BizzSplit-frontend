import type { Role, User } from '@/types/auth';

export const hasRole = (user: User | null | undefined, allowedRoles: Role[]) => {
  if (!user) return false;
  return allowedRoles.includes(user.role);
};

export const hasPermission = (user: User | null | undefined, requiredPermission: string) => {
  if (!user) return false;
  if (user.role === 'Super Admin') return true;
  return user.permissions.includes(requiredPermission);
};
