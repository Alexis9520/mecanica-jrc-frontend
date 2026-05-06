/**
 * Mock Pagos Data
 * 4 payment records with diverse methods
 * Based on Fase 5 Spec Section 2.2
 */

import type { Pago, MetodoPago } from '@/types';

// ============================================
// Mock Pagos
// ============================================

export const mockPagos: Pago[] = [
  // pag-001: Full payment for FAC-2026-0001
  {
    id: 'pag-001',
    facturaId: 'fac-001',
    monto: 850,
    metodo: 'efectivo',
    referencia: 'REC-001',
    fechaPago: new Date('2026-04-10T18:30:00'),
    registradoPor: 'user-009',
    notas: 'Pago completo al momento de entrega',
    fechaCreacion: new Date('2026-04-10T18:30:00'),
  },
  
  // pag-002: Partial payment for FAC-2026-0002 (tarjeta)
  {
    id: 'pag-002',
    facturaId: 'fac-002',
    monto: 600,
    metodo: 'tarjeta',
    referencia: 'TAR-4521-****-7890',
    fechaPago: new Date('2026-04-09T15:00:00'),
    registradoPor: 'user-010',
    notas: 'Pago inicial con tarjeta de crédito Visa',
    fechaCreacion: new Date('2026-04-09T15:00:00'),
  },
  
  // pag-003: Second partial payment for FAC-2026-0002 (transferencia)
  {
    id: 'pag-003',
    facturaId: 'fac-002',
    monto: 300,
    metodo: 'transferencia',
    referencia: 'TRF-2026-015',
    fechaPago: new Date('2026-04-12T10:00:00'),
    registradoPor: 'user-009',
    notas: 'Transferencia bancaria BCP - cuenta 123-456-789',
    fechaCreacion: new Date('2026-04-12T10:00:00'),
  },
  
  // pag-004: Small payment for FAC-2026-0004 (vencido)
  {
    id: 'pag-004',
    facturaId: 'fac-004',
    monto: 200,
    metodo: 'efectivo',
    referencia: 'REC-089',
    fechaPago: new Date('2026-04-02T10:00:00'),
    registradoPor: 'user-009',
    notas: 'Pago inicial pequeño - cliente promete completar',
    fechaCreacion: new Date('2026-04-02T10:00:00'),
  },
];

// ============================================
// Helper Functions
// ============================================

/**
 * Get pago by ID
 */
export function getPagoById(id: string): Pago | undefined {
  return mockPagos.find(p => p.id === id);
}

/**
 * Get pagos by factura ID
 */
export function getPagosByFactura(facturaId: string): Pago[] {
  return mockPagos
    .filter(p => p.facturaId === facturaId)
    .sort((a, b) => new Date(b.fechaPago).getTime() - new Date(a.fechaPago).getTime());
}

/**
 * Get pagos by metodo
 */
export function getPagosByMetodo(metodo: MetodoPago): Pago[] {
  return mockPagos.filter(p => p.metodo === metodo);
}

/**
 * Get pagos by registrador
 */
export function getPagosByRegistrador(usuarioId: string): Pago[] {
  return mockPagos.filter(p => p.registradoPor === usuarioId);
}

/**
 * Get total pagado by factura
 */
export function getTotalPagadoByFactura(facturaId: string): number {
  return mockPagos
    .filter(p => p.facturaId === facturaId)
    .reduce((sum, p) => sum + p.monto, 0);
}

/**
 * Pagos summary
 */
export const pagosSummary = {
  totalPagado: mockPagos.reduce((sum, p) => sum + p.monto, 0),
  porMetodo: {
    efectivo: mockPagos.filter(p => p.metodo === 'efectivo').reduce((sum, p) => sum + p.monto, 0),
    tarjeta: mockPagos.filter(p => p.metodo === 'tarjeta').reduce((sum, p) => sum + p.monto, 0),
    transferencia: mockPagos.filter(p => p.metodo === 'transferencia').reduce((sum, p) => sum + p.monto, 0),
    credito: mockPagos.filter(p => p.metodo === 'credito').reduce((sum, p) => sum + p.monto, 0),
  },
  count: mockPagos.length,
};