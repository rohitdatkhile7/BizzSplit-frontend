import { PERMISSIONS } from './permissions';
import { LayoutDashboard, Building2, Users, Package, ShoppingCart, Receipt, Settings } from 'lucide-react';

export const NAVIGATION_ITEMS = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, permission: PERMISSIONS.DASHBOARD_VIEW },
  { name: 'Organizations', href: '/organizations', icon: Building2, permission: PERMISSIONS.ORGANIZATIONS_MANAGE },
  { name: 'Users', href: '/users', icon: Users, permission: PERMISSIONS.USERS_MANAGE },
  { name: 'Inventory', href: '/inventory', icon: Package, permission: PERMISSIONS.INVENTORY_VIEW },
  { name: 'Orders', href: '/orders', icon: ShoppingCart, permission: PERMISSIONS.ORDERS_VIEW },
  { name: 'Purchases', href: '/purchases', icon: Receipt, permission: null },
  { name: 'Settings', href: '/settings', icon: Settings, permission: PERMISSIONS.SETTINGS_MANAGE },
];
