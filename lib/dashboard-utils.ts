/**
 * Dashboard Utilities
 * Pure functions for metric calculations
 * Based on Fase 4 - Dashboard Gerencial
 */

import type { OrdenServicio, EstadoOrden } from '@/types';
import type { DateRange, DateRangePreset, ChartDataPoint, OrderStateDistribution, RevenueMonth, TimeByAssetType, TechnicianProductivity } from '@/types/dashboard';
import { ESTADOS_KANBAN, TIPO_ACTIVO_LABELS } from '@/types/enums';

// ============================================
// Date Filtering
// ============================================

/**
 * Filter orders by date range using specified date field
 */
export function filterOrdersByDateRange(
  orders: OrdenServicio[],
  range: DateRange,
  dateField: 'fechaRecepcion' | 'fechaAprobacion' | 'fechaFinTrabajo' | 'fechaEntrega'
): OrdenServicio[] {
  return orders.filter((order) => {
    const dateValue = order[dateField];
    if (!dateValue) return false;
    const date = new Date(dateValue);
    return date >= range.start && date <= range.end;
  });
}

/**
 * Get date range for preset
 */
export function getDateRangeForPreset(preset: DateRangePreset): DateRange {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  switch (preset) {
    case 'today':
      return {
        start: today,
        end: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59),
      };
    case 'week':
      // Monday of current week
      const dayOfWeek = today.getDay();
      const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
      const monday = new Date(today);
      monday.setDate(today.getDate() + mondayOffset);
      return {
        start: monday,
        end: now,
      };
    case 'month':
      return {
        start: new Date(today.getFullYear(), today.getMonth(), 1),
        end: now,
      };
    case 'quarter':
      // 3 months ago
      const quarterStart = new Date(today);
      quarterStart.setMonth(today.getMonth() - 3);
      return {
        start: quarterStart,
        end: now,
      };
    default:
      return {
        start: today,
        end: now,
      };
  }
}

// ============================================
// Active Orders
// ============================================

/**
 * Count active orders (not delivered or canceled)
 */
export function getActiveOrdersCount(orders: OrdenServicio[]): number {
  return orders.filter(
    (o) => o.estado !== 'entregado' && o.estado !== 'cancelado'
  ).length;
}

// ============================================
// Repair Time
// ============================================

/**
 * Calculate average repair time in minutes
 * From fechaRecepcion to fechaFinTrabajo
 */
export function calculateAverageRepairTime(orders: OrdenServicio[]): number {
  const completedOrders = orders.filter(
    (o) => o.fechaFinTrabajo && o.fechaRecepcion
  );
  
  if (completedOrders.length === 0) return 0;
  
  const totalMinutes = completedOrders.reduce((sum, order) => {
    const recepcion = new Date(order.fechaRecepcion);
    const finTrabajo = new Date(order.fechaFinTrabajo!);
    const diffMinutes = Math.floor((finTrabajo.getTime() - recepcion.getTime()) / (1000 * 60));
    return sum + diffMinutes;
  }, 0);
  
  return Math.floor(totalMinutes / completedOrders.length);
}

// ============================================
// Revenue Calculations
// ============================================

/**
 * Sum cotizacion totals for approved orders
 */
export function sumCotizacionTotals(orders: OrdenServicio[]): number {
  return orders
    .filter((o) => o.cotizacion && o.estadoAprobacion === 'aprobado')
    .reduce((sum, order) => sum + (order.cotizacion?.total || 0), 0);
}

/**
 * Calculate average ticket (revenue / completed orders)
 */
export function calculateAverageTicket(orders: OrdenServicio[]): number {
  const deliveredOrders = orders.filter(
    (o) => o.estado === 'entregado' && o.cotizacion?.total
  );
  
  if (deliveredOrders.length === 0) return 0;
  
  const totalRevenue = deliveredOrders.reduce(
    (sum, o) => sum + (o.cotizacion?.total || 0),
    0
  );
  
  return Math.floor(totalRevenue / deliveredOrders.length);
}

// ============================================
// Approval Rate
// ============================================

/**
 * Calculate approval rate percentage
 */
export function calculateApprovalRate(orders: OrdenServicio[]): number {
  const ordersWithApproval = orders.filter(
    (o) => o.estadoAprobacion === 'aprobado' || o.estadoAprobacion === 'rechazado'
  );
  
  if (ordersWithApproval.length === 0) return 0;
  
  const approvedCount = ordersWithApproval.filter(
    (o) => o.estadoAprobacion === 'aprobado'
  ).length;
  
  return Math.round((approvedCount / ordersWithApproval.length) * 100);
}

// ============================================
// Technician Productivity
// ============================================

/**
 * Get orders completed per technician
 */
