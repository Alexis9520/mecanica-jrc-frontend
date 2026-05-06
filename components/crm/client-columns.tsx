/**
 * Client Columns Definitions
 * TanStack Table column definitions for clients
 * Based on Fase 2 - CRM y Clientes
 */

'use client';

import type { ColumnDef } from '@tanstack/react-table';
import type { Cliente } from '@/types';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Pencil, Trash } from 'lucide-react';
import Link from 'next/link';

interface ClientColumnsOptions {
  onEdit: (client: Cliente) => void;
  onDelete: (client: Cliente) => void;
  canDelete: (clientId: string) => boolean;
}

export function getClientColumns({ onEdit, onDelete, canDelete }: ClientColumnsOptions): ColumnDef<Cliente, unknown>[] {
  return [
    {
      accessorKey: 'nombre',
      header: 'Nombre',
      cell: ({ row }) => (
        <Link href={`/crm/clientes/${row.original.id}`} className="text-red-400 hover:text-red-300 font-medium">
          {row.original.nombre}
        </Link>
      ),
    },
    {
      accessorKey: 'documento',
      header: 'Documento',
      cell: ({ row }) => (
        <span className="text-neutral-300">
          {row.original.documentoTipo}: {row.original.documento}
        </span>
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
      accessorKey: 'tipo',
      header: 'Tipo',
      cell: ({ row }) => (
        <Badge variant={row.original.tipo === 'empresa' ? 'default' : 'secondary'}>
          {row.original.tipo === 'persona' ? 'Persona' : 'Empresa'}
        </Badge>
      ),
    },
    {
      accessorKey: 'ultimaVisita',
      header: 'Última Visita',
      cell: ({ row }) => {
        const visita = row.original.ultimaVisita;
        return visita ? (
          <span className="text-neutral-300">
            {new Date(visita).toLocaleDateString('es-PE')}
          </span>
        ) : (
          <span className="text-muted-foreground">-</span>
        );
      },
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