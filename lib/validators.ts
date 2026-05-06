/**
 * Zod Validation Schemas
 * Based on spec Section 8 - Validation
 * 
 * These schemas validate data for forms and API inputs
 */

import { z } from 'zod';

// ============================================
// Cliente Validation
// ============================================

/**
 * Client creation/update validation schema
 */
export const clienteSchema = z.object({
  tipo: z.enum(['persona', 'empresa'], {
    message: 'Tipo de cliente inválido',
  }),
  nombre: z
    .string()
    .min(2, 'Nombre debe tener al menos 2 caracteres')
    .max(100, 'Nombre debe tener máximo 100 caracteres'),
  documento: z
    .string()
    .min(8, 'Documento debe tener al menos 8 dígitos')
    .max(20, 'Documento debe tener máximo 20 dígitos'),
  documentoTipo: z.enum(['DNI', 'RUC', 'CE', 'PASAPORTE'], {
    message: 'Tipo de documento inválido',
  }),
  email: z
    .string()
    .email('Email inválido')
    .max(100, 'Email debe tener máximo 100 caracteres'),
  telefono: z
    .string()
    .min(9, 'Teléfono debe tener al menos 9 dígitos')
    .max(15, 'Teléfono debe tener máximo 15 dígitos')
    .regex(/^\d+$/, 'Teléfono debe contener solo números'),
  telefonoSecundario: z
    .string()
    .min(9, 'Teléfono secundario debe tener al menos 9 dígitos')
    .max(15, 'Teléfono secundario debe tener máximo 15 dígitos')
    .regex(/^\d+$/, 'Teléfono debe contener solo números')
    .optional()
    .or(z.literal('')), // Allow empty string
  direccion: z
    .string()
    .min(5, 'Dirección debe tener al menos 5 caracteres')
    .max(200, 'Dirección debe tener máximo 200 caracteres'),
  ciudad: z
    .string()
    .min(2, 'Ciudad debe tener al menos 2 caracteres')
    .max(50, 'Ciudad debe tener máximo 50 caracteres'),
  notas: z
    .string()
    .max(500, 'Notas debe tener máximo 500 caracteres')
    .optional(),
});

/**
 * Client search validation
 */
export const clienteSearchSchema = z.object({
  search: z.string().min(2, 'Búsqueda debe tener al menos 2 caracteres').optional(),
  documento: z.string().min(4, 'Documento muy corto').optional(),
  telefono: z.string().min(4, 'Teléfono muy corto').optional(),
});

// ============================================
// Activo Validation
// ============================================

/**
 * Asset creation/update validation schema
 */
export const activoSchema = z.object({
  clienteId: z.string().min(1, 'Cliente requerido'),
  tipo: z.enum(['vehiculo', 'maquinaria', 'equipo', 'otro'], {
    message: 'Tipo de activo inválido',
  }),
  nombre: z
    .string()
    .min(2, 'Nombre debe tener al menos 2 caracteres')
    .max(100, 'Nombre debe tener máximo 100 caracteres'),
  marca: z
    .string()
    .max(50, 'Marca debe tener máximo 50 caracteres')
    .optional(),
  modelo: z
    .string()
    .max(50, 'Modelo debe tener máximo 50 caracteres')
    .optional(),
  anio: z
    .number()
    .int('Año debe ser un número entero')
    .min(1900, 'Año debe ser mayor a 1900')
    .max(new Date().getFullYear() + 1, 'Año inválido')
    .optional(),
  placa: z
    .string()
    .max(10, 'Placa debe tener máximo 10 caracteres')
    .optional(),
  vin: z
    .string()
    .max(20, 'VIN debe tener máximo 20 caracteres')
    .optional(),
  color: z
    .string()
    .max(30, 'Color debe tener máximo 30 caracteres')
    .optional(),
  kilometraje: z
    .number()
    .int('Kilometraje debe ser un número entero')
    .min(0, 'Kilometraje debe ser positivo')
    .optional(),
  numeroSerie: z
    .string()
    .max(50, 'Número de serie debe tener máximo 50 caracteres')
    .optional(),
  fabricante: z
    .string()
    .max(50, 'Fabricante debe tener máximo 50 caracteres')
    .optional(),
  descripcion: z
    .string()
    .max(500, 'Descripción debe tener máximo 500 caracteres')
    .optional(),
});

/**
 * Vehicle-specific validation (additional required fields)
 */
