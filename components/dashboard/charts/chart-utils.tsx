/**
 * Chart Utilities
 * Shared helpers for Recharts components
 * Based on Fase 4 - Dashboard Gerencial
 */

'use client';

import { ResponsiveContainer } from 'recharts';

/**
 * Standard chart color palette matching tailwind semantic colors
 */
export const CHART_COLORS = [
  '#dc2626', // red-600 (brand)
  '#10b981', // emerald-500
  '#f59e0b', // amber-500
  '#3b82f6', // blue-500
  '#8b5cf6', // violet-500
  '#06b6d4', // cyan-500
  '#f97316', // orange-500
  '#6366f1', // indigo-500
  '#22c55e', // green-500
  '#ec4899', // pink-500
];

/**
 * Estado colors for orders distribution
 */
export const ESTADO_COLORS: Record<string, string> = {
  pendiente: '#f59e0b',
  diagnostico: '#3b82f6',
  esperando_aprobacion: '#8b5cf6',
  aprobado: '#6366f1',
  en_ejecucion: '#10b981',
  pausado: '#f97316',
  control_calidad: '#06b6d4',
  listo_entrega: '#22c55e',
  entregado: '#64748b',
  cancelado: '#ef4444',
};

/**
 * Asset type colors
 */
export const ASSET_TYPE_COLORS: Record<string, string> = {
  vehiculo: '#dc2626',
  maquinaria: '#f59e0b',
  equipo: '#10b981',
  otro: '#8b5cf6',
};

/**
 * Empty state component for charts
 */
interface EmptyChartStateProps {
  message?: string;
  height?: number;
}

export function EmptyChartState({ 
  message = 'No hay datos para mostrar', 
  height = 300 
}: EmptyChartStateProps) {
  return (
    <div 
      className="flex flex-col items-center justify-center gap-2"
      style={{ height }}
    >
      <div className="w-10 h-10 rounded-xl bg-white/[0.03] flex items-center justify-center">
        <div className="w-4 h-4 border-2 border-neutral-700 rounded-full" />
      </div>
      <p className="text-sm text-neutral-600">{message}</p>
    </div>
  );
}

/**
 * Chart wrapper with ResponsiveContainer
 */
interface ChartWrapperProps {
  children: React.ReactNode;
  height?: number;
  className?: string;
}

export function ChartWrapper({ 
  children, 
  height = 300, 
  className 
}: ChartWrapperProps) {
  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height={height}>
        {children}
      </ResponsiveContainer>
    </div>
  );
}

/**
 * Check if data is empty or all values are zero
 */
export function isChartDataEmpty(data: { value: number }[]): boolean {
  if (!data || data.length === 0) return true;
  return data.every(item => item.value === 0);
}

/**
 * Get color for chart index
 */
export function getChartColor(index: number): string {
  return CHART_COLORS[index % CHART_COLORS.length];
}