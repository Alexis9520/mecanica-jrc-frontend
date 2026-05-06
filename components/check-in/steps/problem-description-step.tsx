'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCheckInStore } from '@/stores/checkin-store';
import { ORDER_PRIORITIES } from '@/lib/constants';
import type { PrioridadOrden } from '@/types';
import { ArrowDown, Minus, ArrowUp, AlertTriangle } from 'lucide-react';

interface ProblemDescriptionStepProps {
  onNext: () => void;
  onPrev: () => void;
}

const PRIORIDAD_ICONS = {
  baja: ArrowDown,
  normal: Minus,
  alta: ArrowUp,
  urgente: AlertTriangle,
};

export function ProblemDescriptionStep({ onNext, onPrev }: ProblemDescriptionStepProps) {
  const motivoIngreso = useCheckInStore((state) => state.motivoIngreso);
  const descripcionProblema = useCheckInStore((state) => state.descripcionProblema);
  const prioridad = useCheckInStore((state) => state.prioridad);
  const setMotivoIngreso = useCheckInStore((state) => state.setMotivoIngreso);
  const setDescripcionProblema = useCheckInStore((state) => state.setDescripcionProblema);
  const setPrioridad = useCheckInStore((state) => state.setPrioridad);
  
  const [localMotivo, setLocalMotivo] = useState(motivoIngreso);
  const [localDescripcion, setLocalDescripcion] = useState(descripcionProblema);
  const [localPrioridad, setLocalPrioridad] = useState<PrioridadOrden>(prioridad);

  useEffect(() => {
    setMotivoIngreso(localMotivo);
    setDescripcionProblema(localDescripcion);
    setPrioridad(localPrioridad);
  }, [localMotivo, localDescripcion, localPrioridad, setMotivoIngreso, setDescripcionProblema, setPrioridad]);

  const isFormValid = localMotivo.length >= 5 && localDescripcion.length >= 20;

  const handleContinue = () => {
    if (isFormValid) {
      onNext();
    }
  };

  const handleSelectPrioridad = (p: PrioridadOrden) => {
    setLocalPrioridad(p);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-white">Descripción del Problema</h2>
        
        {/* Motivo de ingreso */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-white">
            Motivo de ingreso (mín. 5 caracteres)
          </label>
          <Textarea
            placeholder="Ej: Revisión del motor, cambio de frenos, diagnóstico eléctrico..."
            value={localMotivo}
            onChange={(e) => setLocalMotivo(e.target.value)}
            rows={2}
            className="bg-white/[0.03] border-white/[0.06] focus:border-red-500/50 focus:ring-red-500/20 text-white placeholder:text-neutral-600 transition-all duration-300 resize-none"
          />
          <p className="text-xs text-muted-foreground">
            {localMotivo.length}/500 caracteres
          </p>
        </div>

        {/* Descripción del problema */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-white">
            Descripción detallada del problema (mín. 20 caracteres)
          </label>
          <Textarea
            placeholder="Describe el problema en detalle: síntomas, cuando ocurre, condiciones, etc..."
            value={localDescripcion}
            onChange={(e) => setLocalDescripcion(e.target.value)}
            rows={4}
            className="bg-white/[0.03] border-white/[0.06] focus:border-red-500/50 focus:ring-red-500/20 text-white placeholder:text-neutral-600 transition-all duration-300 resize-none"
          />
          <p className="text-xs text-muted-foreground">
            {localDescripcion.length}/2000 caracteres
          </p>
        </div>

        {/* Prioridad */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-white">Prioridad</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {(Object.keys(ORDER_PRIORITIES) as PrioridadOrden[]).map((p) => {
              const config = ORDER_PRIORITIES[p];
              const Icon = PRIORIDAD_ICONS[p];
              const isSelected = localPrioridad === p;
              return (
                  <Card
                    key={p}
                    className={`p-3 cursor-pointer transition-all duration-300 glass-card ${
                      isSelected
                        ? 'border-red-500/50 bg-red-500/5 shadow-[0_0_15px_rgba(239,68,68,0.05)]'
                        : 'hover:bg-red-500/10 hover:border-red-500/30'
                    }`}
                    onClick={() => handleSelectPrioridad(p)}
                  >
                  <div className="flex items-center gap-2">
                    <Icon className={`h-4 w-4 ${config.color}`} />
                    <span className="text-sm font-medium text-white">{config.label}</span>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      {/* Validation message */}
      {!isFormValid && (
        <p className="text-sm text-yellow-500">
          Por favor complete el motivo (mín. 5 caracteres) y la descripción (mín. 20 caracteres)
        </p>
      )}

      {/* Navigation */}
      <div className="flex justify-between pt-4 border-t border-white/[0.04]">
        <Button variant="outline" onClick={onPrev} className="glass-button min-w-32">
          Atrás
        </Button>
        <Button
          onClick={handleContinue}
          disabled={!isFormValid}
          className="bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-900/20 min-w-32 transition-all duration-300"
        >
          Continuar
        </Button>
      </div>
    </div>
  );
}