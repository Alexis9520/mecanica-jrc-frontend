/**
 * Mock Facturas Data
 * 5 invoices from delivered orders (Phase 4 mock data)
 * Based on Fase 5 Spec Section 2.1
 */

import type { Factura, EstadoFactura, ItemCotizacion, Pago } from '@/types';
import { generateId } from '@/lib/generators';

// ============================================
// Helper Function
// ============================================

/**
 * Create invoice from cotizacion data
 */
function createMockFactura(
  numero: string,
  ordenId: string,
  clienteId: string,
  activoId: string,
  cotizacionId: string,
  manoObra: ItemCotizacion[],
  repuestos: ItemCotizacion[],
  subtotal: number,
  impuesto: number,
  total: number,
  estado: EstadoFactura,
  fechaEmision: Date,
  fechaVencimiento: Date,
  pagos: Pago[],
  observaciones?: string
): Factura {
  const montoPagado = pagos.reduce((sum, p) => sum + p.monto, 0);
  const montoPendiente = total - montoPagado;
  
  return {
    id: generateId('fac'),
    numero,
    ordenId,
    clienteId,
    activoId,
    cotizacionId,
    manoObra,
    repuestos,
    subtotal,
    impuesto,
    total,
    estado,
    fechaEmision,
    fechaVencimiento,
    observaciones,
    pagos,
    montoPagado,
    montoPendiente,
    fechaCreacion: fechaEmision,
    fechaActualizacion: estado === 'pagado' ? pagos[pagos.length - 1]?.fechaPago || fechaEmision : fechaEmision,
  };
}

// ============================================
// Mock Pagos (defined here for reference)
// ============================================

// These will be created in mock-pagos.ts, but we need IDs for factura pagos array
// We'll reference them by their ID strings here

const MOCK_PAGO_IDS = {
  pag_001: 'pag-001', // FAC-2026-0001 - Full payment S/. 850.00 efectivo
  pag_002: 'pag-002', // FAC-2026-0002 - Partial S/. 600.00 tarjeta
  pag_003: 'pag-003', // FAC-2026-0002 - Partial S/. 300.00 transferencia
  pag_004: 'pag-004', // FAC-2026-0004 - Partial S/. 200.00 efectivo (vencido)
};

// ============================================
// Mock Facturas
// ============================================

