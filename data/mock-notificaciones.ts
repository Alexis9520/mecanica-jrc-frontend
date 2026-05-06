/**
 * Mock Notificaciones Data
 * 5 notifications covering all 4 types
 * Based on Fase 5 Spec Section 2.3
 */

import type { Notificacion, TipoNotificacion, PrioridadNotificacion } from '@/types';
import { generateId } from '@/lib/generators';

// ============================================
// Mock Notificaciones
// ============================================

export const mockNotificaciones: Notificacion[] = [
  // not-001: Cotizacion pendiente for order-009
  {
    id: 'not-001',
    tipo: 'cotizacion_pendiente',
    titulo: 'Cotización pendiente de aprobación',
    mensaje: 'La cotización para ORD-2026-0009 (Reparación de suspensión) está esperando aprobación del cliente.',
    entidadId: 'order-009',
    entidadTipo: 'orden',
    leida: false,
    fechaCreacion: new Date('2026-05-01T14:00:00'),
    accionUrl: '/facturacion/cotizaciones?order=order-009',
    prioridad: 'warning',
  },
  
  // not-002: Cotizacion pendiente for order-010
  {
    id: 'not-002',
    tipo: 'cotizacion_pendiente',
    titulo: 'Cotización pendiente de aprobación',
    mensaje: 'La cotización para ORD-2026-0010 (Problema eléctrico BMW) está esperando aprobación del cliente VIP.',
    entidadId: 'order-010',
    entidadTipo: 'orden',
    leida: false,
    fechaCreacion: new Date('2026-04-30T15:00:00'),
    accionUrl: '/facturacion/cotizaciones?order=order-010',
    prioridad: 'warning',
  },
  
  // not-003: Factura vencida for FAC-2026-0004
  {
    id: 'not-003',
    tipo: 'factura_vencida',
    titulo: 'Factura vencida',
    mensaje: 'La factura FAC-2026-0004 tiene un saldo pendiente de S/. 1300.00 y la fecha de vencimiento ha pasado.',
    entidadId: 'fac-004',
    entidadTipo: 'factura',
    leida: false,
    fechaCreacion: new Date('2026-04-17T14:00:00'),
    accionUrl: '/facturacion/facturas/fac-004',
    prioridad: 'urgent',
  },
  
  // not-004: Stock bajo for rep-015 (Filtro aceite)
  {
    id: 'not-004',
    tipo: 'stock_bajo',
    titulo: 'Stock bajo: Filtro de aceite',
    mensaje: 'El repuesto Filtro de aceite Mann (rep-015) tiene stock actual de 3 unidades, debajo del mínimo de 10.',
    entidadId: 'rep-015',
    entidadTipo: 'repuesto',
    leida: true,
    fechaCreacion: new Date('2026-04-25T09:00:00'),
    fechaLeida: new Date('2026-04-25T12:00:00'),
    accionUrl: '/inventario?part=rep-015',
    prioridad: 'warning',
  },
  
  // not-005: Orden asignada for order-015
  {
    id: 'not-005',
    tipo: 'orden_asignada',
    titulo: 'Nueva orden asignada',
    mensaje: 'Se le ha asignado la orden ORD-2026-0015 (Cambio de batería y revisión eléctrica) para trabajo.',
    entidadId: 'order-015',
    entidadTipo: 'orden',
    leida: true,
    fechaCreacion: new Date('2026-04-25T12:00:00'),
    fechaLeida: new Date('2026-04-25T14:00:00'),
    accionUrl: '/kanban?order=order-015',
    prioridad: 'info',
  },
];

// ============================================
// Helper Functions
// ============================================

/**
 * Get notification by ID
 */
export function getNotificacionById(id: string): Notificacion | undefined {
  return mockNotificaciones.find(n => n.id === id);
}

/**
 * Get notifications by tipo
 */
export function getNotificacionesByTipo(tipo: TipoNotificacion): Notificacion[] {
  return mockNotificaciones
    .filter(n => n.tipo === tipo)
    .sort((a, b) => new Date(b.fechaCreacion).getTime() - new Date(a.fechaCreacion).getTime());
}

/**
 * Get notifications by prioridad
 */
export function getNotificacionesByPrioridad(prioridad: PrioridadNotificacion): Notificacion[] {
  return mockNotificaciones
    .filter(n => n.prioridad === prioridad)
    .sort((a, b) => new Date(b.fechaCreacion).getTime() - new Date(a.fechaCreacion).getTime());
}

/**
 * Get unread notifications
 */
export function getUnreadNotificaciones(): Notificacion[] {
  return mockNotificaciones
    .filter(n => !n.leida)
    .sort((a, b) => new Date(b.fechaCreacion).getTime() - new Date(a.fechaCreacion).getTime());
}

/**
 * Get unread count
 */
export function getUnreadNotificacionesCount(): number {
  return mockNotificaciones.filter(n => !n.leida).length;
}

/**
 * Get notifications by entidad
 */
export function getNotificacionesByEntidad(entidadId: string): Notificacion[] {
  return mockNotificaciones
    .filter(n => n.entidadId === entidadId)
    .sort((a, b) => new Date(b.fechaCreacion).getTime() - new Date(a.fechaCreacion).getTime());
}

/**
 * Notification counts by tipo
 */
export const notificacionTipoCounts = {
  cotizacion_pendiente: mockNotificaciones.filter(n => n.tipo === 'cotizacion_pendiente').length,
  factura_vencida: mockNotificaciones.filter(n => n.tipo === 'factura_vencida').length,
  stock_bajo: mockNotificaciones.filter(n => n.tipo === 'stock_bajo').length,
  orden_asignada: mockNotificaciones.filter(n => n.tipo === 'orden_asignada').length,
  total: mockNotificaciones.length,
  unread: mockNotificaciones.filter(n => !n.leida).length,
};