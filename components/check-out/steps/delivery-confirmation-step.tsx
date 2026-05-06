'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useCheckOutStore } from '@/stores/checkout-store';
import { PackageCheck, User } from 'lucide-react';

interface DeliveryConfirmationStepProps {
  onNext: () => void;
  onPrev: () => void;
}

export function DeliveryConfirmationStep({ onNext, onPrev }: DeliveryConfirmationStepProps) {
  const setEntregadoA = useCheckOutStore((state) => state.setEntregadoA);
  const entregadoA = useCheckOutStore((state) => state.entregadoA);
  const order = useCheckOutStore((state) => state.order);
  
  const [nombre, setNombre] = useState(entregadoA);

  const handleNombreChange = (value: string) => {
    setNombre(value);
    setEntregadoA(value);
  };

  const isComplete = entregadoA.length >= 3;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <PackageCheck className="h-5 w-5 text-red-400" />
        <h2 className="text-xl font-semibold text-white">Confirmar Entrega</h2>
      </div>

      <Card className="p-4 glass-card">
        {/* Delivery info */}
        <div className="mb-4">
          <p className="text-sm text-muted-foreground mb-2">
            Orden: <span className="text-white">{order?.numero}</span>
          </p>
        </div>

        {/* Recipient name */}
        <div className="mb-4">
          <label className="text-sm text-muted-foreground mb-2 block">
            Nombre de quien recibe
          </label>
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Nombre completo"
              value={nombre}
              onChange={(e) => handleNombreChange(e.target.value)}
            />
          </div>
        </div>

        {/* Signature placeholder */}
        <div className="mb-4">
          <label className="text-sm text-muted-foreground mb-2 block">Firma (opcional)</label>
          <div className="h-20 border border-white/[0.06] rounded-lg bg-white/[0.02] flex items-center justify-center">
            <p className="text-sm text-neutral-500">Área de firma</p>
          </div>
        </div>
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