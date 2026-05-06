/**
 * Asset Detail Page
 * Asset detail view with tabs for info, history, and photos
 * Based on Fase 2 - CRM y Clientes
 */

'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AssetDetailTabs } from '@/components/crm/asset-detail-tabs';
import { AssetFormDialog } from '@/components/crm/asset-form-dialog';
import { useCRMStore, useClients } from '@/stores/crm-store';
import { useKanbanStore } from '@/stores/kanban-store';
import { toast } from 'sonner';
import type { Activo, Cliente, OrdenServicio } from '@/types';
import { Pencil, ArrowLeft } from 'lucide-react';

export default function AssetDetailPage() {
  const params = useParams();
  const router = useRouter();
  const assetId = params.id as string;
  
  const initialize = useCRMStore((state) => state.initialize);
  const initialized = useCRMStore((state) => state.initialized);
  const getAssetById = useCRMStore((state) => state.getAssetById);
  const updateAsset = useCRMStore((state) => state.updateAsset);
  const clients = useClients();
  const orders = useKanbanStore((state) => state.orders);
  const kanbanInitialized = useKanbanStore((state) => state.initialized);
  const kanbanInitialize = useKanbanStore((state) => state.initialize);
  
  const [asset, setAsset] = useState<Activo | undefined>(undefined);
  const [formOpen, setFormOpen] = useState(false);

  useEffect(() => {
    if (!initialized) initialize();
    if (!kanbanInitialized) kanbanInitialize();
  }, [initialize, initialized, kanbanInitialize, kanbanInitialized]);

  useEffect(() => {
    if (initialized) {
      setAsset(getAssetById(assetId));
    }
  }, [assetId, initialized, getAssetById]);

  const client = clients.find(c => c.id === asset?.clienteId);
  const assetOrders = orders.filter(o => o.activoId === assetId);

  const handleEdit = () => {
    setFormOpen(true);
  };

  const handleFormSubmit = () => {
    setAsset(getAssetById(assetId));
    setFormOpen(false);
    toast.success('Activo actualizado');
  };

  if (!asset) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400">Activo no encontrado</p>
        <Button onClick={() => router.push('/crm/activos')} className="mt-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">{asset.nombre}</h1>
          <p className="text-slate-400">
            Cliente: {client?.nombre || 'Desconocido'}
          </p>
        </div>
        <Button onClick={handleEdit} variant="outline" className="glass-button">
          <Pencil className="h-4 w-4 mr-2" />
          Editar
        </Button>
      </div>

      <AssetDetailTabs
        asset={asset}
        client={client}
        orders={assetOrders}
      />

      <AssetFormDialog
        asset={asset}
        clients={clients}
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
      />
    </div>
  );
}