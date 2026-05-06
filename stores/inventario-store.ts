/**
 * Inventario Store
 * Zustand store for inventory CRUD and stock movements
 * Based on Fase 3 - Inventario
 * 
 * ARCHITECTURE: Computed values are memoized in state to prevent
 * infinite loops when used in React components. Never use inline
 * functions (like .filter()) in Zustand selectors.
 */

'use client';

import { create } from 'zustand';
import { mockRepuestos } from '@/data/mock-repuestos';
import { mockProveedores } from '@/data/mock-proveedores';
import { mockMovimientos } from '@/data/mock-movimientos';
import type { 
  Repuesto, 
  Proveedor, 
  MovimientoInventario,
  CategoriaRepuesto,
  TipoMovimiento 
} from '@/types';
import { generateId, getCurrentDate } from '@/lib/generators';

// ============================================
// Store State Interface
// ============================================

interface InventarioState {
  // Raw data
  repuestos: Repuesto[];
  proveedores: Proveedor[];
  movimientos: MovimientoInventario[];
  initialized: boolean;

  // Memoized computed values (stored in state to prevent infinite loops)
  activeRepuestos: Repuesto[];
  activeProveedores: Proveedor[];
  lowStockParts: Repuesto[];
  outOfStockParts: Repuesto[];
  totalStockValue: number;
  totalPartsCount: number;

  // Repuesto CRUD
  addRepuesto: (data: Omit<Repuesto, 'id' | 'fechaCreacion' | 'fechaActualizacion'>) => Repuesto;
  updateRepuesto: (id: string, updates: Partial<Repuesto>) => void;
  deleteRepuesto: (id: string) => { success: boolean; message: string };
  getRepuestoById: (id: string) => Repuesto | undefined;
  getRepuestoByCodigo: (codigo: string) => Repuesto | undefined;
  getRepuestosByCategoria: (categoria: CategoriaRepuesto) => Repuesto[];

  // Proveedor CRUD
  addProveedor: (data: Omit<Proveedor, 'id'>) => Proveedor;
  updateProveedor: (id: string, updates: Partial<Proveedor>) => void;
  deleteProveedor: (id: string) => { success: boolean; message: string };
  getProveedorById: (id: string) => Proveedor | undefined;
  searchProveedores: (query: string) => Proveedor[];
  getPartsByProveedor: (proveedorId: string) => Repuesto[];

  // Movimientos
  registrarMovimiento: (data: Omit<MovimientoInventario, 'id' | 'fecha'>) => MovimientoInventario;
  getMovimientosByRepuesto: (repuestoId: string) => MovimientoInventario[];
  getMovimientosByOrden: (ordenId: string) => MovimientoInventario[];
  getMovimientosByTipo: (tipo: TipoMovimiento) => MovimientoInventario[];
  getRecentMovimientos: (days: number) => MovimientoInventario[];

  // Recompute computed values
  recomputeComputedValues: () => void;

  // Initialize
  initialize: () => void;
}

// ============================================
// Helper: Compute all derived values
// ============================================

function computeActiveRepuestos(repuestos: Repuesto[]): Repuesto[] {
  return repuestos.filter(r => r.activo);
}

function computeActiveProveedores(proveedores: Proveedor[]): Proveedor[] {
  return proveedores.filter(p => p.activo);
}

function computeLowStockParts(repuestos: Repuesto[]): Repuesto[] {
  return repuestos.filter(r => r.activo && r.stockActual < r.stockMinimo && r.stockActual > 0);
}

function computeOutOfStockParts(repuestos: Repuesto[]): Repuesto[] {
  return repuestos.filter(r => r.activo && r.stockActual === 0);
}

function computeTotalStockValue(repuestos: Repuesto[]): number {
  return repuestos
    .filter(r => r.activo)
    .reduce((total, r) => total + (r.precioVenta * r.stockActual), 0);
}

function computeTotalPartsCount(repuestos: Repuesto[]): number {
  return repuestos.filter(r => r.activo).length;
}

// ============================================
// Zustand Store Implementation
// ============================================

