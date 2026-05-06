/**
 * Orden Types
 * Based on MEGA_PLAN.md Section 6 - Órdenes de Servicio
 * 
 * This is the most complex type, representing the full lifecycle
 * of a service order from check-in to delivery
 */

import type { 
  EstadoOrden, 
  PrioridadOrden, 
  MetodoPago, 
  EstadoAprobacion 
} from './enums';
import type { ChecklistItem } from './common';

/**
 * Quotation Item
 * Individual line item in a quotation
 */
export interface ItemCotizacion {
  descripcion: string;
  cantidad: number;
  precioUnitario: number;
  total: number;
}

/**
 * Full Quotation
 * Contains labor and parts items
 */
export interface Cotizacion {
  id: string;
  manoObra: ItemCotizacion[];
  repuestos: ItemCotizacion[];
  subtotal: number;
  impuesto: number;
  total: number;
  validoHasta: Date;
}

/**
 * Part Used in Service
 * Tracks inventory consumption
 */
export interface RepuestoUtilizado {
  repuestoId: string;
  cantidad: number;
  precioUnitario: number;
}

/**
 * Pause Record
 * For time tracking during work
 */
export interface Pausa {
  id: string;
  inicio: Date;
  fin?: Date;
  motivo: string;
}

/**
 * State History Entry
 * Audit trail for order state changes
 */
export interface HistorialEstado {
  id: string;
  estado: EstadoOrden;
  fecha: Date;
  usuarioId: string;
  notas?: string;
}

/**
 * Full Order Entity
 * Complete service order with all lifecycle data
 */
export interface OrdenServicio {
  id: string;
  numero: string; // ORD-YYYY-NNNN format
  
  // Relationships
  clienteId: string;
  activoId: string;
  
  // Reception (Check-in)
  motivoIngreso: string;
  descripcionProblema: string;
  fechaRecepcion: Date;
  recepcionistaId: string;
  
  // Diagnosis
  diagnostico?: string;
  checklistDiagnostico?: ChecklistItem[];
  imagenesDiagnostico?: string[];
  fechaDiagnostico?: Date;
  tecnicoDiagnosticoId?: string;
  
  // Quotation
  cotizacion?: Cotizacion;
  estadoAprobacion?: EstadoAprobacion;
  fechaAprobacion?: Date;
  
  // Execution
  tecnicoAsignadoId?: string;
  fechaInicioTrabajo?: Date;
  fechaFinTrabajo?: Date;
  tiempoTotalMinutos?: number;
  pausas?: Pausa[];
  trabajosRealizados?: string;
  repuestosUtilizados?: RepuestoUtilizado[];
  
  // Quality Control
  checklistCalidad?: ChecklistItem[];
  aprobadoCalidad?: boolean;
  observacionesCalidad?: string;
  
  // Delivery (Check-out)
  fechaEntrega?: Date;
  entregadoA?: string;
  metodoPago?: MetodoPago;
  
  // State & Priority
  estado: EstadoOrden;
  prioridad: PrioridadOrden;
  notasInternas?: string;
  
  // Audit Trail
  historialEstados: HistorialEstado[];
  fechaCreacion: Date;
  fechaActualizacion: Date;
}

/**
 * Order for Kanban Display
 * Lightweight version for board cards
 */
export interface OrdenKanban {
  id: string;
  numero: string;
  clienteNombre: string;
  activoNombre: string;
  activoTipo: string;
  estado: EstadoOrden;
  prioridad: PrioridadOrden;
  tecnicoAsignadoId?: string;
  tecnicoNombre?: string;
  fechaRecepcion: Date;
  tiempoTranscurridoMinutos: number;
  motivoIngreso: string;
}

/**
 * Order for List/Table Display
 */
export interface OrdenDisplay {
  id: string;
  numero: string;
  clienteId: string;
  clienteNombre: string;
  activoId: string;
  activoNombre: string;
  estado: EstadoOrden;
  prioridad: PrioridadOrden;
  fechaRecepcion: Date;
  fechaEntrega?: Date;
  tecnicoAsignadoId?: string;
  tecnicoNombre?: string;
  motivoIngreso: string;
}

/**
 * Order Creation Payload
 * For check-in wizard final step
 */
export interface OrdenCreate {
  clienteId: string;
  activoId: string;
  motivoIngreso: string;
  descripcionProblema: string;
  prioridad: PrioridadOrden;
  recepcionistaId: string;
  imagenes?: string[];
  checklistInicial?: ChecklistItem[];
}

/**
 * Order State Update Payload
 * For Kanban D&D and manual state changes
 */
export interface OrdenEstadoUpdate {
  nuevoEstado: EstadoOrden;
  usuarioId: string;
  notas?: string;
}

/**
 * Order Assignment Payload
 * For assigning technician
 */
export interface OrdenAsignacion {
  tecnicoId: string;
  usuarioId: string;
}

/**
 * Calculate elapsed time since reception
 */
export function calcularTiempoTranscurrido(orden: OrdenServicio): number {
  const now = new Date();
  const diff = now.getTime() - orden.fechaRecepcion.getTime();
  return Math.floor(diff / (1000 * 60)); // minutes
}

/**
 * Check if order is in active workflow
 */
export function isOrdenActiva(orden: OrdenServicio): boolean {
  return orden.estado !== 'entregado' && orden.estado !== 'cancelado';
}

/**
 * Check if order can be moved to a specific state
 * Basic state transition validation
 */
export function canMoveToState(
  currentState: EstadoOrden, 
  targetState: EstadoOrden
): boolean {
  // Define valid transitions
  const validTransitions: Record<EstadoOrden, EstadoOrden[]> = {
    pendiente: ['diagnostico', 'cancelado'],
    diagnostico: ['esperando_aprobacion', 'aprobado', 'en_ejecucion', 'cancelado'],
    esperando_aprobacion: ['aprobado', 'cancelado'],
    aprobado: ['en_ejecucion', 'cancelado'],
    en_ejecucion: ['pausado', 'control_calidad', 'cancelado'],
    pausado: ['en_ejecucion', 'cancelado'],
    control_calidad: ['listo_entrega', 'en_ejecucion'],
    listo_entrega: ['entregado'],
    entregado: [], // Final state
    cancelado: [], // Final state
  };
  
  return validTransitions[currentState]?.includes(targetState) ?? false;
}