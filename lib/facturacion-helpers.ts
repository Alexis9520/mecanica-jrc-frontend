/**
 * Facturacion Helper Functions
 * Computed properties and utilities for invoices and notifications
 * Based on Fase 5 - Cotizaciones y Facturación
 */

import type {
  Factura,
  Pago,
  EstadoFactura,
  TipoNotificacion,
  PrioridadNotificacion,
  MetodoPago,
  OrdenServicio,
} from '@/types';
import {
  ESTADO_FACTURA_CONFIG,
  TIPO_NOTIFICACION_CONFIG,
  PRIORIDAD_NOTIFICACION_CONFIG,
  METODO_PAGO_CONFIG,
} from '@/lib/constants';

// ============================================
// Invoice Helpers
// ============================================

/**
 * Compute invoice balance from payments
 * Returns montoPagado, montoPendiente, and percentage paid
 */
export function computeInvoiceBalance(factura: Factura): {
  montoPagado: number;
  montoPendiente: number;
  porcentajePagado: number;
} {
  const montoPagado = factura.pagos.reduce((sum, p) => sum + p.monto, 0);
  const montoPendiente = factura.total - montoPagado;
  const porcentajePagado = factura.total > 0 
    ? Math.round((montoPagado / factura.total) * 100) 
    : 0;

  return {
    montoPagado,
    montoPendiente,
    porcentajePagado,
  };
}

/**
 * Check if invoice is vencida (past due date without full payment)
 */
export function isInvoiceVencida(factura: Factura): boolean {
  if (factura.estado === 'pagado' || factura.estado === 'anulado') {
    return false;
  }

  const now = new Date();
  return new Date(factura.fechaVencimiento) < now;
}

/**
 * Get human-readable label for invoice status
 */
export function getInvoiceStatusLabel(estado: EstadoFactura): string {
  return ESTADO_FACTURA_CONFIG[estado]?.label || estado;
}

/**
 * Get invoice status badge classes
 */
export function getInvoiceStatusBadgeClasses(estado: EstadoFactura): string {
  const config = ESTADO_FACTURA_CONFIG[estado];
  if (!config) return '';
  return `${config.bgColor} ${config.color} ${config.borderColor}`;
}

/**
 * Format currency for display (Peruvian format)
 */
export function formatCurrency(amount: number): string {
  return `S/. ${amount.toFixed(2)}`;
}

/**
 * Calculate IGV from subtotal
 */
export function calculateIGV(subtotal: number): number {
  return Math.round(subtotal * 0.18);
}

/**
 * Calculate total from subtotal + IGV
 */
export function calculateTotal(subtotal: number): number {
  return subtotal + calculateIGV(subtotal);
}

// ============================================
// Payment Helpers
// ============================================

/**
 * Get display label for payment method
 */
export function formatPaymentMethod(metodo: MetodoPago): string {
  return METODO_PAGO_CONFIG[metodo]?.label || metodo;
}

/**
 * Get icon name for payment method
 */
export function getPaymentMethodIcon(metodo: MetodoPago): string {
  return METODO_PAGO_CONFIG[metodo]?.icon || 'Cash';
}

/**
 * Get color class for payment method
 */
export function getPaymentMethodColor(metodo: MetodoPago): string {
  return METODO_PAGO_CONFIG[metodo]?.color || 'text-green-500';
}

/**
 * Validate payment amount against invoice balance
 */
export function validatePaymentAmount(
  monto: number,
  montoPendiente: number
): { valid: boolean; error?: string } {
  if (monto < 1) {
    return { valid: false, error: 'El monto mínimo es S/. 1.00' };
  }

  if (monto > montoPendiente) {
    return {
      valid: false,
      error: `El monto excede el saldo pendiente (${formatCurrency(montoPendiente)})`,
    };
  }

  return { valid: true };
}

// ============================================
// Invoice Generation
// ============================================

/**
 * Generate Factura object from approved cotizacion (without saving)
 * One-time sync - invoice is independent after creation
 */
