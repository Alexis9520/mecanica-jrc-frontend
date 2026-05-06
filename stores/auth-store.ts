/**
 * Authentication Store
 * Manages user session with localStorage persistence
 * Based on MEGA_PLAN.md Section 6 - Authentication
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UsuarioConectado, RolUsuario } from '@/types';
import { mockUsers } from '@/data/mock-users';

interface AuthState {
  user: UsuarioConectado | null;
  isAuthenticated: boolean;
  
  // Actions
  login: (email: string, password?: string) => boolean;
  logout: () => void;
  switchRole: (role: RolUsuario) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      
      login: (email, password) => {
        // Find user by email from mock data (in a real app, verify password too)
        const mockUser = mockUsers.find(u => u.email === email && u.activo);
        
        // For demo purposes, we accept '123456' as universal password
        if (mockUser && password === '123456') {
          const user: UsuarioConectado = {
            id: mockUser.id,
            nombre: mockUser.nombre,
            apellido: mockUser.apellido,
            rol: mockUser.rol,
            avatar: mockUser.avatar,
          };
          set({ user, isAuthenticated: true });
          return true;
        }
        return false;
      },
      
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
      
      switchRole: (role) => {
        const mockUser = mockUsers.find(u => u.rol === role && u.activo);
        if (mockUser) {
          const user: UsuarioConectado = {
            id: mockUser.id,
            nombre: mockUser.nombre,
            apellido: mockUser.apellido,
            rol: mockUser.rol,
            avatar: mockUser.avatar,
          };
          set({ user, isAuthenticated: true });
        }
      },
    }),
    {
      name: 'mecanica-auth', // localStorage key
    }
  )
);

// ============================================
// Helper Hooks
// ============================================

/**
 * Get current user
 */
export function useUser() {
  return useAuthStore((state) => state.user);
}

/**
 * Check if user is authenticated
 */
export function useIsAuthenticated() {
  return useAuthStore((state) => state.isAuthenticated);
}

/**
 * Get user role
 */
export function useUserRole() {
  return useAuthStore((state) => state.user?.rol);
}

/**
 * Check if user has required role(s)
 */
export function useCanAccess(requiredRoles: RolUsuario[]) {
  const userRole = useUserRole();
  return userRole ? requiredRoles.includes(userRole) : false;
}

/**
 * Get user full name
 */
export function useUserFullName() {
  const user = useUser();
  return user ? `${user.nombre} ${user.apellido}` : null;
}

/**
 * Get user initials for avatar fallback
 */
export function useUserInitials() {
  const user = useUser();
  return user ? `${user.nombre.charAt(0)}${user.apellido.charAt(0)}`.toUpperCase() : null;
}

// ============================================
// Role-Based Access Control Helpers
// ============================================

/**
 * Check if user is admin
 */
export function useIsAdmin() {
  return useUserRole() === 'admin';
}

/**
 * Check if user is gerente
 */
export function useIsGerente() {
  return useUserRole() === 'gerente';
}

/**
 * Check if user is tecnico
 */
export function useIsTecnico() {
  return useUserRole() === 'tecnico';
}

/**
 * Check if user is recepcionista
 */
export function useIsRecepcionista() {
  return useUserRole() === 'recepcionista';
}

/**
 * Check if user can manage orders (assign, approve, etc.)
 */
export function useCanManageOrders() {
  const role = useUserRole();
  return role === 'admin' || role === 'gerente';
}

/**
 * Check if user can create orders (check-in)
 */
export function useCanCreateOrders() {
  const role = useUserRole();
  return role === 'admin' || role === 'gerente' || role === 'recepcionista';
}

/**
 * Check if user can complete orders (check-out)
 */
export function useCanCompleteOrders() {
  const role = useUserRole();
  return role === 'admin' || role === 'gerente' || role === 'recepcionista';
}