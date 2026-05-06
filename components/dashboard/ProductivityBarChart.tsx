/**
 * Productivity Bar Chart Component
 * Displays orders completed per technician using Recharts BarChart
 * Based on Fase 4 - Dashboard Gerencial
 */

'use client';

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { EmptyChartState, CHART_COLORS, ChartWrapper } from './charts/chart-utils';
import type { TechnicianProductivity } from '@/types/dashboard';
import { formatCurrency, formatKPITime } from '@/lib/formatters';

interface ProductivityBarChartProps {
  data: TechnicianProductivity[];
  height?: number;
  className?: string;
  showRevenue?: boolean;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    payload: TechnicianProductivity;
  }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-background border rounded-lg shadow-lg p-3">
        <p className="font-medium">{data.nombre}</p>
        <p className="text-blue-600 font-semibold">
          {data.ordersCompleted} órdenes
        </p>
        {data.avgTimeMinutes && (
          <p className="text-muted-foreground text-sm">
            Tiempo promedio: {formatKPITime(data.avgTimeMinutes)}
          </p>
        )}
        {data.revenue && (
          <p className="text-emerald-600 text-sm">
            Ingresos: {formatCurrency(data.revenue)}
          </p>
        )}
      </div>
    );
  }
  return null;
}

export function ProductivityBarChart({ 
  data, 
  height = 300, 
  className,
  showRevenue = false 
}: ProductivityBarChartProps) {
  // Check for empty data
  const hasData = data && data.length > 0;
  
  if (!hasData) {
    return <EmptyChartState height={height} message="No hay datos de productividad" />;
  }
  
  // Sort by orders completed (descending)
  const sortedData = [...data].sort((a, b) => b.ordersCompleted - a.ordersCompleted);
  
  return (
    <ChartWrapper height={height} className={className}>
      <BarChart 
        data={sortedData} 
        layout="vertical"
        margin={{ top: 10, right: 10, left: 80, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" horizontal={false} />
        <XAxis 
          type="number"
          tick={{ fontSize: 12 }}
          className="text-muted-foreground"
        />
        <YAxis 
          type="category"
          dataKey="nombre"
          tick={{ fontSize: 12 }}
          width={80}
          className="text-muted-foreground"
        />
        <Tooltip content={<CustomTooltip />} />
        <Bar 
          dataKey="ordersCompleted" 
          fill={CHART_COLORS[0]} // blue
          radius={[0, 4, 4, 0]}
        />
      </BarChart>
    </ChartWrapper>
  );
}