export const vehiculoSchema = activoSchema.extend({
  tipo: z.literal('vehiculo'),
  marca: z.string().min(1, 'Marca requerida para vehículos'),
  modelo: z.string().min(1, 'Modelo requerido para vehículos'),
  placa: z.string().min(1, 'Placa requerida para vehículos'),
});

// ============================================
// Orden Validation
// ============================================

/**
 * Initial order creation validation schema
 * Used in check-in wizard
 */
export const ordenInicialSchema = z.object({
  clienteId: z.string().min(1, 'Cliente requerido'),
  activoId: z.string().min(1, 'Activo requerido'),
  motivoIngreso: z
    .string()
    .min(10, 'Motivo debe tener al menos 10 caracteres')
    .max(500, 'Motivo debe tener máximo 500 caracteres'),
  descripcionProblema: z
    .string()
    .min(20, 'Descripción debe tener al menos 20 caracteres')
    .max(2000, 'Descripción debe tener máximo 2000 caracteres'),
  prioridad: z.enum(['baja', 'normal', 'alta', 'urgente'], {
    message: 'Prioridad inválida',
  }),
  recepcionistaId: z.string().min(1, 'Recepcionista requerido'),
  imagenes: z.array(z.string()).max(3, 'Máximo 3 imágenes').optional(),
  checklistInicial: z.array(
    z.object({
      item: z.string(),
      checked: z.boolean(),
      observacion: z.string().optional(),
    })
  ).optional(),
});

/**
 * Order state update validation
 */
export const ordenEstadoSchema = z.object({
  nuevoEstado: z.enum([
    'pendiente',
    'diagnostico',
    'esperando_aprobacion',
    'aprobado',
    'en_ejecucion',
    'pausado',
    'control_calidad',
    'listo_entrega',
    'entregado',
    'cancelado',
  ]),
  usuarioId: z.string().min(1, 'Usuario requerido'),
  notas: z.string().max(500, 'Notas debe tener máximo 500 caracteres').optional(),
});

/**
 * Order assignment validation
 */
export const ordenAsignacionSchema = z.object({
  ordenId: z.string().min(1, 'Orden requerida'),
  tecnicoId: z.string().min(1, 'Técnico requerido'),
  usuarioId: z.string().min(1, 'Usuario requerido'),
});

// ============================================
// Checklist Validation
// ============================================

/**
 * Checklist item validation
 */
export const checklistItemSchema = z.object({
  id: z.string(),
  item: z.string().min(1, 'Item requerido'),
  checked: z.boolean(),
  observacion: z.string().max(200, 'Observación debe tener máximo 200 caracteres').optional(),
  requerido: z.boolean(),
});

/**
 * Full checklist validation (all required items must be checked)
 */
export const checklistCompletoSchema = z.array(checklistItemSchema).refine(
  (items) => items.filter(i => i.requerido).every(i => i.checked),
  {
    message: 'Todos los items requeridos deben estar marcados',
  }
);

// ============================================
// Cotizacion Validation
// ============================================

/**
 * Quotation item validation
 */
export const itemCotizacionSchema = z.object({
  descripcion: z.string().min(1, 'Descripción requerida').max(200),
  cantidad: z.number().min(1, 'Cantidad debe ser al menos 1'),
  precioUnitario: z.number().min(0, 'Precio debe ser positivo'),
  total: z.number().min(0, 'Total debe ser positivo'),
});

/**
 * Full quotation validation
 */
export const cotizacionSchema = z.object({
  manoObra: z.array(itemCotizacionSchema).min(1, 'Al menos un item de mano de obra'),
  repuestos: z.array(itemCotizacionSchema).optional(),
  subtotal: z.number().min(0),
  impuesto: z.number().min(0),
  total: z.number().min(0),
  validoHasta: z.date(),
});

// ============================================
// Search Validation
// ============================================

/**
 * General search validation
 */
export const searchSchema = z.object({
  query: z.string().min(1, 'Búsqueda requerida').max(100),
});

// ============================================
// Form Helpers
// ============================================

/**
 * Type inference helpers
 * Use these for form data types
 */
export type ClienteFormData = z.infer<typeof clienteSchema>;
export type ActivoFormData = z.infer<typeof activoSchema>;
export type OrdenInicialFormData = z.infer<typeof ordenInicialSchema>;
export type OrdenEstadoFormData = z.infer<typeof ordenEstadoSchema>;
export type CotizacionFormData = z.infer<typeof cotizacionSchema>;

// ============================================
// Inventario Validation (Phase 3)
// ============================================

