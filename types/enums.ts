/**
 * Enums and Type Definitions for Mecánica Web
 * Based on MEGA_PLAN.md Section 6
 */

// User Roles
export type RolUsuario = 'admin' | 'gerente' | 'tecnico' | 'recepcionista';

// Order States - Kanban workflow
export type EstadoOrden =
  | 'pendiente'
  | 'diagnostico'
  | 'esperando_aprobacion'
  | 'aprobado'
  | 'en_ejecucion'
  | 'pausado'
  | 'control_calidad'
  | 'listo_entrega'
  | 'entregado'
  | 'cancelado';

// Order Priority Levels
export type PrioridadOrden = 'baja' | 'normal' | 'alta' | 'urgente';

// Client Types
export type TipoCliente = 'persona' | 'empresa';

// Document Types for identification
export type DocumentoTipo = 'DNI' | 'RUC' | 'CE' | 'PASAPORTE';

// Asset Types (vehicles, machinery, equipment)
export type TipoActivo = 'vehiculo' | 'maquinaria' | 'equipo' | 'otro';

// Payment Methods
export type MetodoPago = 'efectivo' | 'tarjeta' | 'transferencia' | 'credito';

// Approval States for quotations
export type EstadoAprobacion = 'pendiente' | 'aprobado' | 'rechazado';

/**
 * Kanban State Configuration
 * Each state has label, color, icon name (Lucide), and description
 */
export const ESTADOS_KANBAN: Record<EstadoOrden, { 
  label: string; 
  color: string; 
  icon: string; 
  description: string 
}> = {
  pendiente: {
    label: 'Pendiente',
    color: 'amber',
    icon: 'Clock',
    description: 'Recién ingresado, sin asignar',
  },
  diagnostico: {
    label: 'En Diagnóstico',
    color: 'blue',
    icon: 'Search',
    description: 'Siendo evaluado por técnico',
  },
  esperando_aprobacion: {
    label: 'Esperando Aprobación',
    color: 'purple',
    icon: 'Hourglass',
    description: 'Cotización enviada al cliente',
  },
  aprobado: {
    label: 'Aprobado',
    color: 'indigo',
    icon: 'CheckCircle',
    description: 'Cliente aprobó, listo para ejecutar',
  },
  en_ejecucion: {
    label: 'En Ejecución',
    color: 'emerald',
    icon: 'Wrench',
    description: 'Trabajo en progreso',
  },
  pausado: {
    label: 'Pausado',
    color: 'orange',
    icon: 'Pause',
    description: 'Trabajo pausado temporalmente',
  },
  control_calidad: {
    label: 'Control de Calidad',
    color: 'cyan',
    icon: 'ShieldCheck',
    description: 'En verificación final',
  },
  listo_entrega: {
    label: 'Listo para Entrega',
    color: 'green',
    icon: 'PackageCheck',
    description: 'Aprobado, esperando retiro',
  },
  entregado: {
    label: 'Entregado',
    color: 'slate',
    icon: 'Check',
    description: 'Orden completada y entregada',
  },
  cancelado: {
    label: 'Cancelado',
    color: 'red',
    icon: 'XCircle',
    description: 'Orden cancelada',
  },
};

/**
 * Active Kanban States (for board display)
 * Excludes final states (entregado, cancelado)
 */
export const ACTIVE_KANBAN_STATES: EstadoOrden[] = [
  'pendiente',
  'diagnostico',
  'esperando_aprobacion',
  'aprobado',
  'en_ejecucion',
  'pausado',
  'control_calidad',
  'listo_entrega',
];

/**
 * Priority Configuration
 */
export const PRIORIDADES_ORDEN: Record<PrioridadOrden, { 
  label: string; 
  color: string;
  bgColor: string;
}> = {
  baja: {
    label: 'Baja',
    color: 'text-gray-600',
    bgColor: 'bg-gray-100',
  },
  normal: {
    label: 'Normal',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100',
  },
  alta: {
    label: 'Alta',
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
  },
  urgente: {
    label: 'Urgente',
    color: 'text-red-600',
    bgColor: 'bg-red-100',
  },
};

/**
 * Document Type Validation Patterns
 */
export const DOCUMENTO_PATTERNS: Record<DocumentoTipo, { 
  length: number; 
  pattern: RegExp;
  name: string;
}> = {
  DNI: {
    length: 8,
    pattern: /^\d{8}$/,
    name: 'DNI',
  },
  RUC: {
    length: 11,
    pattern: /^\d{11}$/,
    name: 'RUC',
  },
  CE: {
    length: 9,
    pattern: /^[A-Z0-9]{9}$/,
    name: 'Carnet de Extranjería',
  },
  PASAPORTE: {
    length: 12,
    pattern: /^[A-Z0-9]{6,12}$/,
    name: 'Pasaporte',
  },
};

/**
 * Role Labels for display
 */
export const ROL_LABELS: Record<RolUsuario, string> = {
  admin: 'Administrador',
  gerente: 'Gerente',
  tecnico: 'Técnico',
  recepcionista: 'Recepcionista',
};

/**
 * Asset Type Labels
 */
export const TIPO_ACTIVO_LABELS: Record<TipoActivo, string> = {
  vehiculo: 'Vehículo',
  maquinaria: 'Maquinaria',
  equipo: 'Equipo',
  otro: 'Otro',
};