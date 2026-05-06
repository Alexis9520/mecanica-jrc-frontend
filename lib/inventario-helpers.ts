/**
 * Inventario Helpers
 * Utility functions for inventory operations and order integration
 * Based on Fase 3 - Inventario
 */

import { useInventarioStore } from '@/stores/inventario-store';
import type { Repuesto, MovimientoInventario } from '@/types';

// ============================================
// Stock Validation Helpers
// ============================================

/**
 * Validation result for stock availability
 */
interface StockValidationResult {
  valid: boolean;
  insufficient: Array<{
    repuesto: Repuesto;
    required: number;
    available: number;
  }>;
}

/**
 * Validate stock availability before order execution
 */
export function validarStockDisponible(
  repuestosUtilizados: Array<{ repuestoId: string; cantidad: number }>
): StockValidationResult {
  const state = useInventarioStore.getState();
  const insufficient: Array<{
    repuesto: Repuesto;
    required: number;
    available: number;
  }> = [];
  
  for (const item of repuestosUtilizados) {
    const repuesto = state.getRepuestoById(item.repuestoId);
    if (!repuesto) {
      insufficient.push({
        repuesto: { id: item.repuestoId, nombre: 'No encontrado', stockActual: 0, stockMinimo: 0 } as Repuesto,
        required: item.cantidad,
        available: 0,
      });
      continue;
    }
    
    if (repuesto.stockActual < item.cantidad) {
      insufficient.push({
        repuesto,
        required: item.cantidad,
        available: repuesto.stockActual,
      });
    }
  }
  
  return {
    valid: insufficient.length === 0,
    insufficient,
  };
}

// ============================================
// Order Integration Helpers
// ============================================

/**
 * Register stock exit for order
 */
export function registrarSalidaPorOrden(
  ordenId: string,
  repuestosUtilizados: Array<{ repuestoId: string; cantidad: number }>,
  usuarioId: string
): { success: boolean; errors: string[]; movimientos: MovimientoInventario[] } {
  const state = useInventarioStore.getState();
  const errors: string[] = [];
  const movimientos: MovimientoInventario[] = [];
  
  // First validate all stock
  const validation = validarStockDisponible(repuestosUtilizados);
  if (!validation.valid) {
    for (const item of validation.insufficient) {
      errors.push(`${item.repuesto.nombre}: requerido ${item.required}, disponible ${item.available}`);
    }
    return { success: false, errors, movimientos: [] };
  }
  
  // Register movements
  for (const item of repuestosUtilizados) {
    const repuesto = state.getRepuestoById(item.repuestoId);
    try {
      const movimiento = state.registrarMovimiento({
        repuestoId: item.repuestoId,
        tipo: 'salida',
        cantidad: item.cantidad,
        motivo: `Orden ${ordenId} - ${repuesto?.nombre || 'Repuesto'}`,
        ordenId,
        usuarioId,
      });
      movimientos.push(movimiento);
    } catch (error) {
      errors.push(`Error registrando movimiento para ${item.repuestoId}: ${error}`);
    }
  }
  
  return {
    success: errors.length === 0,
    errors,
    movimientos,
  };
}

/**
 * Get parts used in an order
 */
export function getRepuestosByOrden(ordenId: string): MovimientoInventario[] {
  const state = useInventarioStore.getState();
  return state.getMovimientosByOrden(ordenId);
}

/**
 * Calculate total cost of parts used in order
 */
export function calculateOrdenPartsCost(ordenId: string): number {
  const state = useInventarioStore.getState();
  const movimientos = state.getMovimientosByOrden(ordenId);
  
  return movimientos.reduce((total, m) => {
    const repuesto = state.getRepuestoById(m.repuestoId);
    if (repuesto && m.tipo === 'salida') {
      return total + (repuesto.precioVenta * m.cantidad);
    }
    return total;
  }, 0);
}

// ============================================
// Delete Validation Helpers
// ============================================

/**
 * Check if a part can be deleted
 */
