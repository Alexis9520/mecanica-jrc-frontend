'use client';

import { CheckOutList } from '@/components/check-out/check-out-list';

export default function CheckOutPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Check-out</h1>
        <p className="text-muted-foreground">Entrega de órdenes completadas</p>
      </div>
      <CheckOutList />
    </div>
  );
}