export function getTechnicianProductivity(
  orders: OrdenServicio[],
  technicians: { id: string; nombre: string; apellido: string }[]
): TechnicianProductivity[] {
  const completedOrders = orders.filter(
    (o) => o.fechaFinTrabajo && o.tecnicoAsignadoId
  );
  
  // Group by technician
  const productivityMap = new Map<string, { count: number; totalTime: number; revenue: number }>();
  
  completedOrders.forEach((order) => {
    const techId = order.tecnicoAsignadoId!;
    const current = productivityMap.get(techId) || { count: 0, totalTime: 0, revenue: 0 };
    
    const recepcion = new Date(order.fechaRecepcion);
    const finTrabajo = new Date(order.fechaFinTrabajo!);
    const timeMinutes = Math.floor((finTrabajo.getTime() - recepcion.getTime()) / (1000 * 60));
    
    productivityMap.set(techId, {
      count: current.count + 1,
      totalTime: current.totalTime + timeMinutes,
      revenue: current.revenue + (order.cotizacion?.total || 0),
    });
  });
  
  // Convert to array with technician names
  return technicians
    .filter((tech) => productivityMap.has(tech.id))
    .map((tech) => {
      const data = productivityMap.get(tech.id)!;
      return {
        id: tech.id,
        nombre: `${tech.nombre} ${tech.apellido}`,
        ordersCompleted: data.count,
        avgTimeMinutes: Math.floor(data.totalTime / data.count),
        revenue: data.revenue,
      };
    })
    .sort((a, b) => b.ordersCompleted - a.ordersCompleted);
}

// ============================================
// Chart Data Functions
// ============================================

/**
 * Get order distribution by estado for pie chart
 */
export function getOrdersByEstadoDistribution(orders: OrdenServicio[]): OrderStateDistribution[] {
  const distributionMap = new Map<EstadoOrden, number>();
  
  orders.forEach((order) => {
    const count = distributionMap.get(order.estado) || 0;
    distributionMap.set(order.estado, count + 1);
  });
  
  // Convert to array with labels and colors
  return Array.from(distributionMap.entries())
    .map(([estado, count]) => ({
      estado,
      estadoLabel: ESTADOS_KANBAN[estado]?.label || estado,
      count,
      color: getEstadoColor(estado),
    }))
    .sort((a, b) => b.count - a.count);
}

/**
 * Get estado color for charts
 */
function getEstadoColor(estado: string): string {
  const colorMap: Record<string, string> = {
    pendiente: '#f59e0b', // amber
    diagnostico: '#3b82f6', // blue
    esperando_aprobacion: '#8b5cf6', // purple
    aprobado: '#6366f1', // indigo
    en_ejecucion: '#10b981', // emerald
    pausado: '#f97316', // orange
    control_calidad: '#06b6d4', // cyan
    listo_entrega: '#22c55e', // green
    entregado: '#64748b', // slate
    cancelado: '#ef4444', // red
  };
  return colorMap[estado] || '#94a3b8';
}

/**
 * Get revenue by month for bar chart (last 6 months)
 */
export function getRevenueByMonth(
  orders: OrdenServicio[],
  monthsBack: number = 6
): RevenueMonth[] {
  const now = new Date();
  const monthData: RevenueMonth[] = [];
  
  for (let i = monthsBack - 1; i >= 0; i--) {
    const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 0, 23, 59, 59);
    
    const monthOrders = orders.filter((o) => {
      if (!o.fechaAprobacion || o.estadoAprobacion !== 'aprobado') return false;
      const approvalDate = new Date(o.fechaAprobacion);
      return approvalDate >= monthDate && approvalDate <= monthEnd;
    });
    
    const revenue = monthOrders.reduce(
      (sum, o) => sum + (o.cotizacion?.total || 0),
      0
    );
    
    const monthNames = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    const monthShortNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    monthData.push({
      month: monthNames[monthDate.getMonth()],
      monthShort: monthShortNames[monthDate.getMonth()],
      revenue,
      ordersCount: monthOrders.length,
    });
  }
  
  return monthData;
}

/**
 * Get average repair time by asset type for line chart
 */
export function getTimeByAssetType(
  orders: OrdenServicio[],
  assets: { id: string; tipo: string }[]
): TimeByAssetType[] {
  const completedOrders = orders.filter(
    (o) => o.fechaFinTrabajo && o.fechaRecepcion
  );
  
  // Group by asset tipo
  const timeMap = new Map<string, { totalTime: number; count: number }>();
  
  completedOrders.forEach((order) => {
    const asset = assets.find((a) => a.id === order.activoId);
    if (!asset) return;
    
    const tipo = asset.tipo;
    const recepcion = new Date(order.fechaRecepcion);
    const finTrabajo = new Date(order.fechaFinTrabajo!);
    const timeMinutes = Math.floor((finTrabajo.getTime() - recepcion.getTime()) / (1000 * 60));
    
    const current = timeMap.get(tipo) || { totalTime: 0, count: 0 };
    timeMap.set(tipo, {
      totalTime: current.totalTime + timeMinutes,
      count: current.count + 1,
    });
  });
  
  return Array.from(timeMap.entries())
    .map(([tipo, data]) => ({
      tipo,
      tipoLabel: TIPO_ACTIVO_LABELS[tipo as keyof typeof TIPO_ACTIVO_LABELS] || tipo,
      avgTimeMinutes: Math.floor(data.totalTime / data.count),
      ordersCount: data.count,
    }))
    .sort((a, b) => a.avgTimeMinutes - b.avgTimeMinutes);
}

// ============================================
// Chart Colors
// ============================================

/**
 * Standard chart color palette
 */
export const CHART_COLORS = [
  '#3b82f6', // blue
  '#10b981', // emerald
  '#f59e0b', // amber
  '#8b5cf6', // purple
  '#ef4444', // red
  '#06b6d4', // cyan
  '#f97316', // orange
  '#6366f1', // indigo
  '#22c55e', // green
  '#ec4899', // pink
];