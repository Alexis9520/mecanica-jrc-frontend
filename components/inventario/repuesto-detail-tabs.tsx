/**
 * Repuesto Detail Tabs
 * Tabbed interface for part information and stock history
 * Based on Fase 3 - Inventario
 */

'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { Repuesto, MovimientoInventario, Proveedor } from '@/types';
import { formatDate, formatDateLong, formatCurrency } from '@/lib/formatters';
import { CATEGORIAS_REPUESTO, TIPOS_MOVIMIENTO } from '@/lib/constants';
import Link from 'next/link';
import { 
  Package, 
  Tag, 
  DollarSign, 
  MapPin, 
  Calendar, 
  Clock, 
  Truck,
  History,
  ArrowUp,
  ArrowDown,
  RefreshCw
} from 'lucide-react';

interface RepuestoDetailTabsProps {
  repuesto: Repuesto;
  movimientos: MovimientoInventario[];
  proveedor?: Proveedor;
}

export function RepuestoDetailTabs({ repuesto, movimientos, proveedor }: RepuestoDetailTabsProps) {
  const categoriaConfig = CATEGORIAS_REPUESTO[repuesto.categoria];
  
  // Get stock status
  const getStockBadge = () => {
    if (repuesto.stockActual === 0) {
      return <Badge className="bg-red-500/20 text-red-400">Sin Stock</Badge>;
    }
    if (repuesto.stockActual < repuesto.stockMinimo) {
      return <Badge className="bg-yellow-500/20 text-yellow-400">Stock Bajo</Badge>;
    }
    return <Badge className="bg-green-500/20 text-green-400">Normal</Badge>;
  };

  return (
    <Tabs defaultValue="info" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="info">Información</TabsTrigger>
        <TabsTrigger value="history">Historial ({movimientos.length})</TabsTrigger>
      </TabsList>

      {/* Info Tab */}
      <TabsContent value="info" className="space-y-4">
        <Card className="p-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Left column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Tag className="h-4 w-4 text-red-400" />
                <div>
                  <p className="text-xs text-muted-foreground">Codigo</p>
                  <p className="text-white font-bold">{repuesto.codigo}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-red-400" />
                <div>
                  <p className="text-xs text-muted-foreground">Nombre</p>
                  <p className="text-white">{repuesto.nombre}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Badge className={categoriaConfig?.color || ''}>
                  {categoriaConfig?.label || repuesto.categoria}
                </Badge>
                {getStockBadge()}
              </div>

              {repuesto.marca && (
                <div>
                  <p className="text-xs text-muted-foreground">Marca</p>
                  <p className="text-white">{repuesto.marca}</p>
                </div>
              )}

              {repuesto.modelo && (
                <div>
                  <p className="text-xs text-muted-foreground">Modelo</p>
                  <p className="text-white">{repuesto.modelo}</p>
                </div>
              )}
            </div>

            {/* Right column */}
            <div className="space-y-4">
              <div className="bg-card rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-xs text-muted-foreground">Stock Actual</p>
                    <p className="text-2xl font-bold text-white">{repuesto.stockActual}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Stock Minimo</p>
                    <p className="text-lg text-neutral-300">{repuesto.stockMinimo}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-red-400" />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Precio Compra</p>
                    <p className="text-white font-medium">{formatCurrency(repuesto.precioCompra)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Precio Venta</p>
                    <p className="text-white font-medium">{formatCurrency(repuesto.precioVenta)}</p>
                  </div>
                </div>
              </div>

              {repuesto.ubicacion && (
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-red-400" />
                  <div>
                    <p className="text-xs text-muted-foreground">Ubicación</p>
                    <p className="text-white">{repuesto.ubicacion}</p>
                  </div>
                </div>
              )}

              {proveedor && (
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-red-400" />
                  <div>
                    <p className="text-xs text-muted-foreground">Proveedor</p>
                    <Link 
                      href={`/inventario/proveedores/${proveedor.id}`}
                      className="text-red-400 hover:text-red-300"
                    >
                      {proveedor.nombre}
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {repuesto.descripcion && (
            <div className="mt-4 pt-4 border-t border-white/[0.06]">
              <p className="text-xs text-muted-foreground mb-1">Descripción</p>
              <p className="text-white">{repuesto.descripcion}</p>
            </div>
          )}

          <div className="mt-4 pt-4 border-t border-white/[0.06] flex gap-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Creado</p>
                <p className="text-neutral-300">{formatDate(repuesto.fechaCreacion)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Actualizado</p>
                <p className="text-neutral-300">{formatDate(repuesto.fechaActualizacion)}</p>
              </div>
            </div>
          </div>
        </Card>
      </TabsContent>

      {/* History Tab */}
      <TabsContent value="history" className="space-y-4">
        {movimientos.length === 0 ? (
          <Card className="p-8 text-center">
            <History className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No hay movimientos registrados</p>
          </Card>
        ) : (
          <Card className="p-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Cantidad</TableHead>
                  <TableHead>Motivo</TableHead>
                  <TableHead>Orden</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {movimientos.map((mov) => {
                  const tipoConfig = TIPOS_MOVIMIENTO[mov.tipo];
                  return (
                    <TableRow key={mov.id}>
                      <TableCell className="text-neutral-300">
                        {formatDate(mov.fecha)}
                      </TableCell>
                      <TableCell>
                        <Badge className={`${tipoConfig.bgColor} ${tipoConfig.color}`}>
                          {mov.tipo === 'entrada' && <ArrowDown className="h-3 w-3 mr-1" />}
                          {mov.tipo === 'salida' && <ArrowUp className="h-3 w-3 mr-1" />}
                          {mov.tipo === 'ajuste' && <RefreshCw className="h-3 w-3 mr-1" />}
                          {tipoConfig.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-neutral-300">
                        {mov.tipo === 'salida' ? '-' : '+'}{mov.cantidad}
                      </TableCell>
                      <TableCell className="text-neutral-300">
                        {mov.motivo}
                      </TableCell>
                      <TableCell>
                        {mov.ordenId ? (
                          <Link 
                            href={`/kanban?id=${mov.ordenId}`}
                            className="text-red-400 hover:text-red-300"
                          >
                            {mov.ordenId}
                          </Link>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Card>
        )}
      </TabsContent>
    </Tabs>
  );
}