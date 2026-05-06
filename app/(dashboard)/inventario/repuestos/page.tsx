/**
 * Repuestos (Parts) List Page
 * Parts catalog with CRUD operations
 * Based on Fase 3 - Inventario
 */

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { InventarioDataTable } from '@/components/inventario/inventario-data-table';
import { getRepuestoColumns } from '@/components/inventario/repuesto-columns';
import { RepuestoFormDialog } from '@/components/inventario/repuesto-form-dialog';
import { MovimientoFormDialog } from '@/components/inventario/movimiento-form-dialog';
import { DeleteConfirmDialog } from '@/components/crm/delete-confirm-dialog';
import { useInventarioStore, useRepuestos } from '@/stores/inventario-store';
import { canDeleteRepuesto } from '@/lib/inventario-helpers';
import { toast } from 'sonner';
import type { Repuesto } from '@/types';
import { Plus, Package } from 'lucide-react';

export default function RepuestosPage() {
  const router = useRouter();
  const initialize = useInventarioStore((state) => state.initialize);
  const initialized = useInventarioStore((state) => state.initialized);
  const repuestos = useRepuestos();
  const deleteRepuesto = useInventarioStore((state) => state.deleteRepuesto);
  
  const [formOpen, setFormOpen] = useState(false);
  const [editingRepuesto, setEditingRepuesto] = useState<Repuesto | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletingRepuesto, setDeletingRepuesto] = useState<Repuesto | null>(null);
  const [stockDialogOpen, setStockDialogOpen] = useState(false);
  const [adjustingRepuesto, setAdjustingRepuesto] = useState<Repuesto | null>(null);
  
  // Filters
  const [categoriaFilter, setCategoriaFilter] = useState('all');
  const [stockStatusFilter, setStockStatusFilter] = useState('all');

  useEffect(() => {
    if (!initialized) initialize();
  }, [initialize, initialized]);

  // Filter repuestos
  const filteredRepuestos = repuestos.filter((r) => {
    if (categoriaFilter !== 'all' && r.categoria !== categoriaFilter) return false;
    if (stockStatusFilter === 'low' && (r.stockActual >= r.stockMinimo || r.stockActual === 0)) return false;
    if (stockStatusFilter === 'out' && r.stockActual > 0) return false;
    return true;
  });

  const handleRowClick = (repuesto: Repuesto) => {
    router.push(`/inventario/repuestos/${repuesto.id}`);
  };

  const handleAddRepuesto = () => {
    setEditingRepuesto(null);
    setFormOpen(true);
  };

  const handleEditRepuesto = (repuesto: Repuesto) => {
    setEditingRepuesto(repuesto);
    setFormOpen(true);
  };

  const handleAdjustStock = (repuesto: Repuesto) => {
    setAdjustingRepuesto(repuesto);
    setStockDialogOpen(true);
  };

  const handleDeleteClick = (repuesto: Repuesto) => {
    setDeletingRepuesto(repuesto);
    setDeleteOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (!deletingRepuesto) return;
    
    const result = deleteRepuesto(deletingRepuesto.id);
    if (result.success) {
      toast.success('Repuesto desactivado');
    } else {
      toast.error(result.message);
    }
    
    setDeleteOpen(false);
    setDeletingRepuesto(null);
  };

  const handleFormSubmit = () => {
    setFormOpen(false);
    setEditingRepuesto(null);
    toast.success(editingRepuesto ? 'Repuesto actualizado' : 'Repuesto creado');
  };

  const handleStockSubmit = () => {
    setStockDialogOpen(false);
    setAdjustingRepuesto(null);
    toast.success('Stock actualizado');
  };

  const columns = getRepuestoColumns({
    onEdit: handleEditRepuesto,
    onDelete: handleDeleteClick,
    onAdjustStock: handleAdjustStock,
    canDelete: (id) => canDeleteRepuesto(id).canDelete,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Package className="h-6 w-6 text-red-400" />
          <div>
            <h1 className="text-2xl font-bold text-foreground">Catalogo de Repuestos</h1>
            <p className="text-muted-foreground">{filteredRepuestos.length} repuestos</p>
          </div>
        </div>
        <Button onClick={handleAddRepuesto} className="bg-red-500 hover:bg-purple-600">
          <Plus className="h-4 w-4 mr-2" />
          Nuevo Repuesto
        </Button>
      </div>

      <InventarioDataTable
        data={filteredRepuestos}
        columns={columns}
        searchPlaceholder="Buscar por codigo, nombre, marca..."
        onRowClick={handleRowClick}
        filters={{ categoria: true, stockStatus: true }}
        categoriaFilter={categoriaFilter}
        onCategoriaChange={setCategoriaFilter}
        stockStatusFilter={stockStatusFilter}
        onStockStatusChange={setStockStatusFilter}
      />

      <RepuestoFormDialog
        repuesto={editingRepuesto}
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
      />

      <MovimientoFormDialog
        repuesto={adjustingRepuesto}
        open={stockDialogOpen}
        onClose={() => setStockDialogOpen(false)}
        onSubmit={handleStockSubmit}
      />

      <DeleteConfirmDialog
        title="Eliminar Repuesto"
        description={`¿Estás seguro de eliminar "${deletingRepuesto?.nombre}" (${deletingRepuesto?.codigo})?`}
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}
