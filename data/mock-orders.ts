/**
 * Mock Orders Data
 * 25 orders with realistic Peruvian service problems
 * Based on MEGA_PLAN.md Section 6
 */

import type { OrdenServicio, EstadoOrden, PrioridadOrden, HistorialEstado, Cotizacion, ItemCotizacion } from '@/types';
import { generateId } from '@/lib/generators';

/**
 * Helper function to create cotizacion with IGV calculation
 */
function createCotizacion(
  manoObraItems: ItemCotizacion[],
  repuestoItems: ItemCotizacion[],
  fechaAprobacion: Date
): Cotizacion {
  const subtotalManoObra = manoObraItems.reduce((sum, item) => sum + item.total, 0);
  const subtotalRepuestos = repuestoItems.reduce((sum, item) => sum + item.total, 0);
  const subtotal = subtotalManoObra + subtotalRepuestos;
  const impuesto = Math.round(subtotal * 0.18); // IGV 18%
  const total = subtotal + impuesto;
  
  const validoHasta = new Date(fechaAprobacion);
  validoHasta.setDate(validoHasta.getDate() + 7);
  
  return {
    id: generateId('cot'),
    manoObra: manoObraItems,
    repuestos: repuestoItems,
    subtotal,
    impuesto,
    total,
    validoHasta,
  };
}

/**
 * Order ID constants for cross-referencing
 */
export const ORDER_IDS = {
  // Pendiente (5)
  order_001: 'order-001',
  order_002: 'order-002',
  order_003: 'order-003',
  order_004: 'order-004',
  order_005: 'order-005',
  
  // Diagnostico (3)
  order_006: 'order-006',
  order_007: 'order-007',
  order_008: 'order-008',
  
  // Esperando aprobacion (4)
  order_009: 'order-009',
  order_010: 'order-010',
  order_011: 'order-011',
  order_012: 'order-012',
  
  // Aprobado (2)
  order_013: 'order-013',
  order_014: 'order-014',
  
  // En ejecucion (6)
  order_015: 'order-015',
  order_016: 'order-016',
  order_017: 'order-017',
  order_018: 'order-018',
  order_019: 'order-019',
  order_020: 'order-020',
  
  // Pausado (1)
  order_021: 'order-021',
  
  // Control calidad (2)
  order_022: 'order-022',
  order_023: 'order-023',
  
  // Listo entrega (2)
  order_024: 'order-024',
  order_025: 'order-025',
  
  // Entregado (3)
  order_026: 'order-026',
  order_027: 'order-027',
  order_028: 'order-028',
  
  // Cancelado (2)
  order_029: 'order-029',
  order_030: 'order-030',
};

/**
 * Helper function to create historial estados
 */
function createHistorialEstado(
  estado: EstadoOrden,
  fecha: Date,
  usuarioId: string,
  notas?: string
): HistorialEstado {
  return {
    id: generateId('his'),
    estado,
    fecha,
    usuarioId,
    notas,
  };
}

