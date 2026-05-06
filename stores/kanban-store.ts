/**
 * Kanban Board Store
 * Manages orders state for the kanban board
 * Based on MEGA_PLAN.md Section 6 - Kanban Workflow
 */

'use client';

import { create } from 'zustand';
import { useMemo } from 'react';
import type { OrdenServicio, EstadoOrden, KanbanFilters, PrioridadOrden } from '@/types';
import { mockOrders } from '@/data/mock-orders';
import { initializeMockData } from '@/data';
import { generateId } from '@/lib/generators';

interface KanbanState {
  orders: OrdenServicio[];
  filters: KanbanFilters;
  selectedOrderId: string | null;
  initialized: boolean;
  
  // Actions
  initialize: () => void;
  addOrder: (order: Partial<OrdenServicio>) => void;
  setFilters: (filters: Partial<KanbanFilters>) => void;
  clearFilters: () => void;
  selectOrder: (orderId: string | null) => void;
  moveOrder: (orderId: string, newEstado: EstadoOrden, usuarioId: string) => void;
  updateOrder: (orderId: string, updates: Partial<OrdenServicio>) => void;
  assignTechnician: (orderId: string, tecnicoId: string, usuarioId: string) => void;
  getFilteredOrders: () => OrdenServicio[];
  getOrdersByState: (estado: EstadoOrden) => OrdenServicio[];
}

const DEFAULT_FILTERS: KanbanFilters = {
  search: undefined,
  estados: undefined,
  tecnicoId: undefined,
  clienteId: undefined,
  prioridad: undefined,
  fechaDesde: undefined,
  fechaHasta: undefined,
};

export const useKanbanStore = create<KanbanState>((set, get) => ({
  orders: [],
  filters: DEFAULT_FILTERS,
  selectedOrderId: null,
  initialized: false,
  
  initialize: () => {
    initializeMockData();
    set({ orders: mockOrders, initialized: true });
  },
  
  addOrder: (orderData) => {
    const newOrder: OrdenServicio = {
      id: orderData.id || generateId('order'),
      numero: orderData.numero || 'ORD-0001',
      clienteId: orderData.clienteId || '',
      activoId: orderData.activoId || '',
      motivoIngreso: orderData.motivoIngreso || '',
      descripcionProblema: orderData.descripcionProblema || '',
      prioridad: orderData.prioridad || 'normal',
      estado: orderData.estado || 'pendiente',
      recepcionistaId: orderData.recepcionistaId || '',
      tecnicoAsignadoId: orderData.tecnicoAsignadoId,
      fechaRecepcion: orderData.fechaRecepcion || new Date(),
      fechaEntrega: orderData.fechaEntrega,
      fechaActualizacion: orderData.fechaActualizacion || new Date(),
      fechaCreacion: orderData.fechaCreacion || new Date(),
      historialEstados: orderData.historialEstados || [{
        id: generateId('his'),
        estado: 'pendiente',
        fecha: new Date(),
        usuarioId: orderData.recepcionistaId || '',
        notas: 'Orden creada',
      }],
      cotizacion: orderData.cotizacion,
      imagenesDiagnostico: orderData.imagenesDiagnostico || [],
      checklistDiagnostico: orderData.checklistDiagnostico || [],
      checklistCalidad: orderData.checklistCalidad,
      notasInternas: orderData.notasInternas,
    };
    set((state) => ({ orders: [...state.orders, newOrder] }));
  },
  
  setFilters: (filters) => {
    set({ filters: { ...get().filters, ...filters } });
  },
  
  clearFilters: () => {
    set({ filters: DEFAULT_FILTERS });
  },
  
  selectOrder: (orderId) => {
    set({ selectedOrderId: orderId });
  },
  
  moveOrder: (orderId, newEstado, usuarioId) => {
    set((state) => ({
      orders: state.orders.map((order) => {
        if (order.id === orderId) {
          const historialEntry = {
            id: generateId('his'),
            estado: newEstado,
            fecha: new Date(),
            usuarioId,
            notas: `Movido a ${newEstado}`,
          };
          return {
            ...order,
            estado: newEstado,
            historialEstados: [...order.historialEstados, historialEntry],
            fechaActualizacion: new Date(),
          };
        }
        return order;
      }),
    }));
  },
  
  updateOrder: (orderId, updates) => {
    set((state) => ({
      orders: state.orders.map((order) =>
        order.id === orderId
          ? { ...order, ...updates, fechaActualizacion: new Date() }
          : order
      ),
    }));
  },
  
  assignTechnician: (orderId, tecnicoId, usuarioId) => {
    set((state) => ({
      orders: state.orders.map((order) => {
        if (order.id === orderId) {
          const historialEntry = {
            id: generateId('his'),
            estado: order.estado,
            fecha: new Date(),
            usuarioId,
            notas: `Asignado técnico: ${tecnicoId}`,
          };
          return {
            ...order,
            tecnicoAsignadoId: tecnicoId,
            historialEstados: [...order.historialEstados, historialEntry],
            fechaActualizacion: new Date(),
          };
        }
        return order;
      }),
    }));
  },
  
  getFilteredOrders: () => {
    const { orders, filters } = get();
    return orders.filter((order) => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesNumber = order.numero.toLowerCase().includes(searchLower);
        const matchesMotivo = order.motivoIngreso.toLowerCase().includes(searchLower);
        if (!matchesNumber && !matchesMotivo) return false;
      }
      
      // Estado filter (array)
      if (filters.estados && filters.estados.length > 0) {
        if (!filters.estados.includes(order.estado)) return false;
      }
      
      // Tecnico filter
      if (filters.tecnicoId && order.tecnicoAsignadoId !== filters.tecnicoId) return false;
      
      // Cliente filter
      if (filters.clienteId && order.clienteId !== filters.clienteId) return false;
      
      // Prioridad filter (array)
      if (filters.prioridad && filters.prioridad.length > 0) {
        if (!filters.prioridad.includes(order.prioridad)) return false;
      }
      
      // Date filters
      if (filters.fechaDesde) {
        const desde = new Date(filters.fechaDesde);
        if (order.fechaRecepcion < desde) return false;
      }
      if (filters.fechaHasta) {
        const hasta = new Date(filters.fechaHasta);
        if (order.fechaRecepcion > hasta) return false;
      }
      
      return true;
    });
  },
  
  getOrdersByState: (estado) => {
    return get().orders.filter((order) => order.estado === estado);
  },
}));

