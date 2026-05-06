/**
 * Common Types
 * Shared interfaces used across multiple entities
 */

/**
 * Checklist Item
 * Used for diagnosis and quality control checklists
 */
export interface ChecklistItem {
  id: string;
  item: string;
  checked: boolean;
  observacion?: string;
  requerido: boolean;
}

/**
 * Checklist Template
 * Predefined checklist items for workflows
 */
export interface ChecklistTemplate {
  id: string;
  nombre: string;
  items: ChecklistItemDefinition[];
}

/**
 * Checklist Item Definition
 * Template for creating checklist items
 */
export interface ChecklistItemDefinition {
  item: string;
  requerido: boolean;
  orden: number;
}

/**
 * Image Attachment
 * For photos in diagnosis, assets, etc.
 */
export interface ImagenAdjunta {
  id: string;
  url: string;
  descripcion?: string;
  fechaCreacion: Date;
}

/**
 * Pagination State
 * For tables and lists
 */
export interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

/**
 * Filter State
 * Generic filter interface
 */
export interface FilterState {
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * Kanban Filters
 * Specific filters for kanban board
 */
export interface KanbanFilters {
  estados?: string[];
  tecnicoId?: string;
  clienteId?: string;
  prioridad?: string[];
  fechaDesde?: Date;
  fechaHasta?: Date;
  search?: string;
}

/**
 * API Response Wrapper
 * Standard response format
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

/**
 * Time Range
 * For date filtering
 */
export interface TimeRange {
  start: Date;
  end: Date;
}

/**
 * ID type helper
 * All IDs are strings (UUIDs or custom formats)
 */
export type EntityId = string;

/**
 * Timestamp type helper
 */
export type Timestamp = Date;