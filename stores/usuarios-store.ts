/**
 * Usuarios Store
 * Zustand store for user CRUD operations (admin only)
 * Based on MEGA_PLAN.md Section 6 - Usuarios
 */

'use client';

import { create } from 'zustand';
import { mockUsers } from '@/data/mock-users';
import type { Usuario, UsuarioCreate, UsuarioUpdate, RolUsuario } from '@/types';
import { generateId } from '@/lib/generators';

/**
 * Usuarios State Interface
 */
interface UsuariosState {
  usuarios: Usuario[];
  initialized: boolean;

  // CRUD
  addUsuario: (usuario: UsuarioCreate) => Usuario;
  updateUsuario: (id: string, updates: UsuarioUpdate) => void;
  deleteUsuario: (id: string) => { success: boolean; message: string };
  toggleUsuarioActivo: (id: string) => void;
  
  // Queries
  getUsuarioById: (id: string) => Usuario | undefined;
  getUsuariosByRol: (rol: RolUsuario) => Usuario[];
  getActiveUsuarios: () => Usuario[];
  searchUsuarios: (query: string) => Usuario[];

  // Utility
  initialize: () => void;
}

/**
 * Usuarios Zustand Store
 */
export const useUsuariosStore = create<UsuariosState>((set, get) => ({
  usuarios: [],
  initialized: false,

  initialize: () => {
    if (!get().initialized) {
      set({
        usuarios: mockUsers,
        initialized: true,
      });
    }
  },

  addUsuario: (usuarioData) => {
    const newUsuario: Usuario = {
      ...usuarioData,
      id: generateId('user'),
      fechaCreacion: new Date(),
      avatar: undefined,
      ultimoAcceso: undefined,
    };
    set((state) => ({ usuarios: [...state.usuarios, newUsuario] }));
    return newUsuario;
  },

  updateUsuario: (id, updates) => {
    set((state) => ({
      usuarios: state.usuarios.map((u) =>
        u.id === id ? { ...u, ...updates } : u
      ),
    }));
  },

  deleteUsuario: (id) => {
    // Cannot delete self (would need auth context for this)
    // Cannot delete if only admin left
    const usuario = get().getUsuarioById(id);
    if (!usuario) {
      return { success: false, message: 'Usuario no encontrado' };
    }

    // Check if trying to delete last admin
    if (usuario.rol === 'admin') {
      const adminCount = get().usuarios.filter(u => u.rol === 'admin' && u.activo).length;
      if (adminCount <= 1) {
        return { success: false, message: 'No se puede eliminar el último administrador activo' };
      }
    }

    set((state) => ({
      usuarios: state.usuarios.filter((u) => u.id !== id),
    }));
    return { success: true, message: 'Usuario eliminado correctamente' };
  },

  toggleUsuarioActivo: (id) => {
    const usuario = get().getUsuarioById(id);
    if (!usuario) return;

    // Cannot deactivate last admin
    if (usuario.rol === 'admin' && usuario.activo) {
      const adminCount = get().usuarios.filter(u => u.rol === 'admin' && u.activo).length;
      if (adminCount <= 1) {
        // Silently fail - could show toast in UI
        return;
      }
    }

    set((state) => ({
      usuarios: state.usuarios.map((u) =>
        u.id === id ? { ...u, activo: !u.activo } : u
      ),
    }));
  },

  getUsuarioById: (id) => get().usuarios.find((u) => u.id === id),

  getUsuariosByRol: (rol) => get().usuarios.filter((u) => u.rol === rol),

  getActiveUsuarios: () => get().usuarios.filter((u) => u.activo),

  searchUsuarios: (query) => {
    const q = query.toLowerCase();
    return get().usuarios.filter((u) =>
      u.nombre.toLowerCase().includes(q) ||
      u.apellido.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.telefono.includes(q)
    );
  },
}));

// ============================================
// Convenience Hooks
// ============================================

/**
 * Get all usuarios
 */
export function useUsuarios() {
  return useUsuariosStore((state) => state.usuarios);
}

/**
 * Get usuario by ID
 */
export function useUsuarioById(id: string) {
  return useUsuariosStore((state) => state.getUsuarioById(id));
}

/**
 * Get usuarios by rol
 */
export function useUsuariosByRol(rol: RolUsuario) {
  return useUsuariosStore((state) => state.getUsuariosByRol(rol));
}

/**
 * Get active usuarios only
 */
export function useActiveUsuarios() {
  return useUsuariosStore((state) => state.getActiveUsuarios());
}

/**
 * Check if usuarios store is initialized
 */
export function useUsuariosInitialized() {
  return useUsuariosStore((state) => state.initialized);
}