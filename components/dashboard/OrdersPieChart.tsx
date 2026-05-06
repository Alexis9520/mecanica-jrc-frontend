/**
 * Orders Pie Chart Component
 * Displays order distribution by estado using Recharts PieChart
 * Based on Fase 4 - Dashboard Gerencial
 */

'use client';

import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import { EmptyChartState, ESTADO_COLORS, ChartWrapper } from './charts/chart-utils';
import type { OrderStateDistribution } from '@/types/dashboard';

interface OrdersPieChartProps {
  data: OrderStateDistribution[];
  height?: number;
  className?: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: OrderStateDistribution;
  }>;
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-background border rounded-lg shadow-lg p-3">
        <p className="font-medium">{data.estadoLabel}</p>
        <p className="text-muted-foreground text-sm">
          {data.count} órdenes
        </p>
      </div>
    );
  }
  return null;
}

export function OrdersPieChart({ data, height = 300, className }: OrdersPieChartProps) {
  // Check for empty data
  const hasData = data && data.length > 0 && data.some(d => d.count > 0);
  
  if (!hasData) {
    return <EmptyChartState height={height} message="No hay órdenes para mostrar" />;
  }
  
  // Transform data for Recharts
  const chartData = data.map(item => ({
    name: item.estadoLabel,
    value: item.count,
    color: item.color || ESTADO_COLORS[item.estado] || '#94a3b8',
  }));
  
  return (
    <ChartWrapper height={height} className={className}>
      <PieChart>
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={80}
          innerRadius={40}
          paddingAngle={2}
          label={({ name, value }) => `${name}: ${value}`}
          labelLine={true}
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend 
          verticalAlign="bottom"
          height={36}
          formatter={(value) => <span className="text-sm">{value}</span>}
        />
      </PieChart>
    </ChartWrapper>
  );
}