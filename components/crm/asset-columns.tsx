/**
 * Asset Columns Definitions
 * TanStack Table column definitions for assets
 * Based on Fase 2 - CRM y Clientes
 */

'use client';

import type { ColumnDef } from '@tanstack/react-table';
import type { Activo } from '@/types';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Pencil, Trash, Car, Wrench, Cog } from 'lucide-react';
import Link from 'next/link';

const TIPO_ICONS = {
  vehiculo: Car,
  maquinaria: Wrench,
  equipo: Cog,
  otro: Cog,
};

interface AssetColumnsOptions {
  getClientName: (clientId: string) => string;
  onEdit: (asset: Activo) => void;
  onDelete: (asset: Activo) => void;
  canDelete: (assetId: string) => boolean;
}

export function getAssetColumns({ getClientName, onEdit, onDelete, canDelete }: AssetColumnsOptions): ColumnDef<Activo, unknown>[] {
  return [
    {
      accessorKey: 'nombre',
      header: 'Nombre',
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Link href={`/crm/activos/${row.original.id}`} className="text-red-400 hover:text-red-300 font-medium">
            {row.original.nombre}
          </Link>
        </div>
      ),
    },
    {
      accessorKey: 'tipo',
      header: 'Tipo',
      cell: ({ row }) => {
        const Icon = TIPO_ICONS[row.original.tipo];
        return (
          <div className="flex items-center gap-2">
            {Icon && <Icon className="h-4 w-4 text-red-400" />}
            <Badge variant="secondary">{row.original.tipo}</Badge>
          </div>
        );
      },
    },
    {
      accessorKey: 'clienteId',
      header: 'Cliente',
      cell: ({ row }) => (
        <span className="text-neutral-300">
          {getClientName(row.original.clienteId)}
        </span>
      ),
    },
    {
      accessorKey: 'placa',
      header: 'Placa/Serie',
      cell: ({ row }) => (
        <span className="text-neutral-300">
          {row.original.placa || row.original.numeroSerie || '-'}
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
            <DropdownMenuItem onClick={() => onEdit(row.original)}>
              <Pencil className="h-4 w-4 mr-2" />
              Editar
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onDelete(row.original)}
              disabled={!canDelete(row.original.id)}
              className={!canDelete(row.original.id) ? 'text-muted-foreground' : 'text-red-400'}
            >
              <Trash className="h-4 w-4 mr-2" />
              Eliminar
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];
}