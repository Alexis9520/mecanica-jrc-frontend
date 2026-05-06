/**
 * Application Constants
 * Navigation, checklist items, configuration values
 */

import type { RolUsuario, PrioridadOrden, EstadoOrden, MetodoPago } from '@/types/enums';
import type { EstadoFactura, TipoNotificacion, PrioridadNotificacion } from '@/types/facturacion';
import type { NavigationItem, NavigationGroup } from '@/types/navigation';
import type { ChecklistItemDefinition } from '@/types/common';

// ============================================
// Navigation Configuration
// ============================================

/**
 * Main navigation items with role-based visibility
 * Based on MEGA_PLAN.md Section 7.3
 */
export const NAVIGATION_ITEMS: NavigationItem[] = [
  // Dashboard
  {
    label: 'Dashboard',
    icon: 'LayoutDashboard',
    href: '/',
    roles: ['admin', 'gerente'] as RolUsuario[],
  },
  
  // Operativo (Phase 1)
  {
    label: 'Check-in',
    icon: 'ClipboardList',
    href: '/check-in',
    roles: ['admin', 'gerente', 'recepcionista'] as RolUsuario[],
  },
  {
    label: 'Kanban',
    icon: 'Kanban',
    href: '/kanban',
    roles: ['admin', 'gerente', 'tecnico', 'recepcionista'] as RolUsuario[],
  },
  {
    label: 'Check-out',
    icon: 'ClipboardCheck',
    href: '/check-out',
    roles: ['admin', 'gerente', 'recepcionista'] as RolUsuario[],
  },
  
  // CRM (Phase 2)
  {
    label: 'Clientes',
    icon: 'Users',
    href: '/crm/clientes',
    roles: ['admin', 'gerente', 'recepcionista'] as RolUsuario[],
  },
  {
    label: 'Activos',
    icon: 'Car',
    href: '/crm/activos',
    roles: ['admin', 'gerente', 'recepcionista'] as RolUsuario[],
  },
  
  // Inventario (Phase 3)
  {
    label: 'Inventario',
    icon: 'Package',
    href: '/inventario',
    roles: ['admin', 'gerente'] as RolUsuario[],
  },
  
  // Dashboard/Reports (Phase 4)
  {
    label: 'Reportes',
    icon: 'BarChart3',
    href: '/reportes',
    roles: ['admin', 'gerente'] as RolUsuario[],
  },
  
  // Facturación (Phase 5)
  {
    label: 'Cotizaciones',
    icon: 'FileText',
    href: '/facturacion/cotizaciones',
    roles: ['admin', 'gerente', 'recepcionista'] as RolUsuario[],
  },
  {
    label: 'Facturas',
    icon: 'Receipt',
    href: '/facturacion/facturas',
    roles: ['admin', 'gerente'] as RolUsuario[],
  },
  
  // Configuración (Admin only)
  {
    label: 'Configuración',
    icon: 'Settings',
    href: '/configuracion',
    roles: ['admin'] as RolUsuario[],
  },
];

/**
 * Navigation grouped by category
 */
export const NAVIGATION_GROUPS: NavigationGroup[] = [
  {
    title: 'Dashboard',
    items: NAVIGATION_ITEMS.filter(i => i.label === 'Dashboard'),
  },
  {
    title: 'Operativo',
    items: NAVIGATION_ITEMS.filter(i => 
      ['Check-in', 'Kanban', 'Check-out'].includes(i.label)
    ),
  },
  {
    title: 'CRM',
    items: NAVIGATION_ITEMS.filter(i => 
      ['Clientes', 'Activos'].includes(i.label)
    ),
  },
  {
    title: 'Gestión',
    items: NAVIGATION_ITEMS.filter(i => 
      ['Inventario', 'Reportes'].includes(i.label)
    ),
  },
  {
    title: 'Facturación',
    items: NAVIGATION_ITEMS.filter(i => 
      ['Cotizaciones', 'Facturas'].includes(i.label)
    ),
  },
  {
    title: 'Sistema',
    items: NAVIGATION_ITEMS.filter(i => i.label === 'Configuración'),
  },
];

// ============================================
// Role Permissions
// ============================================

/**
 * Role permission matrix
 * Defines what each role can do
 */
export const ROLE_PERMISSIONS: Record<RolUsuario, string[]> = {
  admin: ['*'], // Full access
  gerente: [
    'check-in',
    'kanban',
    'check-out',
    'crm',
    'inventario',
    'dashboard',
    'reportes',
    'facturacion',
  ],
  tecnico: [
    'kanban:read',
    'kanban:assigned',
    'kanban:update-status',
  ],
  recepcionista: [
    'check-in',
    'check-out',
    'crm',
    'kanban:read',
    'facturacion:view',
  ],
};

