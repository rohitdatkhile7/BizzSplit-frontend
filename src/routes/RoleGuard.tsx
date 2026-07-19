import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import type { Role } from '@/types/auth';
import { hasRole } from '@/utils/permissions';

interface RoleGuardProps {
  allowedRoles: Role[];
}

export const RoleGuard = ({ allowedRoles }: RoleGuardProps) => {
  const { user } = useAuth();
  
  if (!hasRole(user, allowedRoles)) {
    return <Navigate to="/403" replace />;
  }

  return <Outlet />;
};
