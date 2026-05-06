'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCheckOutStore } from '@/stores/checkout-store';
import { formatCurrency } from '@/lib/formatters';
import { ClipboardCheck, Wrench, Clock } from 'lucide-react';

interface WorkVerificationStepProps {
  onNext: () => void;
}

export function WorkVerificationStep({ onNext }: WorkVerificationStepProps) {
  const order = useCheckOutStore((state) => state.order);

  if (!order) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <ClipboardCheck className="h-5 w-5 text-red-400" />
        <h2 className="text-xl font-semibold text-white">Verificar Trabajo Realizado</h2>
      </div>

      {/* Work summary */}
      <Card className="p-4 glass-card">
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Trabajo Completado</h3>
        
        {/* Diagnóstico */}
        {order.diagnostico && (
          <div className="mb-4">
            <p className="text-sm text-muted-foreground">Diagnóstico:</p>
            <p className="text-white">{order.diagnostico}</p>
          </div>
        )}

        {/* Trabajos realizados */}
        {order.trabajosRealizados && (
          <div className="mb-4">
            <p className="text-sm text-muted-foreground">Trabajos realizados:</p>
            <p className="text-white">{order.trabajosRealizados}</p>
          </div>
        )}

        {/* Tiempo */}
        {order.tiempoTotalMinutos && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>Tiempo total: {Math.floor(order.tiempoTotalMinutos / 60)}h {order.tiempoTotalMinutos % 60}m</span>
          </div>
        )}

        {/* Cotización */}
        {order.cotizacion && (
          <div className="mt-4 pt-4 border-t border-white/[0.06]">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Total:</span>
              <span className="text-xl font-bold text-white">
                {formatCurrency(order.cotizacion.total)}
              </span>
            </div>
          </div>
        )}
      </Card>

      <div className="flex justify-end">
        <Button onClick={onNext} className="bg-red-500 hover:bg-purple-600">
          Continuar
        </Button>
      </div>
    </div>
  );
}