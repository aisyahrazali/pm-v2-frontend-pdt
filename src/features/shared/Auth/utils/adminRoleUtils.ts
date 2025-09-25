// Admin role utility functions

export type AdminRole = 'Super Admin' | 'Site Admin' | 'Manager' | 'Staff';

export interface SelectedAdminRole {
  accountId: string;
  siteName: string;
  role: AdminRole;
  permissions: string[];
}

/**
 * Get the current selected admin role from localStorage
 */
export function getCurrentAdminRole(): SelectedAdminRole | null {
  try {
    const storedRole = localStorage.getItem('selectedAdminRole');
    if (!storedRole) return null;
    
    return JSON.parse(storedRole) as SelectedAdminRole;
  } catch (error) {
    console.error('Error parsing selected admin role:', error);
    return null;
  }
}

/**
 * Check if the current admin role is Super Admin
 */
export function isSuperAdmin(): boolean {
  const currentRole = getCurrentAdminRole();
  return currentRole?.role === 'Super Admin';
}

/**
 * Check if the current admin has permission to access building management
 */
export function canAccessBuildings(): boolean {
  return true; // Always allow access to buildings
}

/**
 * Check if the current admin can see the site selector
 */
export function canSelectSites(): boolean {
  return true; // Always allow site selection
}

/**
 * Get the role display name for UI
 */
export function getRoleDisplayName(role?: AdminRole): string {
  switch (role) {
    case 'Super Admin':
      return 'Super Admin';
    case 'Site Admin':
      return 'Site Admin';
    case 'Manager':
      return 'Manager';
    case 'Staff':
      return 'Staff';
    default:
      return 'Unknown Role';
  }
}
