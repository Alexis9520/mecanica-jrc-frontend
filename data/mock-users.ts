/**
 * Mock Users Data
 * 10 users: 2 admin, 2 gerente, 4 técnico, 2 recepcionista
 * Based on MEGA_PLAN.md Section 6
 */

import type { Usuario, RolUsuario } from '@/types';

export const mockUsers: Usuario[] = [
  // Admins (2)
  {
    id: 'user-001',
    nombre: 'Carlos',
    apellido: 'Mendoza',
    email: 'carlos.mendoza@mecanica.pe',
    telefono: '+51 999 888 777',
    rol: 'admin',
    avatar: undefined,
    activo: true,
    fechaCreacion: new Date('2024-01-15'),
    ultimoAcceso: new Date('2026-05-04T09:00:00'),
  },
  {
    id: 'user-002',
    nombre: 'Ana',
    apellido: 'Torres',
    email: 'ana.torres@mecanica.pe',
    telefono: '+51 999 777 666',
    rol: 'admin',
    avatar: undefined,
    activo: true,
    fechaCreacion: new Date('2024-01-15'),
    ultimoAcceso: new Date('2026-05-03T14:30:00'),
  },

  // Gerentes (2)
  {
    id: 'user-003',
    nombre: 'Roberto',
    apellido: 'García',
    email: 'roberto.garcia@mecanica.pe',
    telefono: '+51 999 666 555',
    rol: 'gerente',
    avatar: undefined,
    activo: true,
    fechaCreacion: new Date('2024-02-01'),
    ultimoAcceso: new Date('2026-05-04T08:15:00'),
  },
  {
    id: 'user-004',
    nombre: 'María',
    apellido: 'López',
    email: 'maria.lopez@mecanica.pe',
    telefono: '+51 999 555 444',
    rol: 'gerente',
    avatar: undefined,
    activo: true,
    fechaCreacion: new Date('2024-02-01'),
    ultimoAcceso: new Date('2026-05-02T16:00:00'),
  },

  // Técnicos (4) - 3 active, 1 inactive
  {
    id: 'user-005',
    nombre: 'José',
    apellido: 'Martínez',
    email: 'jose.martinez@mecanica.pe',
    telefono: '+51 999 444 333',
    rol: 'tecnico',
    avatar: undefined,
    activo: true,
    fechaCreacion: new Date('2024-03-01'),
    ultimoAcceso: new Date('2026-05-04T07:45:00'),
  },
  {
    id: 'user-006',
    nombre: 'Pedro',
    apellido: 'Sánchez',
    email: 'pedro.sanchez@mecanica.pe',
    telefono: '+51 999 333 222',
    rol: 'tecnico',
    avatar: undefined,
    activo: true,
    fechaCreacion: new Date('2024-03-15'),
    ultimoAcceso: new Date('2026-05-04T08:00:00'),
  },
  {
    id: 'user-007',
    nombre: 'Luis',
    apellido: 'Ramírez',
    email: 'luis.ramirez@mecanica.pe',
    telefono: '+51 999 222 111',
    rol: 'tecnico',
    avatar: undefined,
    activo: true,
    fechaCreacion: new Date('2024-04-01'),
    ultimoAcceso: new Date('2026-05-03T11:30:00'),
  },
  {
    id: 'user-008',
    nombre: 'Diego',
    apellido: 'Flores',
    email: 'diego.flores@mecanica.pe',
    telefono: '+51 998 111 000',
    rol: 'tecnico',
    avatar: undefined,
    activo: false, // Inactive technician
    fechaCreacion: new Date('2024-04-15'),
    ultimoAcceso: new Date('2025-12-20T10:00:00'),
  },

  // Recepcionistas (2)
  {
    id: 'user-009',
    nombre: 'Carmen',
    apellido: 'Ruiz',
    email: 'carmen.ruiz@mecanica.pe',
    telefono: '+51 997 000 999',
    rol: 'recepcionista',
    avatar: undefined,
    activo: true,
    fechaCreacion: new Date('2024-05-01'),
    ultimoAcceso: new Date('2026-05-04T08:05:00'),
  },
  {
    id: 'user-010',
    nombre: 'Laura',
    apellido: 'Hernández',
    email: 'laura.hernandez@mecanica.pe',
    telefono: '+51 996 000 888',
    rol: 'recepcionista',
    avatar: undefined,
    activo: true,
    fechaCreacion: new Date('2024-05-15'),
    ultimoAcceso: new Date('2026-05-04T08:10:00'),
  },
];

/**
 * Get users filtered by role (active only by default)
 */
export function getUsersByRole(role: RolUsuario, includeInactive: boolean = false): Usuario[] {
  return mockUsers.filter(u => u.rol === role && (includeInactive || u.activo));
}

/**
 * Get all active users
 */
export function getActiveUsers(): Usuario[] {
  return mockUsers.filter(u => u.activo);
}

/**
 * Get active technicians only
 */
export function getActiveTechnicians(): Usuario[] {
  return getUsersByRole('tecnico');
}

/**
 * Get user by ID
 */
export function getUserById(id: string): Usuario | undefined {
  return mockUsers.find(u => u.id === id);
}

/**
 * User role counts for stats
 */
export const userRoleCounts = {
  admin: mockUsers.filter(u => u.rol === 'admin').length,
  gerente: mockUsers.filter(u => u.rol === 'gerente').length,
  tecnico: mockUsers.filter(u => u.rol === 'tecnico').length,
  recepcionista: mockUsers.filter(u => u.rol === 'recepcionista').length,
  active: mockUsers.filter(u => u.activo).length,
  inactive: mockUsers.filter(u => !u.activo).length,
};