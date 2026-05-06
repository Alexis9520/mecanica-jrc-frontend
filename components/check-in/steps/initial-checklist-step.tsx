'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { useCheckInStore } from '@/stores/checkin-store';
import { CHECKLIST_ITEMS_DIAGNOSTICO } from '@/lib/constants';
import { generateId } from '@/lib/generators';
import type { ChecklistItem, ChecklistItemDefinition } from '@/types';
import { ClipboardCheck } from 'lucide-react';

interface InitialChecklistStepProps {
  onNext: () => void;
  onPrev: () => void;
}

export function InitialChecklistStep({ onNext, onPrev }: InitialChecklistStepProps) {
  const checklistInicial = useCheckInStore((state) => state.checklistInicial);
  const setChecklistInicial = useCheckInStore((state) => state.setChecklistInicial);
  const toggleChecklistItem = useCheckInStore((state) => state.toggleChecklistItem);
  
  const [localChecklist, setLocalChecklist] = useState<ChecklistItem[]>(() => {
    if (checklistInicial.length > 0) {
      return checklistInicial;
    }
    // Initialize checklist from constants
    return CHECKLIST_ITEMS_DIAGNOSTICO.map((item: ChecklistItemDefinition) => ({
      id: generateId('chk'),
      item: item.item,
      checked: false,
      requerido: item.requerido,
      observacion: '',
    }));
  });

  useEffect(() => {
    setChecklistInicial(localChecklist);
  }, [localChecklist, setChecklistInicial]);

  const handleToggle = (itemId: string) => {
    setLocalChecklist(prev => prev.map(item =>
      item.id === itemId ? { ...item, checked: !item.checked } : item
    ));
  };

  const handleObservacionChange = (itemId: string, observacion: string) => {
    setLocalChecklist(prev => prev.map(item =>
      item.id === itemId ? { ...item, observacion } : item
    ));
  };

  const allRequiredChecked = localChecklist
    .filter(item => item.requerido)
    .every(item => item.checked);

  const handleContinue = () => {
    if (allRequiredChecked) {
      onNext();
    }
  };

  const checkedCount = localChecklist.filter(item => item.checked).length;
  const totalRequired = localChecklist.filter(item => item.requerido).length;

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-white">Inspección Inicial</h2>
        <p className="text-muted-foreground">
          Verifica los items requeridos antes de continuar
        </p>

        {/* Progress indicator */}
        <div className="flex items-center gap-2 p-4 rounded-xl bg-red-500/10 border border-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.05)]">
          <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center shrink-0">
            <ClipboardCheck className="h-4 w-4 text-red-400" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-white">
                {checkedCount}/{localChecklist.length} items verificados
              </span>
              {allRequiredChecked && (
                <span className="text-xs font-semibold text-green-400 animate-in fade-in duration-300">
                  ✓ Listos
                </span>
              )}
            </div>
            <div className="h-1.5 w-full bg-white/[0.05] rounded-full mt-2 overflow-hidden">
              <div 
                className="h-full bg-red-500 transition-all duration-500 ease-out" 
                style={{ width: `${(checkedCount / localChecklist.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Checklist items */}
        <div className="space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
          {localChecklist.map((item, index) => (
            <Card key={item.id} className={`p-4 transition-all duration-300 glass-card ${item.checked ? 'border-red-500/30 bg-red-500/5' : 'hover:bg-white/[0.02]'}`}>
              <div className="flex items-start gap-3">
                <Checkbox
                  id={item.id}
                  checked={item.checked}
                  onCheckedChange={() => handleToggle(item.id)}
                  className="mt-1 data-[state=checked]:bg-red-500 data-[state=checked]:text-white data-[state=checked]:border-red-500"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <label
                      htmlFor={item.id}
                      className="text-sm font-medium text-white cursor-pointer select-none"
                    >
                      {item.item}
                    </label>
                    {item.requerido && (
                      <span className="text-xs text-red-400 font-bold">*</span>
                    )}
                  </div>
                  {item.checked && (
                    <div className="mt-3 animate-in fade-in slide-in-from-top-1 duration-200">
                      <Input
                        placeholder="Observación (opcional)"
                        value={item.observacion || ''}
                        onChange={(e) => handleObservacionChange(item.id, e.target.value)}
                        className="text-sm bg-black/20 border-white/[0.06] focus:border-red-500/50 focus:ring-red-500/20 text-white transition-all duration-300"
                      />
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Required items warning */}
        {!allRequiredChecked && (
          <p className="text-sm text-yellow-500">
            Debes verificar todos los items requeridos (marcados con *)
          </p>
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between pt-4 border-t border-white/[0.04]">
        <Button variant="outline" onClick={onPrev} className="glass-button min-w-32">
          Atrás
        </Button>
        <Button
          onClick={handleContinue}
          disabled={!allRequiredChecked}
          className="bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-900/20 min-w-32 transition-all duration-300"
        >
          Continuar
        </Button>
      </div>
    </div>
  );
}