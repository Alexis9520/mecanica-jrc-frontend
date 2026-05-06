/**
 * Kanban Column Component
 * Premium droppable column with state indicator and card count
 * Based on MEGA_PLAN.md Section 6 - Kanban Workflow
 */

'use client';

import { useDroppable } from '@dnd-kit/core';
import { KanbanCard } from './kanban-card';
import { cn } from '@/lib/utils';
import type { EstadoOrden, OrdenServicio } from '@/types';

interface KanbanColumnProps {
  estado: EstadoOrden;
  label: string;
  color: string;
  orders: OrdenServicio[];
}

// Color mapping for column dot indicators
const DOT_COLORS: Record<string, string> = {
  amber: 'bg-amber-400',
  blue: 'bg-blue-400',
  purple: 'bg-violet-400',
  indigo: 'bg-indigo-400',
  emerald: 'bg-emerald-400',
  orange: 'bg-orange-400',
  cyan: 'bg-cyan-400',
  green: 'bg-green-400',
  slate: 'bg-neutral-400',
  red: 'bg-red-400',
};

// Drop zone glow colors
const DROP_COLORS: Record<string, string> = {
  amber: 'ring-amber-500/30 bg-amber-500/5',
  blue: 'ring-blue-500/30 bg-blue-500/5',
  purple: 'ring-violet-500/30 bg-violet-500/5',
  indigo: 'ring-indigo-500/30 bg-indigo-500/5',
  emerald: 'ring-emerald-500/30 bg-emerald-500/5',
  orange: 'ring-orange-500/30 bg-orange-500/5',
  cyan: 'ring-cyan-500/30 bg-cyan-500/5',
  green: 'ring-green-500/30 bg-green-500/5',
  slate: 'ring-neutral-500/30 bg-neutral-500/5',
  red: 'ring-red-500/30 bg-red-500/5',
};

export function KanbanColumn({ estado, label, color, orders }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: estado,
  });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'min-w-[280px] max-w-[300px] flex-shrink-0 rounded-xl p-3',
        'bg-white/[0.02] border border-white/[0.04]',
        'transition-all duration-200',
        isOver && 'ring-1',
        isOver && (DROP_COLORS[color] || 'ring-neutral-500/30 bg-neutral-500/5')
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <div className={cn('w-2 h-2 rounded-full', DOT_COLORS[color] || 'bg-neutral-400')} />
          <h3 className="text-sm font-medium text-foreground">{label}</h3>
        </div>
        <span className="text-xs font-mono text-muted-foreground tabular-nums">
          {orders.length}
        </span>
      </div>

      {/* Cards container */}
      <div className="space-y-2 max-h-[calc(100vh-300px)] overflow-y-auto pr-0.5">
        {orders.map((order) => (
          <KanbanCard key={order.id} order={order} />
        ))}
        {orders.length === 0 && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="w-8 h-8 rounded-lg bg-white/[0.03] flex items-center justify-center mb-2">
              <div className={cn('w-2 h-2 rounded-full opacity-30', DOT_COLORS[color] || 'bg-neutral-400')} />
            </div>
            <p className="text-xs text-neutral-600">
              Sin órdenes
            </p>
          </div>
        )}
      </div>
    </div>
  );
}