/**
 * Order Detail Modal Component
 * Modal for viewing order details (placeholder implementation)
 * Based on MEGA_PLAN.md Section 6 - Kanban Workflow
 */

'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { PriorityBadge } from './priority-badge';
import { StatusBadge } from './status-badge';
import { formatDateTime, formatCurrency } from '@/lib/formatters';
import type { OrdenServicio } from '@/types';
import { Clock, User, Wrench, FileText } from 'lucide-react';

interface OrderDetailModalProps {
  order: OrdenServicio | null;
  open: boolean;
  onClose: () => void;
}

export function OrderDetailModal({ order, open, onClose }: OrderDetailModalProps) {
  if (!order) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-card border-white/[0.06] text-white">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg">
            <span className="text-red-400">{order.numero}</span>
            <PriorityBadge priority={order.prioridad} />
            <StatusBadge estado={order.estado} />
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Detalle de la orden de servicio
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {/* Reception info */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>Recibido: {formatDateTime(order.fechaRecepcion)}</span>
          </div>

          {/* Problem description */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-red-400" />
              <h4 className="text-sm font-medium text-muted-foreground">Motivo de ingreso</h4>
            </div>
            <p className="text-white bg-slate-700/50 p-3 rounded-lg">
              {order.motivoIngreso}
            </p>
          </div>

          {/* Problem details */}
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-muted-foreground">Descripción del problema</h4>
            <p className="text-white text-sm bg-slate-700/50 p-3 rounded-lg">
              {order.descripcionProblema}
            </p>
          </div>

          {/* Diagnosis (if available) */}
          {order.diagnostico && (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Wrench className="h-4 w-4 text-emerald-400" />
                <h4 className="text-sm font-medium text-muted-foreground">Diagnóstico</h4>
              </div>
              <p className="text-white text-sm bg-slate-700/50 p-3 rounded-lg">
                {order.diagnostico}
              </p>
            </div>
          )}

          {/* Assigned technician */}
          {order.tecnicoAsignadoId && (
            <div className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4 text-blue-400" />
              <span className="text-muted-foreground">Técnico asignado:</span>
              <span className="text-white">{order.tecnicoAsignadoId}</span>
            </div>
          )}

          {/* Work completed (if available) */}
          {order.trabajosRealizados && (
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-muted-foreground">Trabajos realizados</h4>
              <p className="text-white text-sm bg-slate-700/50 p-3 rounded-lg">
                {order.trabajosRealizados}
              </p>
            </div>
          )}

          {/* Quotation (if available) */}
          {order.cotizacion && (
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-muted-foreground">Cotización</h4>
              <div className="bg-slate-700/50 p-3 rounded-lg">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Total:</span>
                  <span className="text-white font-medium">
                    {formatCurrency(order.cotizacion.total)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Notes (if available) */}
          {order.notasInternas && (
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-muted-foreground">Notas internas</h4>
              <p className="text-yellow-300 text-sm bg-yellow-900/20 p-3 rounded-lg border border-yellow-700/50">
                {order.notasInternas}
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-4 border-t border-white/[0.06]">
            <Button
              variant="outline"
              onClick={onClose}
              className="bg-slate-700 border-slate-600 hover:bg-slate-600"
            >
              Cerrar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}