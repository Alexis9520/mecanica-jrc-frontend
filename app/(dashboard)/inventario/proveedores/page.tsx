/**
 * Proveedores (Suppliers) List Page
 * Supplier management with CRUD operations
 * Based on Fase 3 - Inventario
 */

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { InventarioDataTable } from '@/components/inventario/inventario-data-table';
import { getProveedorColumns } from '@/components/inventario/proveedor-columns';
import { ProveedorFormDialog } from '@/components/inventario/proveedor-form-dialog';
import { DeleteConfirmDialog } from '@/components/crm/delete-confirm-dialog';
import { useInventarioStore, useProveedores } from '@/stores/inventario-store';
import { canDeleteProveedor } from '@/lib/inventario-helpers';
import { toast } from 'sonner';
import type { Proveedor } from '@/types';
import { Plus, Truck } from 'lucide-react';

export default function ProveedoresPage() {
  const router = useRouter();
  const initialize = useInventarioStore((state) => state.initialize);
  const initialized = useInventarioStore((state) => state.initialized);
  const proveedores = useProveedores();
  const deleteProveedor = useInventarioStore((state) => state.deleteProveedor);
  
  const [formOpen, setFormOpen] = useState(false);
  const [editingProveedor, setEditingProveedor] = useState<Proveedor | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletingProveedor, setDeletingProveedor] = useState<Proveedor | null>(null);

  useEffect(() => {
    if (!initialized) initialize();
  }, [initialize, initialized]);

  const handleRowClick = (proveedor: Proveedor) => {
    router.push(`/inventario/proveedores/${proveedor.id}`);
  };

  const handleAddProveedor = () => {
    setEditingProveedor(null);
    setFormOpen(true);
  };

  const handleEditProveedor = (proveedor: Proveedor) => {
    setEditingProveedor(proveedor);
    setFormOpen(true);
  };

  const handleDeleteClick = (proveedor: Proveedor) => {
    setDeletingProveedor(proveedor);
    setDeleteOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (!deletingProveedor) return;
    
    const result = deleteProveedor(deletingProveedor.id);
    if (result.success) {
      toast.success('Proveedor desactivado');
    } else {
      toast.error(result.message);
    }
    
    setDeleteOpen(false);
    setDeletingProveedor(null);
  };

  const handleFormSubmit = () => {
    setFormOpen(false);
    setEditingProveedor(null);
    toast.success(editingProveedor ? 'Proveedor actualizado' : 'Proveedor creado');
  };

  const columns = getProveedorColumns({
    onEdit: handleEditProveedor,
    onDelete: handleDeleteClick,
    canDelete: (id) => canDeleteProveedor(id).canDelete,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Truck className="h-6 w-6 text-red-400" />
          <div>
            <h1 className="text-2xl font-bold text-foreground">Proveedores</h1>
            <p className="text-muted-foreground">{proveedores.length} proveedores activos</p>
          </div>
        </div>
        <Button onClick={handleAddProveedor} className="bg-red-500 hover:bg-purple-600">
          <Plus className="h-4 w-4 mr-2" />
          Nuevo Proveedor
        </Button>
      </div>

      <InventarioDataTable
        data={proveedores}
        columns={columns}
        searchPlaceholder="Buscar por nombre, contacto..."
        onRowClick={handleRowClick}
      />

      <ProveedorFormDialog
        proveedor={editingProveedor}
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
      />

      <DeleteConfirmDialog
        title="Eliminar Proveedor"
        description={`¿Estás seguro de eliminar "${deletingProveedor?.nombre}"?`}
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}
