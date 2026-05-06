/**
 * Mock Movimientos (Stock Movements) Data
 * ~50 movements across 30 days
 * Based on MEGA_PLAN.md Section 9 - Inventario
 */

import type { MovimientoInventario, TipoMovimiento } from '@/types';

/**
 * Movement ID constants
 */
export const MOVIMIENTO_IDS = {
  entrada_01: 'mov-001',
  salida_01: 'mov-002',
  ajuste_01: 'mov-003',
};

/**
 * Helper to create movement
 */
function createMovimiento(
  id: string,
  repuestoId: string,
  tipo: TipoMovimiento,
  cantidad: number,
  motivo: string,
  usuarioId: string,
  fecha: Date,
  ordenId?: string
): MovimientoInventario {
  return {
    id,
    repuestoId,
    tipo,
    cantidad,
    motivo,
    ordenId,
    usuarioId,
    fecha,
  };
}

/**
 * Generate dates spread across 30 days
 */
function getDate(daysAgo: number): Date {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date;
}

export const mockMovimientos: MovimientoInventario[] = [
  // ============================================
  // ENTRADAS (20 movements) - Stock additions
  // ============================================
  
  // Recent entries (last 5 days)
  createMovimiento('mov-001', 'rep-001', 'entrada', 20, 'Compra proveedor AutoParts Peru', 'usr-001', getDate(2)),
  createMovimiento('mov-002', 'rep-002', 'entrada', 15, 'Compra proveedor AutoParts Peru', 'usr-001', getDate(2)),
  createMovimiento('mov-003', 'rep-013', 'entrada', 30, 'Reposición filtros de aceite Toyota', 'usr-001', getDate(1)),
  createMovimiento('mov-004', 'rep-014', 'entrada', 25, 'Reposición filtros de aceite Honda', 'usr-001', getDate(1)),
  createMovimiento('mov-005', 'rep-051', 'entrada', 25, 'Compra liquido de frenos DOT 4', 'usr-001', getDate(0)),
  
  // Week 1 entries
  createMovimiento('mov-006', 'rep-031', 'entrada', 10, 'Compra pastillas Bosch Toyota', 'usr-001', getDate(7)),
  createMovimiento('mov-007', 'rep-032', 'entrada', 8, 'Compra pastillas Bosch Honda', 'usr-001', getDate(7)),
  createMovimiento('mov-008', 'rep-043', 'entrada', 5, 'Reposición discos Brembo Toyota', 'usr-002', getDate(6)),
  createMovimiento('mov-009', 'rep-071', 'entrada', 50, 'Compra aceite Mobil 5W30', 'usr-001', getDate(5)),
  createMovimiento('mov-010', 'rep-072', 'entrada', 60, 'Compra aceite Castrol 10W40', 'usr-001', getDate(5)),
  
  // Week 2 entries
  createMovimiento('mov-011', 'rep-056', 'entrada', 4, 'Compra bomba de agua Toyota', 'usr-002', getDate(14)),
  createMovimiento('mov-012', 'rep-062', 'entrada', 10, 'Reposición bandas Gates Toyota', 'usr-001', getDate(13)),
  createMovimiento('mov-013', 'rep-076', 'entrada', 8, 'Compra baterias Bosch 45Ah', 'usr-001', getDate(12)),
  createMovimiento('mov-014', 'rep-077', 'entrada', 6, 'Compra baterias Bosch 60Ah', 'usr-001', getDate(12)),
  createMovimiento('mov-015', 'rep-085', 'entrada', 12, 'Compra faros LED Philips', 'usr-001', getDate(11)),
  
  // Week 3-4 entries
  createMovimiento('mov-016', 'rep-091', 'entrada', 20, 'Compra limpiaparabrisas Bosch', 'usr-001', getDate(21)),
  createMovimiento('mov-017', 'rep-006', 'entrada', 15, 'Reposición filtros aire Kia Rio', 'usr-001', getDate(22)),
  createMovimiento('mov-018', 'rep-023', 'entrada', 8, 'Compra filtros combustible Toyota', 'usr-001', getDate(25)),
  createMovimiento('mov-019', 'rep-040', 'entrada', 15, 'Compra pastillas Suzuki Swift', 'usr-001', getDate(27)),
  createMovimiento('mov-020', 'rep-100', 'entrada', 25, 'Compra rodamientos SKF', 'usr-001', getDate(28)),
  
  // ============================================
  // SALIDAS (25 movements) - Stock exits for orders
  // ============================================
  
  // Recent exits (last 5 days)
  createMovimiento('mov-021', 'rep-001', 'salida', 2, 'Orden ORD-2026-0015 - Toyota Corolla', 'usr-003', getDate(1), 'ord-015'),
  createMovimiento('mov-022', 'rep-013', 'salida', 2, 'Orden ORD-2026-0015 - Toyota Corolla', 'usr-003', getDate(1), 'ord-015'),
  createMovimiento('mov-023', 'rep-071', 'salida', 2, 'Orden ORD-2026-0015 - Toyota Corolla', 'usr-003', getDate(1), 'ord-015'),
  createMovimiento('mov-024', 'rep-031', 'salida', 1, 'Orden ORD-2026-0016 - Honda Civic', 'usr-004', getDate(2), 'ord-016'),
  createMovimiento('mov-025', 'rep-014', 'salida', 1, 'Orden ORD-2026-0016 - Honda Civic', 'usr-004', getDate(2), 'ord-016'),
  
  // Week 1 exits
  createMovimiento('mov-026', 'rep-051', 'salida', 2, 'Orden ORD-2026-0012 - Ford Focus', 'usr-003', getDate(5), 'ord-012'),
  createMovimiento('mov-027', 'rep-034', 'salida', 1, 'Orden ORD-2026-0012 - Ford Focus', 'usr-003', getDate(5), 'ord-012'),
  createMovimiento('mov-028', 'rep-046', 'salida', 2, 'Orden ORD-2026-0012 - Ford Focus', 'usr-003', getDate(5), 'ord-012'),
  createMovimiento('mov-029', 'rep-072', 'salida', 2, 'Orden ORD-2026-0013 - Nissan Sentra', 'usr-004', getDate(6), 'ord-013'),
  createMovimiento('mov-030', 'rep-003', 'salida', 1, 'Orden ORD-2026-0013 - Nissan Sentra', 'usr-004', getDate(6), 'ord-013'),
  
  // Week 2 exits
  createMovimiento('mov-031', 'rep-043', 'salida', 1, 'Orden ORD-2026-0010 - Toyota Corolla frenos', 'usr-003', getDate(10), 'ord-010'),
  createMovimiento('mov-032', 'rep-031', 'salida', 1, 'Orden ORD-2026-0010 - Toyota Corolla frenos', 'usr-003', getDate(10), 'ord-010'),
  createMovimiento('mov-033', 'rep-056', 'salida', 1, 'Orden ORD-2026-0011 - Honda Civic motor', 'usr-004', getDate(12), 'ord-011'),
  createMovimiento('mov-034', 'rep-062', 'salida', 1, 'Orden ORD-2026-0011 - Honda Civic motor', 'usr-004', getDate(12), 'ord-011'),
  createMovimiento('mov-035', 'rep-076', 'salida', 1, 'Orden ORD-2026-0014 - Kia Rio batería', 'usr-003', getDate(8), 'ord-014'),
  
  // Week 3 exits
  createMovimiento('mov-036', 'rep-085', 'salida', 2, 'Orden ORD-2026-0008 - Chevrolet Cruze', 'usr-004', getDate(15), 'ord-008'),
  createMovimiento('mov-037', 'rep-035', 'salida', 1, 'Orden ORD-2026-0008 - Chevrolet Cruze', 'usr-004', getDate(15), 'ord-008'),
  createMovimiento('mov-038', 'rep-071', 'salida', 3, 'Orden ORD-2026-0009 - Volkswagen Golf', 'usr-003', getDate(16), 'ord-009'),
  createMovimiento('mov-039', 'rep-038', 'salida', 1, 'Orden ORD-2026-0009 - Volkswagen Golf', 'usr-003', getDate(16), 'ord-009'),
  createMovimiento('mov-040', 'rep-049', 'salida', 1, 'Orden ORD-2026-0009 - Volkswagen Golf', 'usr-003', getDate(16), 'ord-009'),
  
  // Week 4 exits
  createMovimiento('mov-041', 'rep-091', 'salida', 2, 'Orden ORD-2026-0005 - Mazda 3', 'usr-004', getDate(20), 'ord-005'),
  createMovimiento('mov-042', 'rep-039', 'salida', 1, 'Orden ORD-2026-0006 - Suzuki Swift', 'usr-003', getDate(22), 'ord-006'),
  createMovimiento('mov-043', 'rep-040', 'salida', 1, 'Orden ORD-2026-0006 - Suzuki Swift', 'usr-003', getDate(22), 'ord-006'),
  createMovimiento('mov-044', 'rep-077', 'salida', 1, 'Orden ORD-2026-0007 - Mitsubishi Mirage', 'usr-004', getDate(24), 'ord-007'),
  createMovimiento('mov-045', 'rep-082', 'salida', 1, 'Orden ORD-2026-0004 - Toyota alternador', 'usr-003', getDate(27), 'ord-004'),
  
  // ============================================
  // AJUSTES (5 movements) - Manual adjustments
  // ============================================
  
  createMovimiento('mov-046', 'rep-011', 'ajuste', 3, 'Corrección de stock por daño en almacenamiento', 'usr-001', getDate(3)),
  createMovimiento('mov-047', 'rep-022', 'ajuste', 2, 'Ajuste por discrepancia en conteo físico', 'usr-001', getDate(10)),
  createMovimiento('mov-048', 'rep-041', 'ajuste', 1, 'Ajuste inicial - stock real encontrado', 'usr-001', getDate(15)),
  createMovimiento('mov-049', 'rep-066', 'ajuste', 3, 'Corrección por radiador dañado en transporte', 'usr-002', getDate(20)),
  createMovimiento('mov-050', 'rep-028', 'ajuste', 5, 'Ajuste por filtro defectuoso devuelto', 'usr-001', getDate(25)),
];

