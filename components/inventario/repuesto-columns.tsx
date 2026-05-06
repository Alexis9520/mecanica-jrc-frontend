/**
 * Repuesto Columns Definitions
 * TanStack Table column definitions for parts
 * Based on Fase 3 - Inventario
 */

'use client';

import type { ColumnDef } from '@tanstack/react-table';
import type { Repuesto } from '@/types';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Pencil, Trash2, Eye, PackageMinus } from 'lucide-react';
import Link from 'next/link';
import { formatCurrency } from '@/lib/formatters';
import { CATEGORIAS_REPUESTO } from '@/lib/constants';

interface RepuestoColumnsOptions {
  onEdit: (repuesto: Repuesto) => void;
  onDelete: (repuesto: Repuesto) => void;
  onAdjustStock: (repuesto: Repuesto) => void;
  canDelete: (repuestoId: string) => boolean;
}

export function getRepuestoColumns({ 
  onEdit, 
  onDelete, 
  onAdjustStock, 
  canDelete 
}: RepuestoColumnsOptions): ColumnDef<Repuesto, unknown>[] {
  return [
    {
      accessorKey: 'codigo',
      header: 'Codigo',
      cell: ({ row }) => (
        <Link 
          href={`/inventario/repuestos/${row.original.id}`} 
          className="text-red-400 hover:text-red-300 font-medium"
        >
          {row.original.codigo}
        </Link>
      ),
    },
    {
      accessorKey: 'nombre',
      header: 'Nombre',
      cell: ({ row }) => (
        <span className="text-slate-200">{row.original.nombre}</span>
      ),
    },
    {
      accessorKey: 'categoria',
      header: 'Categoria',
      cell: ({ row }) => {
        const categoria = row.original.categoria;
        const config = CATEGORIAS_REPUESTO[categoria];
        return (
          <Badge variant="secondary" className={`${config?.color || ''}`}>
            {config?.label || categoria}
          </Badge>
        );
      },
    },
    {
      accessorKey: 'stockActual',
      header: 'Stock',
      cell: ({ row }) => {
        const stockActual = row.original.stockActual;
        const stockMinimo = row.original.stockMinimo;
        
        let badgeClass = 'bg-green-500/20 text-green-400';
        let status = 'Normal';
        
        if (stockActual === 0) {
          badgeClass = 'bg-red-500/20 text-red-400';
          status = 'Sin stock';
        } else if (stockActual < stockMinimo) {
          badgeClass = 'bg-yellow-500/20 text-yellow-400';
          status = 'Stock bajo';
        }
        
        return (
          <div className="flex flex-col gap-1">
            <Badge className={badgeClass}>
              {stockActual} unidades
            </Badge>
            {stockActual < stockMinimo && (
              <span className="text-xs text-muted-foreground">
                Min: {stockMinimo}
              </span>
            )}
          </div>
        );
      },
    },
    {
      accessorKey: 'precioVenta',
      header: 'Precio',
      cell: ({ row }) => (
        <span className="text-neutral-300 font-medium">
          {formatCurrency(row.original.precioVenta)}
        </span>
      ),
    },
    {
      accessorKey: 'activo',
      header: 'Estado',
      cell: ({ row }) => (
        <Badge variant={row.original.activo ? 'default' : 'secondary'}>
          {row.original.activo ? 'Activo' : 'Inactivo'}
        </Badge>
      ),
    },
    {
      id: 'actions',
      header: '',
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger className="rounded-md p-2 hover:bg-accent focus:bg-accent focus:outline-none">
            <MoreHorizontal className="h-4 w-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Link href={`/inventario/repuestos/${row.original.id}`} className="flex items-center">
                <Eye className="h-4 w-4 mr-2" />
                Ver Detalle
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onEdit(row.original)}>
              <Pencil className="h-4 w-4 mr-2" />
              Editar
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onAdjustStock(row.original)}>
              <PackageMinus className="h-4 w-4 mr-2" />
              Ajustar Stock
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onDelete(row.original)}
              disabled={!canDelete(row.original.id)}
              className={!canDelete(row.original.id) ? 'text-muted-foreground' : 'text-red-400'}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Eliminar
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];
}