// ============================================
// Convenience Hooks
// ============================================

/**
 * Get all orders
 */
export function useOrders() {
  return useKanbanStore((state) => state.orders);
}

/**
 * Get filtered orders (memoized selector)
 */
export function useFilteredOrders() {
  const orders = useKanbanStore((state) => state.orders);
  const filters = useKanbanStore((state) => state.filters);
  return useMemo(() => {
    return orders.filter(order => {
      // Apply all filters
      if (filters.estados && filters.estados.length > 0 && !filters.estados.includes(order.estado)) return false;
      if (filters.prioridad && filters.prioridad.length > 0 && !filters.prioridad.includes(order.prioridad)) return false;
      if (filters.tecnicoId && order.tecnicoAsignadoId !== filters.tecnicoId) return false;
      if (filters.clienteId && order.clienteId !== filters.clienteId) return false;
      if (filters.search) {
        const search = filters.search.toLowerCase();
        const matchNumero = order.numero.toLowerCase().includes(search);
        if (!matchNumero) return false;
      }
      return true;
    });
  }, [orders, filters]);
}

/**
 * Get selected order
 */
export function useSelectedOrder() {
  const orderId = useKanbanStore((state) => state.selectedOrderId);
  const orders = useKanbanStore((state) => state.orders);
  return orderId ? orders.find(o => o.id === orderId) : null;
}

/**
 * Get current filters
 */
export function useKanbanFilters() {
  return useKanbanStore((state) => state.filters);
}

/**
 * Get orders for a specific kanban column
 */
export function useOrdersByEstado(estado: EstadoOrden) {
  const orders = useKanbanStore((state) => state.orders);
  return useMemo(() => orders.filter(o => o.estado === estado), [orders, estado]);
}

/**
 * Get orders count by state
 */
export function useOrdersCountByState(estado: EstadoOrden) {
  const orders = useKanbanStore((state) => state.orders);
  return useMemo(() => orders.filter(o => o.estado === estado).length, [orders, estado]);
}

/**
 * Check if store is initialized
 */
export function useKanbanInitialized() {
  return useKanbanStore((state) => state.initialized);
}

/**
 * Get order by ID
 */
export function useOrderById(orderId: string) {
  const orders = useKanbanStore((state) => state.orders);
  return useMemo(() => orders.find(o => o.id === orderId), [orders, orderId]);
}

// ============================================
// Kanban Stats Hooks
// ============================================

/**
 * Get active orders count (not delivered or canceled)
 */
export function useActiveOrdersCount() {
  const orders = useKanbanStore((state) => state.orders);
  return useMemo(() => 
    orders.filter(o => o.estado !== 'entregado' && o.estado !== 'cancelado').length,
    [orders]
  );
}

/**
 * Get orders by priority count
 */
export function useOrdersCountByPriority(prioridad: PrioridadOrden) {
  const orders = useKanbanStore((state) => state.orders);
  return useMemo(() => orders.filter(o => o.prioridad === prioridad).length, [orders, prioridad]);
}

/**
 * Get urgent orders
 */
export function useUrgentOrders() {
  const orders = useKanbanStore((state) => state.orders);
  return useMemo(() => 
    orders.filter(o => o.prioridad === 'urgente' && o.estado !== 'entregado' && o.estado !== 'cancelado'),
    [orders]
  );
}

/**
 * Get pending orders (pendiente state)
 */
export function usePendingOrders() {
  const orders = useKanbanStore((state) => state.orders);
  return useMemo(() => orders.filter(o => o.estado === 'pendiente'), [orders]);
}