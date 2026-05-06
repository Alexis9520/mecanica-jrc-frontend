/**
 * Client History Card
 * Order history card for mobile/compact view
 * Based on Fase 2 - CRM y Clientes
 */

'use client';

import { Card } from '@/components/ui/card';
import { StatusBadge } from '@/components/kanban/status-badge';
import { PriorityBadge } from '@/components/kanban/priority-badge';
import { formatDate } from '@/lib/formatters';
import type { OrdenServicio } from '@/types';
import { Clock } from 'lucide-react';

interface ClientHistoryCardProps {
  order: OrdenServicio;
}

export function ClientHistoryCard({ order }: ClientHistoryCardProps) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-red-400 font-medium">{order.numero}</span>
        <StatusBadge estado={order.estado} />
      </div>

      <p className="text-white mb-2 line-clamp-2">{order.motivoIngreso}</p>

      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          <span>{formatDate(order.fechaRecepcion)}</span>
        </div>
        <PriorityBadge priority={order.prioridad} />
      </div>

      {order.fechaEntrega && (
        <div className="mt-2 pt-2 border-t border-white/[0.06]">
          <span className="text-xs text-muted-foreground">
            Entregado: {formatDate(order.fechaEntrega)}
          </span>
        </div>
      )}
    </Card>
  );
}