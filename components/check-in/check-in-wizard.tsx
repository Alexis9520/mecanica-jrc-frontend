'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { WizardStepper } from '@/components/forms/wizard-stepper';
import { ClientSearchStep } from '@/components/check-in/steps/client-search-step';
import { AssetSelectStep } from '@/components/check-in/steps/asset-select-step';
import { ProblemDescriptionStep } from '@/components/check-in/steps/problem-description-step';
import { InitialChecklistStep } from '@/components/check-in/steps/initial-checklist-step';
import { ConfirmationStep } from '@/components/check-in/steps/confirmation-step';
import { useCheckInStore } from '@/stores/checkin-store';
import { useKanbanStore } from '@/stores/kanban-store';
import { useUser } from '@/stores/auth-store';
import { toast } from 'sonner';

const STEPS = [
  { number: 1, title: 'Cliente', description: 'Buscar o crear cliente' },
  { number: 2, title: 'Activo', description: 'Seleccionar activo' },
  { number: 3, title: 'Problema', description: 'Describir problema' },
  { number: 4, title: 'Checklist', description: 'Inspección inicial' },
  { number: 5, title: 'Confirmar', description: 'Crear orden' },
];

export function CheckInWizard() {
  const router = useRouter();
  const user = useUser();
  const currentStep = useCheckInStore((state) => state.currentStep);
  const nextStep = useCheckInStore((state) => state.nextStep);
  const prevStep = useCheckInStore((state) => state.prevStep);
  const reset = useCheckInStore((state) => state.reset);
  const createOrder = useCheckInStore((state) => state.createOrder);
  const addOrder = useKanbanStore((state) => state.addOrder);
  const initialize = useKanbanStore((state) => state.initialize);
  
  // Initialize kanban store if not done
  useEffect(() => {
    initialize();
  }, [initialize]);

  const handleNext = () => {
    if (currentStep < 5) {
      nextStep();
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      prevStep();
    }
  };

  const handleComplete = () => {
    if (!user) {
      toast.error('Error', {
        description: 'Usuario no autenticado',
      });
      return;
    }
    
    // Create order and add to kanban
    const orderData = createOrder(user.id);
    if (orderData) {
      addOrder(orderData);
      
      toast.success('Orden creada', {
        description: `Orden ${orderData.numero} creada exitosamente`,
      });
      
      reset();
      router.push('/kanban');
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <ClientSearchStep onNext={handleNext} />;
      case 2:
        return <AssetSelectStep onNext={handleNext} onPrev={handlePrev} />;
      case 3:
        return <ProblemDescriptionStep onNext={handleNext} onPrev={handlePrev} />;
      case 4:
        return <InitialChecklistStep onNext={handleNext} onPrev={handlePrev} />;
      case 5:
        return <ConfirmationStep onComplete={handleComplete} onPrev={handlePrev} />;
      default:
        return null;
    }
  };

  return (
    <Card className="glass-card">
      <CardContent className="p-6">
        <WizardStepper steps={STEPS} currentStep={currentStep} />
        
        <div className="mt-8">
          {renderStep()}
        </div>
      </CardContent>
    </Card>
  );
}