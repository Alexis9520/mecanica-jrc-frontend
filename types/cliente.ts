/**
 * Cliente Types
 * Based on MEGA_PLAN.md Section 6 - Clientes
 */

import type { TipoCliente, DocumentoTipo } from './enums';
import type { Activo } from './activo';

/**
 * Full Client Entity
 * Person or empresa (company) receiving services
 */
export interface Cliente {
  id: string;
  tipo: TipoCliente;
  nombre: string;
  documento: string;
  documentoTipo: DocumentoTipo;
  email: string;
  telefono: string;
  telefonoSecundario?: string;
  direccion: string;
  ciudad: string;
  notas?: string;
  activos: Activo[];
  historialServicios: string[]; // IDs of orders
  fechaCreacion: Date;
  ultimaVisita?: Date;
}

/**
 * Client for List/Display
 * Lightweight version for tables and cards
 */
export interface ClienteDisplay {
  id: string;
  tipo: TipoCliente;
  nombre: string;
  documento: string;
  documentoTipo: DocumentoTipo;
  telefono: string;
  email: string;
  ultimaVisita?: Date;
  totalServicios: number;
}

/**
 * Client Search Result
 * For autocomplete/search functionality
 */
export interface ClienteSearchResult {
  id: string;
  nombre: string;
  documento: string;
  documentoTipo: DocumentoTipo;
  telefono: string;
  tipo: TipoCliente;
}

/**
 * Client Creation Payload
 * For check-in wizard new client form
 */
export interface ClienteCreate {
  tipo: TipoCliente;
  nombre: string;
  documento: string;
  documentoTipo: DocumentoTipo;
  email: string;
  telefono: string;
  telefonoSecundario?: string;
  direccion: string;
  ciudad: string;
  notas?: string;
}

/**
 * Client Update Payload
 * For editing existing clients
 */
export interface ClienteUpdate {
  nombre?: string;
  documento?: string;
  documentoTipo?: DocumentoTipo;
  email?: string;
  telefono?: string;
  telefonoSecundario?: string;
  direccion?: string;
  ciudad?: string;
  notas?: string;
}

/**
 * Get display name for client
 */
export function getClienteDisplayName(cliente: Cliente | ClienteDisplay | ClienteSearchResult): string {
  return cliente.nombre;
}

/**
 * Format document for display
 */
export function formatClienteDocument(cliente: Cliente | ClienteDisplay | ClienteSearchResult): string {
  return `${cliente.documentoTipo}: ${cliente.documento}`;
}