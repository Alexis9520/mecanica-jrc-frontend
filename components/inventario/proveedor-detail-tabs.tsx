/**
 * Proveedor Detail Tabs
 * Tabbed interface for supplier information and linked parts
 * Based on Fase 3 - Inventario
 */

'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { Proveedor, Repuesto } from '@/types';
import { formatDate, formatCurrency, formatPhone } from '@/lib/formatters';
import { CATEGORIAS_REPUESTO } from '@/lib/constants';
import Link from 'next/link';
import { 
  Building2, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Package,
  Calendar
} from 'lucide-react';

interface ProveedorDetailTabsProps {
  proveedor: Proveedor;
  linkedParts: Repuesto[];
}

export function ProveedorDetailTabs({ proveedor, linkedParts }: ProveedorDetailTabsProps) {
  return (
    <Tabs defaultValue="info" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="info">Información</TabsTrigger>
        <TabsTrigger value="parts">Repuestos ({linkedParts.length})</TabsTrigger>
      </TabsList>

      {/* Info Tab */}
      <TabsContent value="info" className="space-y-4">
        <Card className="p-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Left column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-red-400" />
                <div>
                  <p className="text-xs text-muted-foreground">Nombre</p>
                  <p className="text-white font-bold">{proveedor.nombre}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-red-400" />
                <div>
                  <p className="text-xs text-muted-foreground">Contacto</p>
                  <p className="text-white">{proveedor.contacto}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-red-400" />
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-white">{proveedor.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-red-400" />
                <div>
                  <p className="text-xs text-muted-foreground">Teléfono</p>
                  <p className="text-white">{formatPhone(proveedor.telefono)}</p>
                </div>
              </div>
            </div>

            {/* Right column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-red-400" />
                <div>
                  <p className="text-xs text-muted-foreground">Dirección</p>
                  <p className="text-white">{proveedor.direccion}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-red-400" />
                <div>
                  <p className="text-xs text-muted-foreground">Productos Suministrados</p>
                  <p className="text-white">{proveedor.productos.length} repuestos</p>
                </div>
              </div>

              <Badge variant={proveedor.activo ? 'default' : 'secondary'}>
                {proveedor.activo ? 'Activo' : 'Inactivo'}
              </Badge>
            </div>
          </div>
        </Card>
      </TabsContent>

      {/* Parts Tab */}
      <TabsContent value="parts" className="space-y-4">
        {linkedParts.length === 0 ? (
          <Card className="p-8 text-center">
            <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No hay repuestos vinculados</p>
          </Card>
        ) : (
          <Card className="p-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Codigo</TableHead>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Categoria</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Precio</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {linkedParts.map((part) => {
                  const categoriaConfig = CATEGORIAS_REPUESTO[part.categoria];
                  const isLowStock = part.stockActual < part.stockMinimo;
                  const isOutOfStock = part.stockActual === 0;
                  
                  return (
                    <TableRow key={part.id}>
                      <TableCell>
                        <Link 
                          href={`/inventario/repuestos/${part.id}`}
                          className="text-red-400 hover:text-red-300 font-medium"
                        >
                          {part.codigo}
                        </Link>
                      </TableCell>
                      <TableCell className="text-neutral-300">{part.nombre}</TableCell>
                      <TableCell>
                        <Badge className={categoriaConfig?.color || ''}>
                          {categoriaConfig?.label || part.categoria}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={
                          isOutOfStock ? 'bg-red-500/20 text-red-400' :
                          isLowStock ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-green-500/20 text-green-400'
                        }>
                          {part.stockActual}
                          {isLowStock && !isOutOfStock && (
                            <span className="ml-1 text-xs">(Min: {part.stockMinimo})</span>
                          )}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-neutral-300">
                        {formatCurrency(part.precioVenta)}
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