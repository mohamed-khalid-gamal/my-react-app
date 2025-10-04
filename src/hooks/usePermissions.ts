/**
 * usePermissions Hook
 * Easy access to permission checking in components
 */

import { useAuth } from '../context/auth/AuthProvider';
import { hasPermission, hasAnyPermission, hasAllPermissions, type Permission, type UserRole } from '../utils/permissions';

export const usePermissions = () => {
  const { user } = useAuth();
  const role = (user?.role as UserRole) || 'User';

  return {
    role,
    hasPermission: (permission: Permission) => hasPermission(role, permission),
    hasAnyPermission: (permissions: Permission[]) => hasAnyPermission(role, permissions),
    hasAllPermissions: (permissions: Permission[]) => hasAllPermissions(role, permissions),
    canAccessAdmin: hasPermission(role, 'admin:access'),
    canManageAdmins: hasPermission(role, 'admin:manage'),
    canCreateProjects: hasPermission(role, 'projects:create'),
    canEditProjects: hasPermission(role, 'projects:edit'),
    canDeleteProjects: hasPermission(role, 'projects:delete'),
    canManageUsers: hasPermission(role, 'users:edit'),
    canViewConsole: hasPermission(role, 'console:view'),
  };
};