export function generateInvoiceFromCotizacion(
  orden: OrdenServicio,
  observaciones?: string
): Omit<Factura, 'id' | 'numero' | 'pagos' | 'montoPagado' | 'montoPendiente' | 'fechaCreacion' | 'fechaActualizacion'> | null {
  // Must have cotizacion
  if (!orden.cotizacion) {
    return null;
  }

  // Must be approved
  if (orden.estadoAprobacion !== 'aprobado') {
    return null;
  }

  const now = new Date();
  const fechaVencimiento = new Date(now);
  fechaVencimiento.setDate(fechaVencimiento.getDate() + 15);

  return {
    ordenId: orden.id,
    clienteId: orden.clienteId,
    activoId: orden.activoId,
    cotizacionId: orden.cotizacion.id,
    manoObra: orden.cotizacion.manoObra,
    repuestos: orden.cotizacion.repuestos,
    subtotal: orden.cotizacion.subtotal,
    impuesto: orden.cotizacion.impuesto,
    total: orden.cotizacion.total,
    estado: 'pendiente_pago',
    fechaEmision: now,
    fechaVencimiento,
    observaciones,
  };
}

// ============================================
// Notification Helpers
// ============================================

/**
 * Get color classes for notification priority
 */
export function getNotificationPriorityColor(prioridad: PrioridadNotificacion): string {
  const config = PRIORIDAD_NOTIFICACION_CONFIG[prioridad];
  if (!config) return '';
  return `${config.bgColor} ${config.color}`;
}

/**
 * Get icon name for notification type
 */
export function getNotificationIcon(tipo: TipoNotificacion): string {
  return TIPO_NOTIFICACION_CONFIG[tipo]?.icon || 'Bell';
}

/**
 * Get label for notification type
 */
export function getNotificationTypeLabel(tipo: TipoNotificacion): string {
  return TIPO_NOTIFICACION_CONFIG[tipo]?.label || tipo;
}

/**
 * Format notification time for display
 */
export function formatNotificationTime(fecha: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - new Date(fecha).getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Ahora';
  if (diffMins < 60) return `${diffMins} min`;
  if (diffHours < 24) return `${diffHours} hora${diffHours > 1 ? 's' : ''}`;
  if (diffDays < 7) return `${diffDays} día${diffDays > 1 ? 's' : ''}`;

  // Format as date
  return new Date(fecha).toLocaleDateString('es-PE', {
    day: '2-digit',
    month: 'short',
  });
}

// ============================================
// State Validation
// ============================================

/**
 * Check if payment can be recorded for invoice
 */
export function canRecordPayment(factura: Factura): boolean {
  return factura.estado !== 'anulado';
}

/**
 * Check if invoice can be anulado
 */
export function canAnularFactura(factura: Factura): boolean {
  // Can anular if not already anulado
  return factura.estado !== 'anulado';
}

/**
 * Get valid state transitions for invoice
 */
export function getValidStateTransitions(currentEstado: EstadoFactura): EstadoFactura[] {
  const transitions: Record<EstadoFactura, EstadoFactura[]> = {
    pendiente_pago: ['pago_parcial', 'pagado', 'vencido', 'anulado'],
    pago_parcial: ['pagado', 'vencido', 'anulado'],
    pagado: ['anulado'], // Special case
    vencido: ['pagado', 'pago_parcial', 'anulado'],
    anulado: [], // Final state
  };

  return transitions[currentEstado] || [];
}

// ============================================
// Formatting Utilities
// ============================================

/**
 * Format invoice number for display
 */
export function formatFacturaNumber(numero: string): string {
  // Already formatted, just return
  return numero;
}

/**
 * Parse invoice number to get year and sequence
 */
export function parseFacturaNumber(numero: string): { year: number; sequence: number } | null {
  const match = numero.match(/FAC-(\d{4})-(\d{4})/);
  if (!match) return null;

  return {
    year: parseInt(match[1], 10),
    sequence: parseInt(match[2], 10),
  };
}

/**
 * Format payment reference based on method
 */
export function formatPaymentReference(metodo: MetodoPago, referencia?: string): string {
  if (!referencia) return '';

  switch (metodo) {
    case 'tarjeta':
      return `Tarjeta: ${referencia}`;
    case 'transferencia':
      return `Transferencia: ${referencia}`;
    case 'efectivo':
      return `Recibo: ${referencia}`;
    case 'credito':
      return referencia || 'Crédito';
    default:
      return referencia;
  }
}