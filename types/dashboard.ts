/**
 * Dashboard Types
 * Types for KPI cards, charts, and date filtering
 * Based on Fase 4 - Dashboard Gerencial
 */

/**
 * Date Range Preset Options
 */
export type DateRangePreset = 'today' | 'week' | 'month' | 'quarter';

/**
 * Date Range for filtering
 */
export interface DateRange {
  start: Date;
  end: Date;
}

/**
 * KPI Display Data
 */
export interface KPIData {
  title: string;
  value: number | string;
  format: 'integer' | 'currency' | 'time' | 'percentage';
  trend?: {
    direction: 'up' | 'down' | 'neutral';
    percentage: number;
    previousValue: number;
  };
}

/**
 * Chart Data Point
 */
export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
}

/**
 * Technician Productivity Entry
 */
export interface TechnicianProductivity {
  id: string;
  nombre: string;
  ordersCompleted: number;
  avgTimeMinutes?: number;
  revenue?: number;
}

/**
 * Revenue by Month Entry
 */
export interface RevenueMonth {
  month: string;
  monthShort: string;
  revenue: number;
  ordersCount: number;
}

/**
 * Time by Asset Type Entry
 */
export interface TimeByAssetType {
  tipo: string;
  tipoLabel: string;
  avgTimeMinutes: number;
  ordersCount: number;
}

/**
 * Order State Distribution Entry
 */
export interface OrderStateDistribution {
  estado: string;
  estadoLabel: string;
  count: number;
  color: string;
}