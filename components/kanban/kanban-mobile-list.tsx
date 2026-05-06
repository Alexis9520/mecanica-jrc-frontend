/**
 * Kanban Mobile List Component
 * Vertical list view for mobile devices
 * Based on MEGA_PLAN.md Section 6 - Kanban Workflow
 */

'use client';

import { Card, CardContent } from '@/components/ui/card';
import { PriorityBadge } from './priority-badge';
import { StatusBadge } from './status-badge';
import { useOrders } from '@/stores/kanban-store';
import { ESTADOS_KANBAN } from '@/types/enums';
import type { EstadoOrden, OrdenServicio } from '@/types';
import { Clock, ChevronRight } from 'lucide-react';
import { formatDate } from '@/lib/formatters';

export function KanbanMobileList() {
  const orders = useOrders();

  // Group orders by state for sections
  const groupedOrders = orders.reduce((acc, order) => {
    if (!acc[order.estado]) {
      acc[order.estado] = [];
    }
    acc[order.estado].push(order);
    return acc;
  }, {} as Record<EstadoOrden, OrdenServicio[]>);

  // Sort states by workflow order (same as ACTIVE_KANBAN_STATES)
  const stateOrder: EstadoOrden[] = [
    'pendiente',
    'diagnostico',
    'esperando_aprobacion',
    'aprobado',
    'en_ejecucion',
    'pausado',
    'control_calidad',
    'listo_entrega',
    'entregado',
    'cancelado',
  ];

  return (
    <div className="space-y-6">
      {stateOrder.map((estado) => {
        const stateOrders = groupedOrders[estado];
        if (!stateOrders || stateOrders.length === 0) return null;

        return (
          <div key={estado}>
            {/* Section header */}
            <div className="flex items-center gap-2 mb-3">
              <StatusBadge estado={estado} />
              <span className="text-sm text-muted-foreground">
                ({stateOrders.length})
              </span>
            </div>

            {/* Orders list */}
            <div className="space-y-2">
              {stateOrders.map((order) => (
                <Card
                  key={order.id}
                  className="bg-card border border-white/[0.06] hover:border-red-500/50 transition-colors"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1 mr-3">
                        {/* Order number and priority */}
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs text-red-400 font-medium">
                            {order.numero}
                          </span>
                          <PriorityBadge priority={order.prioridad} />
                        </div>

                        {/* Problem summary */}
                        <p className="text-sm text-white font-medium line-clamp-1">
                          {order.motivoIngreso}
                        </p>

                        {/* Time info */}
                        <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>{formatDate(order.fechaRecepcion)}</span>
                        </div>
                      </div>

                      {/* Navigation indicator */}
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );
      })}

      {/* Empty state */}
      {orders.length === 0 && (
        <div className="text-center text-neutral-500 py-8">
          No hay órdenes de servicio
        </div>
      )}
    </div>
  );
}