export const useInventarioStore = create<InventarioState>((set, get) => ({
  // Raw data (empty initially)
  repuestos: [],
  proveedores: [],
  movimientos: [],
  initialized: false,

  // Memoized computed values (empty/zero initially)
  activeRepuestos: [],
  activeProveedores: [],
  lowStockParts: [],
  outOfStockParts: [],
  totalStockValue: 0,
  totalPartsCount: 0,

  // ============================================
  // Initialize
  // ============================================
  
  initialize: () => {
    if (!get().initialized) {
      set({
        repuestos: mockRepuestos,
        proveedores: mockProveedores,
        movimientos: mockMovimientos,
        initialized: true,
      });
      // Compute derived values after initialization
      get().recomputeComputedValues();
    }
  },

  // ============================================
  // Recompute Computed Values
  // ============================================

  recomputeComputedValues: () => {
    const repuestos = get().repuestos;
    const proveedores = get().proveedores;

    set({
      activeRepuestos: computeActiveRepuestos(repuestos),
      activeProveedores: computeActiveProveedores(proveedores),
      lowStockParts: computeLowStockParts(repuestos),
      outOfStockParts: computeOutOfStockParts(repuestos),
      totalStockValue: computeTotalStockValue(repuestos),
      totalPartsCount: computeTotalPartsCount(repuestos),
    });
  },

  // ============================================
  // Repuesto CRUD
  // ============================================

  addRepuesto: (repuestoData) => {
    const newRepuesto: Repuesto = {
      ...repuestoData,
      id: generateId('rep'),
      fechaCreacion: getCurrentDate(),
      fechaActualizacion: getCurrentDate(),
    };
    set((state) => ({ repuestos: [...state.repuestos, newRepuesto] }));
    get().recomputeComputedValues();
    return newRepuesto;
  },

  updateRepuesto: (id, updates) => {
    set((state) => ({
      repuestos: state.repuestos.map((r) =>
        r.id === id 
          ? { ...r, ...updates, fechaActualizacion: getCurrentDate() }
          : r
      ),
    }));
    get().recomputeComputedValues();
  },

  deleteRepuesto: (id) => {
    const repuesto = get().repuestos.find(r => r.id === id);
    if (!repuesto) {
      return { success: false, message: 'Repuesto no encontrado' };
    }
    
    // Check if part has stock
    if (repuesto.stockActual > 0) {
      return { success: false, message: `Repuesto tiene ${repuesto.stockActual} unidades en stock` };
    }
    
    // Soft delete instead of hard delete
    set((state) => ({
      repuestos: state.repuestos.map((r) =>
        r.id === id ? { ...r, activo: false, fechaActualizacion: getCurrentDate() } : r
      ),
    }));
    get().recomputeComputedValues();
    
    return { success: true, message: 'Repuesto desactivado' };
  },

  getRepuestoById: (id) => get().repuestos.find((r) => r.id === id && r.activo),
  
  getRepuestoByCodigo: (codigo) => get().repuestos.find((r) => r.codigo === codigo && r.activo),
  
  getRepuestosByCategoria: (categoria) => 
    get().repuestos.filter((r) => r.categoria === categoria && r.activo),

  // ============================================
  // Proveedor CRUD
  // ============================================

  addProveedor: (proveedorData) => {
    const newProveedor: Proveedor = {
      ...proveedorData,
      id: generateId('prov'),
      productos: proveedorData.productos || [],
    };
    set((state) => ({ proveedores: [...state.proveedores, newProveedor] }));
    get().recomputeComputedValues();
    return newProveedor;
  },

  updateProveedor: (id, updates) => {
    set((state) => ({
      proveedores: state.proveedores.map((p) =>
        p.id === id ? { ...p, ...updates } : p
      ),
    }));
    get().recomputeComputedValues();
  },

  deleteProveedor: (id) => {
    const proveedor = get().proveedores.find(p => p.id === id);
    if (!proveedor) {
      return { success: false, message: 'Proveedor no encontrado' };
    }
    
    // Check if supplier has linked parts
    const linkedParts = get().repuestos.filter(r => r.proveedorId === id && r.activo);
    if (linkedParts.length > 0) {
      return { success: false, message: `Proveedor tiene ${linkedParts.length} repuestos vinculados` };
    }
    
    // Soft delete
    set((state) => ({
      proveedores: state.proveedores.map((p) =>
        p.id === id ? { ...p, activo: false } : p
      ),
    }));
    get().recomputeComputedValues();
    
    return { success: true, message: 'Proveedor desactivado' };
  },

  getProveedorById: (id) => get().proveedores.find((p) => p.id === id && p.activo),

  searchProveedores: (query) => {
    const q = query.toLowerCase();
    return get().proveedores.filter((p) =>
      p.activo &&
      (p.nombre.toLowerCase().includes(q) ||
       p.contacto.toLowerCase().includes(q))
    );
  },

  getPartsByProveedor: (proveedorId) =>
    get().repuestos.filter((r) => r.proveedorId === proveedorId && r.activo),

  // ============================================
  // Movimientos
  // ============================================

  registrarMovimiento: (movimientoData) => {
    const repuesto = get().getRepuestoById(movimientoData.repuestoId);
    
    if (!repuesto) {
      throw new Error('Repuesto no encontrado');
    }
    
    // Validate stock for salida
    if (movimientoData.tipo === 'salida' && movimientoData.cantidad > repuesto.stockActual) {
      throw new Error(`Stock insuficiente (actual: ${repuesto.stockActual})`);
    }
    
    const newMovimiento: MovimientoInventario = {
      ...movimientoData,
      id: generateId('mov'),
      fecha: getCurrentDate(),
    };
    
    // Update stock based on movement type
    let newStock = repuesto.stockActual;
    switch (movimientoData.tipo) {
      case 'entrada':
        newStock += movimientoData.cantidad;
        break;
      case 'salida':
        newStock -= movimientoData.cantidad;
        break;
      case 'ajuste':
        // Ajuste sets the stock directly to the quantity
        newStock = movimientoData.cantidad;
        break;
    }
    
    // Update repuesto stock
    set((state) => ({
      movimientos: [...state.movimientos, newMovimiento],
      repuestos: state.repuestos.map((r) =>
        r.id === movimientoData.repuestoId
          ? { ...r, stockActual: Math.max(0, newStock), fechaActualizacion: getCurrentDate() }
          : r
      ),
    }));
    
    // Recompute derived values (stock changes affect lowStockParts, totalStockValue, etc.)
    get().recomputeComputedValues();
    
    return newMovimiento;
  },

  getMovimientosByRepuesto: (repuestoId) => 
    get().movimientos.filter((m) => m.repuestoId === repuestoId)
      .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()),
  
  getMovimientosByOrden: (ordenId) =>
    get().movimientos.filter((m) => m.ordenId === ordenId)
      .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()),
  
  getMovimientosByTipo: (tipo) =>
    get().movimientos.filter((m) => m.tipo === tipo)
      .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()),
  
  getRecentMovimientos: (days) => {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    return get().movimientos
      .filter((m) => new Date(m.fecha) >= cutoff)
      .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());
  },
}));

