/**
 * Kanban Card Component
 * Premium draggable card with state indicator, priority, and time tracking
 * Based on MEGA_PLAN.md Section 6 - Kanban Workflow
 */

'use client';

import { useDraggable } from '@dnd-kit/core';
import { Card, CardContent } from '@/components/ui/card';
import { PriorityBadge } from './priority-badge';
import { cn } from '@/lib/utils';
import { formatTimeAgo } from '@/lib/formatters';
import type { OrdenServicio, EstadoOrden } from '@/types';
import { Clock, User, AlertTriangle } from 'lucide-react';

interface KanbanCardProps {
  order: OrdenServicio;
  isDragging?: boolean;
}

// Time threshold colors (hours since reception)
function getTimeIndicator(date: Date): { color: string; urgent: boolean } {
  const hours = (Date.now() - new Date(date).getTime()) / (1000 * 60 * 60);
  if (hours > 48) return { color: 'text-red-400', urgent: true };
  if (hours > 24) return { color: 'text-amber-400', urgent: false };
  return { color: 'text-neutral-400', urgent: false };
}

// State border colors
const STATE_COLORS: Record<EstadoOrden, string> = {
  pendiente: 'border-l-amber-400',
  diagnostico: 'border-l-blue-400',
  esperando_aprobacion: 'border-l-violet-400',
  aprobado: 'border-l-indigo-400',
  en_ejecucion: 'border-l-emerald-400',
  pausado: 'border-l-orange-400',
  control_calidad: 'border-l-cyan-400',
  listo_entrega: 'border-l-green-400',
  entregado: 'border-l-neutral-400',
  cancelado: 'border-l-neutral-600',
};

export function KanbanCard({ order, isDragging }: KanbanCardProps) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: order.id,
    data: {
      type: 'order',
      order,
    },
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  const timeInfo = getTimeIndicator(order.fechaRecepcion);

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={cn(
        'p-3 cursor-grab active:cursor-grabbing',
        'border border-white/[0.06] border-l-[3px]',
        'bg-card hover:bg-white/[0.04]',
        'transition-all duration-200',
        STATE_COLORS[order.estado],
        isDragging && 'opacity-60 shadow-xl shadow-black/40 ring-1 ring-red-500/30 scale-[1.02]'
      )}
    >
      <CardContent className="p-0 space-y-2.5">
        {/* Order number and priority */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-red-400/80 font-mono font-medium">
            {order.numero}
          </span>
          <PriorityBadge priority={order.prioridad} />
        </div>

        {/* Problem summary */}
        <p className="text-sm text-foreground font-medium line-clamp-2 leading-snug">
          {order.motivoIngreso}
        </p>

        {/* Footer: Time and tech */}
        <div className="flex items-center justify-between pt-1">
          <div className={cn('flex items-center gap-1 text-xs', timeInfo.color)}>
            {timeInfo.urgent ? (
              <AlertTriangle className="h-3 w-3" />
            ) : (
              <Clock className="h-3 w-3" />
            )}
            <span className="font-mono">{formatTimeAgo(order.fechaRecepcion)}</span>
          </div>

          {/* Assigned technician */}
          {order.tecnicoAsignadoId && (
            <div className="flex items-center gap-1 text-xs text-neutral-500">
              <div className="h-5 w-5 rounded-full bg-white/[0.06] flex items-center justify-center">
                <User className="h-3 w-3" />
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}