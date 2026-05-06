/**
 * Repuesto Form Dialog
 * Part create/edit form in a dialog
 * Based on Fase 3 - Inventario
 */

'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { repuestoSchema, RepuestoFormData } from '@/lib/validators';
import { useInventarioStore } from '@/stores/inventario-store';
import { CATEGORIAS_REPUESTO, CATEGORIAS_REPUESTO_LIST } from '@/lib/constants';
import type { Repuesto, CategoriaRepuesto } from '@/types';
import { formatCurrency } from '@/lib/formatters';
import { toast } from 'sonner';
import { useEffect, useState, useMemo } from 'react';

interface RepuestoFormDialogProps {
  repuesto?: Repuesto | null;
  open: boolean;
  onClose: () => void;
  onSubmit: (repuesto?: Repuesto) => void;
}

export function RepuestoFormDialog({ repuesto, open, onClose, onSubmit }: RepuestoFormDialogProps) {
  const addRepuesto = useInventarioStore((state) => state.addRepuesto);
  const updateRepuesto = useInventarioStore((state) => state.updateRepuesto);
  const getRepuestoByCodigo = useInventarioStore((state) => state.getRepuestoByCodigo);
  
  // Select raw state (no inline functions!)
  const allProveedores = useInventarioStore((state) => state.proveedores);
  const proveedores = useMemo(() => allProveedores.filter(p => p.activo), [allProveedores]);
  
  const isEditing = !!repuesto;
  
  const [precioCompra, setPrecioCompra] = useState<number>(repuesto?.precioCompra || 0);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    setError,
    formState: { errors },
  } = useForm<RepuestoFormData>({
    resolver: zodResolver(repuestoSchema),
    defaultValues: {
      codigo: repuesto?.codigo || '',
      nombre: repuesto?.nombre || '',
      descripcion: repuesto?.descripcion || '',
      categoria: repuesto?.categoria || 'filtros',
      marca: repuesto?.marca || '',
      modelo: repuesto?.modelo || '',
      proveedorId: repuesto?.proveedorId || '',
      precioCompra: repuesto?.precioCompra || 0,
      precioVenta: repuesto?.precioVenta || 0,
      stockActual: repuesto?.stockActual || 0,
      stockMinimo: repuesto?.stockMinimo || 5,
      ubicacion: repuesto?.ubicacion || '',
      activo: repuesto?.activo ?? true,
    },
  });

  const categoria = watch('categoria');
  const proveedorId = watch('proveedorId');
  const precioVentaWatch = watch('precioVenta');

  useEffect(() => {
    if (open) {
      reset({
        codigo: repuesto?.codigo || '',
        nombre: repuesto?.nombre || '',
        descripcion: repuesto?.descripcion || '',
        categoria: repuesto?.categoria || 'filtros',
        marca: repuesto?.marca || '',
        modelo: repuesto?.modelo || '',
        proveedorId: repuesto?.proveedorId || '',
        precioCompra: repuesto?.precioCompra || 0,
        precioVenta: repuesto?.precioVenta || 0,
        stockActual: repuesto?.stockActual || 0,
        stockMinimo: repuesto?.stockMinimo || 5,
        ubicacion: repuesto?.ubicacion || '',
        activo: repuesto?.activo ?? true,
      });
      setPrecioCompra(repuesto?.precioCompra || 0);
    }
  }, [open, repuesto, reset]);

  const handleFormSubmit = (data: RepuestoFormData) => {
    // Check for duplicate codigo on create
    if (!isEditing) {
      const existing = getRepuestoByCodigo(data.codigo);
      if (existing) {
        setError('codigo', { message: 'Codigo ya existe' });
        return;
      }
    }
    
    if (isEditing && repuesto) {
      updateRepuesto(repuesto.id, data);
    } else {
      addRepuesto(data);
    }
    
    onSubmit(repuesto ?? undefined);
    reset();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  // Generate suggested codigo based on category
  const generateCodigo = () => {
    const cat = watch('categoria');
    const prefix = cat.slice(0, 3).toUpperCase();
    const random = Math.floor(Math.random() * 900) + 100;
    const suggested = `${prefix}-${random.toString().padStart(4, '0')}`;
    setValue('codigo', suggested);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? 'Editar Repuesto' : 'Nuevo Repuesto'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Codigo *</label>
              <div className="flex gap-2">
                <Input {...register('codigo')} className="flex-1" />
                {!isEditing && (
                  <Button type="button" variant="outline" size="sm" onClick={generateCodigo}>
                    Generar
                  </Button>
                )}
              </div>
              {errors.codigo && (
                <p className="text-sm text-red-500">{errors.codigo.message}</p>
              )}
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Nombre *</label>
              <Input {...register('nombre')} />
              {errors.nombre && (
                <p className="text-sm text-red-500">{errors.nombre.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Descripción</label>
            <Input {...register('descripcion')} />
            {errors.descripcion && (
              <p className="text-sm text-red-500">{errors.descripcion.message}</p>
            )}
          </div>

          {/* Category and Brand */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Categoria *</label>
              <Select
                value={categoria}
                onValueChange={(value) => setValue('categoria', value as CategoriaRepuesto)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIAS_REPUESTO_LIST.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {CATEGORIAS_REPUESTO[cat].label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.categoria && (
                <p className="text-sm text-red-500">{errors.categoria.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Marca</label>
              <Input {...register('marca')} />
              {errors.marca && (
                <p className="text-sm text-red-500">{errors.marca.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Modelo</label>
              <Input {...register('modelo')} />
              {errors.modelo && (
                <p className="text-sm text-red-500">{errors.modelo.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Proveedor</label>
              <Select
                value={proveedorId || ''}
                onValueChange={(value) => setValue('proveedorId', value ?? '')}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar..." />
                </SelectTrigger>
                <SelectContent>
                  {proveedores.map((prov) => (
                    <SelectItem key={prov.id} value={prov.id}>
                      {prov.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Pricing */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Precio Compra (PEN) *</label>
              <Input 
                type="number" 
                step="0.01" 
                {...register('precioCompra', { valueAsNumber: true })}
                onChange={(e) => setPrecioCompra(parseFloat(e.target.value) || 0)}
              />
              {errors.precioCompra && (
                <p className="text-sm text-red-500">{errors.precioCompra.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Precio Venta (PEN) *</label>
              <Input 
                type="number" 
                step="0.01" 
                {...register('precioVenta', { valueAsNumber: true })}
              />
              {errors.precioVenta && (
                <p className="text-sm text-red-500">{errors.precioVenta.message}</p>
              )}
              {precioVentaWatch && precioVentaWatch < precioCompra && (
                <p className="text-sm text-yellow-500">
                  Warning: Precio venta menor que precio compra
                </p>
              )}
            </div>
          </div>

          {/* Stock */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Stock Actual *</label>
              <Input 
                type="number" 
                {...register('stockActual', { valueAsNumber: true })}
              />
              {errors.stockActual && (
                <p className="text-sm text-red-500">{errors.stockActual.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Stock Minimo *</label>
              <Input 
                type="number" 
                {...register('stockMinimo', { valueAsNumber: true })}
              />
              {errors.stockMinimo && (
                <p className="text-sm text-red-500">{errors.stockMinimo.message}</p>
              )}
            </div>
          </div>

          {/* Location */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Ubicación</label>
            <Input {...register('ubicacion')} placeholder="Ej: A1-01" />
            {errors.ubicacion && (
              <p className="text-sm text-red-500">{errors.ubicacion.message}</p>
            )}
          </div>

          {/* Active status */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={watch('activo')}
              onChange={(e) => setValue('activo', e.target.checked)}
              className="rounded border-white/[0.06]"
            />
            <label className="text-sm font-medium text-white">Activo</label>
          </div>

          {/* Actions */}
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