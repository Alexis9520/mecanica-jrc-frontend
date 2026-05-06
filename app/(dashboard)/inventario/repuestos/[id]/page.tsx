/**
 * Repuesto Detail Page
 * Shows part information with stock history
 * Based on Fase 3 - Inventario
 */

'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { RepuestoDetailTabs } from '@/components/inventario/repuesto-detail-tabs';
import { RepuestoFormDialog } from '@/components/inventario/repuesto-form-dialog';
import { MovimientoFormDialog } from '@/components/inventario/movimiento-form-dialog';
import { DeleteConfirmDialog } from '@/components/crm/delete-confirm-dialog';
import { useInventarioStore } from '@/stores/inventario-store';
import { canDeleteRepuesto } from '@/lib/inventario-helpers';
import { toast } from 'sonner';
import { Pencil, ArrowLeft, PackageMinus, Trash2 } from 'lucide-react';
import type { Repuesto, MovimientoInventario, Proveedor } from '@/types';

export default function RepuestoDetailPage() {
  const params = useParams();
  const router = useRouter();
  const repuestoId = params.id as string;
  
  const initialize = useInventarioStore((state) => state.initialize);
  const initialized = useInventarioStore((state) => state.initialized);
  const getRepuestoById = useInventarioStore((state) => state.getRepuestoById);
  const getMovimientosByRepuesto = useInventarioStore((state) => state.getMovimientosByRepuesto);
  const getProveedorById = useInventarioStore((state) => state.getProveedorById);
  const updateRepuesto = useInventarioStore((state) => state.updateRepuesto);
  const deleteRepuesto = useInventarioStore((state) => state.deleteRepuesto);
  
  const [repuesto, setRepuesto] = useState<Repuesto | undefined>(undefined);
  const [movimientos, setMovimientos] = useState<MovimientoInventario[]>([]);
  const [proveedor, setProveedor] = useState<Proveedor | undefined>(undefined);
  const [formOpen, setFormOpen] = useState(false);
  const [stockDialogOpen, setStockDialogOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  useEffect(() => {
    if (!initialized) initialize();
  }, [initialize, initialized]);

  useEffect(() => {
    if (initialized) {
      const found = getRepuestoById(repuestoId);
      setRepuesto(found);
      if (found) {
        setMovimientos(getMovimientosByRepuesto(repuestoId));
        if (found.proveedorId) {
          setProveedor(getProveedorById(found.proveedorId));
        }
      }
    }
  }, [repuestoId, initialized, getRepuestoById, getMovimientosByRepuesto, getProveedorById]);

  const handleEdit = () => {
    setFormOpen(true);
  };

  const handleAdjustStock = () => {
    setStockDialogOpen(true);
  };

  const handleFormSubmit = () => {
    const updated = getRepuestoById(repuestoId);
    setRepuesto(updated);
    setFormOpen(false);
    toast.success('Repuesto actualizado');
  };

  const handleStockSubmit = () => {
    const updated = getRepuestoById(repuestoId);
    setRepuesto(updated);
    setMovimientos(getMovimientosByRepuesto(repuestoId));
    setStockDialogOpen(false);
    toast.success('Stock actualizado');
  };

  const handleDeleteConfirm = () => {
    if (!repuesto) return;
    
    const result = deleteRepuesto(repuesto.id);
    if (result.success) {
      toast.success('Repuesto desactivado');
      router.push('/inventario/repuestos');
    } else {
      toast.error(result.message);
    }
    
    setDeleteOpen(false);
  };

  if (!initialized || repuesto === undefined) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400">Cargando...</p>
      </div>
    );
  }

  if (!repuesto) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400">Repuesto no encontrado</p>
        <Button onClick={() => router.push('/inventario/repuestos')} className="mt-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver
        </Button>
      </div>
    );
  }

  const canDelete = canDeleteRepuesto(repuesto.id).canDelete;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => router.push('/inventario/repuestos')}
            className="text-slate-400"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-white">{repuesto.codigo}</h1>
            <p className="text-slate-400">{repuesto.nombre}</p>
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button onClick={handleAdjustStock} variant="outline">
            <PackageMinus className="h-4 w-4 mr-2" />
            Ajustar Stock
          </Button>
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
      <RepuestoDetailTabs
        repuesto={repuesto}
        movimientos={movimientos}
        proveedor={proveedor}
      />

      {/* Dialogs */}
      <RepuestoFormDialog
        repuesto={repuesto}
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
      />

      <MovimientoFormDialog
        repuesto={repuesto}
        open={stockDialogOpen}
        onClose={() => setStockDialogOpen(false)}
        onSubmit={handleStockSubmit}
        defaultTipo="ajuste"
      />

      <DeleteConfirmDialog
        title="Eliminar Repuesto"
        description={`¿Estás seguro de eliminar "${repuesto.nombre}" (${repuesto.codigo})?`}
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}