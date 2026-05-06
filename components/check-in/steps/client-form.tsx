'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { clienteSchema } from '@/lib/validators';
import { useCheckInStore } from '@/stores/checkin-store';
import { useCRMStore } from '@/stores/crm-store';
import type { TipoCliente, DocumentoTipo } from '@/types';
import { toast } from 'sonner';
import { PERUVIAN_CITIES } from '@/lib/constants';

interface ClientFormProps {
  onSuccess: () => void;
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

export function ClientForm({ onSuccess }: ClientFormProps) {
  const setSelectedClient = useCheckInStore((state) => state.setSelectedClient);
  const addClient = useCRMStore((state) => state.addClient);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ClientFormData>({
    resolver: zodResolver(clienteSchema),
    defaultValues: {
      tipo: 'persona',
      nombre: '',
      documento: '',
      documentoTipo: 'DNI',
      email: '',
      telefono: '',
      direccion: '',
      ciudad: 'Lima',
    },
  });

  const tipo = watch('tipo');
  const documentoTipo = watch('documentoTipo');

  const onSubmit = (data: ClientFormData) => {
    // Add client to CRM store (persists to state)
    const newClient = addClient({
      tipo: data.tipo as TipoCliente,
      nombre: data.nombre,
      documento: data.documento,
      documentoTipo: data.documentoTipo as DocumentoTipo,
      email: data.email,
      telefono: data.telefono,
      direccion: data.direccion,
      ciudad: data.ciudad,
    });

    // Set as selected client for check-in
    setSelectedClient(newClient);
    toast.success('Cliente creado');
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 animate-in fade-in duration-300">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-white">Tipo</label>
          <Select
            value={tipo}
            onValueChange={(value) => setValue('tipo', value as 'persona' | 'empresa')}
          >
            <SelectTrigger className="w-full bg-white/[0.03] border-white/[0.06] focus:ring-red-500/20 text-white transition-all duration-300">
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
          <Input 
            {...register('nombre')} 
            className="bg-white/[0.03] border-white/[0.06] focus:border-red-500/50 focus:ring-red-500/20 text-white transition-all duration-300"
          />
          {errors.nombre && (
            <p className="text-xs text-red-500">{errors.nombre.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-white">Tipo Doc.</label>
          <Select
            value={documentoTipo}
            onValueChange={(value) => setValue('documentoTipo', value as DocumentoTipo)}
          >
            <SelectTrigger className="w-full bg-white/[0.03] border-white/[0.06] focus:ring-red-500/20 text-white transition-all duration-300">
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
            <p className="text-xs text-red-500">{errors.documentoTipo.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-white">Número</label>
          <Input 
            {...register('documento')} 
            className="bg-white/[0.03] border-white/[0.06] focus:border-red-500/50 focus:ring-red-500/20 text-white transition-all duration-300"
          />
          {errors.documento && (
            <p className="text-xs text-red-500">{errors.documento.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-white">Email</label>
          <Input 
            type="email" 
            {...register('email')} 
            className="bg-white/[0.03] border-white/[0.06] focus:border-red-500/50 focus:ring-red-500/20 text-white transition-all duration-300"
          />
          {errors.email && (
            <p className="text-xs text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-white">Teléfono</label>
          <Input 
            {...register('telefono')} 
            className="bg-white/[0.03] border-white/[0.06] focus:border-red-500/50 focus:ring-red-500/20 text-white transition-all duration-300"
          />
          {errors.telefono && (
            <p className="text-xs text-red-500">{errors.telefono.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-white">Dirección</label>
          <Input 
            {...register('direccion')} 
            className="bg-white/[0.03] border-white/[0.06] focus:border-red-500/50 focus:ring-red-500/20 text-white transition-all duration-300"
          />
          {errors.direccion && (
            <p className="text-xs text-red-500">{errors.direccion.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-white">Ciudad</label>
          <Select
            value={watch('ciudad')}
            onValueChange={(value) => setValue('ciudad', value ?? '')}
          >
            <SelectTrigger className="w-full bg-white/[0.03] border-white/[0.06] focus:ring-red-500/20 text-white transition-all duration-300">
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
            <p className="text-xs text-red-500">{errors.ciudad.message}</p>
          )}
        </div>
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="submit" className="bg-red-600 hover:bg-red-700 text-white min-w-32 transition-all duration-300">
          Crear Cliente
        </Button>
      </div>
    </form>
  );
}