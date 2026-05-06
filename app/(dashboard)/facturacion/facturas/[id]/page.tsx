'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { useFacturacionStore } from '@/stores/facturacion-store';
import { mockClients, mockAssets } from '@/data';
import type { PagoCreate } from '@/types';
import { InvoiceDetailCard, PaymentFormDialog } from '@/components/facturacion';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Receipt } from 'lucide-react';

interface InvoiceDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function InvoiceDetailPage({ params }: InvoiceDetailPageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { getFacturaById, addPago, initialize, initialized } = useFacturacionStore();

  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);

  // Initialize store
  useEffect(() => {
    if (!initialized) {
      initialize();
    }
  }, [initialized, initialize]);

  const factura = getFacturaById(id);

  // Get client and asset names
  const client = mockClients.find((c) => c.id === factura?.clienteId);
  const asset = mockAssets.find((a) => a.id === factura?.activoId);

  if (!factura) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-12">
        <Receipt className="h-12 w-12 text-muted-foreground" />
        <p className="text-muted-foreground">Factura no encontrada</p>
        <Button variant="outline" onClick={() => router.push('/facturacion/facturas')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver a Facturas
        </Button>
      </div>
    );
  }

  const handlePaymentSubmit = (data: PagoCreate) => {
    try {
      addPago({
        ...data,
        facturaId: factura.id,
        registradoPor: 'user-001', // Mock user ID
      });
      setPaymentDialogOpen(false);
    } catch (error) {
      console.error('Error recording payment:', error);
    }
  };

  return (
    <div className="space-y-4">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => router.push('/facturacion/facturas')}
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Volver a Facturas
      </Button>

      {/* Invoice Detail */}
      <InvoiceDetailCard
        factura={factura}
        clienteNombre={client?.nombre}
        activoNombre={asset?.nombre}
        onRecordPayment={() => setPaymentDialogOpen(true)}
      />

      {/* Payment Form Dialog */}
      <PaymentFormDialog
        factura={factura}
        open={paymentDialogOpen}
        onOpenChange={setPaymentDialogOpen}
        onSubmit={handlePaymentSubmit}
        registradoPor="user-001"
      />
    </div>
  );
}