/**
 * History Columns Definitions
 * TanStack Table column definitions for global order history
 * Based on Fase 2 - CRM y Clientes
 */

'use client';

import type { ColumnDef } from '@tanstack/react-table';
import type { OrdenServicio } from '@/types';
import { StatusBadge } from '@/components/kanban/status-badge';
import { PriorityBadge } from '@/components/kanban/priority-badge';

interface HistoryColumnsOptions {
  getClientName: (clientId: string) => string;
  getAssetName: (assetId: string) => string;
}

export function getHistoryColumns({ getClientName, getAssetName }: HistoryColumnsOptions): ColumnDef<OrdenServicio, unknown>[] {
  return [
    {
      accessorKey: 'numero',
      header: 'Orden',
      cell: ({ row }) => (
        <span className="text-red-400 font-medium">{row.original.numero}</span>
      ),
    },
    {
      accessorKey: 'clienteId',
      header: 'Cliente',
      cell: ({ row }) => (
        <span className="text-neutral-300">{getClientName(row.original.clienteId)}</span>
      ),
    },
    {
      accessorKey: 'activoId',
      header: 'Activo',
      cell: ({ row }) => (
        <span className="text-neutral-300">{getAssetName(row.original.activoId)}</span>
      ),
    },
    {
      accessorKey: 'motivoIngreso',
      header: 'Motivo',
      cell: ({ row }) => (
        <span className="text-neutral-300 truncate max-w-[200px] block">
          {row.original.motivoIngreso}
        </span>
      ),
    },
    {
      accessorKey: 'estado',
      header: 'Estado',
      cell: ({ row }) => <StatusBadge estado={row.original.estado} />,
    },
    {
      accessorKey: 'prioridad',
      header: 'Prioridad',
      cell: ({ row }) => <PriorityBadge priority={row.original.prioridad} />,
    },
    {
      accessorKey: 'fechaRecepcion',
      header: 'Recibido',
      cell: ({ row }) => (
        <span className="text-neutral-300">
          {new Date(row.original.fechaRecepcion).toLocaleDateString('es-PE')}
        </span>
      ),
    },
    {
      accessorKey: 'fechaEntrega',
      header: 'Entregado',
      cell: ({ row }) => {
        const entrega = row.original.fechaEntrega;
        return entrega ? (
          <span className="text-neutral-300">
            {new Date(entrega).toLocaleDateString('es-PE')}
          </span>
        ) : (
          <span className="text-muted-foreground">-</span>
        );
      },
    },
  ];
}