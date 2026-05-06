/**
 * Status Badge Component
 * Displays order status with color-coded badge
 * Based on MEGA_PLAN.md Section 6 - Kanban Workflow
 */

'use client';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ESTADOS_KANBAN } from '@/types/enums';
import type { EstadoOrden } from '@/types';

interface StatusBadgeProps {
  estado: EstadoOrden;
}

// Color mapping for status badges
const COLOR_CLASSES: Record<string, string> = {
  amber: 'bg-amber-500 text-white',
  blue: 'bg-blue-500 text-white',
  purple: 'bg-red-500 text-white',
  indigo: 'bg-indigo-500 text-white',
  emerald: 'bg-emerald-500 text-white',
  orange: 'bg-orange-500 text-white',
  cyan: 'bg-cyan-500 text-white',
  green: 'bg-green-500 text-white',
  slate: 'bg-slate-500 text-white',
  red: 'bg-red-500 text-white',
};

export function StatusBadge({ estado }: StatusBadgeProps) {
  const config = ESTADOS_KANBAN[estado];
  const badgeColor = COLOR_CLASSES[config.color] || 'bg-slate-500 text-white';

  return (
    <Badge className={cn('text-xs font-medium px-2 py-0.5', badgeColor)}>
      {config.label}
    </Badge>
  );
}