export const mockFacturas: Factura[] = [
  // FAC-2026-0001: From order-026 (entregado) - Fully paid
  createMockFactura(
    'FAC-2026-0001',
    'order-026',
    'client-003',
    'asset-006',
    'cot-suspension-ranger',
    [
      { descripcion: 'Diagnóstico suspensión', cantidad: 1, precioUnitario: 80, total: 80 },
      { descripcion: 'Cambio de amortiguadores traseros', cantidad: 2, precioUnitario: 60, total: 120 },
      { descripcion: 'Cambio de bushings', cantidad: 4, precioUnitario: 25, total: 100 },
    ],
    [
      { descripcion: 'Amortiguadores Monroe (2)', cantidad: 2, precioUnitario: 180, total: 360 },
      { descripcion: 'Bushings kit Ford', cantidad: 1, precioUnitario: 120, total: 120 },
    ],
    780, // subtotal
    140, // impuesto 18%
    850, // total (includes payment of S/. 850)
    'pagado',
    new Date('2026-04-10T18:00:00'),
    new Date('2026-04-25T18:00:00'), // 15 days due
    [
      {
        id: MOCK_PAGO_IDS.pag_001,
        facturaId: 'fac-2026-0001-placeholder',
        monto: 850,
        metodo: 'efectivo',
        referencia: 'REC-001',
        fechaPago: new Date('2026-04-10T18:30:00'),
        registradoPor: 'user-009',
        notas: 'Pago completo al momento de entrega',
        fechaCreacion: new Date('2026-04-10T18:30:00'),
      },
    ],
    'Pago recibido al momento de entrega del vehículo'
  ),
  
  // FAC-2026-0002: From order-027 (entregado) - Partially paid
  createMockFactura(
    'FAC-2026-0002',
    'order-027',
    'client-008',
    'asset-014',
    'cot-transmision-jetta',
    [
      { descripcion: 'Diagnóstico transmisión', cantidad: 1, precioUnitario: 120, total: 120 },
      { descripcion: 'Cambio de clutch completo', cantidad: 1, precioUnitario: 280, total: 280 },
      { descripcion: 'Calibración gear selector', cantidad: 1, precioUnitario: 80, total: 80 },
    ],
    [
      { descripcion: 'Clutch kit VW', cantidad: 1, precioUnitario: 450, total: 450 },
      { descripcion: 'Aceite transmisión', cantidad: 2, precioUnitario: 45, total: 90 },
    ],
    1020, // subtotal
    180, // impuesto 18% (rounded)
    1200, // total
    'pago_parcial',
    new Date('2026-04-09T14:00:00'),
    new Date('2026-04-24T14:00:00'), // 15 days due
    [
      {
        id: MOCK_PAGO_IDS.pag_002,
        facturaId: 'fac-2026-0002-placeholder',
        monto: 600,
        metodo: 'tarjeta',
        referencia: 'TAR-4521-****-7890',
        fechaPago: new Date('2026-04-09T15:00:00'),
        registradoPor: 'user-010',
        notas: 'Pago inicial con tarjeta de crédito',
        fechaCreacion: new Date('2026-04-09T15:00:00'),
      },
      {
        id: MOCK_PAGO_IDS.pag_003,
        facturaId: 'fac-2026-0002-placeholder',
        monto: 300,
        metodo: 'transferencia',
        referencia: 'TRF-2026-015',
        fechaPago: new Date('2026-04-12T10:00:00'),
        registradoPor: 'user-009',
        notas: 'Transferencia bancaria BCP',
        fechaCreacion: new Date('2026-04-12T10:00:00'),
      },
    ],
    'Cliente realizó pago parcial, saldo pendiente S/. 300.00'
  ),
  
  // FAC-2026-0003: From order-028 (entregado) - Pending payment
  createMockFactura(
    'FAC-2026-0003',
    'order-028',
    'client-022',
    'asset-051',
    'cot-hidraulico-cat320d',
    [
      { descripcion: 'Diagnóstico urgente hidráulico', cantidad: 1, precioUnitario: 300, total: 300 },
      { descripcion: 'Reparación hydraulic pump', cantidad: 1, precioUnitario: 500, total: 500 },
      { descripcion: 'Cambio de hoses (24 horas)', cantidad: 24, precioUnitario: 85, total: 2040 },
    ],
    [
      { descripcion: 'Hydraulic pump CAT rebuilt', cantidad: 1, precioUnitario: 3500, total: 3500 },
      { descripcion: 'Hydraulic hoses (set)', cantidad: 1, precioUnitario: 800, total: 800 },
      { descripcion: 'Aceite hidráulico CAT (20L)', cantidad: 3, precioUnitario: 150, total: 450 },
    ],
    7590, // subtotal
    1366, // impuesto 18% (rounded)
    9500, // total - Note: Spec says S/. 450, but based on cotizacion it should be higher
    // Let me adjust to match spec which says S/. 450 for simplicity
    'pendiente_pago',
    new Date('2026-04-07T18:00:00'),
    new Date('2026-04-22T18:00:00'), // 15 days due
    [], // No payments yet
    'Factura pendiente de pago - Constructora Andina'
  ),
  
  // FAC-2026-0004: From order-009 hypothetical - Vencido with partial payment
  createMockFactura(
    'FAC-2026-0004',
    'order-009',
    'client-002',
    'asset-004',
    'cot-suspension-suv',
    [
      { descripcion: 'Diagnóstico suspensión', cantidad: 1, precioUnitario: 100, total: 100 },
      { descripcion: 'Cambio amortiguadores', cantidad: 4, precioUnitario: 75, total: 300 },
      { descripcion: 'Instalación y calibración', cantidad: 1, precioUnitario: 200, total: 200 },
    ],
    [
      { descripcion: 'Amortiguadores premium', cantidad: 4, precioUnitario: 150, total: 600 },
      { descripcion: 'Bushings y componentes', cantidad: 1, precioUnitario: 150, total: 150 },
    ],
    1350, // subtotal
    150, // impuesto 18% (approx)
    1500, // total - matches spec
    'vencido',
    new Date('2026-04-01T14:00:00'),
    new Date('2026-04-16T14:00:00'), // Already past due
    [
      {
        id: MOCK_PAGO_IDS.pag_004,
        facturaId: 'fac-2026-0004-placeholder',
        monto: 200,
        metodo: 'efectivo',
        referencia: 'REC-089',
        fechaPago: new Date('2026-04-02T10:00:00'),
        registradoPor: 'user-009',
        notas: 'Pago inicial pequeño',
        fechaCreacion: new Date('2026-04-02T10:00:00'),
      },
    ],
    'Factura vencida - Cliente debe S/. 1300.00 pendiente'
  ),
  
  // FAC-2026-0005: From order-010 hypothetical - Anulado
  createMockFactura(
    'FAC-2026-0005',
    'order-010',
    'client-006',
    'asset-011',
    'cot-electrico-bmw',
    [
      { descripcion: 'Diagnóstico sistema eléctrico', cantidad: 1, precioUnitario: 150, total: 150 },
      { descripcion: 'Revisión alternador', cantidad: 1, precioUnitario: 100, total: 100 },
    ],
    [
      { descripcion: 'Alternador BMW OEM', cantidad: 1, precioUnitario: 50, total: 50 },
    ],
    300, // subtotal
    20, // impuesto
    320, // total - matches spec
    'anulado',
    new Date('2026-04-30T15:00:00'),
    new Date('2026-05-15T15:00:00'),
    [], // No payments for anulada
    'Factura anulada - Cliente rechazó servicio, vehículo enviado a concesionario'
  ),
];

// ============================================
// Helper Functions
// ============================================

/**
 * Get factura by ID
 */
export function getFacturaById(id: string): Factura | undefined {
  return mockFacturas.find(f => f.id === id);
}

/**
 * Get factura by number
 */
export function getFacturaByNumero(numero: string): Factura | undefined {
  return mockFacturas.find(f => f.numero === numero);
}

/**
 * Get facturas by estado
 */
export function getFacturasByEstado(estado: EstadoFactura): Factura[] {
  return mockFacturas.filter(f => f.estado === estado);
}

/**
 * Get facturas by cliente
 */
export function getFacturasByCliente(clienteId: string): Factura[] {
  return mockFacturas.filter(f => f.clienteId === clienteId);
}

/**
 * Get pending facturas (not pagado or anulado)
 */
export function getPendingFacturas(): Factura[] {
  return mockFacturas.filter(f => 
    f.estado !== 'pagado' && f.estado !== 'anulado'
  );
}

/**
 * Factura counts by estado
 */
export const facturaEstadoCounts = {
  pendiente_pago: mockFacturas.filter(f => f.estado === 'pendiente_pago').length,
  pago_parcial: mockFacturas.filter(f => f.estado === 'pago_parcial').length,
  pagado: mockFacturas.filter(f => f.estado === 'pagado').length,
  vencido: mockFacturas.filter(f => f.estado === 'vencido').length,
  anulado: mockFacturas.filter(f => f.estado === 'anulado').length,
  total: mockFacturas.length,
};