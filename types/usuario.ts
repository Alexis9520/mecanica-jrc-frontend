/**
 * Usuario Types
 * Based on MEGA_PLAN.md Section 6 - Usuarios
 */

import type { RolUsuario } from './enums';

/**
 * Full User Entity
 * Used for user management, profiles, and authentication
 */
export interface Usuario {
  id: string;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  rol: RolUsuario;
  avatar?: string;
  activo: boolean;
  fechaCreacion: Date;
  ultimoAcceso?: Date;
}

/**
 * Connected User Session
 * Lightweight version for auth context and display
 */
export interface UsuarioConectado {
  id: string;
  nombre: string;
  apellido: string;
  rol: RolUsuario;
  avatar?: string;
}

/**
 * User Session Storage Format
 * Persisted in localStorage for auth mock
 */
export interface UserSession {
  role: RolUsuario;
  userId: string;
  timestamp: number;
}

/**
 * User Creation Payload
 * For new user registration (future use)
 */
export interface UsuarioCreate {
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  rol: RolUsuario;
  activo: boolean;
}

/**
 * User Update Payload
 * For editing existing users
 */
export interface UsuarioUpdate {
  nombre?: string;
  apellido?: string;
  email?: string;
  telefono?: string;
  rol?: RolUsuario;
  activo?: boolean;
  avatar?: string;
}

/**
 * Get full name from Usuario
 */
export function getUsuarioFullName(usuario: Usuario | UsuarioConectado): string {
  return `${usuario.nombre} ${usuario.apellido}`;
}

/**
 * Get initials from name for avatar fallback
 */
export function getUsuarioInitials(usuario: Usuario | UsuarioConectado): string {
  return `${usuario.nombre.charAt(0)}${usuario.apellido.charAt(0)}`.toUpperCase();
}