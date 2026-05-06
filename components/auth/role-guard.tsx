/**
 * Role Guard Component
 * Conditionally renders children based on user role
 * Used for role-based access control in UI
 */

'use client';

import type { ReactNode } from 'react';
import type { RolUsuario } from '@/types';
import { useUserRole } from '@/stores/auth-store';

interface RoleGuardProps {
  allowedRoles: RolUsuario[];
  children: ReactNode;
  fallback?: ReactNode;
}

export function RoleGuard({ allowedRoles, children, fallback }: RoleGuardProps) {
  const userRole = useUserRole();

  if (!userRole || !allowedRoles.includes(userRole)) {
    return fallback ? <>{fallback}</> : null;
  }

  return <>{children}</>;
}

/**
 * Admin Only - Renders children only for admin role
 */
export function AdminOnly({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) {
  return (
    <RoleGuard allowedRoles={['admin']} fallback={fallback}>
      {children}
    </RoleGuard>
  );
}

/**
 * Gerente Only - Renders children for admin and gerente roles
 */
export function GerenteOnly({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) {
  return (
    <RoleGuard allowedRoles={['admin', 'gerente']} fallback={fallback}>
      {children}
    </RoleGuard>
  );
}

/**
 * Tecnico Only - Renders children for admin, gerente, and tecnico roles
 */
export function TecnicoOnly({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) {
  return (
    <RoleGuard allowedRoles={['admin', 'gerente', 'tecnico']} fallback={fallback}>
      {children}
    </RoleGuard>
  );
}

/**
 * Recepcionista Only - Renders children for admin, gerente, and recepcionista roles
 */
export function RecepcionistaOnly({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) {
  return (
    <RoleGuard allowedRoles={['admin', 'gerente', 'recepcionista']} fallback={fallback}>
      {children}
    </RoleGuard>
  );
}