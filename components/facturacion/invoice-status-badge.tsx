'use client';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { EstadoFactura } from '@/types';
import { ESTADO_FACTURA_CONFIG } from '@/lib/constants';
import {
  Clock,
  CreditCard,
  CheckCircle,
  AlertCircle,
  XCircle,
} from 'lucide-react';

const iconMap: Record<EstadoFactura, React.ReactNode> = {
  pendiente_pago: <Clock className="h-3 w-3" />,
  pago_parcial: <CreditCard className="h-3 w-3" />,
  pagado: <CheckCircle className="h-3 w-3" />,
  vencido: <AlertCircle className="h-3 w-3" />,
  anulado: <XCircle className="h-3 w-3" />,
};

interface InvoiceStatusBadgeProps {
  estado: EstadoFactura;
  className?: string;
  showIcon?: boolean;
}

export function InvoiceStatusBadge({
  estado,
  className,
  showIcon = true,
}: InvoiceStatusBadgeProps) {
  const config = ESTADO_FACTURA_CONFIG[estado];

  if (!config) {
    return <Badge variant="outline">{estado}</Badge>;
  }

  return (
    <Badge
      variant="outline"
      className={cn(
        config.bgColor,
        config.color,
        'border',
        config.borderColor,
        className
      )}
    >
      {showIcon && iconMap[estado]}
      {config.label}
    </Badge>
  );
}