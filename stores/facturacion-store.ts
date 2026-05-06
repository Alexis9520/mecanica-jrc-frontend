/**
 * Facturacion Store
 * Zustand store for invoices, payments, and accounts receivable
 * Based on Fase 5 - Cotizaciones y Facturación
 */

'use client';

import { create } from 'zustand';
import { useMemo } from 'react';
import { mockFacturas, mockPagos } from '@/data';
import type {
  Factura,
  Pago,
  EstadoFactura,
  PagoCreate,
  FacturaCreate,
  AccountsReceivableSummary,
} from '@/types';
import { generateId, getCurrentDate, generateFacturaNumber } from '@/lib/generators';

// ============================================
// Invoice Number Counter
// ============================================

let facturaCounter: Record<number, number> = {};

function getNextFacturaSequence(): number {
  const year = new Date().getFullYear();
  if (!facturaCounter[year]) {
    // Initialize from existing invoices
    const existingMax = mockFacturas.reduce((max, f) => {
      const match = f.numero.match(/FAC-\d{4}-(\d{4})/);
      if (match) {
        const seq = parseInt(match[1], 10);
        return Math.max(max, seq);
      }
      return max;
    }, 0);
    facturaCounter[year] = existingMax;
  }
  facturaCounter[year] += 1;
  return facturaCounter[year];
}

// ============================================
// Store State Interface
// ============================================

interface FacturacionState {
  facturas: Factura[];
  pagos: Pago[];
  selectedFacturaId: string | null;
  initialized: boolean;

  // Initialize
  initialize: () => void;

  // Factura CRUD
  addFactura: (data: FacturaCreate) => Factura;
  updateFactura: (id: string, updates: Partial<Factura>) => void;
  getFacturaById: (id: string) => Factura | undefined;
  getFacturasByEstado: (estado: EstadoFactura) => Factura[];
  getFacturasByCliente: (clienteId: string) => Factura[];

  // Pagos
  addPago: (data: PagoCreate) => Pago;
  getPagosByFactura: (facturaId: string) => Pago[];

  // Computed
  computeFacturaBalance: (facturaId: string) => { pagado: number; pendiente: number };
  getAccountsReceivable: () => AccountsReceivableSummary;
}

// ============================================
// Helper Functions
// ============================================

/**
 * Determine invoice estado based on payments
 */
function determineEstadoFactura(
  total: number,
  montoPagado: number,
  fechaVencimiento: Date,
  currentEstado: EstadoFactura
): EstadoFactura {
  // Anulado stays anulado
  if (currentEstado === 'anulado') return 'anulado';

  // Fully paid
  if (montoPagado >= total) return 'pagado';

  // Check if vencido
  const now = new Date();
  if (fechaVencimiento < now && montoPagado < total) return 'vencido';

  // Partial payment
  if (montoPagado > 0 && montoPagado < total) return 'pago_parcial';

  // No payment
  return 'pendiente_pago';
}

// ============================================
// Zustand Store Implementation
// ============================================