export const mockOrders: OrdenServicio[] = [
  // ============================================
  // PENDIENTE (5 orders)
  // ============================================
  
  {
    id: 'order-001',
    numero: 'ORD-2026-0001',
    clienteId: 'client-001',
    activoId: 'asset-001',
    motivoIngreso: 'Ruido en el motor',
    descripcionProblema: 'El motor presenta un ruido constante tipo golpeteo cuando el vehículo está en marcha. Se nota más cuando está en baja velocidad y al arrancar.',
    estado: 'pendiente',
    prioridad: 'normal',
    recepcionistaId: 'user-009',
    fechaRecepcion: new Date('2026-05-04T08:30:00'),
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-05-04T08:30:00'), 'user-009', 'Vehículo recibido en recepción'),
    ],
    fechaCreacion: new Date('2026-05-04T08:30:00'),
    fechaActualizacion: new Date('2026-05-04T08:30:00'),
  },
  {
    id: 'order-002',
    numero: 'ORD-2026-0002',
    clienteId: 'client-002',
    activoId: 'asset-003',
    motivoIngreso: 'Revisión general preventiva',
    descripcionProblema: 'Cliente solicita revisión completa del vehículo antes de viaje largo a Cusco. Chequeo de frenos, motor, suspensión y niveles.',
    estado: 'pendiente',
    prioridad: 'baja',
    recepcionistaId: 'user-009',
    fechaRecepcion: new Date('2026-05-04T09:00:00'),
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-05-04T09:00:00'), 'user-009', 'Check-in preventivo programado'),
    ],
    fechaCreacion: new Date('2026-05-04T09:00:00'),
    fechaActualizacion: new Date('2026-05-04T09:00:00'),
  },
  {
    id: 'order-003',
    numero: 'ORD-2026-0003',
    clienteId: 'client-005',
    activoId: 'asset-009',
    motivoIngreso: 'Falla en la transmisión',
    descripcionProblema: 'La pickup tiene dificultad para cambiar de marcha. Se nota un retraso al pasar de primera a segunda velocidad. También hace un ruido metálico.',
    estado: 'pendiente',
    prioridad: 'alta',
    recepcionistaId: 'user-010',
    fechaRecepcion: new Date('2026-05-04T09:45:00'),
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-05-04T09:45:00'), 'user-010', 'Cliente reporta problema urgente de transmisión'),
    ],
    fechaCreacion: new Date('2026-05-04T09:45:00'),
    fechaActualizacion: new Date('2026-05-04T09:45:00'),
  },
  {
    id: 'order-004',
    numero: 'ORD-2026-0004',
    clienteId: 'client-007',
    activoId: 'asset-012',
    motivoIngreso: 'Problema de aire acondicionado',
    descripcionProblema: 'El sistema de aire acondicionado no enfría correctamente. Solo funciona en velocidad máxima del ventilador. Cliente es taxista, necesita funcionamiento normal.',
    estado: 'pendiente',
    prioridad: 'normal',
    recepcionistaId: 'user-010',
    fechaRecepcion: new Date('2026-05-04T10:15:00'),
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-05-04T10:15:00'), 'user-010', 'Vehículo taxi con problema de climatización'),
    ],
    fechaCreacion: new Date('2026-05-04T10:15:00'),
    fechaActualizacion: new Date('2026-05-04T10:15:00'),
  },
  {
    id: 'order-005',
    numero: 'ORD-2026-0005',
    clienteId: 'client-021',
    activoId: 'asset-029',
    motivoIngreso: 'Revisión de sistema de frenos',
    descripcionProblema: 'Camión de carga con отчетивный frenado en rutas largas. El pedal se siente suave y el frenado no es eficiente. Necesita revisión completa del sistema.',
    estado: 'pendiente',
    prioridad: 'urgente',
    recepcionistaId: 'user-009',
    fechaRecepcion: new Date('2026-05-04T11:00:00'),
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-05-04T11:00:00'), 'user-009', 'Camión de flota Transportes del Sur - urgente'),
    ],
    fechaCreacion: new Date('2026-05-04T11:00:00'),
    fechaActualizacion: new Date('2026-05-04T11:00:00'),
  },

  // ============================================
  // DIAGNOSTICO (3 orders)
  // ============================================
  
  {
    id: 'order-006',
    numero: 'ORD-2026-0006',
    clienteId: 'client-003',
    activoId: 'asset-006',
    motivoIngreso: 'Vibración en la cabina',
    descripcionProblema: 'La pickup presenta vibración excesiva en la cabina cuando alcanza velocidades mayores a 60 km/h. Se nota en el asiento del conductor.',
    estado: 'diagnostico',
    prioridad: 'normal',
    recepcionistaId: 'user-009',
    tecnicoDiagnosticoId: 'user-005',
    fechaRecepcion: new Date('2026-05-03T14:00:00'),
    fechaDiagnostico: new Date('2026-05-03T15:30:00'),
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-05-03T14:00:00'), 'user-009', 'Vehículo recibido'),
      createHistorialEstado('diagnostico', new Date('2026-05-03T15:30:00'), 'user-005', 'Asignado a José Martínez para diagnóstico'),
    ],
    fechaCreacion: new Date('2026-05-03T14:00:00'),
    fechaActualizacion: new Date('2026-05-03T15:30:00'),
  },
  {
    id: 'order-007',
    numero: 'ORD-2026-0007',
    clienteId: 'client-004',
    activoId: 'asset-007',
    motivoIngreso: 'Fuga de aceite del motor',
    descripcionProblema: 'El SUV presenta fuga de aceite visible debajo del motor. Cliente notó manchas en el garage. Necesita identificación de origen de fuga.',
    estado: 'diagnostico',
    prioridad: 'alta',
    recepcionistaId: 'user-010',
    tecnicoDiagnosticoId: 'user-006',
    fechaRecepcion: new Date('2026-05-03T16:00:00'),
    fechaDiagnostico: new Date('2026-05-03T17:00:00'),
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-05-03T16:00:00'), 'user-010', 'Fuga de aceite reportada'),
      createHistorialEstado('diagnostico', new Date('2026-05-03T17:00:00'), 'user-003', 'Asignado a Pedro Sánchez'),
    ],
    fechaCreacion: new Date('2026-05-03T16:00:00'),
    fechaActualizacion: new Date('2026-05-03T17:00:00'),
  },
  {
    id: 'order-008',
    numero: 'ORD-2026-0008',
    clienteId: 'client-022',
    activoId: 'asset-051',
    motivoIngreso: 'Problema hidráulico',
    descripcionProblema: 'Excavadora CAT 320D con falla en sistema hidráulico. El brazo no tiene fuerza normal y el movimiento es lento. Urgente para proyecto.',
    estado: 'diagnostico',
    prioridad: 'urgente',
    recepcionistaId: 'user-009',
    tecnicoDiagnosticoId: 'user-007',
    fechaRecepcion: new Date('2026-05-02T08:00:00'),
    fechaDiagnostico: new Date('2026-05-02T10:00:00'),
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-05-02T08:00:00'), 'user-009', 'Maquinaria de Constructora Andina'),
      createHistorialEstado('diagnostico', new Date('2026-05-02T10:00:00'), 'user-003', 'Asignado a Luis Ramírez - urgente'),
    ],
    fechaCreacion: new Date('2026-05-02T08:00:00'),
    fechaActualizacion: new Date('2026-05-02T10:00:00'),
  },

  // ============================================
  // ESPERANDO APROBACION (4 orders)
  // ============================================
  
  {
    id: 'order-009',
    numero: 'ORD-2026-0009',
    clienteId: 'client-002',
    activoId: 'asset-004',
    motivoIngreso: 'Reparación de suspensión',
    descripcionProblema: 'El SUV presenta problemas en la suspensión trasera. Se nota inestabilidad al conducir y ruido en terrenos irregulares.',
    estado: 'esperando_aprobacion',
    prioridad: 'normal',
    recepcionistaId: 'user-009',
    tecnicoDiagnosticoId: 'user-005',
    tecnicoAsignadoId: 'user-005',
    fechaRecepcion: new Date('2026-05-01T09:00:00'),
    fechaDiagnostico: new Date('2026-05-01T11:00:00'),
    diagnostico: 'Amortiguadores traseros desgastados, bushings deteriorados. Requiere cambio completo de suspensión trasera. Estimated 4 horas de trabajo.',
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-05-01T09:00:00'), 'user-009', 'Recepción'),
      createHistorialEstado('diagnostico', new Date('2026-05-01T11:00:00'), 'user-005', 'José Martínez inicia diagnóstico'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-05-01T14:00:00'), 'user-005', 'Cotización enviada al cliente'),
    ],
    fechaCreacion: new Date('2026-05-01T09:00:00'),
    fechaActualizacion: new Date('2026-05-01T14:00:00'),
  },
  {
    id: 'order-010',
    numero: 'ORD-2026-0010',
    clienteId: 'client-006',
    activoId: 'asset-011',
    motivoIngreso: 'Problema eléctrico',
    descripcionProblema: 'El BMW tiene problemas con el sistema eléctrico. La batería se descarga rápidamente y algunos accesorios no funcionan correctamente.',
    estado: 'esperando_aprobacion',
    prioridad: 'alta',
    recepcionistaId: 'user-010',
    tecnicoDiagnosticoId: 'user-006',
    tecnicoAsignadoId: 'user-006',
    fechaRecepcion: new Date('2026-04-30T10:00:00'),
    fechaDiagnostico: new Date('2026-04-30T12:30:00'),
    diagnostico: 'Alternador defectuoso, batería con células dañadas. Requiere cambio de alternador y batería nueva. Sistema eléctrico completo necesita revisión.',
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-04-30T10:00:00'), 'user-010', 'Check-in VIP'),
      createHistorialEstado('diagnostico', new Date('2026-04-30T12:30:00'), 'user-006', 'Pedro Sánchez diagnóstico eléctrico'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-04-30T15:00:00'), 'user-006', 'Cotización enviada - cliente VIP'),
    ],
    fechaCreacion: new Date('2026-04-30T10:00:00'),
    fechaActualizacion: new Date('2026-04-30T15:00:00'),
  },
  {
    id: 'order-011',
    numero: 'ORD-2026-0011',
    clienteId: 'client-015',
    activoId: 'asset-021',
    motivoIngreso: 'Cambio de aceite y filtros',
    descripcionProblema: 'Service programado de mantenimiento. Cambio de aceite, filtros de aire, combustible y aceite. Revisión general del motor.',
    estado: 'esperando_aprobacion',
    prioridad: 'baja',
    recepcionistaId: 'user-009',
    tecnicoDiagnosticoId: 'user-007',
    tecnicoAsignadoId: 'user-007',
    fechaRecepcion: new Date('2026-04-29T08:00:00'),
    fechaDiagnostico: new Date('2026-04-29T09:00:00'),
    diagnostico: 'Service completo requerido. Oil 5W30 premium para Mercedes, filtro de aire OEM, filtro de combustible, revisión de niveles.',
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-04-29T08:00:00'), 'user-009', 'Service preventivo'),
      createHistorialEstado('diagnostico', new Date('2026-04-29T09:00:00'), 'user-007', 'Luis Ramírez inicia service'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-04-29T10:00:00'), 'user-007', 'Cotización de service enviada'),
    ],
    fechaCreacion: new Date('2026-04-29T08:00:00'),
    fechaActualizacion: new Date('2026-04-29T10:00:00'),
  },
  {
    id: 'order-012',
    numero: 'ORD-2026-0012',
    clienteId: 'client-024',
    activoId: 'asset-061',
    motivoIngreso: 'Falla en sistema hidráulico',
    descripcionProblema: 'Excavadora Komatsu PC2000 con presión hidráulica baja. Movimientos lentos y falta de fuerza en el brazo.',
    estado: 'esperando_aprobacion',
    prioridad: 'urgente',
    recepcionistaId: 'user-009',
    tecnicoDiagnosticoId: 'user-005',
    tecnicoAsignadoId: 'user-005',
    fechaRecepcion: new Date('2026-04-28T07:00:00'),
    fechaDiagnostico: new Date('2026-04-28T09:00:00'),
    diagnostico: 'Bomba hidráulica principal con fuga interna. Válvulas de control necesitan recalibración. Hydraulic hoses worn. Major repair required.',
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-04-28T07:00:00'), 'user-009', 'Maquinaria minera urgente'),
      createHistorialEstado('diagnostico', new Date('2026-04-28T09:00:00'), 'user-005', 'José Martínez diagnóstico hidráulico'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-04-28T12:00:00'), 'user-005', 'Cotización enviada a Minera Los Andes'),
    ],
    fechaCreacion: new Date('2026-04-28T07:00:00'),
    fechaActualizacion: new Date('2026-04-28T12:00:00'),
  },

  // ============================================
  // APROBADO (2 orders)
  // ============================================
  
  {
    id: 'order-013',
    numero: 'ORD-2026-0013',
    clienteId: 'client-001',
    activoId: 'asset-002',
    motivoIngreso: 'Reparación de frenos',
    descripcionProblema: 'El vehículo tiene frenos ineficientes. El pedal se siente suave y el frenado es lento. Necesita revisión completa del sistema.',
    estado: 'aprobado',
    prioridad: 'alta',
    recepcionistaId: 'user-009',
    tecnicoDiagnosticoId: 'user-005',
    tecnicoAsignadoId: 'user-005',
    fechaRecepcion: new Date('2026-04-27T10:00:00'),
    fechaDiagnostico: new Date('2026-04-27T12:00:00'),
    fechaAprobacion: new Date('2026-04-27T14:30:00'),
    estadoAprobacion: 'aprobado',
    diagnostico: 'Pastillas de freno desgastadas, discos con irregularidades. Líquido de frenos contaminado. Requiere cambio completo de pastillas y discs.',
    cotizacion: createCotizacion(
      [
        { descripcion: 'Cambio de pastillas de freno (4 unidades)', cantidad: 4, precioUnitario: 85, total: 340 },
        { descripcion: 'Rectificación de discos de freno', cantidad: 2, precioUnitario: 120, total: 240 },
        { descripcion: 'Cambio de líquido de frenos', cantidad: 1, precioUnitario: 50, total: 50 },
      ],
      [
        { descripcion: 'Pastillas de freno Bosch Premium', cantidad: 4, precioUnitario: 120, total: 480 },
        { descripcion: 'Líquido de frenos DOT 4', cantidad: 2, precioUnitario: 35, total: 70 },
      ],
      new Date('2026-04-27T14:30:00')
    ),
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-04-27T10:00:00'), 'user-009', 'Recepción'),
      createHistorialEstado('diagnostico', new Date('2026-04-27T12:00:00'), 'user-005', 'José Martínez inicia diagnóstico'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-04-27T13:00:00'), 'user-005', 'Cotización enviada'),
      createHistorialEstado('aprobado', new Date('2026-04-27T14:30:00'), 'user-001', 'Cliente Juan Pérez aprobó cotización'),
    ],
    fechaCreacion: new Date('2026-04-27T10:00:00'),
    fechaActualizacion: new Date('2026-04-27T14:30:00'),
  },
  {
    id: 'order-014',
    numero: 'ORD-2026-0014',
    clienteId: 'client-023',
    activoId: 'asset-057',
    motivoIngreso: 'Reparación de motor',
    descripcionProblema: 'Tractor John Deere con pérdida de potencia. El motor no alcanza RPM normal y tiene consumo de aceite elevado.',
    estado: 'aprobado',
    prioridad: 'alta',
    recepcionistaId: 'user-009',
    tecnicoDiagnosticoId: 'user-006',
    tecnicoAsignadoId: 'user-006',
    fechaRecepcion: new Date('2026-04-26T08:00:00'),
    fechaDiagnostico: new Date('2026-04-26T11:00:00'),
    fechaAprobacion: new Date('2026-04-26T15:00:00'),
    estadoAprobacion: 'aprobado',
    diagnostico: 'Inyectores sucios, turbocharger con wear. Oil pump necesita revisión. Requiere overhaul de motor parcial.',
    cotizacion: createCotizacion(
      [
        { descripcion: 'Diagnóstico completo del motor', cantidad: 1, precioUnitario: 150, total: 150 },
        { descripcion: 'Limpieza y calibración de inyectores', cantidad: 4, precioUnitario: 180, total: 720 },
        { descripcion: 'Revisión de turbocharger', cantidad: 1, precioUnitario: 300, total: 300 },
        { descripcion: 'Cambio de aceite y filtros', cantidad: 1, precioUnitario: 100, total: 100 },
      ],
      [
        { descripcion: 'Filtro de aceite John Deere OEM', cantidad: 1, precioUnitario: 85, total: 85 },
        { descripcion: 'Filtro de aire John Deere', cantidad: 1, precioUnitario: 120, total: 120 },
        { descripcion: 'Filtro de combustible', cantidad: 2, precioUnitario: 65, total: 130 },
        { descripcion: 'Aceite diesel 15W40 (20L)', cantidad: 2, precioUnitario: 180, total: 360 },
      ],
      new Date('2026-04-26T15:00:00')
    ),
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-04-26T08:00:00'), 'user-009', 'Tractor agrícola'),
      createHistorialEstado('diagnostico', new Date('2026-04-26T11:00:00'), 'user-006', 'Pedro Sánchez diagnóstico motor'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-04-26T13:00:00'), 'user-006', 'Cotización enviada'),
      createHistorialEstado('aprobado', new Date('2026-04-26T15:00:00'), 'user-003', 'Agroindustrias del Valle aprobó'),
    ],
    fechaCreacion: new Date('2026-04-26T08:00:00'),
    fechaActualizacion: new Date('2026-04-26T15:00:00'),
  },

  // ============================================
  // EN EJECUCION (6 orders)
  // ============================================
  
  {
    id: 'order-015',
    numero: 'ORD-2026-0015',
    clienteId: 'client-007',
    activoId: 'asset-013',
    motivoIngreso: 'Cambio de batería y revisión eléctrica',
    descripcionProblema: 'El Nissan Sentra tiene problemas de arranque. La batería está weak y el sistema eléctrico tiene irregularidades.',
    estado: 'en_ejecucion',
    prioridad: 'normal',
    recepcionistaId: 'user-010',
    tecnicoDiagnosticoId: 'user-007',
    tecnicoAsignadoId: 'user-007',
    fechaRecepcion: new Date('2026-04-25T09:00:00'),
    fechaDiagnostico: new Date('2026-04-25T10:30:00'),
    fechaAprobacion: new Date('2026-04-25T12:00:00'),
    fechaInicioTrabajo: new Date('2026-04-25T13:00:00'),
    estadoAprobacion: 'aprobado',
    diagnostico: 'Batería con células dañadas, alternador funcionando pero borderline. Cambio de batería y revisión de alternador.',
    cotizacion: createCotizacion(
      [
        { descripcion: 'Revisión del sistema eléctrico', cantidad: 1, precioUnitario: 80, total: 80 },
        { descripcion: 'Instalación de batería nueva', cantidad: 1, precioUnitario: 50, total: 50 },
        { descripcion: 'Revisión de alternador', cantidad: 1, precioUnitario: 60, total: 60 },
      ],
      [
        { descripcion: 'Batería ACDelco 12V 60Ah', cantidad: 1, precioUnitario: 380, total: 380 },
      ],
      new Date('2026-04-25T12:00:00')
    ),
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-04-25T09:00:00'), 'user-010', 'Check-in taxi'),
      createHistorialEstado('diagnostico', new Date('2026-04-25T10:30:00'), 'user-007', 'Luis Ramírez diagnóstico'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-04-25T11:00:00'), 'user-007', 'Cotización enviada'),
      createHistorialEstado('aprobado', new Date('2026-04-25T12:00:00'), 'user-007', 'Cliente aprobó'),
      createHistorialEstado('en_ejecucion', new Date('2026-04-25T13:00:00'), 'user-007', 'Luis inicia trabajo'),
    ],
    fechaCreacion: new Date('2026-04-25T09:00:00'),
    fechaActualizacion: new Date('2026-04-25T13:00:00'),
  },
  {
    id: 'order-016',
    numero: 'ORD-2026-0016',
    clienteId: 'client-025',
    activoId: 'asset-034',
    motivoIngreso: 'Revisión de motor diesel',
    descripcionProblema: 'La van Sprinter tiene problema de arranque en mornings. Motor diesel difícil de iniciar, necesita revisión de glow plugs.',
    estado: 'en_ejecucion',
    prioridad: 'normal',
    recepcionistaId: 'user-009',
    tecnicoDiagnosticoId: 'user-005',
    tecnicoAsignadoId: 'user-005',
    fechaRecepcion: new Date('2026-04-24T07:00:00'),
    fechaDiagnostico: new Date('2026-04-24T09:00:00'),
    fechaAprobacion: new Date('2026-04-24T11:00:00'),
    fechaInicioTrabajo: new Date('2026-04-24T12:00:00'),
    estadoAprobacion: 'aprobado',
    diagnostico: 'Glow plugs defective, fuel filter dirty. Battery borderline. Requiere cambio de glow plugs y filtro de combustible.',
    cotizacion: createCotizacion(
      [
        { descripcion: 'Diagnóstico del sistema de arranque', cantidad: 1, precioUnitario: 120, total: 120 },
        { descripcion: 'Cambio de glow plugs', cantidad: 4, precioUnitario: 45, total: 180 },
        { descripcion: 'Cambio de filtro de combustible', cantidad: 1, precioUnitario: 60, total: 60 },
      ],
      [
        { descripcion: 'Glow plugs Bosch (4 unidades)', cantidad: 4, precioUnitario: 85, total: 340 },
        { descripcion: 'Filtro de combustible Mann', cantidad: 1, precioUnitario: 75, total: 75 },
        { descripcion: 'Batería diesel 12V 90Ah', cantidad: 1, precioUnitario: 450, total: 450 },
      ],
      new Date('2026-04-24T11:00:00')
    ),
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-04-24T07:00:00'), 'user-009', 'Van Logística Express'),
      createHistorialEstado('diagnostico', new Date('2026-04-24T09:00:00'), 'user-005', 'José Martínez diagnóstico diesel'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-04-24T10:00:00'), 'user-005', 'Cotización enviada'),
      createHistorialEstado('aprobado', new Date('2026-04-24T11:00:00'), 'user-004', 'Logística Express aprobó'),
      createHistorialEstado('en_ejecucion', new Date('2026-04-24T12:00:00'), 'user-005', 'José inicia reparación'),
    ],
    fechaCreacion: new Date('2026-04-24T07:00:00'),
    fechaActualizacion: new Date('2026-04-24T12:00:00'),
  },
  {
    id: 'order-017',
    numero: 'ORD-2026-0017',
    clienteId: 'client-015',
    activoId: 'asset-022',
    motivoIngreso: 'Service completo con revisión de suspensión',
    descripcionProblema: 'Audi Q5 necesita service completo. Cliente VIP solicita revisión detallada de suspensión y cambio de aceite premium.',
    estado: 'en_ejecucion',
    prioridad: 'normal',
    recepcionistaId: 'user-010',
    tecnicoDiagnosticoId: 'user-006',
    tecnicoAsignadoId: 'user-006',
    fechaRecepcion: new Date('2026-04-23T10:00:00'),
    fechaDiagnostico: new Date('2026-04-23T11:00:00'),
    fechaAprobacion: new Date('2026-04-23T13:00:00'),
    fechaInicioTrabajo: new Date('2026-04-23T14:00:00'),
    estadoAprobacion: 'aprobado',
    diagnostico: 'Service completo: aceite 5W40 premium, filtro de aire, filtro de combustible. Suspensión en good condition. Brake pads 70% worn.',
    cotizacion: createCotizacion(
      [
        { descripcion: 'Service completo premium', cantidad: 1, precioUnitario: 180, total: 180 },
        { descripcion: 'Revisión detallada de suspensión', cantidad: 1, precioUnitario: 120, total: 120 },
        { descripcion: 'Cambio de aceite sintético', cantidad: 1, precioUnitario: 80, total: 80 },
      ],
      [
        { descripcion: 'Aceite Castrol Edge 5W40 (5L)', cantidad: 1, precioUnitario: 280, total: 280 },
        { descripcion: 'Filtro de aceite Mann premium', cantidad: 1, precioUnitario: 95, total: 95 },
        { descripcion: 'Filtro de aire Audi OEM', cantidad: 1, precioUnitario: 180, total: 180 },
        { descripcion: 'Filtro de combustible', cantidad: 1, precioUnitario: 120, total: 120 },
      ],
      new Date('2026-04-23T13:00:00')
    ),
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-04-23T10:00:00'), 'user-010', 'VIP cliente Ricardo Palomino'),
      createHistorialEstado('diagnostico', new Date('2026-04-23T11:00:00'), 'user-006', 'Pedro Sánchez inicia'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-04-23T12:00:00'), 'user-006', 'Cotización VIP'),
      createHistorialEstado('aprobado', new Date('2026-04-23T13:00:00'), 'user-001', 'Cliente VIP aprobó'),
      createHistorialEstado('en_ejecucion', new Date('2026-04-23T14:00:00'), 'user-006', 'Pedro inicia service'),
    ],
    fechaCreacion: new Date('2026-04-23T10:00:00'),
    fechaActualizacion: new Date('2026-04-23T14:00:00'),
  },
  {
    id: 'order-018',
    numero: 'ORD-2026-0018',
    clienteId: 'client-030',
    activoId: 'asset-037',
    motivoIngreso: 'Reparación de sistema de refrigeración',
    descripcionProblema: 'Camión refrigerado con problemas en unidad de refrigeración. Temperature no se mantiene constante. Urgente para alimentos.',
    estado: 'en_ejecucion',
    prioridad: 'urgente',
    recepcionistaId: 'user-009',
    tecnicoDiagnosticoId: 'user-007',
    tecnicoAsignadoId: 'user-007',
    fechaRecepcion: new Date('2026-04-22T06:00:00'),
    fechaDiagnostico: new Date('2026-04-22T08:00:00'),
    fechaAprobacion: new Date('2026-04-22T09:30:00'),
    fechaInicioTrabajo: new Date('2026-04-22T10:00:00'),
    estadoAprobacion: 'aprobado',
    diagnostico: 'Compressor refrigeration unit failing. Condenser dirty, refrigerant low. Urgente repair needed for food safety.',
    cotizacion: createCotizacion(
      [
        { descripcion: 'Diagnóstico urgente sistema refrigeración', cantidad: 1, precioUnitario: 200, total: 200 },
        { descripcion: 'Reparación de compressor', cantidad: 1, precioUnitario: 350, total: 350 },
        { descripcion: 'Limpieza de condenser', cantidad: 1, precioUnitario: 150, total: 150 },
        { descripcion: 'Recharge refrigerante R134a', cantidad: 1, precioUnitario: 80, total: 80 },
      ],
      [
        { descripcion: 'Refrigerante R134a (5kg)', cantidad: 2, precioUnitario: 150, total: 300 },
        { descripcion: 'Filtro AC', cantidad: 1, precioUnitario: 95, total: 95 },
        { descripcion: 'Aceite compressor', cantidad: 1, precioUnitario: 80, total: 80 },
      ],
      new Date('2026-04-22T09:30:00')
    ),
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-04-22T06:00:00'), 'user-009', 'Camión refrigerado urgente'),
      createHistorialEstado('diagnostico', new Date('2026-04-22T08:00:00'), 'user-007', 'Luis Ramírez diagnóstico refrigeración'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-04-22T08:30:00'), 'user-007', 'Cotización urgente'),
      createHistorialEstado('aprobado', new Date('2026-04-22T09:30:00'), 'user-003', 'Gerente María aprobó urgente'),
      createHistorialEstado('en_ejecucion', new Date('2026-04-22T10:00:00'), 'user-007', 'Luis inicia reparación'),
    ],
    fechaCreacion: new Date('2026-04-22T06:00:00'),
    fechaActualizacion: new Date('2026-04-22T10:00:00'),
  },
  {
    id: 'order-019',
    numero: 'ORD-2026-0019',
    clienteId: 'client-022',
    activoId: 'asset-052',
    motivoIngreso: 'Reparación de transmisión',
    descripcionProblema: 'Bulldozer CAT D6T con problemas de transmisión. Movimiento irregular y ruido en el gearbox.',
    estado: 'en_ejecucion',
    prioridad: 'alta',
    recepcionistaId: 'user-009',
    tecnicoDiagnosticoId: 'user-005',
    tecnicoAsignadoId: 'user-005',
    fechaRecepcion: new Date('2026-04-21T08:00:00'),
    fechaDiagnostico: new Date('2026-04-21T10:00:00'),
    fechaAprobacion: new Date('2026-04-21T14:00:00'),
    fechaInicioTrabajo: new Date('2026-04-21T15:00:00'),
    estadoAprobacion: 'aprobado',
    diagnostico: 'Gearbox transmission worn, clutch plates damaged. Major overhaul required. Estimated 2 days work.',
    cotizacion: createCotizacion(
      [
        { descripcion: 'Diagnóstico completo transmisión', cantidad: 1, precioUnitario: 300, total: 300 },
        { descripcion: 'Overhaul de gearbox (16 horas)', cantidad: 16, precioUnitario: 85, total: 1360 },
        { descripcion: 'Reparación clutch plates', cantidad: 1, precioUnitario: 500, total: 500 },
        { descripcion: 'Calibración final', cantidad: 1, precioUnitario: 200, total: 200 },
      ],
      [
        { descripcion: 'Clutch plates CAT OEM (set)', cantidad: 1, precioUnitario: 1200, total: 1200 },
        { descripcion: 'Aceite transmisión CAT (20L)', cantidad: 2, precioUnitario: 250, total: 500 },
        { descripcion: 'Seals y gaskets kit', cantidad: 1, precioUnitario: 350, total: 350 },
      ],
      new Date('2026-04-21T14:00:00')
    ),
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-04-21T08:00:00'), 'user-009', 'Maquinaria Constructora Andina'),
      createHistorialEstado('diagnostico', new Date('2026-04-21T10:00:00'), 'user-005', 'José Martínez diagnóstico transmisión'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-04-21T12:00:00'), 'user-005', 'Cotización major repair'),
      createHistorialEstado('aprobado', new Date('2026-04-21T14:00:00'), 'user-003', 'Constructora Andina aprobó'),
      createHistorialEstado('en_ejecucion', new Date('2026-04-21T15:00:00'), 'user-005', 'José inicia overhaul'),
    ],
    fechaCreacion: new Date('2026-04-21T08:00:00'),
    fechaActualizacion: new Date('2026-04-21T15:00:00'),
  },
  {
    id: 'order-020',
    numero: 'ORD-2026-0020',
    clienteId: 'client-011',
    activoId: 'asset-017',
    motivoIngreso: 'Reparación de sistema de escape',
    descripcionProblema: 'Hyundai Accent con problema en sistema de escape. Ruido excesivo y posible fuga de gases.',
    estado: 'en_ejecucion',
    prioridad: 'normal',
    recepcionistaId: 'user-010',
    tecnicoDiagnosticoId: 'user-006',
    tecnicoAsignadoId: 'user-006',
    fechaRecepcion: new Date('2026-04-20T14:00:00'),
    fechaDiagnostico: new Date('2026-04-20T15:30:00'),
    fechaAprobacion: new Date('2026-04-20T17:00:00'),
    fechaInicioTrabajo: new Date('2026-04-20T17:30:00'),
    estadoAprobacion: 'aprobado',
    diagnostico: 'Muffler rusted, exhaust pipe leak. Catalytic converter borderline. Requiere cambio de muffler y reparación de pipe.',
    cotizacion: createCotizacion(
      [
        { descripcion: 'Diagnóstico sistema escape', cantidad: 1, precioUnitario: 60, total: 60 },
        { descripcion: 'Cambio de muffler', cantidad: 1, precioUnitario: 80, total: 80 },
        { descripcion: 'Reparación de exhaust pipe', cantidad: 1, precioUnitario: 70, total: 70 },
      ],
      [
        { descripcion: 'Muffler universal', cantidad: 1, precioUnitario: 150, total: 150 },
        { descripcion: 'Exhaust pipe section', cantidad: 2, precioUnitario: 85, total: 170 },
      ],
      new Date('2026-04-20T17:00:00')
    ),
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-04-20T14:00:00'), 'user-010', 'Check-in'),
      createHistorialEstado('diagnostico', new Date('2026-04-20T15:30:00'), 'user-006', 'Pedro Sánchez diagnóstico'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-04-20T16:00:00'), 'user-006', 'Cotización enviada'),
      createHistorialEstado('aprobado', new Date('2026-04-20T17:00:00'), 'user-006', 'Marco Díaz aprobó'),
      createHistorialEstado('en_ejecucion', new Date('2026-04-20T17:30:00'), 'user-006', 'Pedro inicia reparación'),
    ],
    fechaCreacion: new Date('2026-04-20T14:00:00'),
    fechaActualizacion: new Date('2026-04-20T17:30:00'),
  },

  // ============================================
  // PAUSADO (1 order)
  // ============================================
  
  {
    id: 'order-021',
    numero: 'ORD-2026-0021',
    clienteId: 'client-029',
    activoId: 'asset-066',
    motivoIngreso: 'Reparación de sistema de perforación',
    descripcionProblema: 'Perforadora Schramm T685WS con problema en sistema de perforación. Rotation speed irregular.',
    estado: 'pausado',
    prioridad: 'alta',
    recepcionistaId: 'user-009',
    tecnicoDiagnosticoId: 'user-007',
    tecnicoAsignadoId: 'user-007',
    fechaRecepcion: new Date('2026-04-19T08:00:00'),
    fechaDiagnostico: new Date('2026-04-19T10:00:00'),
    fechaAprobacion: new Date('2026-04-19T12:00:00'),
    fechaInicioTrabajo: new Date('2026-04-19T13:00:00'),
    estadoAprobacion: 'aprobado',
    diagnostico: 'Rotary head motor failing, hydraulic pressure unstable. Requires specialized parts not in stock.',
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-04-19T08:00:00'), 'user-009', 'Maquinaria petrolera'),
      createHistorialEstado('diagnostico', new Date('2026-04-19T10:00:00'), 'user-007', 'Luis Ramírez diagnóstico'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-04-19T11:00:00'), 'user-007', 'Cotización'),
      createHistorialEstado('aprobado', new Date('2026-04-19T12:00:00'), 'user-003', 'Servicios Petroleros aprobó'),
      createHistorialEstado('en_ejecucion', new Date('2026-04-19T13:00:00'), 'user-007', 'Luis inicia'),
      createHistorialEstado('pausado', new Date('2026-04-19T16:00:00'), 'user-007', 'Esperando parts especializados - ETA 3 días'),
    ],
    notasInternas: 'Partes especiales en pedido. ETA: 22 abril. Cliente notificado.',
    fechaCreacion: new Date('2026-04-19T08:00:00'),
    fechaActualizacion: new Date('2026-04-19T16:00:00'),
  },

  // ============================================
  // CONTROL CALIDAD (2 orders)
  // ============================================
  
  {
    id: 'order-022',
    numero: 'ORD-2026-0022',
    clienteId: 'client-004',
    activoId: 'asset-008',
    motivoIngreso: 'Cambio de neumáticos y alineación',
    descripcionProblema: 'Kia Sportage necesita cambio de neumáticos. Client requested alineación y balanceo.',
    estado: 'control_calidad',
    prioridad: 'normal',
    recepcionistaId: 'user-009',
    tecnicoDiagnosticoId: 'user-005',
    tecnicoAsignadoId: 'user-005',
    fechaRecepcion: new Date('2026-04-18T09:00:00'),
    fechaDiagnostico: new Date('2026-04-18T10:00:00'),
    fechaAprobacion: new Date('2026-04-18T11:00:00'),
    fechaInicioTrabajo: new Date('2026-04-18T12:00:00'),
    fechaFinTrabajo: new Date('2026-04-18T15:00:00'),
    estadoAprobacion: 'aprobado',
    diagnostico: '4 neumáticos desgastados, alineación needed. Requiere cambio completo de neumáticos y alineación.',
    cotizacion: createCotizacion(
      [
        { descripcion: 'Cambio de neumáticos (4)', cantidad: 4, precioUnitario: 30, total: 120 },
        { descripcion: 'Alineación completa', cantidad: 1, precioUnitario: 80, total: 80 },
        { descripcion: 'Balanceo', cantidad: 4, precioUnitario: 15, total: 60 },
      ],
      [
        { descripcion: 'Neumáticos Michelin 215/65R17', cantidad: 4, precioUnitario: 280, total: 1120 },
      ],
      new Date('2026-04-18T11:00:00')
    ),
    trabajosRealizados: 'Cambio de 4 neumáticos nuevos Michelin, alineación completa, balanceo. Tiempo total: 3 horas.',
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-04-18T09:00:00'), 'user-009', 'Check-in neumáticos'),
      createHistorialEstado('diagnostico', new Date('2026-04-18T10:00:00'), 'user-005', 'José Martínez'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-04-18T10:30:00'), 'user-005', 'Cotización neumáticos'),
      createHistorialEstado('aprobado', new Date('2026-04-18T11:00:00'), 'user-005', 'Ana Flores aprobó'),
      createHistorialEstado('en_ejecucion', new Date('2026-04-18T12:00:00'), 'user-005', 'José inicia'),
      createHistorialEstado('control_calidad', new Date('2026-04-18T15:00:00'), 'user-005', 'Trabajo completado, QC pendiente'),
    ],
    fechaCreacion: new Date('2026-04-18T09:00:00'),
    fechaActualizacion: new Date('2026-04-18T15:00:00'),
  },
  {
    id: 'order-023',
    numero: 'ORD-2026-0023',
    clienteId: 'client-021',
    activoId: 'asset-030',
    motivoIngreso: 'Reparación de sistema de refrigeración de cabina',
    descripcionProblema: 'Mercedes Actros con problema de AC en cabina. Temperature no baja enough para confort del conductor.',
    estado: 'control_calidad',
    prioridad: 'normal',
    recepcionistaId: 'user-009',
    tecnicoDiagnosticoId: 'user-006',
    tecnicoAsignadoId: 'user-006',
    fechaRecepcion: new Date('2026-04-17T07:00:00'),
    fechaDiagnostico: new Date('2026-04-17T09:00:00'),
    fechaAprobacion: new Date('2026-04-17T11:00:00'),
    fechaInicioTrabajo: new Date('2026-04-17T12:00:00'),
    fechaFinTrabajo: new Date('2026-04-17T16:00:00'),
    estadoAprobacion: 'aprobado',
    diagnostico: 'AC compressor failing, refrigerant low. Cabin filter dirty. Requiere cambio de compressor y recharge.',
    cotizacion: createCotizacion(
      [
        { descripcion: 'Diagnóstico AC cabina', cantidad: 1, precioUnitario: 100, total: 100 },
        { descripcion: 'Cambio de AC compressor', cantidad: 1, precioUnitario: 200, total: 200 },
        { descripcion: 'Recharge refrigerante', cantidad: 1, precioUnitario: 80, total: 80 },
        { descripcion: 'Cambio de cabin filter', cantidad: 1, precioUnitario: 40, total: 40 },
      ],
      [
        { descripcion: 'AC compressor Mercedes OEM', cantidad: 1, precioUnitario: 650, total: 650 },
        { descripcion: 'Refrigerante R134a (3kg)', cantidad: 1, precioUnitario: 120, total: 120 },
        { descripcion: 'Cabin filter', cantidad: 1, precioUnitario: 85, total: 85 },
      ],
      new Date('2026-04-17T11:00:00')
    ),
    trabajosRealizados: 'AC compressor replaced, refrigerant recharge R134a, cabin filter replaced. System tested and working.',
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-04-17T07:00:00'), 'user-009', 'Camión Transportes del Sur'),
      createHistorialEstado('diagnostico', new Date('2026-04-17T09:00:00'), 'user-006', 'Pedro Sánchez'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-04-17T10:00:00'), 'user-006', 'Cotización AC'),
      createHistorialEstado('aprobado', new Date('2026-04-17T11:00:00'), 'user-004', 'Transportes del Sur aprobó'),
      createHistorialEstado('en_ejecucion', new Date('2026-04-17T12:00:00'), 'user-006', 'Pedro inicia'),
      createHistorialEstado('control_calidad', new Date('2026-04-17T16:00:00'), 'user-006', 'AC repair done, QC pending'),
    ],
    fechaCreacion: new Date('2026-04-17T07:00:00'),
    fechaActualizacion: new Date('2026-04-17T16:00:00'),
  },

  // ============================================
  // LISTO ENTREGA (2 orders)
  // ============================================
  
  {
    id: 'order-024',
    numero: 'ORD-2026-0024',
    clienteId: 'client-009',
    activoId: 'asset-015',
    motivoIngreso: 'Service completo nuevo vehículo',
    descripcionProblema: 'Suzuki Swift nuevo (5000 km) primer service. Revisión completa y cambio de aceite inicial.',
    estado: 'listo_entrega',
    prioridad: 'baja',
    recepcionistaId: 'user-010',
    tecnicoDiagnosticoId: 'user-007',
    tecnicoAsignadoId: 'user-007',
    fechaRecepcion: new Date('2026-04-16T10:00:00'),
    fechaDiagnostico: new Date('2026-04-16T11:00:00'),
    fechaAprobacion: new Date('2026-04-16T11:30:00'),
    fechaInicioTrabajo: new Date('2026-04-16T12:00:00'),
    fechaFinTrabajo: new Date('2026-04-16T14:00:00'),
    estadoAprobacion: 'aprobado',
    diagnostico: 'First service for new vehicle. Oil change, filter replacement, full inspection. All systems OK.',
    cotizacion: createCotizacion(
      [
        { descripcion: 'Service completo primer mantenimiento', cantidad: 1, precioUnitario: 120, total: 120 },
        { descripcion: 'Cambio de aceite', cantidad: 1, precioUnitario: 50, total: 50 },
        { descripcion: 'Inspección completa', cantidad: 1, precioUnitario: 60, total: 60 },
      ],
      [
        { descripcion: 'Aceite Suzuki 0W20 sintético (4L)', cantidad: 1, precioUnitario: 180, total: 180 },
        { descripcion: 'Filtro de aceite Suzuki OEM', cantidad: 1, precioUnitario: 65, total: 65 },
      ],
      new Date('2026-04-16T11:30:00')
    ),
    trabajosRealizados: 'Oil change 0W20 synthetic, oil filter, air filter check. Full inspection passed. Ready for delivery.',
    aprobadoCalidad: true,
    observacionesCalidad: 'Vehicle in perfect condition. First service completed successfully.',
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-04-16T10:00:00'), 'user-010', 'Nuevo cliente Diego Quispe'),
      createHistorialEstado('diagnostico', new Date('2026-04-16T11:00:00'), 'user-007', 'Luis Ramírez'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-04-16T11:15:00'), 'user-007', 'Cotización service'),
      createHistorialEstado('aprobado', new Date('2026-04-16T11:30:00'), 'user-007', 'Cliente aprobó'),
      createHistorialEstado('en_ejecucion', new Date('2026-04-16T12:00:00'), 'user-007', 'Luis inicia'),
      createHistorialEstado('control_calidad', new Date('2026-04-16T14:00:00'), 'user-007', 'Service completed'),
      createHistorialEstado('listo_entrega', new Date('2026-04-16T15:00:00'), 'user-003', 'QC approved, ready'),
    ],
    fechaCreacion: new Date('2026-04-16T10:00:00'),
    fechaActualizacion: new Date('2026-04-16T15:00:00'),
  },
  {
    id: 'order-025',
    numero: 'ORD-2026-0025',
    clienteId: 'client-028',
    activoId: 'asset-071',
    motivoIngreso: 'Mantenimiento de generador',
    descripcionProblema: 'Generador Cummins 50kW necesita maintenance programado. Revision complete del sistema.',
    estado: 'listo_entrega',
    prioridad: 'normal',
    recepcionistaId: 'user-009',
    tecnicoDiagnosticoId: 'user-005',
    tecnicoAsignadoId: 'user-005',
    fechaRecepcion: new Date('2026-04-15T08:00:00'),
    fechaDiagnostico: new Date('2026-04-15T09:00:00'),
    fechaAprobacion: new Date('2026-04-15T10:00:00'),
    fechaInicioTrabajo: new Date('2026-04-15T11:00:00'),
    fechaFinTrabajo: new Date('2026-04-15T14:00:00'),
    estadoAprobacion: 'aprobado',
    diagnostico: 'Scheduled maintenance for generator. Oil change, filter replacement, full system check.',
    cotizacion: createCotizacion(
      [
        { descripcion: 'Mantenimiento programado generador', cantidad: 1, precioUnitario: 200, total: 200 },
        { descripcion: 'Cambio de aceite diesel', cantidad: 1, precioUnitario: 80, total: 80 },
        { descripcion: 'Full system check', cantidad: 1, precioUnitario: 150, total: 150 },
        { descripcion: 'Cooling system flush', cantidad: 1, precioUnitario: 100, total: 100 },
      ],
      [
        { descripcion: 'Aceite Cummins 15W40 (10L)', cantidad: 2, precioUnitario: 150, total: 300 },
        { descripcion: 'Filtro de aceite Cummins', cantidad: 1, precioUnitario: 95, total: 95 },
        { descripcion: 'Filtro de aire Cummins', cantidad: 1, precioUnitario: 120, total: 120 },
        { descripcion: 'Filtro de combustible', cantidad: 1, precioUnitario: 85, total: 85 },
      ],
      new Date('2026-04-15T10:00:00')
    ),
    trabajosRealizados: 'Oil change, air filter, fuel filter replaced. Alternator tested OK. Cooling system flushed. Full load test passed.',
    aprobadoCalidad: true,
    observacionesCalidad: 'Generator running at full capacity. All parameters within specs.',
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-04-15T08:00:00'), 'user-009', 'Generador Hotelería Premium'),
      createHistorialEstado('diagnostico', new Date('2026-04-15T09:00:00'), 'user-005', 'José Martínez'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-04-15T09:30:00'), 'user-005', 'Cotización maintenance'),
      createHistorialEstado('aprobado', new Date('2026-04-15T10:00:00'), 'user-003', 'Hotelería Premium aprobó'),
      createHistorialEstado('en_ejecucion', new Date('2026-04-15T11:00:00'), 'user-005', 'José inicia'),
      createHistorialEstado('control_calidad', new Date('2026-04-15T14:00:00'), 'user-005', 'Maintenance completed'),
      createHistorialEstado('listo_entrega', new Date('2026-04-15T16:00:00'), 'user-003', 'QC passed, ready'),
    ],
    fechaCreacion: new Date('2026-04-15T08:00:00'),
    fechaActualizacion: new Date('2026-04-15T16:00:00'),
  },

  // ============================================
  // ENTREGADO (3 orders) - Complete lifecycle
  // ============================================
  
  {
    id: 'order-026',
    numero: 'ORD-2026-0026',
    clienteId: 'client-003',
    activoId: 'asset-006',
    motivoIngreso: 'Reparación de suspensión',
    descripcionProblema: 'Ford Ranger con vibración en cabina. Suspensión trasera necesita reparación.',
    estado: 'entregado',
    prioridad: 'normal',
    recepcionistaId: 'user-009',
    tecnicoDiagnosticoId: 'user-005',
    tecnicoAsignadoId: 'user-005',
    fechaRecepcion: new Date('2026-04-10T08:00:00'),
    fechaDiagnostico: new Date('2026-04-10T10:00:00'),
    fechaAprobacion: new Date('2026-04-10T12:00:00'),
    fechaInicioTrabajo: new Date('2026-04-10T13:00:00'),
    fechaFinTrabajo: new Date('2026-04-10T17:00:00'),
    fechaEntrega: new Date('2026-04-10T18:00:00'),
    estadoAprobacion: 'aprobado',
    diagnostico: 'Amortiguadores traseros desgastados. Bushings deteriorados. Requiere cambio completo.',
    cotizacion: createCotizacion(
      [
        { descripcion: 'Diagnóstico suspensión', cantidad: 1, precioUnitario: 80, total: 80 },
        { descripcion: 'Cambio de amortiguadores traseros', cantidad: 2, precioUnitario: 60, total: 120 },
        { descripcion: 'Cambio de bushings', cantidad: 4, precioUnitario: 25, total: 100 },
      ],
      [
        { descripcion: 'Amortiguadores Monroe (2)', cantidad: 2, precioUnitario: 180, total: 360 },
        { descripcion: 'Bushings kit Ford', cantidad: 1, precioUnitario: 120, total: 120 },
      ],
      new Date('2026-04-10T12:00:00')
    ),
    trabajosRealizados: 'Amortiguadores Monroe instalados, bushings nuevos. Suspensión funcionando correctamente.',
    aprobadoCalidad: true,
    observacionesCalidad: 'Vibración eliminada. Prueba de ruta OK.',
    metodoPago: 'tarjeta',
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-04-10T08:00:00'), 'user-009', 'Check-in'),
      createHistorialEstado('diagnostico', new Date('2026-04-10T10:00:00'), 'user-005', 'José Martínez'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-04-10T11:00:00'), 'user-005', 'Cotización'),
      createHistorialEstado('aprobado', new Date('2026-04-10T12:00:00'), 'user-003', 'Roberto aprobó'),
      createHistorialEstado('en_ejecucion', new Date('2026-04-10T13:00:00'), 'user-005', 'José inicia'),
      createHistorialEstado('control_calidad', new Date('2026-04-10T17:00:00'), 'user-005', 'QC OK'),
      createHistorialEstado('listo_entrega', new Date('2026-04-10T17:30:00'), 'user-003', 'Ready'),
      createHistorialEstado('entregado', new Date('2026-04-10T18:00:00'), 'user-009', 'Cliente retiró vehículo'),
    ],
    fechaCreacion: new Date('2026-04-10T08:00:00'),
    fechaActualizacion: new Date('2026-04-10T18:00:00'),
  },
  {
    id: 'order-027',
    numero: 'ORD-2026-0027',
    clienteId: 'client-008',
    activoId: 'asset-014',
    motivoIngreso: 'Reparación de transmisión',
    descripcionProblema: 'Volkswagen Jetta con problemas de cambio de marchas.',
    estado: 'entregado',
    prioridad: 'alta',
    recepcionistaId: 'user-010',
    tecnicoDiagnosticoId: 'user-006',
    tecnicoAsignadoId: 'user-006',
    fechaRecepcion: new Date('2026-04-08T09:00:00'),
    fechaDiagnostico: new Date('2026-04-08T11:00:00'),
    fechaAprobacion: new Date('2026-04-08T14:00:00'),
    fechaInicioTrabajo: new Date('2026-04-08T15:00:00'),
    fechaFinTrabajo: new Date('2026-04-09T12:00:00'),
    fechaEntrega: new Date('2026-04-09T14:00:00'),
    estadoAprobacion: 'aprobado',
    diagnostico: 'Clutch worn, gear selector needs adjustment. Transmission fluid low.',
    cotizacion: createCotizacion(
      [
        { descripcion: 'Diagnóstico transmisión', cantidad: 1, precioUnitario: 120, total: 120 },
        { descripcion: 'Cambio de clutch completo', cantidad: 1, precioUnitario: 280, total: 280 },
        { descripcion: 'Calibración gear selector', cantidad: 1, precioUnitario: 80, total: 80 },
      ],
      [
        { descripcion: 'Clutch kit VW', cantidad: 1, precioUnitario: 450, total: 450 },
        { descripcion: 'Aceite transmisión', cantidad: 2, precioUnitario: 45, total: 90 },
      ],
      new Date('2026-04-08T14:00:00')
    ),
    trabajosRealizados: 'Clutch replaced, gear selector calibrated. Fluid topped. Transmission smooth now.',
    aprobadoCalidad: true,
    observacionesCalidad: 'All gears engage smoothly. No slipping.',
    metodoPago: 'efectivo',
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-04-08T09:00:00'), 'user-010', 'Check-in'),
      createHistorialEstado('diagnostico', new Date('2026-04-08T11:00:00'), 'user-006', 'Pedro Sánchez'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-04-08T12:00:00'), 'user-006', 'Cotización'),
      createHistorialEstado('aprobado', new Date('2026-04-08T14:00:00'), 'user-008', 'Isabel aprobó'),
      createHistorialEstado('en_ejecucion', new Date('2026-04-08T15:00:00'), 'user-006', 'Pedro inicia'),
      createHistorialEstado('control_calidad', new Date('2026-04-09T12:00:00'), 'user-006', 'QC OK'),
      createHistorialEstado('listo_entrega', new Date('2026-04-09T13:00:00'), 'user-003', 'Ready'),
      createHistorialEstado('entregado', new Date('2026-04-09T14:00:00'), 'user-010', 'Cliente retiró'),
    ],
    fechaCreacion: new Date('2026-04-08T09:00:00'),
    fechaActualizacion: new Date('2026-04-09T14:00:00'),
  },
  {
    id: 'order-028',
    numero: 'ORD-2026-0028',
    clienteId: 'client-022',
    activoId: 'asset-051',
    motivoIngreso: 'Reparación hidráulica',
    descripcionProblema: 'Excavadora CAT 320D con falla en sistema hidráulico.',
    estado: 'entregado',
    prioridad: 'urgente',
    recepcionistaId: 'user-009',
    tecnicoDiagnosticoId: 'user-007',
    tecnicoAsignadoId: 'user-007',
    fechaRecepcion: new Date('2026-04-05T06:00:00'),
    fechaDiagnostico: new Date('2026-04-05T08:00:00'),
    fechaAprobacion: new Date('2026-04-05T10:00:00'),
    fechaInicioTrabajo: new Date('2026-04-05T11:00:00'),
    fechaFinTrabajo: new Date('2026-04-07T16:00:00'),
    fechaEntrega: new Date('2026-04-07T18:00:00'),
    estadoAprobacion: 'aprobado',
    diagnostico: 'Hydraulic pump failing, hoses leaking. Major repair required for construction project.',
    cotizacion: createCotizacion(
      [
        { descripcion: 'Diagnóstico urgente hidráulico', cantidad: 1, precioUnitario: 300, total: 300 },
        { descripcion: 'Reparación hydraulic pump', cantidad: 1, precioUnitario: 500, total: 500 },
        { descripcion: 'Cambio de hoses (24 horas)', cantidad: 24, precioUnitario: 85, total: 2040 },
      ],
      [
        { descripcion: 'Hydraulic pump CAT rebuilt', cantidad: 1, precioUnitario: 3500, total: 3500 },
        { descripcion: 'Hydraulic hoses (set)', cantidad: 1, precioUnitario: 800, total: 800 },
        { descripcion: 'Aceite hidráulico CAT (20L)', cantidad: 3, precioUnitario: 150, total: 450 },
      ],
      new Date('2026-04-05T10:00:00')
    ),
    trabajosRealizados: 'Hydraulic pump rebuilt, hoses replaced. Full system tested. Ready for operation.',
    aprobadoCalidad: true,
    observacionesCalidad: 'Full hydraulic pressure restored. All functions operational.',
    metodoPago: 'transferencia',
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-04-05T06:00:00'), 'user-009', 'Maquinaria urgente'),
      createHistorialEstado('diagnostico', new Date('2026-04-05T08:00:00'), 'user-007', 'Luis Ramírez'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-04-05T09:00:00'), 'user-007', 'Cotización urgente'),
      createHistorialEstado('aprobado', new Date('2026-04-05T10:00:00'), 'user-022', 'Constructora Andina aprobó'),
      createHistorialEstado('en_ejecucion', new Date('2026-04-05T11:00:00'), 'user-007', 'Luis inicia'),
      createHistorialEstado('control_calidad', new Date('2026-04-07T16:00:00'), 'user-007', 'QC passed'),
      createHistorialEstado('listo_entrega', new Date('2026-04-07T17:00:00'), 'user-003', 'Ready'),
      createHistorialEstado('entregado', new Date('2026-04-07T18:00:00'), 'user-009', 'Operator picked up'),
    ],
    fechaCreacion: new Date('2026-04-05T06:00:00'),
    fechaActualizacion: new Date('2026-04-07T18:00:00'),
  },

  // ============================================
  // CANCELADO (2 orders)
  // ============================================
  
  {
    id: 'order-029',
    numero: 'ORD-2026-0029',
    clienteId: 'client-012',
    activoId: 'asset-018',
    motivoIngreso: 'Problema eléctrico',
    descripcionProblema: 'Renault Logan con fallas en sistema eléctrico. Ventanas no funcionan.',
    estado: 'cancelado',
    prioridad: 'normal',
    recepcionistaId: 'user-010',
    tecnicoDiagnosticoId: 'user-007',
    fechaRecepcion: new Date('2026-04-03T14:00:00'),
    fechaDiagnostico: new Date('2026-04-03T16:00:00'),
    estadoAprobacion: 'rechazado',
    diagnostico: 'Wiring harness damaged. Electric motor regulators faulty. Quotation high for vehicle age.',
    cotizacion: createCotizacion(
      [
        { descripcion: 'Diagnóstico sistema eléctrico', cantidad: 1, precioUnitario: 100, total: 100 },
        { descripcion: 'Reparación wiring harness', cantidad: 1, precioUnitario: 250, total: 250 },
        { descripcion: 'Cambio de regulators (4)', cantidad: 4, precioUnitario: 60, total: 240 },
      ],
      [
        { descripcion: 'Window regulators (4)', cantidad: 4, precioUnitario: 150, total: 600 },
        { descripcion: 'Wiring repair kit', cantidad: 1, precioUnitario: 120, total: 120 },
      ],
      new Date('2026-04-03T16:00:00')
    ),
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-04-03T14:00:00'), 'user-010', 'Check-in'),
      createHistorialEstado('diagnostico', new Date('2026-04-03T16:00:00'), 'user-007', 'Luis Ramírez'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-04-03T17:00:00'), 'user-007', 'Cotización enviada'),
      createHistorialEstado('cancelado', new Date('2026-04-03T19:00:00'), 'user-012', 'Cliente rechazó cotización - demasiado alto'),
    ],
    fechaCreacion: new Date('2026-04-03T14:00:00'),
    fechaActualizacion: new Date('2026-04-03T19:00:00'),
  },
  {
    id: 'order-030',
    numero: 'ORD-2026-0030',
    clienteId: 'client-024',
    activoId: 'asset-061',
    motivoIngreso: 'Falla hidráulica excavadora',
    descripcionProblema: 'Excavadora Komatsu PC2000 con presión hidráulica baja.',
    estado: 'cancelado',
    prioridad: 'urgente',
    recepcionistaId: 'user-009',
    tecnicoDiagnosticoId: 'user-005',
    fechaRecepcion: new Date('2026-04-01T07:00:00'),
    fechaDiagnostico: new Date('2026-04-01T09:00:00'),
    estadoAprobacion: 'rechazado',
    diagnostico: 'Main hydraulic pump needs replacement. Major repair. Parts not available locally.',
    cotizacion: createCotizacion(
      [
        { descripcion: 'Diagnóstico hidráulico urgente', cantidad: 1, precioUnitario: 400, total: 400 },
        { descripcion: 'Overhaul hydraulic pump', cantidad: 1, precioUnitario: 1500, total: 1500 },
      ],
      [
        { descripcion: 'Hydraulic pump Komatsu OEM', cantidad: 1, precioUnitario: 8500, total: 8500 },
        { descripcion: 'Aceite hidráulico Komatsu (50L)', cantidad: 5, precioUnitario: 150, total: 750 },
      ],
      new Date('2026-04-01T09:00:00')
    ),
    historialEstados: [
      createHistorialEstado('pendiente', new Date('2026-04-01T07:00:00'), 'user-009', 'Maquinaria minera'),
      createHistorialEstado('diagnostico', new Date('2026-04-01T09:00:00'), 'user-005', 'José Martínez'),
      createHistorialEstado('esperando_aprobacion', new Date('2026-04-01T12:00:00'), 'user-005', 'Cotización enviada'),
      createHistorialEstado('cancelado', new Date('2026-04-02T10:00:00'), 'user-024', 'Minera Los Andes - parts unavailable, equipment sent to dealer'),
    ],
    fechaCreacion: new Date('2026-04-01T07:00:00'),
    fechaActualizacion: new Date('2026-04-02T10:00:00'),
  },
];

