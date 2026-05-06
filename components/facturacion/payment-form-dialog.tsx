'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import type { Factura, MetodoPago, PagoCreate } from '@/types';
import {
  formatCurrency,
  validatePaymentAmount,
} from '@/lib/facturacion-helpers';
import {
  ESTADOS_FACTURA_LIST,
  METODO_PAGO_CONFIG,
} from '@/lib/constants';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { Receipt, AlertCircle } from 'lucide-react';

interface PaymentFormDialogProps {
  factura: Factura;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: PagoCreate) => void;
  registradoPor: string;
}

export function PaymentFormDialog({
  factura,
  open,
  onOpenChange,
  onSubmit,
  registradoPor,
}: PaymentFormDialogProps) {
  const [monto, setMonto] = useState<string>('');
  const [metodo, setMetodo] = useState<MetodoPago>('efectivo');
  const [referencia, setReferencia] = useState<string>('');
  const [notas, setNotas] = useState<string>('');
  const [errors, setErrors] = useState<string[]>([]);

  const montoPendiente = factura.total - factura.montoPagado;

  const handleSubmit = () => {
    const montoNum = parseFloat(monto);

    if (!monto || isNaN(montoNum)) {
      setErrors(['Ingrese un monto válido']);
      return;
    }

    const validation = validatePaymentAmount(montoNum, montoPendiente);

    if (!validation.valid) {
      setErrors([validation.error || 'Error de validación']);
      return;
    }

    setErrors([]);

    onSubmit({
      facturaId: factura.id,
      monto: montoNum,
      metodo,
      referencia: referencia || undefined,
      registradoPor,
      notas: notas || undefined,
    });

    // Reset form
    setMonto('');
    setReferencia('');
    setNotas('');
    onOpenChange(false);

    toast.success(`Pago de ${formatCurrency(montoNum)} registrado correctamente`);
  };

  // Check if invoice is anulado
  if (factura.estado === 'anulado') {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <AlertCircle className="h-5 w-5" />
              Factura Anulada
            </DialogTitle>
            <DialogDescription>
              No se pueden registrar pagos en facturas anuladas.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              Cerrar
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Receipt className="h-5 w-5" />
            Registrar Pago
          </DialogTitle>
          <DialogDescription>
            Factura: {factura.numero} - Saldo pendiente: {formatCurrency(montoPendiente)}
          </DialogDescription>
        </DialogHeader>

        {/* Invoice Status */}
        <div className="flex items-center gap-2 py-2">
          <span className="text-sm text-muted-foreground">Estado actual:</span>
          <Badge
            variant="outline"
            className={
              factura.estado === 'vencido'
                ? 'bg-red-100 text-red-700 border-red-300'
                : factura.estado === 'pago_parcial'
                ? 'bg-orange-100 text-orange-700 border-orange-300'
                : 'bg-yellow-100 text-yellow-700 border-yellow-300'
            }
          >
            {factura.estado === 'pendiente_pago' ? 'Pendiente' :
             factura.estado === 'pago_parcial' ? 'Pago Parcial' : 'Vencido'}
          </Badge>
        </div>

        {/* Amount Field */}
        <div className="space-y-2">
          <Label htmlFor="monto">Monto del Pago (S/.)</Label>
          <Input
            id="monto"
            type="number"
            step="0.01"
            min="1"
            max={montoPendiente}
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
            placeholder={`Max: ${montoPendiente.toFixed(2)}`}
          />
          <p className="text-xs text-muted-foreground">
            Saldo pendiente: {formatCurrency(montoPendiente)}
          </p>
        </div>

        {/* Method Field */}
        <div className="space-y-2">
          <Label htmlFor="metodo">Método de Pago</Label>
          <Select
            value={metodo}
            onValueChange={(value) => setMetodo(value as MetodoPago)}
          >
            <SelectTrigger id="metodo">
              <SelectValue placeholder="Seleccionar método" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(METODO_PAGO_CONFIG).map(([key, config]) => (
                <SelectItem key={key} value={key}>
                  {config.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Reference Field (conditional) */}
        {(metodo === 'tarjeta' || metodo === 'transferencia') && (
          <div className="space-y-2">
            <Label htmlFor="referencia">Referencia</Label>
            <Input
              id="referencia"
              value={referencia}
              onChange={(e) => setReferencia(e.target.value)}
              placeholder={
                metodo === 'tarjeta'
                  ? 'Número de tarjeta o transacción'
                  : 'ID de transferencia'
              }
            />
          </div>
        )}

        {/* Notes Field */}
        <div className="space-y-2">
          <Label htmlFor="notas">Notas (opcional)</Label>
          <Textarea
            id="notas"
            value={notas}
            onChange={(e) => setNotas(e.target.value)}
            placeholder="Observaciones del pago..."
            rows={2}
          />
        </div>

        {/* Errors */}
        {errors.length > 0 && (
          <div className="space-y-1">
            {errors.map((error, idx) => (
              <p key={idx} className="text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {error}
              </p>
            ))}
          </div>
        )}

        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Cancelar
          </DialogClose>
          <Button onClick={handleSubmit}>
            Registrar Pago
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}