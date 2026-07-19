export const PERMISSIONS = {
  DASHBOARD_VIEW: 'dashboard.view',
  INVENTORY_VIEW: 'inventory.view',
  INVENTORY_CREATE: 'inventory.create',
  INVENTORY_UPDATE: 'inventory.update',
  INVENTORY_DELETE: 'inventory.delete',
  ORDERS_VIEW: 'orders.view',
  USERS_MANAGE: 'users.manage',
  ORGANIZATIONS_MANAGE: 'organizations.manage',
  SETTINGS_MANAGE: 'settings.manage',
} as const;

export type Permission = typeof PERMISSIONS[keyof typeof PERMISSIONS];
