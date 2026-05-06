'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useKanbanStore } from '@/stores/kanban-store';
import { mockClients, mockAssets } from '@/data';
import type { OrdenServicio, EstadoAprobacion } from '@/types';
import { formatCurrency } from '@/lib/facturacion-helpers';
import { QuoteDetailDialog } from '@/components/facturacion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  FileText,
  Search,
  Filter,
  Eye,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import { toast } from 'sonner';

export default function CotizacionesPage() {
  const { orders, initialize, updateOrder, initialized } = useKanbanStore();

  const [filterEstado, setFilterEstado] = useState<EstadoAprobacion | 'all'>('all');
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<OrdenServicio | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  // Initialize store
  useEffect(() => {
    if (!initialized) {
      initialize();
    }
  }, [initialized, initialize]);

  // Filter orders with cotizacion
  const ordersWithCotizacion = orders.filter(
    (order) => order.cotizacion && order.estadoAprobacion
  );

  // Apply filters
  const filteredOrders = ordersWithCotizacion.filter((order) => {
    // Estado filter
    if (filterEstado !== 'all' && order.estadoAprobacion !== filterEstado) {
      return false;
    }

    // Search filter
    if (search) {
      const searchLower = search.toLowerCase();
      const matchesNumero = order.numero.toLowerCase().includes(searchLower);
      if (!matchesNumero) return false;
    }

    return true;
  });

  // Get client name
  const getClientName = (clienteId: string) => {
    const client = mockClients.find((c) => c.id === clienteId);
    return client?.nombre || clienteId;
  };

  // Get asset name
  const getAssetName = (activoId: string) => {
    const asset = mockAssets.find((a) => a.id === activoId);
    return asset?.nombre || activoId;
  };

  // Handle approve
  const handleApprove = (ordenId: string) => {
    updateOrder(ordenId, {
      estadoAprobacion: 'aprobado',
      fechaAprobacion: new Date(),
    });
    toast.success('Cotización aprobada correctamente');
  };

  // Handle reject
  const handleReject = (ordenId: string) => {
    updateOrder(ordenId, {
      estadoAprobacion: 'rechazado',
    });
    toast.error('Cotización rechazada');
  };

  // Open detail dialog
  const handleViewDetail = (order: OrdenServicio) => {
    setSelectedOrder(order);
    setDialogOpen(true);
  };

  // Estado badge
  const getEstadoBadge = (estado: EstadoAprobacion) => {
    switch (estado) {
      case 'pendiente':
        return (
          <Badge variant="outline" className="bg-yellow-100 text-yellow-700 border-yellow-300">
            Pendiente
          </Badge>
        );
      case 'aprobado':
        return (
          <Badge variant="outline" className="bg-green-100 text-green-700 border-green-300">
            Aprobado
          </Badge>
        );
      case 'rechazado':
        return (
          <Badge variant="outline" className="bg-red-100 text-red-700 border-red-300">
            Rechazado
          </Badge>
        );
      default:
        return <Badge variant="outline">{estado}</Badge>;
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2">
        <FileText className="h-5 w-5" />
        <h2 className="text-xl font-semibold">Cotizaciones</h2>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por número..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select
          value={filterEstado}
          onValueChange={(value) =>
            setFilterEstado(value as EstadoAprobacion | 'all')
          }
        >
          <SelectTrigger className="w-[180px]">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="pendiente">Pendiente</SelectItem>
            <SelectItem value="aprobado">Aprobado</SelectItem>
            <SelectItem value="rechazado">Rechazado</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Número</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Activo</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center text-muted-foreground">
                  No hay cotizaciones con los filtros seleccionados
                </TableCell>
              </TableRow>
            ) : (
              filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.numero}</TableCell>
                  <TableCell>{getClientName(order.clienteId)}</TableCell>
                  <TableCell>{getAssetName(order.activoId)}</TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(order.cotizacion?.total || 0)}
                  </TableCell>
                  <TableCell>{getEstadoBadge(order.estadoAprobacion!)}</TableCell>
                  <TableCell>
                    {format(new Date(order.fechaCreacion), 'dd MMM yyyy', {
                      locale: es,
                    })}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        onClick={() => handleViewDetail(order)}
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </Button>
                      {order.estadoAprobacion === 'pendiente' && (
                        <>
                          <Button
                            variant="ghost"
                            size="icon-xs"
                            onClick={() => handleApprove(order.id)}
                            className="text-green-600 hover:text-green-700"
                          >
                            <CheckCircle className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon-xs"
                            onClick={() => handleReject(order.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                          </Button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 text-sm">
        <div className="rounded-lg border p-3">
          <p className="text-muted-foreground">Pendientes</p>
          <p className="font-medium text-lg">
            {ordersWithCotizacion.filter((o) => o.estadoAprobacion === 'pendiente').length}
          </p>
        </div>
        <div className="rounded-lg border p-3">
          <p className="text-muted-foreground">Aprobadas</p>
          <p className="font-medium text-lg text-green-600">
            {ordersWithCotizacion.filter((o) => o.estadoAprobacion === 'aprobado').length}
          </p>
        </div>
        <div className="rounded-lg border p-3">
          <p className="text-muted-foreground">Rechazadas</p>
          <p className="font-medium text-lg text-red-600">
            {ordersWithCotizacion.filter((o) => o.estadoAprobacion === 'rechazado').length}
          </p>
        </div>
      </div>

      {/* Quote Detail Dialog */}
      {selectedOrder && (
        <QuoteDetailDialog
          orden={selectedOrder}
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          onApprove={handleApprove}
          onReject={handleReject}
        />
      )}
    </div>
  );
}