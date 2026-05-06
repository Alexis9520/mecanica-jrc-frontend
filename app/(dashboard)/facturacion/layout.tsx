'use client';

import { ReactNode } from 'react';

interface FacturacionLayoutProps {
  children: ReactNode;
}

export default function FacturacionLayout({
  children,
}: FacturacionLayoutProps) {
  return (
    <div className="flex flex-col gap-4 p-4 md:p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Facturación</h1>
      </div>
      {children}
    </div>
  );
}