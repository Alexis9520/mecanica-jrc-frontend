/**
 * Navigation Types
 * Types for sidebar and navigation configuration
 */

import type { RolUsuario } from './enums';

/**
 * Navigation Item
 * Single navigation link with role-based visibility
 */
export interface NavigationItem {
  label: string;
  icon: string; // Lucide icon name
  href: string;
  roles: RolUsuario[];
  badge?: string; // Optional notification badge
  disabled?: boolean;
}

/**
 * Navigation Group
 * Section of navigation items with a title
 */
export interface NavigationGroup {
  title: string;
  items: NavigationItem[];
}

/**
 * Breadcrumb Item
 * For navigation breadcrumbs
 */
export interface BreadcrumbItem {
  label: string;
  href?: string; // Current page has no href
  icon?: string;
}

/**
 * Sidebar State
 * For persisted sidebar configuration
 */
export interface SidebarState {
  collapsed: boolean;
  expandedGroups: string[];
}

/**
 * Navigation Configuration
 * Full navigation structure for the app
 */
export interface NavigationConfig {
  groups: NavigationGroup[];
  footerItems?: NavigationItem[];
}

/**
 * Role Permission Check
 * Utility function type for permission checking
 */
export type PermissionCheck = (role: RolUsuario, requiredRoles: RolUsuario[]) => boolean;

/**
 * Check if a role can access a navigation item
 */
export function canAccessNavItem(role: RolUsuario, item: NavigationItem): boolean {
  return item.roles.includes(role);
}

/**
 * Filter navigation items by role
 */
export function filterNavigationByRole(
  items: NavigationItem[],
  role: RolUsuario
): NavigationItem[] {
  return items.filter(item => canAccessNavItem(role, item));
}

/**
 * Filter navigation groups by role
 */
export function filterNavigationGroupsByRole(
  groups: NavigationGroup[],
  role: RolUsuario
): NavigationGroup[] {
  return groups
    .map(group => ({
      ...group,
      items: filterNavigationByRole(group.items, role),
    }))
    .filter(group => group.items.length > 0);
}