'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { useCheckOutStore } from '@/stores/checkout-store';
import { CHECKLIST_ITEMS_CALIDAD } from '@/lib/constants';
import { generateId } from '@/lib/generators';
import type { ChecklistItem } from '@/types';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

interface QualityControlStepProps {
  onNext: () => void;
  onPrev: () => void;
}

export function QualityControlStep({ onNext, onPrev }: QualityControlStepProps) {
  const order = useCheckOutStore((state) => state.order);
  const setChecklistCalidad = useCheckOutStore((state) => state.setChecklistCalidad);
  const setAprobadoCalidad = useCheckOutStore((state) => state.setAprobadoCalidad);
  const aprobadoCalidad = useCheckOutStore((state) => state.aprobadoCalidad);
  
  // Initialize checklist from constants with proper structure
  const [checklist, setChecklist] = useState<ChecklistItem[]>(() => 
    CHECKLIST_ITEMS_CALIDAD.map((item, index) => ({
      id: generateId('qc'),
      item: item.item,
      checked: false,
      observacion: '',
      requerido: item.requerido,
    }))
  );

  // Check if all required items are checked
  const allRequiredChecked = checklist.filter(i => i.requerido).every(item => item.checked);

  // Update store when checklist changes
  useEffect(() => {
    setAprobadoCalidad(allRequiredChecked);
  }, [allRequiredChecked, setAprobadoCalidad]);

  const handleCheckItem = (id: string, checked: boolean) => {
    const updated = checklist.map(item =>
      item.id === id ? { ...item, checked } : item
    );
    setChecklist(updated);
  };

  const handleObservacion = (id: string, observacion: string) => {
    const updated = checklist.map(item =>
      item.id === id ? { ...item, observacion } : item
    );
    setChecklist(updated);
  };

  const handleContinue = () => {
    setChecklistCalidad(checklist);
    onNext();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <ShieldCheck className="h-5 w-5 text-red-400" />
        <h2 className="text-xl font-semibold text-white">Control de Calidad</h2>
      </div>

      <Card className="p-4 glass-card">
        <p className="text-sm text-muted-foreground mb-4">
          Verifica que cada item esté completado correctamente. Los items requeridos (*) deben ser aprobados.
        </p>

        <div className="space-y-3">
          {checklist.map((item) => (
            <div key={item.id} className="flex items-start gap-3">
              <Checkbox
                checked={item.checked}
                onCheckedChange={(checked) => handleCheckItem(item.id, checked as boolean)}
              />
              <div className="flex-1">
                <p className={`text-sm ${item.checked ? 'text-white' : 'text-muted-foreground'}`}>
                  {item.item}
                  {item.requerido && <span className="text-red-400 ml-1">*</span>}
                </p>
                {item.checked && (
                  <Input
                    placeholder="Observación (opcional)"
                    value={item.observacion}
                    onChange={(e) => handleObservacion(item.id, e.target.value)}
                    className="mt-2 h-8 text-sm"
                  />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Status */}
        <div className="mt-4 flex items-center gap-2">
          {aprobadoCalidad ? (
            <CheckCircle2 className="h-5 w-5 text-green-500" />
          ) : (
            <CheckCircle2 className="h-5 w-5 text-muted-foreground" />
          )}
          <span className={`text-sm ${aprobadoCalidad ? 'text-green-500' : 'text-muted-foreground'}`}>
            {aprobadoCalidad ? 'Todos los items requeridos aprobados' : 'Completa todos los items requeridos'}
          </span>
        </div>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrev} className="glass-button">
          Atrás
        </Button>
        <Button
          onClick={handleContinue}
          disabled={!aprobadoCalidad}
          className="bg-red-500 hover:bg-purple-600"
        >
          Continuar
        </Button>
      </div>
    </div>
  );
}