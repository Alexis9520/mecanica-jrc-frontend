/**
 * Movimiento Form Dialog
 * Stock movement form for recording entries, exits, and adjustments
 * Based on Fase 3 - Inventario
 */

'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { movimientoSchema, MovimientoFormData } from '@/lib/validators';
import { useInventarioStore } from '@/stores/inventario-store';
import { TIPOS_MOVIMIENTO, TIPOS_MOVIMIENTO_LIST } from '@/lib/constants';
import type { Repuesto, TipoMovimiento } from '@/types';
import { formatCurrency } from '@/lib/formatters';
import { toast } from 'sonner';
import { useEffect, useState, useMemo } from 'react';
import { Search } from 'lucide-react';

interface MovimientoFormDialogProps {
  repuesto?: Repuesto | null;
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
  defaultTipo?: TipoMovimiento;
}

export function MovimientoFormDialog({ 
  repuesto, 
  open, 
  onClose, 
  onSubmit,
  defaultTipo = 'entrada' 
}: MovimientoFormDialogProps) {
  const registrarMovimiento = useInventarioStore((state) => state.registrarMovimiento);
  
  // Select raw state (no inline functions!)
  const allRepuestos = useInventarioStore((state) => state.repuestos);
  const repuestos = useMemo(() => allRepuestos.filter(r => r.activo), [allRepuestos]);
  
  const [selectedRepuesto, setSelectedRepuesto] = useState<Repuesto | null>(repuesto || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(!repuesto);
  
  // Mock user ID for demo
  const usuarioId = 'usr-001';

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<MovimientoFormData>({
    resolver: zodResolver(movimientoSchema),
    defaultValues: {
      repuestoId: repuesto?.id || '',
      tipo: defaultTipo,
      cantidad: 0,
      motivo: '',
      ordenId: '',
      usuarioId,
    },
  });

  const tipo = watch('tipo');
  const cantidad = watch('cantidad');
  const repuestoId = watch('repuestoId');

  useEffect(() => {
    if (open) {
      reset({
        repuestoId: repuesto?.id || '',
        tipo: defaultTipo,
        cantidad: 0,
        motivo: '',
        ordenId: '',
        usuarioId,
      });
      setSelectedRepuesto(repuesto || null);
      setShowSearch(!repuesto);
      setSearchQuery('');
    }
  }, [open, repuesto, defaultTipo, reset]);

  // Update selected repuesto when repuestoId changes
  useEffect(() => {
    if (repuestoId) {
      const found = repuestos.find(r => r.id === repuestoId);
      if (found) setSelectedRepuesto(found);
    }
  }, [repuestoId, repuestos]);

  const handleFormSubmit = (data: MovimientoFormData) => {
    try {
      // For ajuste, we use the absolute quantity
      const cantidadFinal = data.tipo === 'ajuste' ? data.cantidad : data.cantidad;
      
      registrarMovimiento({
        ...data,
        cantidad: cantidadFinal,
        usuarioId,
      });
      
      onSubmit();
      reset();
    } catch (error: any) {
      toast.error(error.message || 'Error registrando movimiento');
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  // Search repuestos
  const filteredRepuestos = repuestos.filter(r => {
    const q = searchQuery.toLowerCase();
    return r.codigo.toLowerCase().includes(q) || r.nombre.toLowerCase().includes(q);
  }).slice(0, 10);

  // Validate stock for salida
  const canRegister = () => {
    if (tipo === 'salida' && selectedRepuesto) {
      return cantidad <= selectedRepuesto.stockActual;
    }
    return true;
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            Registrar Movimiento de Stock
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          {/* Repuesto selector */}
          {!repuesto && showSearch && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Repuesto *</label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por codigo o nombre..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              {filteredRepuestos.length > 0 && (
                <div className="border border-white/[0.06] rounded-md max-h-40 overflow-y-auto">
                  {filteredRepuestos.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      className="w-full text-left px-3 py-2 hover:bg-card flex justify-between items-center"
                      onClick={() => {
                        setValue('repuestoId', r.id);
                        setSelectedRepuesto(r);
                        setShowSearch(false);
                        setSearchQuery('');
                      }}
                    >
                      <span className="text-white">{r.codigo} - {r.nombre}</span>
                      <span className="text-muted-foreground text-sm">Stock: {r.stockActual}</span>
                    </button>
                  ))}
                </div>
              )}
              {errors.repuestoId && (
                <p className="text-sm text-red-500">{errors.repuestoId.message}</p>
              )}
            </div>
          )}

          {/* Selected repuesto info */}
          {selectedRepuesto && (
            <div className="bg-card rounded-md p-3">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-white font-medium">{selectedRepuesto.codigo}</p>
                  <p className="text-muted-foreground text-sm">{selectedRepuesto.nombre}</p>
                </div>
                <div className="text-right">
                  <p className="text-muted-foreground text-sm">Stock actual</p>
                  <p className="text-white font-bold">{selectedRepuesto.stockActual}</p>
                </div>
              </div>
              {!repuesto && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="mt-2 text-muted-foreground"
                  onClick={() => {
                    setShowSearch(true);
                    setSelectedRepuesto(null);
                    setValue('repuestoId', '');
                  }}
                >
                  Cambiar repuesto
                </Button>
              )}
            </div>
          )}

          {/* Tipo */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Tipo *</label>
            <Select
              value={tipo}
              onValueChange={(value) => setValue('tipo', value as TipoMovimiento)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TIPOS_MOVIMIENTO_LIST.map((t) => (
                  <SelectItem key={t} value={t}>
                    <span className={TIPOS_MOVIMIENTO[t].color}>
                      {TIPOS_MOVIMIENTO[t].label}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.tipo && (
              <p className="text-sm text-red-500">{errors.tipo.message}</p>
            )}
          </div>

          {/* Cantidad */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">
              {tipo === 'ajuste' ? 'Nuevo Stock Total' : 'Cantidad *'}
            </label>
            <Input 
              type="number"
              {...register('cantidad', { valueAsNumber: true })}
              min={tipo === 'ajuste' ? 0 : 1}
            />
            {errors.cantidad && (
              <p className="text-sm text-red-500">{errors.cantidad.message}</p>
            )}
            {tipo === 'salida' && selectedRepuesto && cantidad > selectedRepuesto.stockActual && (
              <p className="text-sm text-red-500">
                Stock insuficiente (actual: {selectedRepuesto.stockActual})
              </p>
            )}
            {tipo !== 'ajuste' && selectedRepuesto && (
              <p className="text-xs text-muted-foreground">
                Stock final: {tipo === 'entrada' 
                  ? selectedRepuesto.stockActual + cantidad 
                  : selectedRepuesto.stockActual - cantidad}
              </p>
            )}
          </div>

          {/* Motivo */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Motivo *</label>
            <Input {...register('motivo')} placeholder="Ej: Compra proveedor..." />
            {errors.motivo && (
              <p className="text-sm text-red-500">{errors.motivo.message}</p>
            )}
          </div>

          {/* Orden ID (optional) */}
          {tipo === 'salida' && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Orden (opcional)</label>
              <Input {...register('ordenId')} placeholder="Ej: ORD-2026-0001" />
              {errors.ordenId && (
                <p className="text-sm text-red-500">{errors.ordenId.message}</p>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2 justify-end pt-4">
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancelar
            </Button>
            <Button 
              type="submit" 
              className="bg-red-500 hover:bg-purple-600"
              disabled={!canRegister()}
            >
              Registrar
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}