/**
 * Role display names
 */
export const ROLE_DISPLAY_NAMES: Record<RolUsuario, string> = {
  admin: 'Administrador',
  gerente: 'Gerente',
  tecnico: 'Técnico',
  recepcionista: 'Recepcionista',
};

/**
 * Role badge colors
 */
export const ROLE_COLORS: Record<RolUsuario, string> = {
  admin: 'bg-red-100 text-red-700',
  gerente: 'bg-blue-100 text-blue-700',
  tecnico: 'bg-green-100 text-green-700',
  recepcionista: 'bg-orange-100 text-orange-700',
};

// ============================================
// Checklist Templates
// ============================================

/**
 * Initial diagnosis checklist items
 * Used in check-in wizard step 4
 */
export const CHECKLIST_ITEMS_DIAGNOSTICO: ChecklistItemDefinition[] = [
  { item: 'Estado general del activo', requerido: true, orden: 1 },
  { item: 'Nivel de fluidos (aceite, refrigerante, frenos)', requerido: true, orden: 2 },
  { item: 'Daños visibles externos', requerido: true, orden: 3 },
  { item: 'Funcionamiento de componentes principales', requerido: true, orden: 4 },
  { item: 'Historial de mantenimiento previo', requerido: false, orden: 5 },
  { item: 'Condiciones de llegada (limpieza, accesorios)', requerido: false, orden: 6 },
  { item: 'Fotos de estado inicial', requerido: false, orden: 7 },
];

/**
 * Quality control checklist items
 * Used in check-out wizard quality step
 */
export const CHECKLIST_ITEMS_CALIDAD: ChecklistItemDefinition[] = [
  { item: 'Problema original resuelto', requerido: true, orden: 1 },
  { item: 'No hay fugas ni ruidos extraños', requerido: true, orden: 2 },
  { item: 'Componentes instalados correctamente', requerido: true, orden: 3 },
  { item: 'Área de trabajo limpia', requerido: true, orden: 4 },
  { item: 'Documentación completa', requerido: true, orden: 5 },
  { item: 'Pruebas funcionales realizadas', requerido: false, orden: 6 },
  { item: 'Cliente informado del trabajo realizado', requerido: false, orden: 7 },
];

/**
 * Delivery checklist items
 * Used in check-out wizard delivery step
 */
export const CHECKLIST_ITEMS_ENTREGA: ChecklistItemDefinition[] = [
  { item: 'Pago registrado correctamente', requerido: true, orden: 1 },
  { item: 'Documento de entrega firmado', requerido: true, orden: 2 },
  { item: 'Activos del cliente devueltos', requerido: false, orden: 3 },
  { item: 'Encuesta de satisfacción completada', requerido: false, orden: 4 },
];

// ============================================
// Priority Configuration
// ============================================

/**
 * Order priority display configuration
 */
export const ORDER_PRIORITIES: Record<PrioridadOrden, { 
  label: string; 
  color: string; 
  bgColor: string;
  icon: string;
}> = {
  baja: {
    label: 'Baja',
    color: 'text-gray-600',
    bgColor: 'bg-gray-100 border-gray-300',
    icon: 'ArrowDown',
  },
  normal: {
    label: 'Normal',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100 border-yellow-300',
    icon: 'Minus',
  },
  alta: {
    label: 'Alta',
    color: 'text-orange-600',
    bgColor: 'bg-orange-100 border-orange-300',
    icon: 'ArrowUp',
  },
  urgente: {
    label: 'Urgente',
    color: 'text-red-600',
    bgColor: 'bg-red-100 border-red-300',
    icon: 'AlertTriangle',
  },
};

// ============================================
// UI Configuration
// ============================================

/**
 * Sidebar configuration
 */
export const SIDEBAR_CONFIG = {
  expandedWidth: 280,
  collapsedWidth: 80,
  mobileBreakpoint: 768, // md
  desktopBreakpoint: 1024, // lg
};

/**
 * Kanban configuration
 */
export const KANBAN_CONFIG = {
  columnMinWidth: 280,
  cardMaxWidth: 280,
  mobileBreakpoint: 1024, // lg
};

/**
 * Pagination defaults
 */
export const PAGINATION_CONFIG = {
  defaultPageSize: 10,
  pageSizeOptions: [10, 25, 50, 100],
};

