/**
 * KPI Card Component
 * Premium KPI display with icon, value, trend, and gradient accent
 * Based on Fase 4 - Dashboard Gerencial
 */

'use client';

import { Card, CardContent } from '@/components/ui/card';
import { ArrowUp, ArrowDown, Minus, Wrench, Clock, DollarSign, TrendingUp, CheckCircle, Users } from 'lucide-react';
import type { KPIData } from '@/types/dashboard';
import { formatCurrency, formatPercentage } from '@/lib/formatters';
import { formatKPITime } from '@/lib/formatters';
import { cn } from '@/lib/utils';

interface KPICardProps {
  data: KPIData;
  className?: string;
  index?: number;
}

// Icon mapping based on KPI title
const KPI_ICONS: Record<string, typeof Wrench> = {
  'Órdenes Activas': Wrench,
  'Tiempo Promedio': Clock,
  'Ingresos del Mes': DollarSign,
  'Ticket Promedio': TrendingUp,
  'Tasa de Aprobación': CheckCircle,
  'Técnicos Activos': Users,
};

// Gradient accents per KPI
const KPI_ACCENTS: Record<string, { icon: string; border: string }> = {
  'Órdenes Activas': { icon: 'text-red-400', border: 'from-red-500/40 to-transparent' },
  'Tiempo Promedio': { icon: 'text-blue-400', border: 'from-blue-500/40 to-transparent' },
  'Ingresos del Mes': { icon: 'text-emerald-400', border: 'from-emerald-500/40 to-transparent' },
  'Ticket Promedio': { icon: 'text-amber-400', border: 'from-amber-500/40 to-transparent' },
  'Tasa de Aprobación': { icon: 'text-violet-400', border: 'from-violet-500/40 to-transparent' },
  'Técnicos Activos': { icon: 'text-cyan-400', border: 'from-cyan-500/40 to-transparent' },
};

/**
 * Format value based on KPI format type
 */
function formatValue(value: number | string, format: KPIData['format']): string {
  if (typeof value === 'string') return value;
  
  switch (format) {
    case 'integer':
      return value.toLocaleString('es-PE');
    case 'currency':
      return formatCurrency(value);
    case 'time':
      return formatKPITime(value);
    case 'percentage':
      return `${value}%`;
    default:
      return String(value);
  }
}

/**
 * Get trend icon and color
 */
function getTrendDisplay(trend: KPIData['trend']) {
  if (!trend) return null;
  
  const icons = {
    up: ArrowUp,
    down: ArrowDown,
    neutral: Minus,
  };
  
  const colors = {
    up: trend.percentage > 0 ? 'text-emerald-400' : 'text-red-400',
    down: trend.percentage < 0 ? 'text-emerald-400' : 'text-red-400',
    neutral: 'text-neutral-500',
  };
  
  const Icon = icons[trend.direction];
  
  return {
    icon: Icon,
    color: colors[trend.direction],
    bgColor: trend.direction === 'up' && trend.percentage > 0 
      ? 'bg-emerald-500/10' 
      : trend.direction === 'down' && trend.percentage < 0 
      ? 'bg-emerald-500/10' 
      : 'bg-red-500/10',
    label: `${trend.percentage > 0 ? '+' : ''}${trend.percentage}%`,
  };
}

export function KPICard({ data, className, index = 0 }: KPICardProps) {
  const formattedValue = formatValue(data.value, data.format);
  const trendDisplay = getTrendDisplay(data.trend);
  const Icon = KPI_ICONS[data.title] || Wrench;
  const accent = KPI_ACCENTS[data.title] || { icon: 'text-red-400', border: 'from-red-500/40 to-transparent' };
  
  return (
    <Card 
      className={cn(
        'relative overflow-hidden transition-all duration-300',
        'hover:shadow-lg hover:shadow-black/20 hover:-translate-y-0.5',
        'border-white/[0.06]',
        className
      )} 
      size="sm"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Top gradient accent */}
      <div className={cn('absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r', accent.border)} />

      <CardContent className="pt-4 pb-3 px-4">
        <div className="flex items-start justify-between mb-3">
          <div className={cn('p-2 rounded-lg bg-white/[0.04]')}>
            <Icon className={cn('h-4 w-4', accent.icon)} />
          </div>
          {trendDisplay && (
            <div className={cn('flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-xs font-medium', trendDisplay.bgColor, trendDisplay.color)}>
              <trendDisplay.icon className="h-3 w-3" />
              {trendDisplay.label}
            </div>
          )}
        </div>

        <p className="text-[22px] font-bold tracking-tight font-mono leading-none mb-1">
          {formattedValue}
        </p>
        <p className="text-xs text-muted-foreground">
          {data.title}
        </p>
      </CardContent>
    </Card>
  );
}