// ============================================
// Convenience Hooks (direct state selection)
// ============================================

/**
 * Get active repuestos (memoized)
 */
export function useRepuestos() {
  return useInventarioStore((state) => state.activeRepuestos);
}

/**
 * Get active proveedores (memoized)
 */
export function useProveedores() {
  return useInventarioStore((state) => state.activeProveedores);
}

/**
 * Get all movimientos
 */
export function useMovimientos() {
  return useInventarioStore((state) => state.movimientos);
}

/**
 * Get low stock parts (memoized)
 */
export function useLowStockParts() {
  return useInventarioStore((state) => state.lowStockParts);
}

/**
 * Get out of stock parts (memoized)
 */
export function useOutOfStockParts() {
  return useInventarioStore((state) => state.outOfStockParts);
}

/**
 * Get total stock value (memoized)
 */
export function useTotalStockValue() {
  return useInventarioStore((state) => state.totalStockValue);
}

/**
 * Get total parts count (memoized)
 */
export function useTotalPartsCount() {
  return useInventarioStore((state) => state.totalPartsCount);
}

/**
 * Get repuesto by ID (returns function for lookup)
 */
export function useGetRepuestoById() {
  return useInventarioStore((state) => state.getRepuestoById);
}

/**
 * Get proveedor by ID (returns function for lookup)
 */
export function useGetProveedorById() {
  return useInventarioStore((state) => state.getProveedorById);
}

/**
 * Get movements for a part (returns function for lookup)
 */
export function useGetMovimientosByRepuesto() {
  return useInventarioStore((state) => state.getMovimientosByRepuesto);
}

/**
 * Get parts by proveedor (returns function for lookup)
 */
export function useGetPartsByProveedor() {
  return useInventarioStore((state) => state.getPartsByProveedor);
}

/**
 * Check if inventario store is initialized
 */
export function useInventarioInitialized() {
  return useInventarioStore((state) => state.initialized);
}