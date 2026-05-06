/**
 * Facturacion Types
 * Based on Fase 5 - Cotizaciones y Facturación
 * 
 * Invoice, Payment, and Notification entities for financial workflow
 */

import type { ItemCotizacion } from './orden';
import type { MetodoPago } from './enums';

// ============================================
// Enums
// ============================================

/**
 * Invoice Payment Status
 */
export type EstadoFactura =
  | 'pendiente_pago'
  | 'pago_parcial'
  | 'pagado'
  | 'vencido'
  | 'anulado';

/**
 * Notification Types
 * Four categories for actionable alerts
 */
export type TipoNotificacion =
  | 'cotizacion_pendiente'
  | 'factura_vencida'
  | 'stock_bajo'
  | 'orden_asignada';

/**
 * Notification Priority Levels
 */
export type PrioridadNotificacion = 'info' | 'warning' | 'urgent';

// ============================================
// Interfaces
// ============================================

/**
 * Payment Record
 * Tracks individual payments for invoices
 */
export interface Pago {
  id: string;
  facturaId: string;
  monto: number;
  metodo: MetodoPago;
  referencia?: string;
  fechaPago: Date;
  registradoPor: string;
  notas?: string;
  fechaCreacion: Date;
}

/**
 * Invoice Entity
 * Official invoice created from approved quotation
 * Independent from order after creation (one-time sync)
 */
export interface Factura {
  id: string;
  numero: string; // FAC-YYYY-NNNN format
  ordenId: string;
  clienteId: string;
  activoId: string;
  cotizacionId: string;
  
  // Items copied from cotizacion (one-time sync)
  manoObra: ItemCotizacion[];
  repuestos: ItemCotizacion[];
  
  // Totals with IGV 18%
  subtotal: number;
  impuesto: number;
  total: number;
  
  // Status
  estado: EstadoFactura;
  
  // Dates
  fechaEmision: Date;
  fechaVencimiento: Date;
  
  // Notes
  observaciones?: string;
  
  // Payments
  pagos: Pago[];
  
  // Computed fields
  montoPagado: number;
  montoPendiente: number;
  
  // Audit
  fechaCreacion: Date;
  fechaActualizacion: Date;
}

/**
 * Notification Entity
 * Actionable alerts for various system events
 */
export interface Notificacion {
  id: string;
  tipo: TipoNotificacion;
  titulo: string;
  mensaje: string;
  entidadId: string;
  entidadTipo: string; // 'orden' | 'factura' | 'repuesto'
  leida: boolean;
  fechaCreacion: Date;
  fechaLeida?: Date;
  accionUrl?: string;
  prioridad: PrioridadNotificacion;
}

// ============================================
// Type Utilities
// ============================================

/**
 * Payment creation payload
 */
export interface PagoCreate {
  facturaId: string;
  monto: number;
  metodo: MetodoPago;
  referencia?: string;
  fechaPago?: Date;
  registradoPor: string;
  notas?: string;
}

/**
 * Invoice creation payload
 */
export interface FacturaCreate {
  ordenId: string;
  clienteId: string;
  activoId: string;
  cotizacionId: string;
  manoObra: ItemCotizacion[];
  repuestos: ItemCotizacion[];
  subtotal: number;
  impuesto: number;
  total: number;
  observaciones?: string;
}

/**
 * Notification creation payload
 */
export interface NotificacionCreate {
  tipo: TipoNotificacion;
  titulo: string;
  mensaje: string;
  entidadId: string;
  entidadTipo: string;
  accionUrl?: string;
  prioridad: PrioridadNotificacion;
}

/**
 * Accounts Receivable Summary
 */
export interface AccountsReceivableSummary {
  totalPendiente: number;
  facturasPendientes: number;
  facturasVencidas: number;
  montoVencido: number;
}