/**
 * Proveedor Columns Definitions
 * TanStack Table column definitions for suppliers
 * Based on Fase 3 - Inventario
 */

'use client';

import type { ColumnDef } from '@tanstack/react-table';
import type { Proveedor } from '@/types';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Pencil, Trash2, Eye, Plus } from 'lucide-react';
import Link from 'next/link';

interface ProveedorColumnsOptions {
  onEdit: (proveedor: Proveedor) => void;
  onDelete: (proveedor: Proveedor) => void;
  canDelete: (proveedorId: string) => boolean;
}

export function getProveedorColumns({ 
  onEdit, 
  onDelete, 
  canDelete 
}: ProveedorColumnsOptions): ColumnDef<Proveedor, unknown>[] {
  return [
    {
      accessorKey: 'nombre',
      header: 'Nombre',
      cell: ({ row }) => (
        <Link 
          href={`/inventario/proveedores/${row.original.id}`} 
          className="text-red-400 hover:text-red-300 font-medium"
        >
          {row.original.nombre}
        </Link>
      ),
    },
    {
      accessorKey: 'contacto',
      header: 'Contacto',
      cell: ({ row }) => (
        <span className="text-neutral-300">{row.original.contacto}</span>
      ),
    },
    {
      accessorKey: 'telefono',
      header: 'Teléfono',
      cell: ({ row }) => (
        <span className="text-neutral-300">{row.original.telefono}</span>
      ),
    },
    {
      accessorKey: 'email',
      header: 'Email',
      cell: ({ row }) => (
        <span className="text-neutral-300">{row.original.email}</span>
      ),
    },
    {
      id: 'productosCount',
      header: 'Productos',
      cell: ({ row }) => (
        <Badge variant="secondary">
          {row.original.productos.length} repuestos
        </Badge>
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
              <Link href={`/inventario/proveedores/${row.original.id}`} className="flex items-center">
                <Eye className="h-4 w-4 mr-2" />
                Ver Detalle
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onEdit(row.original)}>
              <Pencil className="h-4 w-4 mr-2" />
              Editar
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