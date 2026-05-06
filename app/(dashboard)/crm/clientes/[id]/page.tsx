/**
 * Client Detail Page
 * Shows client information with tabs for assets and history
 * Based on Fase 2 - CRM y Clientes
 */

'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ClientDetailTabs } from '@/components/crm/client-detail-tabs';
import { ClientFormDialog } from '@/components/crm/client-form-dialog';
import { useCRMStore } from '@/stores/crm-store';
import { useKanbanStore } from '@/stores/kanban-store';
import { toast } from 'sonner';
import { Pencil, ArrowLeft } from 'lucide-react';
import type { Cliente } from '@/types';

export default function ClientDetailPage() {
  const params = useParams();
  const router = useRouter();
  const clientId = params.id as string;
  
  const initialize = useCRMStore((state) => state.initialize);
  const initialized = useCRMStore((state) => state.initialized);
  const getClientById = useCRMStore((state) => state.getClientById);
  const getAssetsByClient = useCRMStore((state) => state.getAssetsByClient);
  const updateClient = useCRMStore((state) => state.updateClient);
  const orders = useKanbanStore((state) => state.orders);
  const kanbanInitialized = useKanbanStore((state) => state.initialized);
  const kanbanInitialize = useKanbanStore((state) => state.initialize);
  
  const [client, setClient] = useState<Cliente | undefined>(undefined);
  const [formOpen, setFormOpen] = useState(false);

  useEffect(() => {
    if (!initialized) initialize();
    if (!kanbanInitialized) kanbanInitialize();
  }, [initialize, initialized, kanbanInitialize, kanbanInitialized]);

  useEffect(() => {
    if (initialized) {
      setClient(getClientById(clientId));
    }
  }, [clientId, initialized, getClientById]);

  const clientAssets = initialized ? getAssetsByClient(clientId) : [];
  const clientOrders = kanbanInitialized ? orders.filter(o => o.clienteId === clientId) : [];

  const handleEdit = () => {
    setFormOpen(true);
  };

  const handleFormSubmit = () => {
    setClient(getClientById(clientId));
    setFormOpen(false);
    toast.success('Cliente actualizado');
  };

  if (!initialized || client === undefined) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400">Cargando...</p>
      </div>
    );
  }

  if (!client) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400">Cliente no encontrado</p>
        <Button onClick={() => router.push('/crm/clientes')} className="mt-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => router.push('/crm/clientes')}
            className="text-slate-400"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-white">{client.nombre}</h1>
            <p className="text-slate-400">
              {client.documentoTipo}: {client.documento}
            </p>
          </div>
        </div>
        <Button onClick={handleEdit} variant="outline">
          <Pencil className="h-4 w-4 mr-2" />
          Editar
        </Button>
      </div>

      <ClientDetailTabs
        client={client}
        assets={clientAssets}
        orders={clientOrders}
      />

      <ClientFormDialog
        client={client}
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
      />
    </div>
  );
}