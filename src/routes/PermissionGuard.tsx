import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { hasPermission } from '@/utils/permissions';

interface PermissionGuardProps {
  requiredPermission: string;
}

export const PermissionGuard = ({ requiredPermission }: PermissionGuardProps) => {
  const { user } = useAuth();

  if (!hasPermission(user, requiredPermission)) {
    return <Navigate to="/403" replace />;
  }

  return <Outlet />;
};
