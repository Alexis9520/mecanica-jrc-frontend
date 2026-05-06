'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useKanbanStore } from '@/stores/kanban-store';
import { CheckOutWizard } from './check-out-wizard';
import { PriorityBadge } from '@/components/kanban/priority-badge';
import { formatTimeAgo } from '@/lib/formatters';
import type { OrdenServicio } from '@/types';
import { Clock, PackageCheck, ChevronRight } from 'lucide-react';

export function CheckOutList() {
  const initialize = useKanbanStore((state) => state.initialize);
  const initialized = useKanbanStore((state) => state.initialized);
  const orders = useKanbanStore((state) => state.orders);
  const [selectedOrder, setSelectedOrder] = useState<OrdenServicio | null>(null);
  const [wizardOpen, setWizardOpen] = useState(false);

  useEffect(() => {
    if (!initialized) initialize();
  }, [initialize, initialized]);

  // Filter orders ready for delivery
  const readyOrders = orders.filter(o => o.estado === 'listo_entrega');

  const handleStartCheckOut = (order: OrdenServicio) => {
    setSelectedOrder(order);
    setWizardOpen(true);
  };

  const handleWizardComplete = () => {
    setSelectedOrder(null);
    setWizardOpen(false);
  };

  return (
    <div className="space-y-4">
      {readyOrders.length === 0 ? (
        <Card className="p-8 glass-card text-center">
          <PackageCheck className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No hay órdenes listas para entrega</p>
          <p className="text-sm text-neutral-500 mt-2">
            Las órdenes en "Control de Calidad" pasarán aquí cuando sean aprobadas
          </p>
        </Card>
      ) : (
        readyOrders.map((order) => (
          <Card key={order.id} className="p-4 glass-card">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm text-red-400 font-medium">
                    {order.numero}
                  </span>
                  <PriorityBadge priority={order.prioridad} />
                </div>
                <p className="text-white font-medium">{order.motivoIngreso}</p>
                <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>Recibido: {formatTimeAgo(order.fechaRecepcion)}</span>
                </div>
              </div>
              <Button
                onClick={() => handleStartCheckOut(order)}
                className="bg-red-500 hover:bg-purple-600"
              >
                Entregar
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </Card>
        ))
      )}

      {/* Wizard */}
      {selectedOrder && (
        <CheckOutWizard
          order={selectedOrder}
          open={wizardOpen}
          onComplete={handleWizardComplete}
          onClose={() => setWizardOpen(false)}
        />
      )}
    </div>
  );
}