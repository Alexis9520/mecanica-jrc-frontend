/**
 * Inventario Types
 * Based on MEGA_PLAN.md Section 9 - Inventario
 */

// ============================================
// Category Types
// ============================================

/**
 * Part category types
 */
export type CategoriaRepuesto = 
  | 'filtros' 
  | 'frenos' 
  | 'motor' 
  | 'electrico' 
  | 'suspension' 
  | 'accesorios' 
  | 'otros';

/**
 * Stock movement type
 */
export type TipoMovimiento = 'entrada' | 'salida' | 'ajuste';

// ============================================
// Main Entities
// ============================================

/**
 * Repuesto (Part) Entity
 * Individual spare part in inventory
 */
export interface Repuesto {
  id: string;
  codigo: string;              // Unique code, format: CAT-TYPE-NNN
  nombre: string;
  descripcion?: string;
  categoria: CategoriaRepuesto;
  marca?: string;
  modelo?: string;
  proveedorId?: string;        // FK to Proveedor
  precioCompra: number;        // Cost price
  precioVenta: number;         // Sale price
  stockActual: number;         // Current quantity
  stockMinimo: number;         // Reorder threshold
  ubicacion?: string;          // Shelf/location code
  activo: boolean;             // Soft delete flag
  imagenes?: string[];
  fechaCreacion: Date;
  fechaActualizacion: Date;
}

/**
 * Proveedor (Supplier) Entity
 * Supplier of spare parts
 */
export interface Proveedor {
  id: string;
  nombre: string;
  contacto: string;            // Contact person name
  telefono: string;
  email: string;
  direccion: string;
  productos: string[];         // Part codes supplied
  activo: boolean;
}

/**
 * MovimientoInventario (Stock Movement) Entity
 * Audit trail for stock changes
 */
export interface MovimientoInventario {
  id: string;
  repuestoId: string;
  tipo: TipoMovimiento;
  cantidad: number;            // Quantity changed (+/-)
  motivo: string;              // Reason description
  ordenId?: string;            // Optional FK to OrdenServicio
  usuarioId: string;           // FK to Usuario
  fecha: Date;
}

// ============================================
// Display Types
// ============================================

/**
 * Part for list display
 */
export interface RepuestoDisplay {
  id: string;
  codigo: string;
  nombre: string;
  categoria: CategoriaRepuesto;
  stockActual: number;
  stockMinimo: number;
  precioVenta: number;
  activo: boolean;
}

/**
 * Supplier for list display
 */
export interface ProveedorDisplay {
  id: string;
  nombre: string;
  contacto: string;
  telefono: string;
  email: string;
  productosCount: number;
  activo: boolean;
}

// ============================================
// Create/Update Payloads
// ============================================

/**
 * Part creation payload
 */
export interface RepuestoCreate {
  codigo: string;
  nombre: string;
  descripcion?: string;
  categoria: CategoriaRepuesto;
  marca?: string;
  modelo?: string;
  proveedorId?: string;
  precioCompra: number;
  precioVenta: number;
  stockActual: number;
  stockMinimo: number;
  ubicacion?: string;
  activo: boolean;
}

/**
 * Part update payload
 */
export interface RepuestoUpdate {
  nombre?: string;
  descripcion?: string;
  categoria?: CategoriaRepuesto;
  marca?: string;
  modelo?: string;
  proveedorId?: string;
  precioCompra?: number;
  precioVenta?: number;
  stockMinimo?: number;
  ubicacion?: string;
  activo?: boolean;
}

/**
 * Supplier creation payload
 */
export interface ProveedorCreate {
  nombre: string;
  contacto: string;
  telefono: string;
  email: string;
  direccion: string;
  productos?: string[];
}

/**
 * Supplier update payload
 */
export interface ProveedorUpdate {
  nombre?: string;
  contacto?: string;
  telefono?: string;
  email?: string;
  direccion?: string;
  productos?: string[];
  activo?: boolean;
}

/**
 * Movement creation payload
 */
export interface MovimientoCreate {
  repuestoId: string;
  tipo: TipoMovimiento;
  cantidad: number;
  motivo: string;
  ordenId?: string;
  usuarioId: string;
}

// ============================================
// Helper Functions
// ============================================

/**
 * Get display name for part
 */
export function getRepuestoDisplayName(repuesto: Repuesto | RepuestoDisplay): string {
  return `${repuesto.codigo} - ${repuesto.nombre}`;
}

/**
 * Check if part is low stock
 */
export function isLowStock(repuesto: Repuesto | RepuestoDisplay): boolean {
  return repuesto.stockActual < repuesto.stockMinimo;
}

/**
 * Get stock status for part
 */
export function getStockStatus(repuesto: Repuesto | RepuestoDisplay): {
  status: 'normal' | 'low' | 'out';
  label: string;
  color: string;
} {
  if (repuesto.stockActual === 0) {
    return { status: 'out', label: 'Sin stock', color: 'text-red-400' };
  }
  if (repuesto.stockActual < repuesto.stockMinimo) {
    return { status: 'low', label: 'Stock bajo', color: 'text-yellow-400' };
  }
  return { status: 'normal', label: 'Normal', color: 'text-green-400' };
}

/**
 * Get display name for supplier
 */
export function getProveedorDisplayName(proveedor: Proveedor | ProveedorDisplay): string {
  return proveedor.nombre;
}

/**
 * Get movement type label
 */
export function getMovimientoTipoLabel(tipo: TipoMovimiento): string {
  const labels: Record<TipoMovimiento, string> = {
    entrada: 'Entrada',
    salida: 'Salida',
    ajuste: 'Ajuste',
  };
  return labels[tipo];
}