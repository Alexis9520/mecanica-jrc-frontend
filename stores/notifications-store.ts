/**
 * Notifications Store
 * Zustand store for centralized notification management
 * Based on Fase 5 - Cotizaciones y Facturación
 */

'use client';

import { create } from 'zustand';
import { useMemo } from 'react';
import { mockNotificaciones } from '@/data';
import type {
  Notificacion,
  TipoNotificacion,
  PrioridadNotificacion,
  NotificacionCreate,
} from '@/types';
import { generateId, getCurrentDate } from '@/lib/generators';

// ============================================
// Store State Interface
// ============================================

interface NotificationsState {
  notifications: Notificacion[];
  initialized: boolean;

  // Initialize
  initialize: () => void;

  // CRUD
  addNotification: (data: NotificacionCreate) => Notificacion;
  deleteNotification: (id: string) => void;

  // Read actions
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;

  // Getters
  getUnreadCount: () => number;
  getNotificationsByType: (tipo: TipoNotificacion) => Notificacion[];
  getNotificationById: (id: string) => Notificacion | undefined;
}

// ============================================
// Zustand Store Implementation
// ============================================

export const useNotificationsStore = create<NotificationsState>((set, get) => ({
  notifications: [],
  initialized: false,

  // ============================================
  // Initialize
  // ============================================

  initialize: () => {
    if (!get().initialized) {
      set({
        notifications: mockNotificaciones,
        initialized: true,
      });
    }
  },

  // ============================================
  // CRUD
  // ============================================

  addNotification: (notificationData) => {
    const now = getCurrentDate();
    const newNotification: Notificacion = {
      id: generateId('not'),
      tipo: notificationData.tipo,
      titulo: notificationData.titulo,
      mensaje: notificationData.mensaje,
      entidadId: notificationData.entidadId,
      entidadTipo: notificationData.entidadTipo,
      leida: false,
      fechaCreacion: now,
      accionUrl: notificationData.accionUrl,
      prioridad: notificationData.prioridad,
    };

    set((state) => ({
      notifications: [newNotification, ...state.notifications],
    }));

    return newNotification;
  },

  deleteNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    }));
  },

  // ============================================
  // Read Actions
  // ============================================

  markAsRead: (id) => {
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id
          ? { ...n, leida: true, fechaLeida: getCurrentDate() }
          : n
      ),
    }));
  },

  markAllAsRead: () => {
    const now = getCurrentDate();
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.leida ? n : { ...n, leida: true, fechaLeida: now }
      ),
    }));
  },

  // ============================================
  // Getters
  // ============================================

  getUnreadCount: () =>
    get().notifications.filter((n) => !n.leida).length,

  getNotificationsByType: (tipo) =>
    get().notifications
      .filter((n) => n.tipo === tipo)
      .sort((a, b) => new Date(b.fechaCreacion).getTime() - new Date(a.fechaCreacion).getTime()),

  getNotificationById: (id) =>
    get().notifications.find((n) => n.id === id),
}));

// ============================================
// Convenience Hooks
// ============================================

/**
 * Get all notifications
 */
export function useNotifications() {
  return useNotificationsStore((state) =>
    state.notifications.sort(
      (a, b) => new Date(b.fechaCreacion).getTime() - new Date(a.fechaCreacion).getTime()
    )
  );
}

/**
 * Get unread notifications
 */
export function useUnreadNotifications() {
  return useNotificationsStore((state) =>
    state.notifications
      .filter((n) => !n.leida)
      .sort((a, b) => new Date(b.fechaCreacion).getTime() - new Date(a.fechaCreacion).getTime())
  );
}

/**
 * Get unread count for badge
 */
export function useUnreadCount() {
  const notifications = useNotificationsStore((state) => state.notifications);
  return useMemo(() => notifications.filter(n => !n.leida).length, [notifications]);
}

/**
 * Get notifications by type
 */
export function useNotificationsByType(tipo: TipoNotificacion) {
  const notifications = useNotificationsStore((state) => state.notifications);
  return useMemo(() => notifications.filter(n => n.tipo === tipo), [notifications, tipo]);
}

/**
 * Get notification by ID
 */
export function useNotificationById(id: string) {
  return useNotificationsStore((state) => state.getNotificationById(id));
}

/**
 * Check if notifications store is initialized
 */
export function useNotificationsInitialized() {
  return useNotificationsStore((state) => state.initialized);
}

// ============================================
// Notification Generator Helpers
// ============================================

/**
 * Generate cotizacion_pendiente notification from order
 */
export function generateCotizacionPendienteNotification(
  ordenId: string,
  ordenNumero: string,
  clienteNombre: string,
  motivoIngreso: string
): NotificacionCreate {
  return {
    tipo: 'cotizacion_pendiente',
    titulo: 'Cotización pendiente de aprobación',
    mensaje: `La cotización para ${ordenNumero} (${motivoIngreso}) está esperando aprobación del cliente ${clienteNombre}.`,
    entidadId: ordenId,
    entidadTipo: 'orden',
    accionUrl: `/facturacion/cotizaciones?order=${ordenId}`,
    prioridad: 'warning',
  };
}

/**
 * Generate factura_vencida notification
 */
export function generateFacturaVencidaNotification(
  facturaId: string,
  facturaNumero: string,
  montoPendiente: number
): NotificacionCreate {
  return {
    tipo: 'factura_vencida',
    titulo: 'Factura vencida',
    mensaje: `La factura ${facturaNumero} tiene un saldo pendiente de S/. ${montoPendiente.toFixed(2)} y la fecha de vencimiento ha pasado.`,
    entidadId: facturaId,
    entidadTipo: 'factura',
    accionUrl: `/facturacion/facturas/${facturaId}`,
    prioridad: 'urgent',
  };
}

/**
 * Generate stock_bajo notification
 */
export function generateStockBajoNotification(
  repuestoId: string,
  repuestoNombre: string,
  stockActual: number,
  stockMinimo: number
): NotificacionCreate {
  return {
    tipo: 'stock_bajo',
    titulo: 'Stock bajo: ' + repuestoNombre,
    mensaje: `El repuesto ${repuestoNombre} tiene stock actual de ${stockActual} unidades, debajo del mínimo de ${stockMinimo}.`,
    entidadId: repuestoId,
    entidadTipo: 'repuesto',
    accionUrl: `/inventario?part=${repuestoId}`,
    prioridad: 'warning',
  };
}

/**
 * Generate orden_asignada notification
 */
export function generateOrdenAsignadaNotification(
  ordenId: string,
  ordenNumero: string,
  motivoIngreso: string,
  tecnicoId: string
): NotificacionCreate {
  return {
    tipo: 'orden_asignada',
    titulo: 'Nueva orden asignada',
    mensaje: `Se le ha asignado la orden ${ordenNumero} (${motivoIngreso}) para trabajo.`,
    entidadId: ordenId,
    entidadTipo: 'orden',
    accionUrl: `/kanban?order=${ordenId}`,
    prioridad: 'info',
  };
}