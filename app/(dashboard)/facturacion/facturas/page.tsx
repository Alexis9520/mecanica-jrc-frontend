'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useFacturacionStore } from '@/stores/facturacion-store';
import { mockClients } from '@/data';
import type { EstadoFactura } from '@/types';
import { formatCurrency, getInvoiceStatusLabel } from '@/lib/facturacion-helpers';
import { InvoiceStatusBadge } from '@/components/facturacion';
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
  Receipt,
  Search,
  Filter,
  Eye,
  CreditCard,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { ESTADOS_FACTURA_LIST } from '@/lib/constants';

export default function FacturasPage() {
  const router = useRouter();
  const { facturas, initialize, initialized, getAccountsReceivable } = useFacturacionStore();

  const [filterEstado, setFilterEstado] = useState<EstadoFactura | 'all'>('all');
  const [search, setSearch] = useState('');

  // Initialize store
  useEffect(() => {
    if (!initialized) {
      initialize();
    }
  }, [initialized, initialize]);

  // Apply filters
  const filteredFacturas = facturas.filter((factura) => {
    // Estado filter
    if (filterEstado !== 'all' && factura.estado !== filterEstado) {
      return false;
    }

    // Search filter (by numero or cliente)
    if (search) {
      const searchLower = search.toLowerCase();
      const client = mockClients.find((c) => c.id === factura.clienteId);
      const matchesNumero = factura.numero.toLowerCase().includes(searchLower);
      const matchesCliente = client?.nombre.toLowerCase().includes(searchLower);
      if (!matchesNumero && !matchesCliente) return false;
    }

    return true;
  });

  // Sort by fechaEmision descending
  const sortedFacturas = [...filteredFacturas].sort(
    (a, b) => new Date(b.fechaEmision).getTime() - new Date(a.fechaEmision).getTime()
  );

  // Get client name
  const getClientName = (clienteId: string) => {
    const client = mockClients.find((c) => c.id === clienteId);
    return client?.nombre || clienteId;
  };

  // Navigate to detail
  const handleViewDetail = (facturaId: string) => {
    router.push(`/facturacion/facturas/${facturaId}`);
  };

  // Accounts Receivable summary
  const arSummary = getAccountsReceivable();

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Receipt className="h-5 w-5" />
        <h2 className="text-xl font-semibold">Facturas</h2>
      </div>

      {/* Accounts Receivable Summary */}
      <div className="grid grid-cols-4 gap-4">
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Total Pendiente</p>
          <p className="font-medium text-xl text-red-600">
            {formatCurrency(arSummary.totalPendiente)}
          </p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Facturas Pendientes</p>
          <p className="font-medium text-xl">{arSummary.facturasPendientes}</p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Facturas Vencidas</p>
          <p className="font-medium text-xl text-orange-600">{arSummary.facturasVencidas}</p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Monto Vencido</p>
          <p className="font-medium text-xl text-red-700">
            {formatCurrency(arSummary.montoVencido)}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por número o cliente..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select
          value={filterEstado}
          onValueChange={(value) =>
            setFilterEstado(value as EstadoFactura | 'all')
          }
        >
          <SelectTrigger className="w-[180px]">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            {ESTADOS_FACTURA_LIST.map((estado) => (
              <SelectItem key={estado} value={estado}>
                {getInvoiceStatusLabel(estado)}
              </SelectItem>
            ))}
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
              <TableHead className="text-right">Total</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Pagado</TableHead>
              <TableHead className="text-right">Pendiente</TableHead>
              <TableHead>Fecha Emisión</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedFacturas.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center text-muted-foreground">
                  No hay facturas con los filtros seleccionados
                </TableCell>
              </TableRow>
            ) : (
              sortedFacturas.map((factura) => (
                <TableRow key={factura.id}>
                  <TableCell className="font-medium">{factura.numero}</TableCell>
                  <TableCell>{getClientName(factura.clienteId)}</TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(factura.total)}
                  </TableCell>
                  <TableCell>
                    <InvoiceStatusBadge estado={factura.estado} />
                  </TableCell>
                  <TableCell className="text-right text-green-600">
                    {formatCurrency(factura.montoPagado)}
                  </TableCell>
                  <TableCell className="text-right text-red-600">
                    {formatCurrency(factura.montoPendiente)}
                  </TableCell>
                  <TableCell>
                    {format(new Date(factura.fechaEmision), 'dd MMM yyyy', {
                      locale: es,
                    })}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        onClick={() => handleViewDetail(factura.id)}
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </Button>
                      {factura.estado !== 'pagado' && factura.estado !== 'anulado' && (
                        <Button
                          variant="ghost"
                          size="icon-xs"
                          onClick={() => handleViewDetail(factura.id)}
                          className="text-green-600 hover:text-green-700"
                        >
                          <CreditCard className="h-3.5 w-3.5" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Stats by Estado */}
      <div className="grid grid-cols-5 gap-4 text-sm">
        {ESTADOS_FACTURA_LIST.map((estado) => (
          <div key={estado} className="rounded-lg border p-3">
            <p className="text-muted-foreground">{getInvoiceStatusLabel(estado)}</p>
            <p className="font-medium text-lg">
              {facturas.filter((f) => f.estado === estado).length}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}