/**
 * Toast configuration
 */
export const TOAST_CONFIG = {
  defaultDuration: 4000,
  successDuration: 3000,
  errorDuration: 5000,
};

// ============================================
// Mock Data Counts
// ============================================

/**
 * Mock data generation counts
 */
export const MOCK_DATA_COUNTS = {
  users: 10, // 2 admin, 2 gerente, 4 técnico, 2 recepcionista
  clients: 30, // 20 persona, 10 empresa
  assets: 80, // 50 vehiculo, 20 maquinaria, 10 equipo
  orders: 25, // distributed across 8 kanban states
};

/**
 * Mock order distribution by state
 */
export const MOCK_ORDER_DISTRIBUTION: Partial<Record<EstadoOrden, number>> = {
  pendiente: 5,
  diagnostico: 3,
  esperando_aprobacion: 4,
  aprobado: 2,
  en_ejecucion: 6,
  pausado: 0,
  control_calidad: 2,
  listo_entrega: 3,
  entregado: 0,
  cancelado: 0,
};

// ============================================
// Validation Constants
// ============================================

/**
 * Maximum file upload sizes
 */
export const MAX_FILE_SIZES = {
  image: 5 * 1024 * 1024, // 5MB
  document: 10 * 1024 * 1024, // 10MB
};

/**
 * Maximum image uploads per order
 */
export const MAX_IMAGES_PER_ORDER = 3;

/**
 * Peruvian cities for client data
 */
export const PERUVIAN_CITIES = [
  'Lima',
  'Arequipa',
  'Trujillo',
  'Chiclayo',
  'Piura',
  'Cusco',
  'Iquitos',
  'Huancayo',
  'Callao',
  'Pucallpa',
];

// ============================================
// Inventario Constants (Phase 3)
// ============================================

import type { CategoriaRepuesto, TipoMovimiento } from '@/types';

/**
 * Part categories configuration
 * Based on MEGA_PLAN.md Section 9
 */
export const CATEGORIAS_REPUESTO: Record<CategoriaRepuesto, { 
  label: string; 
  icon: string;
  color: string;
}> = {
  filtros: {
    label: 'Filtros',
    icon: 'Filter',
    color: 'text-blue-400',
  },
  frenos: {
    label: 'Frenos',
    icon: 'Disc',
    color: 'text-red-400',
  },
  motor: {
    label: 'Motor',
    icon: 'Cog',
    color: 'text-orange-400',
  },
  electrico: {
    label: 'Eléctrico',
    icon: 'Zap',
    color: 'text-yellow-400',
  },
  suspension: {
    label: 'Suspensión',
    icon: 'Car',
    color: 'text-green-400',
  },
  accesorios: {
    label: 'Accesorios',
    icon: 'Package',
    color: 'text-rose-400',
  },
  otros: {
    label: 'Otros',
    icon: 'Box',
    color: 'text-neutral-400',
  },
};

/**
 * Stock movement types configuration
 */
export const TIPOS_MOVIMIENTO: Record<TipoMovimiento, { 
  label: string; 
  color: string;
  bgColor: string;
  icon: string;
}> = {
  entrada: {
    label: 'Entrada',
    color: 'text-green-400',
    bgColor: 'bg-green-500/20',
    icon: 'ArrowDown',
  },
  salida: {
    label: 'Salida',
    color: 'text-red-400',
    bgColor: 'bg-red-500/20',
    icon: 'ArrowUp',
  },
  ajuste: {
    label: 'Ajuste',
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/20',
    icon: 'RefreshCw',
  },
};

/**
 * Stock status configuration
 */
export const STOCK_STATUS_CONFIG = {
  normal: {
    label: 'Normal',
    color: 'text-green-400',
    bgColor: 'bg-green-500/20',
    icon: 'CheckCircle',
  },
  low: {
    label: 'Stock Bajo',
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/20',
    icon: 'AlertTriangle',
  },
  out: {
    label: 'Sin Stock',
    color: 'text-red-400',
    bgColor: 'bg-red-500/20',
    icon: 'XCircle',
  },
};

/**
 * Category list for dropdowns
 */
export const CATEGORIAS_REPUESTO_LIST: CategoriaRepuesto[] = [
  'filtros',
  'frenos',
  'motor',
  'electrico',
  'suspension',
  'accesorios',
  'otros',
];

/**
 * Movement type list for dropdowns
 */
export const TIPOS_MOVIMIENTO_LIST: TipoMovimiento[] = [
  'entrada',
  'salida',
  'ajuste',
];