/**
 * Get movement by ID
 */
export function getMovimientoById(id: string): MovimientoInventario | undefined {
  return mockMovimientos.find(m => m.id === id);
}

/**
 * Get movements by part
 */
export function getMovimientosByRepuesto(repuestoId: string): MovimientoInventario[] {
  return mockMovimientos.filter(m => m.repuestoId === repuestoId);
}

/**
 * Get movements by order
 */
export function getMovimientosByOrden(ordenId: string): MovimientoInventario[] {
  return mockMovimientos.filter(m => m.ordenId === ordenId);
}

/**
 * Get movements by type
 */
export function getMovimientosByTipo(tipo: TipoMovimiento): MovimientoInventario[] {
  return mockMovimientos.filter(m => m.tipo === tipo);
}

/**
 * Get movements within date range
 */
export function getMovimientosByDateRange(startDate: Date, endDate: Date): MovimientoInventario[] {
  return mockMovimientos.filter(m => {
    const movDate = new Date(m.fecha);
    return movDate >= startDate && movDate <= endDate;
  });
}

/**
 * Get recent movements (last N days)
 */
export function getRecentMovimientos(days: number): MovimientoInventario[] {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  return mockMovimientos.filter(m => new Date(m.fecha) >= cutoff);
}

/**
 * Movement counts by type
 */
export const movimientoCountsByTipo = {
  entrada: mockMovimientos.filter(m => m.tipo === 'entrada').length,
  salida: mockMovimientos.filter(m => m.tipo === 'salida').length,
  ajuste: mockMovimientos.filter(m => m.tipo === 'ajuste').length,
  total: mockMovimientos.length,
};

/**
 * Calculate net stock change from movements for a part
 */
export function calculateNetStockChange(repuestoId: string): number {
  return mockMovimientos
    .filter(m => m.repuestoId === repuestoId)
    .reduce((net, m) => {
      if (m.tipo === 'entrada' || m.tipo === 'ajuste' && m.cantidad > 0) {
        return net + m.cantidad;
      }
      if (m.tipo === 'salida') {
        return net - m.cantidad;
      }
      return net;
    }, 0);
}