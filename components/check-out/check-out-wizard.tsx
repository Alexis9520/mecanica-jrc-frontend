'use client';

import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { WizardStepper } from '@/components/forms/wizard-stepper';
import { WorkVerificationStep } from './steps/work-verification-step';
import { QualityControlStep } from './steps/quality-control-step';
import { PaymentStep } from './steps/payment-step';
import { DeliveryConfirmationStep } from './steps/delivery-confirmation-step';
import { SatisfactionSurveyStep } from './steps/satisfaction-survey-step';
import { useCheckOutStore } from '@/stores/checkout-store';
import { useKanbanStore } from '@/stores/kanban-store';
import { useUser } from '@/stores/auth-store';
import { toast } from 'sonner';
import type { OrdenServicio } from '@/types';

const STEPS = [
  { number: 1, title: 'Trabajo', description: 'Verificar trabajo realizado' },
  { number: 2, title: 'Calidad', description: 'Control de calidad' },
  { number: 3, title: 'Pago', description: 'Registrar pago' },
  { number: 4, title: 'Entrega', description: 'Confirmar entrega' },
  { number: 5, title: 'Survey', description: 'Encuesta satisfacción' },
];

interface CheckOutWizardProps {
  order: OrdenServicio;
  open: boolean;
  onComplete: () => void;
  onClose: () => void;
}

export function CheckOutWizard({ order, open, onComplete, onClose }: CheckOutWizardProps) {
  const user = useUser();
  const setOrder = useCheckOutStore((state) => state.setOrder);
  const currentStep = useCheckOutStore((state) => state.currentStep);
  const nextStep = useCheckOutStore((state) => state.nextStep);
  const prevStep = useCheckOutStore((state) => state.prevStep);
  const reset = useCheckOutStore((state) => state.reset);
  const moveOrder = useKanbanStore((state) => state.moveOrder);

  useEffect(() => {
    if (open && order) {
      setOrder(order);
    }
  }, [open, order, setOrder]);

  const handleNext = () => nextStep();
  const handlePrev = () => prevStep();

  const handleComplete = () => {
    if (!user) return;
    
    // Move order to entregado state
    moveOrder(order.id, 'entregado', user.id);
    
    toast.success('Entrega completada', {
      description: `Orden ${order.numero} entregada exitosamente`,
    });
    
    reset();
    onComplete();
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <WorkVerificationStep onNext={handleNext} />;
      case 2:
        return <QualityControlStep onNext={handleNext} onPrev={handlePrev} />;
      case 3:
        return <PaymentStep onNext={handleNext} onPrev={handlePrev} />;
      case 4:
        return <DeliveryConfirmationStep onNext={handleNext} onPrev={handlePrev} />;
      case 5:
        return <SatisfactionSurveyStep onComplete={handleComplete} onPrev={handlePrev} />;
      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl glass-card">
        <DialogHeader>
          <DialogTitle>Check-out: {order.numero}</DialogTitle>
        </DialogHeader>

        <WizardStepper steps={STEPS} currentStep={currentStep} />

        <div className="mt-6">
          {renderStep()}
        </div>
      </DialogContent>
    </Dialog>
  );
}