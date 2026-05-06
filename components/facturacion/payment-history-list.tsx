'use client';

import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import type { Pago, MetodoPago } from '@/types';
import {
  formatPaymentMethod,
  getPaymentMethodIcon,
  getPaymentMethodColor,
  formatCurrency,
} from '@/lib/facturacion-helpers';
import {
  Banknote,
  CreditCard,
  ArrowRightLeft,
  Clock,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const iconMap: Record<MetodoPago, React.ComponentType<{ className?: string }>> = {
  efectivo: Banknote,
  tarjeta: CreditCard,
  transferencia: ArrowRightLeft,
  credito: Clock,
};

interface PaymentHistoryListProps {
  pagos: Pago[];
  className?: string;
}

export function PaymentHistoryList({
  pagos,
  className,
}: PaymentHistoryListProps) {
  if (pagos.length === 0) {
    return (
      <div className={cn('text-muted-foreground text-sm', className)}>
        No hay pagos registrados
      </div>
    );
  }

  // Sort by date descending
  const sortedPagos = [...pagos].sort(
    (a, b) => new Date(b.fechaPago).getTime() - new Date(a.fechaPago).getTime()
  );

  return (
    <div className={cn('space-y-3', className)}>
      {sortedPagos.map((pago) => {
        const IconComponent = iconMap[pago.metodo as MetodoPago];
        const colorClass = getPaymentMethodColor(pago.metodo as MetodoPago);

        return (
          <div
            key={pago.id}
            className="flex items-start gap-3 rounded-lg border p-3"
          >
            <div className={cn('rounded-md p-2 bg-muted', colorClass)}>
              <IconComponent className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium">
                  {formatCurrency(pago.monto)}
                </span>
                <span className="text-xs text-muted-foreground">
                  {format(new Date(pago.fechaPago), 'dd MMM yyyy', {
                    locale: es,
                  })}
                </span>
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                {formatPaymentMethod(pago.metodo)}
                {pago.referencia && (
                  <span className="ml-2 text-xs opacity-70">
                    ({pago.referencia})
                  </span>
                )}
              </div>
              {pago.notas && (
                <div className="text-xs text-muted-foreground mt-1 truncate">
                  {pago.notas}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}