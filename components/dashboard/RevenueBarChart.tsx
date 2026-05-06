/**
 * Revenue Bar Chart Component
 * Displays monthly revenue totals using Recharts BarChart
 * Based on Fase 4 - Dashboard Gerencial
 */

'use client';

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { EmptyChartState, CHART_COLORS, ChartWrapper } from './charts/chart-utils';
import type { RevenueMonth } from '@/types/dashboard';
import { formatCurrency } from '@/lib/formatters';

interface RevenueBarChartProps {
  data: RevenueMonth[];
  height?: number;
  className?: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    payload: RevenueMonth;
  }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-background border rounded-lg shadow-lg p-3">
        <p className="font-medium">{data.month}</p>
        <p className="text-emerald-600 font-semibold">
          {formatCurrency(data.revenue)}
        </p>
        <p className="text-muted-foreground text-sm">
          {data.ordersCount} órdenes
        </p>
      </div>
    );
  }
  return null;
}

export function RevenueBarChart({ data, height = 300, className }: RevenueBarChartProps) {
  // Check for empty data
  const hasData = data && data.length > 0 && data.some(d => d.revenue > 0);
  
  if (!hasData) {
    return <EmptyChartState height={height} message="No hay ingresos en este período" />;
  }
  
  return (
    <ChartWrapper height={height} className={className}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis 
          dataKey="monthShort" 
          tick={{ fontSize: 12 }}
          className="text-muted-foreground"
        />
        <YAxis 
          tickFormatter={(value) => `S/.${value >= 1000 ? `${value/1000}k` : value}`}
          tick={{ fontSize: 12 }}
          className="text-muted-foreground"
        />
        <Tooltip content={<CustomTooltip />} />
        <Bar 
          dataKey="revenue" 
          fill={CHART_COLORS[1]} // emerald
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ChartWrapper>
  );
}