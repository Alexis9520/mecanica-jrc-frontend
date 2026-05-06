/**
 * Inventario Landing Page
 * Navigation cards for inventory modules
 * Based on Fase 3 - Inventario
 */

'use client';

import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useInventarioStore } from '@/stores/inventario-store';
import { Package, Boxes, Truck, AlertTriangle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { formatCurrency } from '@/lib/formatters';

export default function InventarioPage() {
  const router = useRouter();
  const initialize = useInventarioStore((state) => state.initialize);
  const initialized = useInventarioStore((state) => state.initialized);
  
  // Select raw arrays from store (no inline functions!)
  const allRepuestos = useInventarioStore((state) => state.repuestos);
  const allProveedores = useInventarioStore((state) => state.proveedores);
  
  // Select memoized computed values directly from state
  const lowStockParts = useInventarioStore((state) => state.lowStockParts);
  const totalStockValue = useInventarioStore((state) => state.totalStockValue);
  
  // Memoize filtered arrays outside the selector
  const repuestos = useMemo(() => allRepuestos.filter(r => r.activo), [allRepuestos]);
  const proveedores = useMemo(() => allProveedores.filter(p => p.activo), [allProveedores]);

  useEffect(() => {
    if (!initialized) initialize();
  }, [initialize, initialized]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-red-500/10">
          <Package className="h-5 w-5 text-red-400" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Inventario</h1>
          <p className="text-sm text-muted-foreground">Gestión de repuestos y stock</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 stagger-children">
        <Card className="border-white/[0.06]">
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/10">
                <Boxes className="h-4 w-4 text-blue-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Repuestos</p>
                <p className="text-xl font-bold font-mono">{repuestos.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-white/[0.06]">
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-500/10">
                <Truck className="h-4 w-4 text-emerald-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Proveedores</p>
                <p className="text-xl font-bold font-mono">{proveedores.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-white/[0.06]">
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-500/10">
                <AlertTriangle className="h-4 w-4 text-amber-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Stock Bajo</p>
                <p className="text-xl font-bold font-mono text-amber-400">{lowStockParts.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-white/[0.06]">
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-red-500/10">
                <Package className="h-4 w-4 text-red-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Valor Total</p>
                <p className="text-xl font-bold font-mono">{formatCurrency(totalStockValue)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/inventario/repuestos" className="group">
          <Card className="border-white/[0.06] hover:border-red-500/30 transition-all duration-300 cursor-pointer hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20 h-full">
            <CardHeader>
              <div className="p-2.5 rounded-xl bg-blue-500/10 w-fit mb-2">
                <Boxes className="h-6 w-6 text-blue-400" />
              </div>
              <CardTitle>Catálogo de Repuestos</CardTitle>
              <CardDescription>
                Gestionar repuestos, precios y stock
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {repuestos.length} repuestos registrados
                </p>
                <ArrowRight className="h-4 w-4 text-neutral-600 group-hover:text-red-400 group-hover:translate-x-1 transition-all" />
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/inventario/stock" className="group">
          <Card className="border-white/[0.06] hover:border-red-500/30 transition-all duration-300 cursor-pointer hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20 h-full">
            <CardHeader>
              <div className="p-2.5 rounded-xl bg-emerald-500/10 w-fit mb-2">
                <Package className="h-6 w-6 text-emerald-400" />
              </div>
              <CardTitle>Control de Stock</CardTitle>
              <CardDescription>
                KPIs, alertas y movimientos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {lowStockParts.length} alertas de stock bajo
                </p>
                <ArrowRight className="h-4 w-4 text-neutral-600 group-hover:text-red-400 group-hover:translate-x-1 transition-all" />
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/inventario/proveedores" className="group">
          <Card className="border-white/[0.06] hover:border-red-500/30 transition-all duration-300 cursor-pointer hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20 h-full">
            <CardHeader>
              <div className="p-2.5 rounded-xl bg-amber-500/10 w-fit mb-2">
                <Truck className="h-6 w-6 text-amber-400" />
              </div>
              <CardTitle>Proveedores</CardTitle>
              <CardDescription>
                Gestionar proveedores y vinculaciones
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {proveedores.length} proveedores activos
                </p>
                <ArrowRight className="h-4 w-4 text-neutral-600 group-hover:text-red-400 group-hover:translate-x-1 transition-all" />
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}