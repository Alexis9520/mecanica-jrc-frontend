/**
 * Proveedor Form Dialog
 * Supplier create/edit form in a dialog
 * Based on Fase 3 - Inventario
 */

'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { proveedorSchema, ProveedorFormData } from '@/lib/validators';
import { useInventarioStore } from '@/stores/inventario-store';
import type { Proveedor } from '@/types';
import { toast } from 'sonner';
import { useEffect } from 'react';

interface ProveedorFormDialogProps {
  proveedor?: Proveedor | null;
  open: boolean;
  onClose: () => void;
  onSubmit: (proveedor?: Proveedor) => void;
}

export function ProveedorFormDialog({ proveedor, open, onClose, onSubmit }: ProveedorFormDialogProps) {
  const addProveedor = useInventarioStore((state) => state.addProveedor);
  const updateProveedor = useInventarioStore((state) => state.updateProveedor);
  const isEditing = !!proveedor;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<ProveedorFormData>({
    resolver: zodResolver(proveedorSchema),
    defaultValues: {
      nombre: proveedor?.nombre || '',
      contacto: proveedor?.contacto || '',
      telefono: proveedor?.telefono || '',
      email: proveedor?.email || '',
      direccion: proveedor?.direccion || '',
      productos: proveedor?.productos || [],
    },
  });

  useEffect(() => {
    if (open) {
      reset({
        nombre: proveedor?.nombre || '',
        contacto: proveedor?.contacto || '',
        telefono: proveedor?.telefono || '',
        email: proveedor?.email || '',
        direccion: proveedor?.direccion || '',
        productos: proveedor?.productos || [],
      });
    }
  }, [open, proveedor, reset]);

  const handleFormSubmit = (data: ProveedorFormData) => {
    if (isEditing && proveedor) {
      updateProveedor(proveedor.id, data);
    } else {
      addProveedor({
        ...data,
        productos: data.productos || [],
        activo: true,
      });
    }
    
    onSubmit(proveedor ?? undefined);
    reset();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? 'Editar Proveedor' : 'Nuevo Proveedor'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Nombre *</label>
            <Input {...register('nombre')} />
            {errors.nombre && (
              <p className="text-sm text-red-500">{errors.nombre.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Contacto *</label>
            <Input {...register('contacto')} placeholder="Nombre del contacto" />
            {errors.contacto && (
              <p className="text-sm text-red-500">{errors.contacto.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Teléfono *</label>
              <Input {...register('telefono')} placeholder="9XXXXXXXX" />
              {errors.telefono && (
                <p className="text-sm text-red-500">{errors.telefono.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Email *</label>
              <Input type="email" {...register('email')} />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Dirección *</label>
            <Input {...register('direccion')} />
            {errors.direccion && (
              <p className="text-sm text-red-500">{errors.direccion.message}</p>
            )}
          </div>

          <div className="flex gap-2 justify-end pt-4">
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-red-500 hover:bg-purple-600">
              {isEditing ? 'Guardar' : 'Crear'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}