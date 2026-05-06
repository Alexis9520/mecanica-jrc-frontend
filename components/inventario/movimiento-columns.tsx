/**
 * Movimiento Columns Definitions
 * TanStack Table column definitions for stock movements
 * Based on Fase 3 - Inventario
 */

'use client';

import type { ColumnDef } from '@tanstack/react-table';
import type { MovimientoInventario } from '@/types';
import { Badge } from '@/components/ui/badge';
import { TIPOS_MOVIMIENTO } from '@/lib/constants';
import { formatDate, formatTime } from '@/lib/formatters';
import { ArrowUp, ArrowDown, RefreshCw, Package } from 'lucide-react';
import Link from 'next/link';

interface MovimientoColumnsOptions {
  getRepuestoNombre: (repuestoId: string) => string;
  getRepuestoCodigo: (repuestoId: string) => string;
}

export function getMovimientoColumns({ 
  getRepuestoNombre, 
  getRepuestoCodigo 
}: MovimientoColumnsOptions): ColumnDef<MovimientoInventario, unknown>[] {
  return [
    {
      accessorKey: 'fecha',
      header: 'Fecha',
      cell: ({ row }) => (
        <div className="flex flex-col">
          <span className="text-slate-200">{formatDate(row.original.fecha)}</span>
          <span className="text-xs text-muted-foreground">{formatTime(row.original.fecha)}</span>
        </div>
      ),
    },
    {
      accessorKey: 'tipo',
      header: 'Tipo',
      cell: ({ row }) => {
        const tipoConfig = TIPOS_MOVIMIENTO[row.original.tipo];
        return (
          <Badge className={`${tipoConfig.bgColor} ${tipoConfig.color}`}>
            {row.original.tipo === 'entrada' && <ArrowDown className="h-3 w-3 mr-1" />}
            {row.original.tipo === 'salida' && <ArrowUp className="h-3 w-3 mr-1" />}
            {row.original.tipo === 'ajuste' && <RefreshCw className="h-3 w-3 mr-1" />}
            {tipoConfig.label}
          </Badge>
        );
      },
    },
    {
      id: 'repuesto',
      header: 'Repuesto',
      cell: ({ row }) => {
        const codigo = getRepuestoCodigo(row.original.repuestoId);
        const nombre = getRepuestoNombre(row.original.repuestoId);
        return (
          <Link 
            href={`/inventario/repuestos/${row.original.repuestoId}`}
            className="flex items-center gap-2 text-red-400 hover:text-red-300"
          >
            <Package className="h-4 w-4" />
            <div>
              <span className="font-medium">{codigo}</span>
              <span className="text-muted-foreground text-sm ml-2">{nombre}</span>
            </div>
          </Link>
        );
      },
    },
    {
      accessorKey: 'cantidad',
      header: 'Cantidad',
      cell: ({ row }) => (
        <span className={`font-medium ${
          row.original.tipo === 'entrada' ? 'text-green-400' :
          row.original.tipo === 'salida' ? 'text-red-400' :
          'text-yellow-400'
        }`}>
          {row.original.tipo === 'salida' ? '-' : '+'}{row.original.cantidad}
        </span>
      ),
    },
    {
      accessorKey: 'motivo',
      header: 'Motivo',
      cell: ({ row }) => (
        <span className="text-neutral-300 truncate max-w-[200px]">
          {row.original.motivo}
        </span>
      ),
    },
    {
      accessorKey: 'ordenId',
      header: 'Orden',
      cell: ({ row }) => {
        if (row.original.ordenId) {
          return (
            <Link 
              href={`/kanban?id=${row.original.ordenId}`}
              className="text-red-400 hover:text-red-300"
            >
              {row.original.ordenId}
            </Link>
          );
        }
        return <span className="text-muted-foreground">-</span>;
      },
    },
  ];
}