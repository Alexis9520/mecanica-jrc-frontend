/**
 * Time Line Chart Component
 * Displays average repair time by asset type using Recharts LineChart
 * Based on Fase 4 - Dashboard Gerencial
 */

'use client';

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { EmptyChartState, ASSET_TYPE_COLORS, ChartWrapper } from './charts/chart-utils';
import type { TimeByAssetType } from '@/types/dashboard';
import { formatKPITime } from '@/lib/formatters';

interface TimeLineChartProps {
  data: TimeByAssetType[];
  height?: number;
  className?: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    payload: TimeByAssetType;
  }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-background border rounded-lg shadow-lg p-3">
        <p className="font-medium">{data.tipoLabel}</p>
        <p className="text-amber-600 font-semibold">
          Tiempo promedio: {formatKPITime(data.avgTimeMinutes)}
        </p>
        <p className="text-muted-foreground text-sm">
          {data.ordersCount} órdenes
        </p>
      </div>
    );
  }
  return null;
}

export function TimeLineChart({ data, height = 300, className }: TimeLineChartProps) {
  // Check for empty data
  const hasData = data && data.length > 0;
  
  if (!hasData) {
    return <EmptyChartState height={height} message="No hay datos de tiempo de reparación" />;
  }
  
  // Get color for each asset type
  const coloredData = data.map(item => ({
    ...item,
    color: ASSET_TYPE_COLORS[item.tipo] || '#94a3b8',
  }));
  
  return (
    <ChartWrapper height={height} className={className}>
      <LineChart 
        data={coloredData} 
        margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis 
          dataKey="tipoLabel" 
          tick={{ fontSize: 12 }}
          className="text-muted-foreground"
        />
        <YAxis 
          tickFormatter={(value) => formatKPITime(value)}
          tick={{ fontSize: 12 }}
          className="text-muted-foreground"
        />
        <Tooltip content={<CustomTooltip />} />
        <Line 
          type="monotone"
          dataKey="avgTimeMinutes"
          stroke="#f59e0b"
          strokeWidth={2}
          dot={{ fill: '#f59e0b', strokeWidth: 2, r: 6 }}
          activeDot={{ r: 8, strokeWidth: 0 }}
        />
      </LineChart>
    </ChartWrapper>
  );
}