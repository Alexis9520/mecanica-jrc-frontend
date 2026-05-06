/**
 * Proveedor Detail Page
 * Shows supplier information with linked parts
 * Based on Fase 3 - Inventario
 */

'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ProveedorDetailTabs } from '@/components/inventario/proveedor-detail-tabs';
import { ProveedorFormDialog } from '@/components/inventario/proveedor-form-dialog';
import { DeleteConfirmDialog } from '@/components/crm/delete-confirm-dialog';
import { useInventarioStore } from '@/stores/inventario-store';
import { canDeleteProveedor } from '@/lib/inventario-helpers';
import { toast } from 'sonner';
import { Pencil, ArrowLeft, Trash2 } from 'lucide-react';
import type { Proveedor, Repuesto } from '@/types';

export default function ProveedorDetailPage() {
  const params = useParams();
  const router = useRouter();
  const proveedorId = params.id as string;
  
  const initialize = useInventarioStore((state) => state.initialize);
  const initialized = useInventarioStore((state) => state.initialized);
  const getProveedorById = useInventarioStore((state) => state.getProveedorById);
  const getPartsByProveedor = useInventarioStore((state) => state.getPartsByProveedor);
  const updateProveedor = useInventarioStore((state) => state.updateProveedor);
  const deleteProveedor = useInventarioStore((state) => state.deleteProveedor);
  
  const [proveedor, setProveedor] = useState<Proveedor | undefined>(undefined);
  const [linkedParts, setLinkedParts] = useState<Repuesto[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  useEffect(() => {
    if (!initialized) initialize();
  }, [initialize, initialized]);

  useEffect(() => {
    if (initialized) {
      const found = getProveedorById(proveedorId);
      setProveedor(found);
      if (found) {
        setLinkedParts(getPartsByProveedor(proveedorId));
      }
    }
  }, [proveedorId, initialized, getProveedorById, getPartsByProveedor]);

  const handleEdit = () => {
    setFormOpen(true);
  };

  const handleFormSubmit = () => {
    const updated = getProveedorById(proveedorId);
    setProveedor(updated);
    setFormOpen(false);
    toast.success('Proveedor actualizado');
  };

  const handleDeleteConfirm = () => {
    if (!proveedor) return;
    
    const result = deleteProveedor(proveedor.id);
    if (result.success) {
      toast.success('Proveedor desactivado');
      router.push('/inventario/proveedores');
    } else {
      toast.error(result.message);
    }
    
    setDeleteOpen(false);
  };

  if (!initialized || proveedor === undefined) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400">Cargando...</p>
      </div>
    );
  }

  if (!proveedor) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400">Proveedor no encontrado</p>
        <Button onClick={() => router.push('/inventario/proveedores')} className="mt-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver
        </Button>
      </div>
    );
  }

  const canDelete = canDeleteProveedor(proveedor.id).canDelete;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => router.push('/inventario/proveedores')}
            className="text-slate-400"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-white">{proveedor.nombre}</h1>
            <p className="text-slate-400">{proveedor.contacto}</p>
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button onClick={handleEdit} variant="outline">
            <Pencil className="h-4 w-4 mr-2" />
            Editar
          </Button>
          <Button 
            onClick={() => setDeleteOpen(true)} 
            variant="outline"
            disabled={!canDelete}
            className={!canDelete ? 'text-slate-400' : 'text-red-400'}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Eliminar
          </Button>
        </div>
      </div>

      {/* Content */}
      <ProveedorDetailTabs
        proveedor={proveedor}
        linkedParts={linkedParts}
      />

      {/* Dialogs */}
      <ProveedorFormDialog
        proveedor={proveedor}
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
      />

      <DeleteConfirmDialog
        title="Eliminar Proveedor"
        description={`¿Estás seguro de eliminar "${proveedor.nombre}"?`}
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}