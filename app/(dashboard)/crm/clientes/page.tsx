/**
 * Clientes Page
 * Client list with CRUD operations
 * Based on Fase 2 - CRM y Clientes
 */

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { CRMDataTable } from '@/components/crm/crm-data-table';
import { getClientColumns } from '@/components/crm/client-columns';
import { ClientFormDialog } from '@/components/crm/client-form-dialog';
import { DeleteConfirmDialog } from '@/components/crm/delete-confirm-dialog';
import { useCRMStore, useClients } from '@/stores/crm-store';
import { useKanbanStore } from '@/stores/kanban-store';
import { canDeleteClient } from '@/lib/crm-helpers';
import { toast } from 'sonner';
import type { Cliente } from '@/types';
import { Plus, Users } from 'lucide-react';

export default function ClientesPage() {
  const router = useRouter();
  const initialize = useCRMStore((state) => state.initialize);
  const initialized = useCRMStore((state) => state.initialized);
  const clients = useClients();
  const deleteClient = useCRMStore((state) => state.deleteClient);
  const orders = useKanbanStore((state) => state.orders);
  const kanbanInitialized = useKanbanStore((state) => state.initialized);
  const kanbanInitialize = useKanbanStore((state) => state.initialize);
  
  const [formOpen, setFormOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Cliente | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletingClient, setDeletingClient] = useState<Cliente | null>(null);

  useEffect(() => {
    if (!initialized) initialize();
    if (!kanbanInitialized) kanbanInitialize();
  }, [initialize, initialized, kanbanInitialize, kanbanInitialized]);

  const handleRowClick = (client: Cliente) => {
    router.push(`/crm/clientes/${client.id}`);
  };

  const handleAddClient = () => {
    setEditingClient(null);
    setFormOpen(true);
  };

  const handleEditClient = (client: Cliente) => {
    setEditingClient(client);
    setFormOpen(true);
  };

  const handleDeleteClick = (client: Cliente) => {
    setDeletingClient(client);
    setDeleteOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (!deletingClient) return;
    
    const result = deleteClient(deletingClient.id);
    if (result.success) {
      toast.success('Cliente eliminado');
    } else {
      toast.error(result.message);
    }
    
    setDeleteOpen(false);
    setDeletingClient(null);
  };

  const handleFormSubmit = () => {
    setFormOpen(false);
    setEditingClient(null);
    toast.success(editingClient ? 'Cliente actualizado' : 'Cliente creado');
  };

  const columns = getClientColumns({
    onEdit: handleEditClient,
    onDelete: handleDeleteClick,
    canDelete: (id) => canDeleteClient(id, orders).canDelete,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="h-6 w-6 text-red-400" />
          <div>
            <h1 className="text-2xl font-bold text-foreground">Clientes</h1>
            <p className="text-muted-foreground">{clients.length} clientes registrados</p>
          </div>
        </div>
        <Button onClick={handleAddClient} className="bg-red-500 hover:bg-purple-600">
          <Plus className="h-4 w-4 mr-2" />
          Nuevo Cliente
        </Button>
      </div>

      <CRMDataTable
        data={clients}
        columns={columns}
        searchPlaceholder="Buscar por nombre, documento, teléfono..."
        onRowClick={handleRowClick}
      />

      <ClientFormDialog
        client={editingClient}
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
      />

      <DeleteConfirmDialog
        title="Eliminar Cliente"
        description={`¿Estás seguro de eliminar a "${deletingClient?.nombre}"?`}
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}
