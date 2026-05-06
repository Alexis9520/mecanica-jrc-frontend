/**
 * Auth Hook
 * Combines auth store access with router navigation
 * Provides convenient methods for login, logout, and role switching
 */

'use client';

import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth-store';
import type { RolUsuario } from '@/types';

export function useAuth() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const login = useAuthStore((state) => state.login);
  const logout = useAuthStore((state) => state.logout);
  const switchRole = useAuthStore((state) => state.switchRole);

  const handleLogin = (role: RolUsuario) => {
    login(role);
    router.push('/kanban');
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const handleSwitchRole = (role: RolUsuario) => {
    switchRole(role);
  };

  return {
    user,
    isAuthenticated,
    role: user?.rol,
    login: handleLogin,
    logout: handleLogout,
    switchRole: handleSwitchRole,
  };
}