export const useFacturacionStore = create<FacturacionState>((set, get) => ({
  facturas: [],
  pagos: [],
  selectedFacturaId: null,
  initialized: false,

  // ============================================
  // Initialize
  // ============================================

  initialize: () => {
    if (!get().initialized) {
      set({
        facturas: mockFacturas,
        pagos: mockPagos,
        initialized: true,
      });
    }
  },

  // ============================================
  // Factura CRUD
  // ============================================

  addFactura: (facturaData) => {
    const now = getCurrentDate();
    const fechaVencimiento = new Date(now);
    fechaVencimiento.setDate(fechaVencimiento.getDate() + 15); // 15 days due

    const sequence = getNextFacturaSequence();
    const year = now.getFullYear();
    const numero = generateFacturaNumber(sequence, year);

    const newFactura: Factura = {
      id: generateId('fac'),
      numero,
      ordenId: facturaData.ordenId,
      clienteId: facturaData.clienteId,
      activoId: facturaData.activoId,
      cotizacionId: facturaData.cotizacionId,
      manoObra: facturaData.manoObra,
      repuestos: facturaData.repuestos,
      subtotal: facturaData.subtotal,
      impuesto: facturaData.impuesto,
      total: facturaData.total,
      estado: 'pendiente_pago',
      fechaEmision: now,
      fechaVencimiento,
      observaciones: facturaData.observaciones,
      pagos: [],
      montoPagado: 0,
      montoPendiente: facturaData.total,
      fechaCreacion: now,
      fechaActualizacion: now,
    };

    set((state) => ({ facturas: [...state.facturas, newFactura] }));
    return newFactura;
  },

  updateFactura: (id, updates) => {
    set((state) => ({
      facturas: state.facturas.map((f) =>
        f.id === id
          ? { ...f, ...updates, fechaActualizacion: getCurrentDate() }
          : f
      ),
    }));
  },

  getFacturaById: (id) => get().facturas.find((f) => f.id === id),

  getFacturasByEstado: (estado) =>
    get().facturas.filter((f) => f.estado === estado),

  getFacturasByCliente: (clienteId) =>
    get().facturas.filter((f) => f.clienteId === clienteId),

  // ============================================
  // Pagos
  // ============================================

  addPago: (pagoData) => {
    const factura = get().getFacturaById(pagoData.facturaId);

    if (!factura) {
      throw new Error('Factura no encontrada');
    }

    if (factura.estado === 'anulado') {
      throw new Error('No se pueden registrar pagos en facturas anuladas');
    }

    const montoPendiente = factura.total - factura.montoPagado;
    if (pagoData.monto > montoPendiente) {
      throw new Error(`El monto excede el saldo pendiente (S/. ${montoPendiente.toFixed(2)})`);
    }

    if (pagoData.monto < 1) {
      throw new Error('El monto mínimo es S/. 1.00');
    }

    const now = getCurrentDate();
    const newPago: Pago = {
      id: generateId('pag'),
      facturaId: pagoData.facturaId,
      monto: pagoData.monto,
      metodo: pagoData.metodo,
      referencia: pagoData.referencia,
      fechaPago: pagoData.fechaPago || now,
      registradoPor: pagoData.registradoPor,
      notas: pagoData.notas,
      fechaCreacion: now,
    };

    // Update factura
    const pagos = [...factura.pagos, newPago];
    const montoPagado = pagos.reduce((sum, p) => sum + p.monto, 0);
    const montoPendienteNew = factura.total - montoPagado;
    const nuevoEstado = determineEstadoFactura(
      factura.total,
      montoPagado,
      factura.fechaVencimiento,
      factura.estado
    );

    set((state) => ({
      pagos: [...state.pagos, newPago],
      facturas: state.facturas.map((f) =>
        f.id === pagoData.facturaId
          ? {
              ...f,
              pagos,
              montoPagado,
              montoPendiente: montoPendienteNew,
              estado: nuevoEstado,
              fechaActualizacion: now,
            }
          : f
      ),
    }));

    return newPago;
  },

  getPagosByFactura: (facturaId) =>
    get().pagos
      .filter((p) => p.facturaId === facturaId)
      .sort((a, b) => new Date(b.fechaPago).getTime() - new Date(a.fechaPago).getTime()),

  // ============================================
  // Computed
  // ============================================

  computeFacturaBalance: (facturaId) => {
    const factura = get().getFacturaById(facturaId);
    if (!factura) return { pagado: 0, pendiente: 0 };

    const pagado = factura.pagos.reduce((sum, p) => sum + p.monto, 0);
    const pendiente = factura.total - pagado;

    return { pagado, pendiente };
  },

  getAccountsReceivable: () => {
    const facturas = get().facturas;

    const pendingFacturas = facturas.filter(
      (f) => f.estado !== 'pagado' && f.estado !== 'anulado'
    );

    const vencidoFacturas = facturas.filter(
      (f) => f.estado === 'vencido' || 
            (new Date(f.fechaVencimiento) < new Date() && f.estado !== 'pagado' && f.estado !== 'anulado')
    );

    const totalPendiente = pendingFacturas.reduce((sum, f) => sum + f.montoPendiente, 0);
    const montoVencido = vencidoFacturas.reduce((sum, f) => sum + f.montoPendiente, 0);

    return {
      totalPendiente,
      facturasPendientes: pendingFacturas.length,
      facturasVencidas: vencidoFacturas.length,
      montoVencido,
    };
  },
}));

// ============================================
// Convenience Hooks
// ============================================

/**
 * Get all facturas
 */
export function useFacturas() {
  return useFacturacionStore((state) => state.facturas);
}

/**
 * Get factura by ID
 */
export function useFacturaById(id: string) {
  return useFacturacionStore((state) => state.getFacturaById(id));
}

/**
 * Get facturas by estado
 */
export function useFacturasByEstado(estado: EstadoFactura) {
  return useFacturacionStore((state) => state.getFacturasByEstado(estado));
}

/**
 * Get pagos for factura
 */
export function usePagosByFactura(facturaId: string) {
  const pagos = useFacturacionStore((state) => state.pagos);
  return useMemo(() => pagos.filter(p => p.facturaId === facturaId), [pagos, facturaId]);
}

/**
 * Get accounts receivable summary
 */
export function useAccountsReceivable() {
  const facturas = useFacturacionStore((state) => state.facturas);
  const pagos = useFacturacionStore((state) => state.pagos);
  return useMemo(() => {
    const pendingFacturas = facturas.filter(f => 
      f.estado === 'pendiente_pago' || f.estado === 'pago_parcial' || f.estado === 'vencido'
    );
    
    const totalPending = pendingFacturas.reduce((sum, f) => {
      const pagosForFactura = pagos.filter(p => p.facturaId === f.id);
      const paidAmount = pagosForFactura.reduce((s, p) => s + p.monto, 0);
      return sum + (f.total - paidAmount);
    }, 0);
    
    const overdueFacturas = pendingFacturas.filter(f => {
      const dueDate = new Date(f.fechaVencimiento);
      return dueDate < new Date();
    });
    
    const overdueAmount = overdueFacturas.reduce((sum, f) => {
      const pagosForFactura = pagos.filter(p => p.facturaId === f.id);
      const paidAmount = pagosForFactura.reduce((s, p) => s + p.monto, 0);
      return sum + (f.total - paidAmount);
    }, 0);
    
    return {
      totalPending,
      overdueCount: overdueFacturas.length,
      overdueAmount,
      pendingCount: pendingFacturas.length,
    };
  }, [facturas, pagos]);
}

/**
 * Check if facturacion store is initialized
 */
export function useFacturacionInitialized() {
  return useFacturacionStore((state) => state.initialized);
}

/**
 * Get selected factura
 */
export function useSelectedFactura() {
  const id = useFacturacionStore((state) => state.selectedFacturaId);
  return useFacturacionStore((state) => state.getFacturaById(id || ''));
}