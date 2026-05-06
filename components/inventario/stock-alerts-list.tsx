/**
 * Stock Alerts List
 * Low stock alerts with urgency indicators
 * Based on Fase 3 - Inventario
 */

'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Repuesto } from '@/types';
import { CATEGORIAS_REPUESTO } from '@/lib/constants';
import { formatCurrency } from '@/lib/formatters';
import Link from 'next/link';
import { AlertTriangle, Package, ExternalLink } from 'lucide-react';

interface StockAlertsListProps {
  lowStockParts: Repuesto[];
  outOfStockParts: Repuesto[];
}

export function StockAlertsList({ lowStockParts, outOfStockParts }: StockAlertsListProps) {
  const allAlerts = [
    ...outOfStockParts.map(r => ({ ...r, urgency: 'critical' as const })),
    ...lowStockParts.map(r => ({ ...r, urgency: 'warning' as const })),
  ];

  // Get urgency indicator
  const getUrgencyConfig = (urgency: 'critical' | 'warning', stockActual: number, stockMinimo: number) => {
    if (urgency === 'critical') {
      return {
        color: 'bg-red-500/20 text-red-400',
        label: 'CRÍTICO',
        iconColor: 'text-red-400',
      };
    }
    
    const deficit = stockMinimo - stockActual;
    if (deficit >= stockMinimo * 0.5) {
      return {
        color: 'bg-orange-500/20 text-orange-400',
        label: 'URGENTE',
        iconColor: 'text-orange-400',
      };
    }
    
    return {
      color: 'bg-yellow-500/20 text-yellow-400',
      label: 'BAJO',
      iconColor: 'text-yellow-400',
    };
  };

  return (
    <Card className="bg-card border-white/[0.06]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-white flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-yellow-400" />
            Alertas de Stock
          </CardTitle>
          <Badge className="bg-red-500/20 text-red-400">
            {allAlerts.length} alertas
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        {allAlerts.length === 0 ? (
          <div className="text-center py-8">
            <Package className="h-12 w-12 text-green-400 mx-auto mb-4" />
            <p className="text-green-400">Todos los repuestos tienen stock adecuado</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[400px] overflow-y-auto">
            {allAlerts.map((repuesto) => {
              const urgencyConfig = getUrgencyConfig(
                repuesto.urgency, 
                repuesto.stockActual, 
                repuesto.stockMinimo
              );
              const categoriaConfig = CATEGORIAS_REPUESTO[repuesto.categoria];
              
              return (
                <div 
                  key={repuesto.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-card border border-white/[0.06]"
                >
                  <div className="flex items-center gap-3">
                    <AlertTriangle className={`h-5 w-5 ${urgencyConfig.iconColor}`} />
                    <div>
                      <Link 
                        href={`/inventario/repuestos/${repuesto.id}`}
                        className="text-white font-medium hover:text-red-400 flex items-center gap-1"
                      >
                        {repuesto.codigo}
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                      <p className="text-muted-foreground text-sm">{repuesto.nombre}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <Badge className={categoriaConfig?.color || ''}>
                        {categoriaConfig?.label || repuesto.categoria}
                      </Badge>
                      <div className="mt-1">
                        <span className="text-muted-foreground text-sm">
                          {repuesto.stockActual}/{repuesto.stockMinimo}
                        </span>
                      </div>
                    </div>
                    
                    <Badge className={urgencyConfig.color}>
                      {urgencyConfig.label}
                    </Badge>
                    
                    <div className="text-right">
                      <p className="text-muted-foreground text-xs">Precio</p>
                      <p className="text-white font-medium">{formatCurrency(repuesto.precioVenta)}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}