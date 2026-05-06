'use client';

import { CheckInWizard } from '@/components/check-in/check-in-wizard';
import { ClipboardSignature } from 'lucide-react';

export default function CheckInPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-2xl glass-card border-white/[0.06] p-6 sm:p-8 animate-fade-in">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 via-red-500 to-red-600" />
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="p-3 bg-red-500/10 rounded-xl border border-red-500/20 shrink-0">
            <ClipboardSignature className="h-8 w-8 text-red-500" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Check-in Vehicular
            </h1>
            <p className="text-sm text-neutral-400 mt-1">
              Asistente guiado para la creación de una nueva orden de servicio y recepción de activos.
            </p>
          </div>
        </div>
      </div>

      <div className="animate-slide-in-up" style={{ animationDelay: '100ms' }}>
        <CheckInWizard />
      </div>
    </div>
  );
}