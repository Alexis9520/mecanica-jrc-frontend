/**
 * Activo Types
 * Based on MEGA_PLAN.md Section 6 - Activos (Assets)
 * 
 * Assets can be vehicles, machinery, equipment, or other items
 * belonging to clients that receive service
 */

import type { TipoActivo } from './enums';

/**
 * Full Asset Entity
 * Vehicles, machinery, equipment owned by clients
 */
export interface Activo {
  id: string;
  clienteId: string;
  tipo: TipoActivo;
  
  // For vehicles
  marca?: string;
  modelo?: string;
  anio?: number;
  placa?: string;
  vin?: string;
  color?: string;
  kilometraje?: number;
  
  // For machinery/equipment
  numeroSerie?: string;
  fabricante?: string;
  
  // General fields
  nombre: string;
  descripcion?: string;
  imagenes?: string[];
  activo: boolean;
  fechaCreacion: Date;
}

/**
 * Asset for List/Display
 * Lightweight version for tables and cards
 */
export interface ActivoDisplay {
  id: string;
  clienteId: string;
  clienteNombre?: string;
  tipo: TipoActivo;
  nombre: string;
  marca?: string;
  modelo?: string;
  placa?: string;
  anio?: number;
}

/**
 * Vehicle-specific Asset
 * Type guard helper
 */
export interface ActivoVehiculo extends Activo {
  tipo: 'vehiculo';
  marca: string;
  modelo: string;
  placa: string;
  anio: number;
}

/**
 * Machinery-specific Asset
 * Type guard helper
 */
export interface ActivoMaquinaria extends Activo {
  tipo: 'maquinaria';
  fabricante: string;
  numeroSerie: string;
}

/**
 * Equipment-specific Asset
 * Type guard helper
 */
export interface ActivoEquipo extends Activo {
  tipo: 'equipo';
  fabricante?: string;
  numeroSerie?: string;
}

/**
 * Asset Creation Payload
 * For check-in wizard new asset form
 */
export interface ActivoCreate {
  clienteId: string;
  tipo: TipoActivo;
  nombre: string;
  marca?: string;
  modelo?: string;
  anio?: number;
  placa?: string;
  vin?: string;
  color?: string;
  kilometraje?: number;
  numeroSerie?: string;
  fabricante?: string;
  descripcion?: string;
}

/**
 * Asset Update Payload
 * For editing existing assets
 */
export interface ActivoUpdate {
  nombre?: string;
  marca?: string;
  modelo?: string;
  anio?: number;
  placa?: string;
  vin?: string;
  color?: string;
  kilometraje?: number;
  numeroSerie?: string;
  fabricante?: string;
  descripcion?: string;
  activo?: boolean;
}

/**
 * Get display name for asset
 * Returns marca + modelo for vehicles, nombre for others
 */
export function getActivoDisplayName(activo: Activo | ActivoDisplay): string {
  if (activo.tipo === 'vehiculo' && activo.marca && activo.modelo) {
    const year = activo.anio ? ` ${activo.anio}` : '';
    return `${activo.marca} ${activo.modelo}${year}`;
  }
  return activo.nombre;
}

/**
 * Get secondary info for asset
 * Returns placa for vehicles, numeroSerie for machinery
 */
export function getActivoSecondaryInfo(activo: Activo | ActivoDisplay): string | undefined {
  if (activo.tipo === 'vehiculo') {
    // For vehicles, return placa (available in both Activo and ActivoDisplay)
    // VIN is only in Activo, so cast if needed
    return activo.placa || ('vin' in activo ? activo.vin : undefined);
  }
  if (activo.tipo === 'maquinaria' || activo.tipo === 'equipo') {
    // numeroSerie is only in Activo
    return 'numeroSerie' in activo ? activo.numeroSerie : undefined;
  }
  return undefined;
}

/**
 * Type guard: is vehicle?
 */
export function isActivoVehiculo(activo: Activo): boolean {
  return activo.tipo === 'vehiculo';
}

/**
 * Type guard: is machinery?
 */
export function isActivoMaquinaria(activo: Activo): boolean {
  return activo.tipo === 'maquinaria';
}

/**
 * Type guard: is equipment?
 */
export function isActivoEquipo(activo: Activo): boolean {
  return activo.tipo === 'equipo';
}