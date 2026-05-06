/**
 * Historial Page
 * Global service history with filtering by client, asset, status, and date range
 * Based on Fase 2 - CRM y Clientes
 */

'use client';

import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CRMDataTable } from '@/components/crm/crm-data-table';
import { getHistoryColumns } from '@/components/crm/history-columns';
import { useCRMStore, useClients, useAssets } from '@/stores/crm-store';
import { useKanbanStore, useOrders } from '@/stores/kanban-store';
import { Input } from '@/components/ui/input';
import type { OrdenServicio } from '@/types';
import { History, X } from 'lucide-react';

export default function HistorialPage() {
  const initializeCRM = useCRMStore((state) => state.initialize);
  const initializeKanban = useKanbanStore((state) => state.initialize);
  const crmInitialized = useCRMStore((state) => state.initialized);
  const kanbanInitialized = useKanbanStore((state) => state.initialized);
  const orders = useOrders();
  const clients = useClients();
  const assets = useAssets();

  // Filters
  const [clientFilter, setClientFilter] = useState('');
  const [assetFilter, setAssetFilter] = useState('');
  const [estadoFilter, setEstadoFilter] = useState('');
  const [fechaDesde, setFechaDesde] = useState('');
  const [fechaHasta, setFechaHasta] = useState('');

  useEffect(() => {
    if (!crmInitialized) initializeCRM();
    if (!kanbanInitialized) initializeKanban();
  }, [initializeCRM, initializeKanban, crmInitialized, kanbanInitialized]);

  // Get names for display
  const getClientName = (clientId: string) => {
    const client = clients.find((c) => c.id === clientId);
    return client?.nombre || 'Desconocido';
  };

  const getAssetName = (assetId: string) => {
    const asset = assets.find((a) => a.id === assetId);
    return asset?.nombre || 'Desconocido';
  };

  // Filter orders
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      if (clientFilter && order.clienteId !== clientFilter) return false;
      if (assetFilter && order.activoId !== assetFilter) return false;
      if (estadoFilter && order.estado !== estadoFilter) return false;

      if (fechaDesde) {
        const desde = new Date(fechaDesde);
        if (new Date(order.fechaRecepcion) < desde) return false;
      }

      if (fechaHasta) {
        const hasta = new Date(fechaHasta);
        if (new Date(order.fechaRecepcion) > hasta) return false;
      }

      return true;
    });
  }, [orders, clientFilter, assetFilter, estadoFilter, fechaDesde, fechaHasta]);

  const hasFilters = clientFilter || assetFilter || estadoFilter || fechaDesde || fechaHasta;

  const clearFilters = () => {
    setClientFilter('');
    setAssetFilter('');
    setEstadoFilter('');
    setFechaDesde('');
    setFechaHasta('');
  };

  const columns = getHistoryColumns({
    getClientName,
    getAssetName,
  });

  // Sort orders by fechaRecepcion (most recent first)
  const sortedOrders = useMemo(
    () =>
      [...filteredOrders].sort(
        (a, b) => new Date(b.fechaRecepcion).getTime() - new Date(a.fechaRecepcion).getTime()
      ),
    [filteredOrders]
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <History className="h-6 w-6 text-red-400" />
        <div>
          <h1 className="text-2xl font-bold text-foreground">Historial de Servicios</h1>
          <p className="text-muted-foreground">{sortedOrders.length} órdenes encontradas</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <Select value={clientFilter} onValueChange={(value) => setClientFilter(value ?? '')}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Cliente" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">Todos</SelectItem>
            {clients.map((client) => (
              <SelectItem key={client.id} value={client.id}>
                {client.nombre}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={assetFilter} onValueChange={(value) => setAssetFilter(value ?? '')}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Activo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">Todos</SelectItem>
            {assets.map((asset) => (
              <SelectItem key={asset.id} value={asset.id}>
                {asset.nombre}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={estadoFilter} onValueChange={(value) => setEstadoFilter(value ?? '')}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">Todos</SelectItem>
            <SelectItem value="entregado">Entregado</SelectItem>
            <SelectItem value="en_ejecucion">En ejecución</SelectItem>
            <SelectItem value="pendiente">Pendiente</SelectItem>
            <SelectItem value="diagnostico">Diagnóstico</SelectItem>
            <SelectItem value="listo_entrega">Listo entrega</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex gap-2">
          <Input
            type="date"
            value={fechaDesde}
            onChange={(e) => setFechaDesde(e.target.value)}
            className="w-[150px]"
            placeholder="Desde"
          />
          <Input
            type="date"
            value={fechaHasta}
            onChange={(e) => setFechaHasta(e.target.value)}
            className="w-[150px]"
            placeholder="Hasta"
          />
        </div>

        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            <X className="h-4 w-4 mr-1" />
            Limpiar
          </Button>
        )}
      </div>

      {/* Table */}
      <CRMDataTable data={sortedOrders} columns={columns} searchPlaceholder="Buscar orden..." />
    </div>
  );
}
