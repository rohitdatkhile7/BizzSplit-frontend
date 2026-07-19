export type Role = 'Super Admin' | 'Owner' | 'Admin' | 'Manager' | 'Staff';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  permissions: string[];
  organizationId?: string;
  avatar?: string;
}
