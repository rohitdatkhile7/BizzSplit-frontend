import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AuthLayout } from '@/layouts/AuthLayout';
import { Login } from '@/features/auth/Login';
import { ProtectedRoute } from '@/routes/ProtectedRoute';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { Dashboard } from '@/features/dashboard/Dashboard';
import { OrganizationsList } from '@/features/organizations/OrganizationsList';
import { UsersList } from '@/features/users/UsersList';
import { InventoryList } from '@/features/inventory/InventoryList';
import { OrdersList } from '@/features/orders/OrdersList';
import { Settings } from '@/features/settings/Settings';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />,
  },
  {
    element: <AuthLayout />,
    children: [
      {
        path: '/login',
        element: <Login />,
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          {
            path: '/dashboard',
            element: <Dashboard />,
          },
          {
            path: '/organizations',
            element: <OrganizationsList />,
          },
          {
            path: '/users',
            element: <UsersList />,
          },
          {
            path: '/inventory',
            element: <InventoryList />,
          },
          {
            path: '/orders',
            element: <OrdersList />,
          },
          {
            path: '/settings',
            element: <Settings />,
          },
        ]
      }
    ]
  }
]);

export default router;
