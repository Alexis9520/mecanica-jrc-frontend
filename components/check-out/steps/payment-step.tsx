'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCheckOutStore } from '@/stores/checkout-store';
import { formatCurrency } from '@/lib/formatters';
import type { MetodoPago } from '@/types';
import { CreditCard, DollarSign, Receipt } from 'lucide-react';

interface PaymentStepProps {
  onNext: () => void;
  onPrev: () => void;
}

const METODOS_PAGO: { value: MetodoPago; label: string; icon: React.ReactNode }[] = [
  { value: 'efectivo', label: 'Efectivo', icon: <DollarSign className="h-4 w-4" /> },
  { value: 'tarjeta', label: 'Tarjeta', icon: <CreditCard className="h-4 w-4" /> },
  { value: 'transferencia', label: 'Transferencia', icon: <Receipt className="h-4 w-4" /> },
  { value: 'credito', label: 'Crédito', icon: <CreditCard className="h-4 w-4" /> },
];

export function PaymentStep({ onNext, onPrev }: PaymentStepProps) {
  const order = useCheckOutStore((state) => state.order);
  const setMetodoPago = useCheckOutStore((state) => state.setMetodoPago);
  const setMontoRecibido = useCheckOutStore((state) => state.setMontoRecibido);
  const metodoPago = useCheckOutStore((state) => state.metodoPago);
  const montoRecibido = useCheckOutStore((state) => state.montoRecibido);
  
  const [montoInput, setMontoInput] = useState('');

  const expectedAmount = order?.cotizacion?.total || 0;

  const handleMetodoChange = (value: MetodoPago | null) => {
    if (value) {
      setMetodoPago(value);
    }
  };

  const handleMontoChange = (value: string) => {
    const numValue = parseFloat(value) || 0;
    setMontoInput(value);
    setMontoRecibido(numValue);
  };

  const isComplete = metodoPago && montoRecibido >= expectedAmount;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Receipt className="h-5 w-5 text-red-400" />
        <h2 className="text-xl font-semibold text-white">Registrar Pago</h2>
      </div>

      <Card className="p-4 glass-card">
        {/* Expected amount */}
        <div className="flex justify-between items-center mb-4">
          <span className="text-muted-foreground">Monto esperado:</span>
          <span className="text-xl font-bold text-white">
            {formatCurrency(expectedAmount)}
          </span>
        </div>

        {/* Payment method */}
        <div className="mb-4">
          <label className="text-sm text-muted-foreground mb-2 block">Método de pago</label>
          <Select value={metodoPago} onValueChange={handleMetodoChange}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar método" />
            </SelectTrigger>
            <SelectContent>
              {METODOS_PAGO.map((m) => (
                <SelectItem key={m.value} value={m.value}>
                  <div className="flex items-center gap-2">
                    {m.icon}
                    {m.label}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Amount received */}
        <div className="mb-4">
          <label className="text-sm text-muted-foreground mb-2 block">Monto recibido</label>
          <Input
            type="number"
            placeholder="0.00"
            value={montoInput}
            onChange={(e) => handleMontoChange(e.target.value)}
          />
        </div>

        {/* Status */}
        {montoRecibido > 0 && (
          <div className={`text-sm ${isComplete ? 'text-green-500' : 'text-orange-500'}`}>
            {isComplete ? 'Pago completo' : `Falta: ${formatCurrency(expectedAmount - montoRecibido)}`}
          </div>
        )}
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrev} className="glass-button">
          Atrás
        </Button>
        <Button
          onClick={onNext}
          disabled={!isComplete}
          className="bg-red-500 hover:bg-purple-600"
        >
          Continuar
        </Button>
      </div>
    </div>
  );
}