// ============================================
// Facturacion Constants (Phase 5)
// ============================================

/**
 * Invoice status configuration
 * Based on spec Section 10.1
 */
export const ESTADO_FACTURA_CONFIG: Record<EstadoFactura, {
  label: string;
  color: string;
  bgColor: string;
  borderColor: string;
  icon: string;
  description: string;
}> = {
  pendiente_pago: {
    label: 'Pendiente de Pago',
    color: 'text-yellow-700',
    bgColor: 'bg-yellow-100',
    borderColor: 'border-yellow-300',
    icon: 'Clock',
    description: 'Factura emitida, esperando pago',
  },
  pago_parcial: {
    label: 'Pago Parcial',
    color: 'text-orange-700',
    bgColor: 'bg-orange-100',
    borderColor: 'border-orange-300',
    icon: 'CreditCard',
    description: 'Pago parcial recibido',
  },
  pagado: {
    label: 'Pagado',
    color: 'text-green-700',
    bgColor: 'bg-green-100',
    borderColor: 'border-green-300',
    icon: 'CheckCircle',
    description: 'Factura completamente pagada',
  },
  vencido: {
    label: 'Vencido',
    color: 'text-red-700',
    bgColor: 'bg-red-100',
    borderColor: 'border-red-300',
    icon: 'AlertCircle',
    description: 'Fecha de vencimiento pasada sin pago completo',
  },
  anulado: {
    label: 'Anulado',
    color: 'text-slate-700',
    bgColor: 'bg-slate-100',
    borderColor: 'border-slate-300',
    icon: 'XCircle',
    description: 'Factura cancelada',
  },
};

/**
 * Notification type configuration
 * Based on spec Section 1.5
 */
export const TIPO_NOTIFICACION_CONFIG: Record<TipoNotificacion, {
  label: string;
  icon: string;
  description: string;
}> = {
  cotizacion_pendiente: {
    label: 'Cotización Pendiente',
    icon: 'FileText',
    description: 'Cotización esperando aprobación del cliente',
  },
  factura_vencida: {
    label: 'Factura Vencida',
    icon: 'AlertTriangle',
    description: 'Factura con fecha de vencimiento pasada',
  },
  stock_bajo: {
    label: 'Stock Bajo',
    icon: 'Package',
    description: 'Repuesto con stock debajo del mínimo',
  },
  orden_asignada: {
    label: 'Orden Asignada',
    icon: 'ClipboardList',
    description: 'Nueva orden asignada a técnico',
  },
};

/**
 * Notification priority configuration
 * Based on spec Section 1.6
 */
export const PRIORIDAD_NOTIFICACION_CONFIG: Record<PrioridadNotificacion, {
  label: string;
  color: string;
  bgColor: string;
  icon: string;
}> = {
  info: {
    label: 'Información',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    icon: 'Info',
  },
  warning: {
    label: 'Advertencia',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100',
    icon: 'AlertTriangle',
  },
  urgent: {
    label: 'Urgente',
    color: 'text-red-600',
    bgColor: 'bg-red-100',
    icon: 'AlertCircle',
  },
};

/**
 * Payment method configuration
 * Based on spec Section 10.2
 */
export const METODO_PAGO_CONFIG: Record<MetodoPago, {
  label: string;
  icon: string;
  color: string;
}> = {
  efectivo: {
    label: 'Efectivo',
    icon: 'Cash',
    color: 'text-green-500',
  },
  tarjeta: {
    label: 'Tarjeta',
    icon: 'CreditCard',
    color: 'text-blue-500',
  },
  transferencia: {
    label: 'Transferencia',
    icon: 'ArrowRightLeft',
    color: 'text-violet-500',
  },
  credito: {
    label: 'Crédito',
    icon: 'Clock',
    color: 'text-orange-500',
  },
};

/**
 * Estado factura list for dropdowns
 */
export const ESTADOS_FACTURA_LIST: EstadoFactura[] = [
  'pendiente_pago',
  'pago_parcial',
  'pagado',
  'vencido',
  'anulado',
];

/**
 * Tipo notificacion list for dropdowns
 */
export const TIPOS_NOTIFICACION_LIST: TipoNotificacion[] = [
  'cotizacion_pendiente',
  'factura_vencida',
  'stock_bajo',
  'orden_asignada',
];

/**
 * Prioridad notificacion list for dropdowns
 */
export const PRIORIDADES_NOTIFICACION_LIST: PrioridadNotificacion[] = [
  'info',
  'warning',
  'urgent',
];