/**
 * Part creation/update validation schema
 */
export const repuestoSchema = z.object({
  codigo: z
    .string()
    .min(5, 'Codigo debe tener al menos 5 caracteres')
    .max(20, 'Codigo debe tener máximo 20 caracteres')
    .regex(/^[A-Z]{3}-[A-Z]{3}-\d{3}$|^[A-Z]{3}-\d{4}$/, 'Formato inválido (ej: FIL-AIR-001 o FIL-0001)'),
  nombre: z
    .string()
    .min(2, 'Nombre debe tener al menos 2 caracteres')
    .max(100, 'Nombre debe tener máximo 100 caracteres'),
  descripcion: z
    .string()
    .max(500, 'Descripción debe tener máximo 500 caracteres')
    .optional(),
  categoria: z.enum(['filtros', 'frenos', 'motor', 'electrico', 'suspension', 'accesorios', 'otros'], {
    message: 'Categoría inválida',
  }),
  marca: z
    .string()
    .max(50, 'Marca debe tener máximo 50 caracteres')
    .optional(),
  modelo: z
    .string()
    .max(50, 'Modelo debe tener máximo 50 caracteres')
    .optional(),
  proveedorId: z.string().optional(),
  precioCompra: z
    .number()
    .min(0, 'Precio de compra debe ser positivo'),
  precioVenta: z
    .number()
    .min(0, 'Precio de venta debe ser positivo'),
  stockActual: z
    .number()
    .int('Stock debe ser un número entero')
    .min(0, 'Stock debe ser positivo'),
  stockMinimo: z
    .number()
    .int('Stock mínimo debe ser un número entero')
    .min(0, 'Stock mínimo debe ser positivo'),
  ubicacion: z
    .string()
    .max(30, 'Ubicación debe tener máximo 30 caracteres')
    .optional(),
  activo: z.boolean(),
}).refine(
  (data) => data.precioVenta >= data.precioCompra,
  {
    message: 'Precio de venta debe ser mayor o igual al precio de compra',
    path: ['precioVenta'],
  }
);

/**
 * Supplier creation/update validation schema
 */
export const proveedorSchema = z.object({
  nombre: z
    .string()
    .min(2, 'Nombre debe tener al menos 2 caracteres')
    .max(100, 'Nombre debe tener máximo 100 caracteres'),
  contacto: z
    .string()
    .min(2, 'Contacto debe tener al menos 2 caracteres')
    .max(50, 'Contacto debe tener máximo 50 caracteres'),
  telefono: z
    .string()
    .min(9, 'Teléfono debe tener al menos 9 dígitos')
    .max(15, 'Teléfono debe tener máximo 15 dígitos')
    .regex(/^\d+$/, 'Teléfono debe contener solo números'),
  email: z
    .string()
    .email('Email inválido')
    .max(100, 'Email debe tener máximo 100 caracteres'),
  direccion: z
    .string()
    .min(5, 'Dirección debe tener al menos 5 caracteres')
    .max(200, 'Dirección debe tener máximo 200 caracteres'),
  productos: z.array(z.string()).optional(),
});

/**
 * Stock movement validation schema
 */
export const movimientoSchema = z.object({
  repuestoId: z.string().min(1, 'Repuesto requerido'),
  tipo: z.enum(['entrada', 'salida', 'ajuste'], {
    message: 'Tipo de movimiento inválido',
  }),
  cantidad: z
    .number()
    .int('Cantidad debe ser un número entero')
    .positive('Cantidad debe ser positiva'),
  motivo: z
    .string()
    .min(5, 'Motivo debe tener al menos 5 caracteres')
    .max(200, 'Motivo debe tener máximo 200 caracteres'),
  ordenId: z.string().optional(),
  usuarioId: z.string().min(1, 'Usuario requerido'),
});

/**
 * Movement schema with stock validation for 'salida' type
 * This is used when the current stock is known
 */
export const movimientoWithStockSchema = (currentStock: number) => 
  movimientoSchema.refine(
    (data) => {
      if (data.tipo === 'salida') {
        return data.cantidad <= currentStock;
      }
      return true;
    },
    {
      message: `Stock insuficiente (actual: ${currentStock})`,
      path: ['cantidad'],
    }
  );

/**
 * Inventario form data types
 */
export type RepuestoFormData = z.infer<typeof repuestoSchema>;
export type ProveedorFormData = z.infer<typeof proveedorSchema>;
export type MovimientoFormData = z.infer<typeof movimientoSchema>;