'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { OrdenServicio, EstadoAprobacion, ItemCotizacion } from '@/types';
import {
  formatCurrency,
  calculateIGV,
  calculateTotal,
} from '@/lib/facturacion-helpers';
import { useFacturacionStore } from '@/stores/facturacion-store';
import { MockPDFButton } from './mock-pdf-button';
import { MockShareLinkButton } from './mock-share-link-button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  CheckCircle,
  XCircle,
  FileText,
  Edit2,
} from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

interface QuoteDetailDialogProps {
  orden: OrdenServicio;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onApprove?: (ordenId: string) => void;
  onReject?: (ordenId: string) => void;
}

export function QuoteDetailDialog({
  orden,
  open,
  onOpenChange,
  onApprove,
  onReject,
}: QuoteDetailDialogProps) {
  const router = useRouter();
  const { addFactura } = useFacturacionStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editedManoObra, setEditedManoObra] = useState<ItemCotizacion[]>(
    orden.cotizacion?.manoObra || []
  );
  const [editedRepuestos, setEditedRepuestos] = useState<ItemCotizacion[]>(
    orden.cotizacion?.repuestos || []
  );

  const cotizacion = orden.cotizacion;
  const estadoAprobacion = orden.estadoAprobacion;

  // Recalculate totals when editing
  const subtotalManoObra = editedManoObra.reduce((sum, item) => sum + item.total, 0);
  const subtotalRepuestos = editedRepuestos.reduce((sum, item) => sum + item.total, 0);
  const subtotal = subtotalManoObra + subtotalRepuestos;
  const impuesto = calculateIGV(subtotal);
  const total = calculateTotal(subtotal);

  const handleGenerateInvoice = () => {
    if (!cotizacion || estadoAprobacion !== 'aprobado') {
      toast.error('Solo se pueden generar facturas de cotizaciones aprobadas');
      return;
    }

    const factura = addFactura({
      ordenId: orden.id,
      clienteId: orden.clienteId,
      activoId: orden.activoId,
      cotizacionId: cotizacion.id,
      manoObra: cotizacion.manoObra,
      repuestos: cotizacion.repuestos,
      subtotal: cotizacion.subtotal,
      impuesto: cotizacion.impuesto,
      total: cotizacion.total,
    });

    toast.success(`Factura ${factura.numero} generada correctamente`);
    onOpenChange(false);
    router.push(`/facturacion/facturas/${factura.id}`);
  };

  const handleApprove = () => {
    if (onApprove) {
      onApprove(orden.id);
      toast.success('Cotización aprobada');
    }
  };

  const handleReject = () => {
    if (onReject) {
      onReject(orden.id);
      toast.error('Cotización rechazada');
    }
  };

  if (!cotizacion) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Cotización - {orden.numero}
          </DialogTitle>
          <DialogDescription>
            {orden.motivoIngreso}
          </DialogDescription>
        </DialogHeader>

        {/* Estado Badge */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Estado:</span>
          {estadoAprobacion === 'pendiente' && (
            <Badge variant="outline" className="bg-yellow-100 text-yellow-700 border-yellow-300">
              Pendiente
            </Badge>
          )}
          {estadoAprobacion === 'aprobado' && (
            <Badge variant="outline" className="bg-green-100 text-green-700 border-green-300">
              Aprobado
            </Badge>
          )}
          {estadoAprobacion === 'rechazado' && (
            <Badge variant="outline" className="bg-red-100 text-red-700 border-red-300">
              Rechazado
            </Badge>
          )}
        </div>

        {/* Mano de Obra Table */}
        <div className="space-y-2">
          <h4 className="font-medium text-sm">Mano de Obra</h4>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Descripción</TableHead>
                <TableHead className="text-right">Cantidad</TableHead>
                <TableHead className="text-right">Precio Unit.</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(isEditing ? editedManoObra : cotizacion.manoObra).map((item, idx) => (
                <TableRow key={idx}>
                  <TableCell>{item.descripcion}</TableCell>
                  <TableCell className="text-right">{item.cantidad}</TableCell>
                  <TableCell className="text-right">
                    {formatCurrency(item.precioUnitario)}
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(item.total)}
                  </TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell colSpan={3} className="text-right font-medium">
                  Subtotal Mano de Obra
                </TableCell>
                <TableCell className="text-right font-medium">
                  {formatCurrency(subtotalManoObra)}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>

        {/* Repuestos Table */}
        <div className="space-y-2">
          <h4 className="font-medium text-sm">Repuestos</h4>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Descripción</TableHead>
                <TableHead className="text-right">Cantidad</TableHead>
                <TableHead className="text-right">Precio Unit.</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(isEditing ? editedRepuestos : cotizacion.repuestos).map((item, idx) => (
                <TableRow key={idx}>
                  <TableCell>{item.descripcion}</TableCell>
                  <TableCell className="text-right">{item.cantidad}</TableCell>
                  <TableCell className="text-right">
                    {formatCurrency(item.precioUnitario)}
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(item.total)}
                  </TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell colSpan={3} className="text-right font-medium">
                  Subtotal Repuestos
                </TableCell>
                <TableCell className="text-right font-medium">
                  {formatCurrency(subtotalRepuestos)}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>

        {/* Totals */}
        <div className="rounded-lg border p-4 space-y-2 bg-muted/50">
          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>IGV (18%)</span>
            <span>{formatCurrency(impuesto)}</span>
          </div>
          <div className="flex justify-between font-medium text-lg pt-2 border-t">
            <span>Total</span>
            <span className="text-primary">{formatCurrency(total)}</span>
          </div>
          <div className="flex justify-between text-sm text-muted-foreground pt-1">
            <span>Válido hasta</span>
            <span>
              {format(new Date(cotizacion.validoHasta), 'dd MMM yyyy', { locale: es })}
            </span>
          </div>
        </div>

        {/* Mock Buttons */}
        <div className="flex items-center gap-2">
          <MockPDFButton />
          <MockShareLinkButton />
        </div>

        <DialogFooter className="flex flex-wrap gap-2">
          {/* Edit Button (for pending quotes) */}
          {estadoAprobacion === 'pendiente' && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditing(!isEditing)}
            >
              <Edit2 className="h-4 w-4" />
              {isEditing ? 'Cancelar Edición' : 'Editar'}
            </Button>
          )}

          {/* Approve/Reject Buttons (for pending quotes) */}
          {estadoAprobacion === 'pendiente' && (
            <>
              <Button
                variant="default"
                size="sm"
                onClick={handleApprove}
                className="bg-green-600 hover:bg-green-700"
              >
                <CheckCircle className="h-4 w-4" />
                Aprobar
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={handleReject}
              >
                <XCircle className="h-4 w-4" />
                Rechazar
              </Button>
            </>
          )}

          {/* Generate Invoice Button (for approved quotes) */}
          {estadoAprobacion === 'aprobado' && (
            <Button
              variant="default"
              size="sm"
              onClick={handleGenerateInvoice}
            >
              <FileText className="h-4 w-4" />
              Generar Factura
            </Button>
          )}

          <DialogClose render={<Button variant="outline" size="sm" />}>
            Cerrar
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}