/**
 * Role-Based Access Control (RBAC)
 * Defines permissions for different user roles
 */

export type UserRole = 'Admin' | 'Editor' | 'Moderator' | 'User';

export type Permission = 
  | 'projects:create'
  | 'projects:edit'
  | 'projects:delete'
  | 'projects:view'
  | 'users:create'
  | 'users:edit'
  | 'users:delete'
  | 'users:view'
  | 'content:create'
  | 'content:edit'
  | 'content:delete'
  | 'content:view'
  | 'admin:access'
  | 'admin:manage'
  | 'console:view'
  | 'settings:manage';

/**
 * Role Permission Matrix
 * Defines what each role can do
 */
const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  Admin: [
    // Full access to everything
    'projects:create',
    'projects:edit',
    'projects:delete',
    'projects:view',
    'users:create',
    'users:edit',
    'users:delete',
    'users:view',
    'content:create',
    'content:edit',
    'content:delete',
    'content:view',
    'admin:access',
    'admin:manage',
    'console:view',
    'settings:manage',
  ],
  Editor: [
    // Content management only
    'projects:create',
    'projects:edit',
    'projects:view',
    'content:create',
    'content:edit',
    'content:view',
    'admin:access',
  ],
  Moderator: [
    // Review and view only
    'projects:view',
    'users:view',
    'content:view',
    'admin:access',
  ],
  User: [
    // View only (public access)
    'projects:view',
    'content:view',
  ],
};

/**
 * Check if a role has a specific permission
 */
export const hasPermission = (role: UserRole, permission: Permission): boolean => {
  const permissions = ROLE_PERMISSIONS[role] || [];
  return permissions.includes(permission);
};

/**
 * Check if a role has any of the specified permissions
 */
export const hasAnyPermission = (role: UserRole, permissions: Permission[]): boolean => {
  return permissions.some(permission => hasPermission(role, permission));
};

/**
 * Check if a role has all of the specified permissions
 */
export const hasAllPermissions = (role: UserRole, permissions: Permission[]): boolean => {
  return permissions.every(permission => hasPermission(role, permission));
};

/**
 * Get all permissions for a role
 */
export const getRolePermissions = (role: UserRole): Permission[] => {
  return ROLE_PERMISSIONS[role] || [];
};

/**
 * Check if user can access admin panel
 */
export const canAccessAdmin = (role: UserRole): boolean => {
  return hasPermission(role, 'admin:access');
};

/**
 * Check if user can manage other admins
 */
export const canManageAdmins = (role: UserRole): boolean => {
  return hasPermission(role, 'admin:manage');
};

/**
 * Check if user can perform CRUD on projects
 */
export const canCreateProjects = (role: UserRole): boolean => {
  return hasPermission(role, 'projects:create');
};

export const canEditProjects = (role: UserRole): boolean => {
  return hasPermission(role, 'projects:edit');
};

export const canDeleteProjects = (role: UserRole): boolean => {
  return hasPermission(role, 'projects:delete');
};

/**
 * Check if user can perform CRUD on users
 */
export const canManageUsers = (role: UserRole): boolean => {
  return hasPermission(role, 'users:edit');
};

/**
 * Get role display info
 */
export const getRoleInfo = (role: UserRole) => {
  const roleInfo = {
    Admin: {
      label: 'Administrator',
      description: 'Full system access',
      color: '#FFD700',
      icon: '⚡',
    },
    Editor: {
      label: 'Content Editor',
      description: 'Can manage projects and content',
      color: '#4169E1',
      icon: '✏️',
    },
    Moderator: {
      label: 'Moderator',
      description: 'Can review and approve content',
      color: '#32CD32',
      icon: '🛡️',
    },
    User: {
      label: 'User',
      description: 'Basic user access',
      color: '#808080',
      icon: '👤',
    },
  };

  return roleInfo[role] || roleInfo.User;
};

