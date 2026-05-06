/**
 * Stock KPI Cards
 * KPI cards for stock dashboard
 * Based on Fase 3 - Inventario
 */

'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, formatNumber } from '@/lib/formatters';
import { Package, AlertTriangle, TrendingUp, BoxIcon } from 'lucide-react';

interface StockKPICardsProps {
  totalParts: number;
  lowStockCount: number;
  outOfStockCount: number;
  totalValue: number;
  totalStock: number;
}

export function StockKPICards({ 
  totalParts, 
  lowStockCount, 
  outOfStockCount, 
  totalValue,
  totalStock 
}: StockKPICardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {/* Total Parts */}
      <Card className="bg-card border-white/[0.06]">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm text-muted-foreground">Total Repuestos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <Package className="h-8 w-8 text-blue-400" />
            <div>
              <p className="text-2xl font-bold text-white">{formatNumber(totalParts)}</p>
              <p className="text-xs text-muted-foreground">registros activos</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Low Stock */}
      <Card className="bg-card border-white/[0.06]">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm text-muted-foreground">Stock Bajo</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <AlertTriangle className={`h-8 w-8 ${lowStockCount > 0 ? 'text-yellow-400' : 'text-muted-foreground'}`} />
            <div>
              <p className={`text-2xl font-bold ${lowStockCount > 0 ? 'text-yellow-400' : 'text-white'}`}>
                {formatNumber(lowStockCount)}
              </p>
              <p className="text-xs text-muted-foreground">requieren reposición</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Out of Stock */}
      <Card className="bg-card border-white/[0.06]">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm text-muted-foreground">Sin Stock</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <BoxIcon className={`h-8 w-8 ${outOfStockCount > 0 ? 'text-red-400' : 'text-muted-foreground'}`} />
            <div>
              <p className={`text-2xl font-bold ${outOfStockCount > 0 ? 'text-red-400' : 'text-white'}`}>
                {formatNumber(outOfStockCount)}
              </p>
              <p className="text-xs text-muted-foreground">agotados</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Total Value */}
      <Card className="bg-card border-white/[0.06]">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm text-muted-foreground">Valor Total</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <TrendingUp className="h-8 w-8 text-green-400" />
            <div>
              <p className="text-2xl font-bold text-white">{formatCurrency(totalValue)}</p>
              <p className="text-xs text-muted-foreground">{formatNumber(totalStock)} unidades</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}