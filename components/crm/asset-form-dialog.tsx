/**
 * Asset Form Dialog
 * Asset create/edit form in a dialog
 * Based on Fase 2 - CRM y Clientes
 */

'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { activoSchema } from '@/lib/validators';
import { useCRMStore } from '@/stores/crm-store';
import type { Activo, TipoActivo, Cliente } from '@/types';

interface AssetFormDialogProps {
  asset?: Activo | null;
  clients: Cliente[];
  open: boolean;
  onClose: () => void;
  onSubmit: (asset?: Activo) => void;
}

type AssetFormData = {
  clienteId: string;
  tipo: 'vehiculo' | 'maquinaria' | 'equipo' | 'otro';
  nombre: string;
  marca?: string;
  modelo?: string;
  anio?: number;
  placa?: string;
  vin?: string;
  color?: string;
  kilometraje?: number;
  numeroSerie?: string;
  fabricante?: string;
  descripcion?: string;
  activo?: boolean;
};

export function AssetFormDialog({ asset, clients, open, onClose, onSubmit }: AssetFormDialogProps) {
  const addAsset = useCRMStore((state) => state.addAsset);
  const updateAsset = useCRMStore((state) => state.updateAsset);
  const isEditing = !!asset;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<AssetFormData>({
    resolver: zodResolver(activoSchema),
    defaultValues: {
      clienteId: asset?.clienteId || '',
      tipo: asset?.tipo || 'vehiculo',
      nombre: asset?.nombre || '',
      marca: asset?.marca || '',
      modelo: asset?.modelo || '',
      anio: asset?.anio || undefined,
      placa: asset?.placa || '',
      vin: asset?.vin || '',
      color: asset?.color || '',
      kilometraje: asset?.kilometraje || undefined,
      numeroSerie: asset?.numeroSerie || '',
      fabricante: asset?.fabricante || '',
      descripcion: asset?.descripcion || '',
      activo: asset?.activo ?? true,
    },
  });

  const tipo = watch('tipo');
  const clienteId = watch('clienteId');

  const handleFormSubmit = (data: AssetFormData) => {
    const assetData = {
      clienteId: data.clienteId,
      tipo: data.tipo as TipoActivo,
      nombre: data.nombre,
      marca: data.marca,
      modelo: data.modelo,
      anio: data.anio,
      placa: data.placa,
      vin: data.vin,
      color: data.color,
      kilometraje: data.kilometraje,
      numeroSerie: data.numeroSerie,
      fabricante: data.fabricante,
      descripcion: data.descripcion,
      activo: data.activo ?? true,
    };

    if (isEditing && asset) {
      updateAsset(asset.id, assetData);
    } else {
      addAsset(assetData);
    }
    onSubmit(asset ?? undefined);
    reset();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? 'Editar Activo' : 'Nuevo Activo'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          {/* Client selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Cliente</label>
            <Select
              value={clienteId}
              onValueChange={(value) => setValue('clienteId', value ?? '')}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Seleccionar cliente" />
              </SelectTrigger>
              <SelectContent>
                {clients.map((client) => (
                  <SelectItem key={client.id} value={client.id}>
                    {client.nombre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.clienteId && (
              <p className="text-sm text-red-500">{errors.clienteId.message}</p>
            )}
          </div>

          {/* Type */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Tipo</label>
            <Select
              value={tipo}
              onValueChange={(value) => setValue('tipo', value as TipoActivo)}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vehiculo">Vehículo</SelectItem>
                <SelectItem value="maquinaria">Maquinaria</SelectItem>
                <SelectItem value="equipo">Equipo</SelectItem>
                <SelectItem value="otro">Otro</SelectItem>
              </SelectContent>
            </Select>
            {errors.tipo && (
              <p className="text-sm text-red-500">{errors.tipo.message}</p>
            )}
          </div>

          {/* Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Nombre</label>
            <Input {...register('nombre')} placeholder="Honda Civic 2020" />
            {errors.nombre && (
              <p className="text-sm text-red-500">{errors.nombre.message}</p>
            )}
          </div>

          {/* Vehicle fields (show when tipo === vehiculo) */}
          {tipo === 'vehiculo' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">Marca</label>
                  <Input {...register('marca')} placeholder="Honda" />
                  {errors.marca && (
                    <p className="text-sm text-red-500">{errors.marca.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">Modelo</label>
                  <Input {...register('modelo')} placeholder="Civic" />
                  {errors.modelo && (
                    <p className="text-sm text-red-500">{errors.modelo.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">Año</label>
                  <Input
                    type="number"
                    {...register('anio', { valueAsNumber: true })}
                    placeholder="2020"
                  />
                  {errors.anio && (
                    <p className="text-sm text-red-500">{errors.anio.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">Placa</label>
                  <Input {...register('placa')} placeholder="ABC-123" />
                  {errors.placa && (
                    <p className="text-sm text-red-500">{errors.placa.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">Color</label>
                  <Input {...register('color')} placeholder="Negro" />
                  {errors.color && (
                    <p className="text-sm text-red-500">{errors.color.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Kilometraje</label>
                <Input
                  type="number"
                  {...register('kilometraje', { valueAsNumber: true })}
                  placeholder="45000"
                />
                {errors.kilometraje && (
                  <p className="text-sm text-red-500">{errors.kilometraje.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white">VIN</label>
                <Input {...register('vin')} placeholder="1HGBH41JXMN109186" />
                {errors.vin && (
                  <p className="text-sm text-red-500">{errors.vin.message}</p>
                )}
              </div>
            </>
          )}

          {/* Machinery/Equipment fields */}
          {tipo !== 'vehiculo' && (
            <>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Fabricante</label>
                <Input {...register('fabricante')} placeholder="Caterpillar" />
                {errors.fabricante && (
                  <p className="text-sm text-red-500">{errors.fabricante.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Número de Serie</label>
                <Input {...register('numeroSerie')} placeholder="CAT320D123456" />
                {errors.numeroSerie && (
                  <p className="text-sm text-red-500">{errors.numeroSerie.message}</p>
                )}
              </div>
            </>
          )}

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Descripción</label>
            <Input {...register('descripcion')} placeholder="Descripción opcional" />
            {errors.descripcion && (
              <p className="text-sm text-red-500">{errors.descripcion.message}</p>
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