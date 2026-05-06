'use client';

import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface Step {
  number: number;
  title: string;
  description: string;
}

interface WizardStepperProps {
  steps: Step[];
  currentStep: number;
}

export function WizardStepper({ steps, currentStep }: WizardStepperProps) {
  return (
    <div className="flex items-center justify-between overflow-x-auto pb-14 pt-4 px-2 -mx-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      <div className="flex justify-between w-full min-w-[600px] mx-auto px-2">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center group flex-1 last:flex-none">
            <div className="flex flex-col items-center relative">
              {/* Step Circle */}
              <div
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 z-10',
                  currentStep > step.number
                    ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
                    : currentStep === step.number
                    ? 'bg-red-500/20 border-2 border-red-500 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.2)]'
                    : 'bg-white/[0.03] border border-white/[0.1] text-neutral-500'
                )}
              >
                {currentStep > step.number ? (
                  <Check className="h-5 w-5 animate-scale-in" />
                ) : (
                  <span className="text-sm font-bold">{step.number}</span>
                )}
              </div>
              
              {/* Text labels */}
              <div className="absolute top-12 flex flex-col items-center w-28 text-center">
                <p className={cn(
                  'text-xs font-semibold tracking-wide transition-colors duration-300',
                  currentStep >= step.number ? 'text-white' : 'text-neutral-500'
                )}>
                  {step.title}
                </p>
                <p className={cn(
                  'text-[10px] transition-colors duration-300 mt-0.5',
                  currentStep >= step.number ? 'text-neutral-400' : 'text-neutral-600'
                )}>
                  {step.description}
                </p>
              </div>
            </div>
            
            {/* Connecting Line */}
            {index < steps.length - 1 && (
              <div className="flex-1 h-[2px] mx-2 sm:mx-4 relative overflow-hidden rounded-full bg-white/[0.05]">
                <div 
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-red-600 to-red-400 transition-all duration-500 ease-out"
                  style={{ width: currentStep > step.number ? '100%' : '0%' }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}