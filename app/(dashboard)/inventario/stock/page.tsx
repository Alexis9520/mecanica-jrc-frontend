/**
 * Stock Dashboard Page
 * KPIs, alerts, and movements history
 * Based on Fase 3 - Inventario
 */

'use client';

import { useEffect, useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StockKPICards } from '@/components/inventario/stock-kpi-cards';
import { StockAlertsList } from '@/components/inventario/stock-alerts-list';
import { MovimientoFormDialog } from '@/components/inventario/movimiento-form-dialog';
import { getMovimientoColumns } from '@/components/inventario/movimiento-columns';
import { useInventarioStore } from '@/stores/inventario-store';
import type { MovimientoInventario } from '@/types';
import { formatDate } from '@/lib/formatters';
import { Plus, History } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { TIPOS_MOVIMIENTO } from '@/lib/constants';
import { ArrowUp, ArrowDown, RefreshCw, Package } from 'lucide-react';
import Link from 'next/link';

export default function StockPage() {
  const initialize = useInventarioStore((state) => state.initialize);
  const initialized = useInventarioStore((state) => state.initialized);
  
  // Select raw state (no inline functions!)
  const allRepuestos = useInventarioStore((state) => state.repuestos);
  const movimientos = useInventarioStore((state) => state.movimientos);
  
  // Select memoized computed values directly from state
  const lowStockParts = useInventarioStore((state) => state.lowStockParts);
  const outOfStockParts = useInventarioStore((state) => state.outOfStockParts);
  const totalStockValue = useInventarioStore((state) => state.totalStockValue);
  
  // Getters for dynamic lookups (return functions)
  const getRepuestoById = useInventarioStore((state) => state.getRepuestoById);
  
  // Memoize filtered arrays outside the selector
  const repuestos = useMemo(() => allRepuestos.filter(r => r.activo), [allRepuestos]);
  
  const [stockDialogOpen, setStockDialogOpen] = useState(false);
  const [movimientoFilter, setMovimientoFilter] = useState<'all' | 'entrada' | 'salida' | 'ajuste'>('all');
  
  useEffect(() => {
    if (!initialized) initialize();
  }, [initialize, initialized]);

  // Calculate total stock units
  const totalStock = repuestos.reduce((sum, r) => sum + r.stockActual, 0);

  // Filter movements
  const filteredMovimientos = movimientos
    .filter(m => movimientoFilter === 'all' || m.tipo === movimientoFilter)
    .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())
    .slice(0, 20); // Show last 20 movements

  // Helper functions for columns
  const getRepuestoNombre = (id: string) => {
    const r = getRepuestoById(id);
    return r?.nombre || 'No encontrado';
  };
  
  const getRepuestoCodigo = (id: string) => {
    const r = getRepuestoById(id);
    return r?.codigo || '---';
  };

  const handleStockSubmit = () => {
    setStockDialogOpen(false);
    // Refresh will happen automatically via store subscription
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Package className="h-6 w-6 text-red-400" />
          <div>
            <h1 className="text-2xl font-bold text-foreground">Control de Stock</h1>
            <p className="text-muted-foreground">KPIs y movimientos de inventario</p>
          </div>
        </div>
        <Button onClick={() => setStockDialogOpen(true)} className="bg-red-500 hover:bg-purple-600">
          <Plus className="h-4 w-4 mr-2" />
          Registrar Movimiento
        </Button>
      </div>

      {/* KPI Cards */}
      <StockKPICards
        totalParts={repuestos.length}
lowStockCount={lowStockParts.length}
          outOfStockCount={outOfStockParts.length}
        totalValue={totalStockValue}
        totalStock={totalStock}
      />

      {/* Alerts and Movements Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Stock Alerts */}
        <StockAlertsList
          lowStockParts={lowStockParts}
          outOfStockParts={outOfStockParts}
        />

        {/* Recent Movements */}
        <Card className="bg-card border-white/[0.06]">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-foreground flex items-center gap-2">
                <History className="h-5 w-5 text-blue-400" />
                Movimientos Recientes
              </CardTitle>
              
              {/* Movement Type Filter */}
              <div className="flex gap-2">
                <Button
                  variant={movimientoFilter === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setMovimientoFilter('all')}
                  className={movimientoFilter === 'all' ? 'bg-red-500' : ''}
                >
                  Todos
                </Button>
                <Button
                  variant={movimientoFilter === 'entrada' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setMovimientoFilter('entrada')}
                  className={movimientoFilter === 'entrada' ? 'bg-green-500' : ''}
                >
                  Entradas
                </Button>
                <Button
                  variant={movimientoFilter === 'salida' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setMovimientoFilter('salida')}
                  className={movimientoFilter === 'salida' ? 'bg-red-500' : ''}
                >
                  Salidas
                </Button>
                <Button
                  variant={movimientoFilter === 'ajuste' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setMovimientoFilter('ajuste')}
                  className={movimientoFilter === 'ajuste' ? 'bg-yellow-500' : ''}
                >
                  Ajustes
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {filteredMovimientos.length === 0 ? (
              <div className="text-center py-8">
                <History className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No hay movimientos registrados</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[400px] overflow-y-auto">
                {filteredMovimientos.map((mov) => {
                  const tipoConfig = TIPOS_MOVIMIENTO[mov.tipo];
                  const repuesto = getRepuestoById(mov.repuestoId);
                  
                  return (
                    <div 
                      key={mov.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-card border border-white/[0.06]"
                    >
                      <div className="flex items-center gap-3">
                        {mov.tipo === 'entrada' && <ArrowDown className={`h-5 w-5 ${tipoConfig.color}`} />}
                        {mov.tipo === 'salida' && <ArrowUp className={`h-5 w-5 ${tipoConfig.color}`} />}
                        {mov.tipo === 'ajuste' && <RefreshCw className={`h-5 w-5 ${tipoConfig.color}`} />}
                        <div>
                          <Link 
                            href={`/inventario/repuestos/${mov.repuestoId}`}
                            className="text-foreground font-medium hover:text-red-400"
                          >
                            {repuesto?.codigo || mov.repuestoId}
                          </Link>
                          <p className="text-muted-foreground text-sm">{mov.motivo}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <Badge className={`${tipoConfig.bgColor} ${tipoConfig.color}`}>
                          {tipoConfig.label}
                        </Badge>
                        <span className={`font-medium ${
                          mov.tipo === 'entrada' ? 'text-green-400' :
                          mov.tipo === 'salida' ? 'text-red-400' :
                          'text-yellow-400'
                        }`}>
                          {mov.tipo === 'salida' ? '-' : '+'}{mov.cantidad}
                        </span>
                        <div className="text-right">
                          <p className="text-muted-foreground text-xs">{formatDate(mov.fecha)}</p>
                          {mov.ordenId && (
                            <Link 
                              href={`/kanban?id=${mov.ordenId}`}
                              className="text-red-400 text-xs hover:text-red-300"
                            >
                              {mov.ordenId}
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Movimiento Form Dialog */}
      <MovimientoFormDialog
        open={stockDialogOpen}
        onClose={() => setStockDialogOpen(false)}
        onSubmit={handleStockSubmit}
      />
    </div>
  );
}
