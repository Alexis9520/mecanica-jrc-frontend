/**
 * Client Form Dialog
 * Client create/edit form in a dialog
 * Based on Fase 2 - CRM y Clientes
 */

'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { clienteSchema } from '@/lib/validators';
import { useCRMStore } from '@/stores/crm-store';
import type { Cliente, TipoCliente, DocumentoTipo } from '@/types';
import { PERUVIAN_CITIES } from '@/lib/constants';

interface ClientFormDialogProps {
  client?: Cliente | null;
  open: boolean;
  onClose: () => void;
  onSubmit: (client?: Cliente) => void;
}

type ClientFormData = {
  tipo: 'persona' | 'empresa';
  nombre: string;
  documento: string;
  documentoTipo: 'DNI' | 'RUC' | 'CE' | 'PASAPORTE';
  email: string;
  telefono: string;
  direccion: string;
  ciudad: string;
};

export function ClientFormDialog({ client, open, onClose, onSubmit }: ClientFormDialogProps) {
  const addClient = useCRMStore((state) => state.addClient);
  const updateClient = useCRMStore((state) => state.updateClient);
  const isEditing = !!client;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<ClientFormData>({
    resolver: zodResolver(clienteSchema),
    defaultValues: {
      tipo: client?.tipo || 'persona',
      nombre: client?.nombre || '',
      documento: client?.documento || '',
      documentoTipo: client?.documentoTipo || 'DNI',
      email: client?.email || '',
      telefono: client?.telefono || '',
      direccion: client?.direccion || '',
      ciudad: client?.ciudad || 'Lima',
    },
  });

  const tipo = watch('tipo');
  const documentoTipo = watch('documentoTipo');
  const ciudad = watch('ciudad');

  const handleFormSubmit = (data: ClientFormData) => {
    if (isEditing && client) {
      updateClient(client.id, data);
    } else {
      addClient(data);
    }
    onSubmit(client ?? undefined);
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
            {isEditing ? 'Editar Cliente' : 'Nuevo Cliente'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Tipo</label>
            <Select
              value={tipo}
              onValueChange={(value) => setValue('tipo', value as 'persona' | 'empresa')}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="persona">Persona</SelectItem>
                <SelectItem value="empresa">Empresa</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">
              {tipo === 'empresa' ? 'Nombre de empresa' : 'Nombre completo'}
            </label>
            <Input {...register('nombre')} />
            {errors.nombre && (
              <p className="text-sm text-red-500">{errors.nombre.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Tipo Doc.</label>
              <Select
                value={documentoTipo}
                onValueChange={(value) => setValue('documentoTipo', value as DocumentoTipo)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="DNI">DNI</SelectItem>
                  <SelectItem value="RUC">RUC</SelectItem>
                  <SelectItem value="CE">CE</SelectItem>
                  <SelectItem value="PASAPORTE">Pasaporte</SelectItem>
                </SelectContent>
              </Select>
              {errors.documentoTipo && (
                <p className="text-sm text-red-500">{errors.documentoTipo.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Número</label>
              <Input {...register('documento')} />
              {errors.documento && (
                <p className="text-sm text-red-500">{errors.documento.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Email</label>
            <Input type="email" {...register('email')} />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Teléfono</label>
            <Input {...register('telefono')} />
            {errors.telefono && (
              <p className="text-sm text-red-500">{errors.telefono.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Dirección</label>
            <Input {...register('direccion')} />
            {errors.direccion && (
              <p className="text-sm text-red-500">{errors.direccion.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Ciudad</label>
            <Select
              value={ciudad}
              onValueChange={(value) => setValue('ciudad', value ?? '')}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PERUVIAN_CITIES.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.ciudad && (
              <p className="text-sm text-red-500">{errors.ciudad.message}</p>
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