export function canDeleteRepuesto(repuestoId: string): { canDelete: boolean; message: string } {
  const state = useInventarioStore.getState();
  const repuesto = state.getRepuestoById(repuestoId);
  
  if (!repuesto) {
    return { canDelete: false, message: 'Repuesto no encontrado' };
  }
  
  if (repuesto.stockActual > 0) {
    return { canDelete: false, message: `Repuesto tiene ${repuesto.stockActual} unidades en stock` };
  }
  
  // Check for recent movements (within last 30 days)
  const recentMovements = state.getMovimientosByRepuesto(repuestoId);
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  
  const hasRecentMovements = recentMovements.some(
    m => new Date(m.fecha) >= thirtyDaysAgo
  );
  
  if (hasRecentMovements) {
    return { canDelete: false, message: 'Repuesto tiene movimientos recientes' };
  }
  
  return { canDelete: true, message: '' };
}

/**
 * Check if a supplier can be deleted
 */
export function canDeleteProveedor(proveedorId: string): { canDelete: boolean; message: string } {
  const state = useInventarioStore.getState();
  const proveedor = state.getProveedorById(proveedorId);
  
  if (!proveedor) {
    return { canDelete: false, message: 'Proveedor no encontrado' };
  }
  
  const linkedParts = state.getPartsByProveedor(proveedorId);
  
  if (linkedParts.length > 0) {
    return { canDelete: false, message: `Proveedor tiene ${linkedParts.length} repuestos vinculados` };
  }
  
  return { canDelete: true, message: '' };
}

// ============================================
// Search and Filter Helpers
// ============================================

/**
 * Search repuestos by multiple fields
 */
export function searchRepuestos(query: string): Repuesto[] {
  const state = useInventarioStore.getState();
  const q = query.toLowerCase();
  
  return state.repuestos.filter((r) =>
    r.activo &&
    (r.codigo.toLowerCase().includes(q) ||
     r.nombre.toLowerCase().includes(q) ||
     r.marca?.toLowerCase().includes(q) ||
     r.descripcion?.toLowerCase().includes(q))
  );
}

/**
 * Filter repuestos by multiple criteria
 */
export function filterRepuestos(filters: {
  categoria?: string;
  proveedorId?: string;
  stockStatus?: 'all' | 'low' | 'out';
}): Repuesto[] {
  const state = useInventarioStore.getState();
  
  return state.repuestos.filter((r) => {
    if (!r.activo) return false;
    
    if (filters.categoria && r.categoria !== filters.categoria) return false;
    
    if (filters.proveedorId && r.proveedorId !== filters.proveedorId) return false;
    
    if (filters.stockStatus) {
      switch (filters.stockStatus) {
        case 'low':
          if (r.stockActual >= r.stockMinimo || r.stockActual === 0) return false;
          break;
        case 'out':
          if (r.stockActual > 0) return false;
          break;
      }
    }
    
    return true;
  });
}

// ============================================
// Statistics Helpers
// ============================================

/**
 * Get inventory statistics
 */
export function getInventoryStats() {
  const state = useInventarioStore.getState();
  const activeRepuestos = state.repuestos.filter(r => r.activo);
  
  return {
    totalParts: activeRepuestos.length,
    lowStockCount: state.lowStockParts.length,
    outOfStockCount: state.outOfStockParts.length,
    totalValue: state.totalStockValue,
    totalStock: activeRepuestos.reduce((sum, r) => sum + r.stockActual, 0),
    categoryCounts: {
      filtros: activeRepuestos.filter(r => r.categoria === 'filtros').length,
      frenos: activeRepuestos.filter(r => r.categoria === 'frenos').length,
      motor: activeRepuestos.filter(r => r.categoria === 'motor').length,
      electrico: activeRepuestos.filter(r => r.categoria === 'electrico').length,
      suspension: activeRepuestos.filter(r => r.categoria === 'suspension').length,
      accesorios: activeRepuestos.filter(r => r.categoria === 'accesorios').length,
      otros: activeRepuestos.filter(r => r.categoria === 'otros').length,
    },
  };
}

/**
 * Get supplier statistics
 */
export function getSupplierStats() {
  const state = useInventarioStore.getState();
  const activeProveedores = state.proveedores.filter(p => p.activo);
  
  return {
    totalSuppliers: activeProveedores.length,
    totalProducts: activeProveedores.reduce((sum, p) => sum + p.productos.length, 0),
    avgProductsPerSupplier: activeProveedores.length > 0
      ? Math.round(activeProveedores.reduce((sum, p) => sum + p.productos.length, 0) / activeProveedores.length)
      : 0,
  };
}