/**
 * Priority Badge Component
 * Displays order priority with color-coded badge
 * Based on MEGA_PLAN.md Section 6 - Kanban Workflow
 */

'use client';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { PRIORIDADES_ORDEN } from '@/types/enums';
import type { PrioridadOrden } from '@/types';

interface PriorityBadgeProps {
  priority: PrioridadOrden;
}

// Color mapping for priority badges
const COLOR_CLASSES: Record<string, string> = {
  gray: 'bg-gray-500 text-white',
  yellow: 'bg-yellow-500 text-gray-900',
  orange: 'bg-orange-500 text-white',
  red: 'bg-red-500 text-white',
};

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const config = PRIORIDADES_ORDEN[priority];

  // Map bgColor to badge color class
  // PRIORIDADES_ORDEN has bgColor: 'bg-gray-100', 'bg-yellow-100', etc.
  // We need to convert to solid colors for badges
  const colorKey = config.bgColor.replace('bg-', '').replace('-100', '');
  const badgeColor = COLOR_CLASSES[colorKey] || 'bg-slate-500 text-white';

  return (
    <Badge className={cn('text-xs font-medium px-2 py-0.5', badgeColor)}>
      {config.label}
    </Badge>
  );
}