/**
 * Get orders by state
 */
export function getOrdersByState(estado: EstadoOrden): OrdenServicio[] {
  return mockOrders.filter(o => o.estado === estado);
}

/**
 * Get orders by client ID
 */
export function getOrdersByClient(clienteId: string): OrdenServicio[] {
  return mockOrders.filter(o => o.clienteId === clienteId);
}

/**
 * Get orders by technician ID
 */
export function getOrdersByTechnician(tecnicoId: string): OrdenServicio[] {
  return mockOrders.filter(o => 
    o.tecnicoAsignadoId === tecnicoId || o.tecnicoDiagnosticoId === tecnicoId
  );
}

/**
 * Get order by ID
 */
export function getOrderById(id: string): OrdenServicio | undefined {
  return mockOrders.find(o => o.id === id);
}

/**
 * Get order by number
 */
export function getOrderByNumber(numero: string): OrdenServicio | undefined {
  return mockOrders.find(o => o.numero === numero);
}

/**
 * Get active orders (not delivered or canceled)
 */
export function getActiveOrders(): OrdenServicio[] {
  return mockOrders.filter(o => o.estado !== 'entregado' && o.estado !== 'cancelado');
}

/**
 * Order state counts for stats
 */
export const orderStateCounts = {
  pendiente: mockOrders.filter(o => o.estado === 'pendiente').length,
  diagnostico: mockOrders.filter(o => o.estado === 'diagnostico').length,
  esperando_aprobacion: mockOrders.filter(o => o.estado === 'esperando_aprobacion').length,
  aprobado: mockOrders.filter(o => o.estado === 'aprobado').length,
  en_ejecucion: mockOrders.filter(o => o.estado === 'en_ejecucion').length,
  pausado: mockOrders.filter(o => o.estado === 'pausado').length,
  control_calidad: mockOrders.filter(o => o.estado === 'control_calidad').length,
  listo_entrega: mockOrders.filter(o => o.estado === 'listo_entrega').length,
  entregado: mockOrders.filter(o => o.estado === 'entregado').length,
  cancelado: mockOrders.filter(o => o.estado === 'cancelado').length,
  total: mockOrders.length,
  active: mockOrders.filter(o => o.estado !== 'entregado' && o.estado !== 'cancelado').length,
};

/**
 * Order priority counts for stats
 */
export const orderPriorityCounts = {
  baja: mockOrders.filter(o => o.prioridad === 'baja').length,
  normal: mockOrders.filter(o => o.prioridad === 'normal').length,
  alta: mockOrders.filter(o => o.prioridad === 'alta').length,
  urgente: mockOrders.filter(o => o.prioridad === 'urgente').length,
};