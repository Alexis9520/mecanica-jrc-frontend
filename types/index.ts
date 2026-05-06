/**
 * Types Index - Barrel Export
 * Central export point for all type definitions
 */

// Enums and base types
export * from './enums';

// Core entities
export * from './usuario';
export * from './cliente';
export * from './activo';
export * from './orden';

// Inventario (Phase 3)
export * from './inventario';

// Dashboard (Phase 4)
export * from './dashboard';

// Facturacion (Phase 5)
export * from './facturacion';

// Common/shared types
export * from './common';

// Navigation types
export * from './navigation';

// Re-export specific commonly used types for convenience
export type { 
  EstadoOrden,
  PrioridadOrden,
  RolUsuario,
  TipoCliente,
  TipoActivo,
  DocumentoTipo,
  MetodoPago,
} from './enums';

export type {
  Usuario,
  UsuarioConectado,
} from './usuario';

export type {
  Cliente,
  ClienteDisplay,
  ClienteSearchResult,
} from './cliente';

export type {
  Activo,
  ActivoDisplay,
} from './activo';

export type {
  OrdenServicio,
  OrdenKanban,
  OrdenDisplay,
  Cotizacion,
  ItemCotizacion,
} from './orden';

// Type utilities
export type { 
  ChecklistItem,
  KanbanFilters,
  ApiResponse,
} from './common';

// Dashboard types convenience exports
export type {
  DateRangePreset,
  DateRange,
  KPIData,
  ChartDataPoint,
  TechnicianProductivity,
  RevenueMonth,
  TimeByAssetType,
  OrderStateDistribution,
} from './dashboard';

// Inventario types convenience exports
export type {
  CategoriaRepuesto,
  TipoMovimiento,
  Repuesto,
  Proveedor,
  MovimientoInventario,
  RepuestoDisplay,
  ProveedorDisplay,
} from './inventario';