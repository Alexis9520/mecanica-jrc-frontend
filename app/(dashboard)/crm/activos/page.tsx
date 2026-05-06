/**
 * Activos Page
 * Asset list with CRUD operations and filters
 * Based on Fase 2 - CRM y Clientes
 */

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CRMDataTable } from '@/components/crm/crm-data-table';
import { getAssetColumns } from '@/components/crm/asset-columns';
import { AssetFormDialog } from '@/components/crm/asset-form-dialog';
import { DeleteConfirmDialog } from '@/components/crm/delete-confirm-dialog';
import { useCRMStore, useAssets, useClients } from '@/stores/crm-store';
import { useKanbanStore } from '@/stores/kanban-store';
import { canDeleteAsset } from '@/lib/crm-helpers';
import { toast } from 'sonner';
import type { Activo, TipoActivo } from '@/types';
import { Plus, Package } from 'lucide-react';

export default function ActivosPage() {
  const router = useRouter();
  const initialize = useCRMStore((state) => state.initialize);
  const initialized = useCRMStore((state) => state.initialized);
  const assets = useAssets();
  const clients = useClients();
  const deleteAsset = useCRMStore((state) => state.deleteAsset);
  const orders = useKanbanStore((state) => state.orders);
  const kanbanInitialized = useKanbanStore((state) => state.initialized);
  const kanbanInitialize = useKanbanStore((state) => state.initialize);
  
  const [tipoFilter, setTipoFilter] = useState<string>('');
  const [clienteFilter, setClienteFilter] = useState<string>('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingAsset, setEditingAsset] = useState<Activo | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletingAsset, setDeletingAsset] = useState<Activo | null>(null);

  useEffect(() => {
    if (!initialized) initialize();
    if (!kanbanInitialized) kanbanInitialize();
  }, [initialize, initialized, kanbanInitialize, kanbanInitialized]);

  // Filter assets
  const filteredAssets = assets.filter((asset) => {
    if (tipoFilter && asset.tipo !== tipoFilter) return false;
    if (clienteFilter && asset.clienteId !== clienteFilter) return false;
    return true;
  });

  const getClientName = (clientId: string) => {
    const client = clients.find(c => c.id === clientId);
    return client?.nombre || 'Cliente desconocido';
  };

  const handleRowClick = (asset: Activo) => {
    router.push(`/crm/activos/${asset.id}`);
  };

  const handleAddAsset = () => {
    setEditingAsset(null);
    setFormOpen(true);
  };

  const handleEditAsset = (asset: Activo) => {
    setEditingAsset(asset);
    setFormOpen(true);
  };

  const handleDeleteClick = (asset: Activo) => {
    setDeletingAsset(asset);
    setDeleteOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (!deletingAsset) return;
    
    const result = deleteAsset(deletingAsset.id);
    if (result.success) {
      toast.success('Activo eliminado');
    } else {
      toast.error(result.message);
    }
    
    setDeleteOpen(false);
    setDeletingAsset(null);
  };

  const handleFormSubmit = () => {
    setFormOpen(false);
    setEditingAsset(null);
    toast.success(editingAsset ? 'Activo actualizado' : 'Activo creado');
  };

  const columns = getAssetColumns({
    getClientName,
    onEdit: handleEditAsset,
    onDelete: handleDeleteClick,
    canDelete: (id) => canDeleteAsset(id, orders).canDelete,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Package className="h-6 w-6 text-red-400" />
          <div>
            <h1 className="text-2xl font-bold text-foreground">Activos</h1>
            <p className="text-muted-foreground">{filteredAssets.length} activos</p>
          </div>
        </div>
        <Button onClick={handleAddAsset} className="bg-red-500 hover:bg-purple-600">
          <Plus className="h-4 w-4 mr-2" />
          Nuevo Activo
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <Select value={tipoFilter} onValueChange={(value) => setTipoFilter(value ?? '')}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">Todos</SelectItem>
            <SelectItem value="vehiculo">Vehículo</SelectItem>
            <SelectItem value="maquinaria">Maquinaria</SelectItem>
            <SelectItem value="equipo">Equipo</SelectItem>
            <SelectItem value="otro">Otro</SelectItem>
          </SelectContent>
        </Select>

        <Select value={clienteFilter} onValueChange={(value) => setClienteFilter(value ?? '')}>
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
      </div>

      <CRMDataTable
        data={filteredAssets}
        columns={columns}
        searchPlaceholder="Buscar activo..."
        onRowClick={handleRowClick}
      />

      <AssetFormDialog
        asset={editingAsset}
        clients={clients}
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
      />

      <DeleteConfirmDialog
        title="Eliminar Activo"
        description={`¿Estás seguro de eliminar "${deletingAsset?.nombre}"?`}
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}
