'use client';

import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import type { Factura } from '@/types';
import {
  formatCurrency,
  computeInvoiceBalance,
} from '@/lib/facturacion-helpers';
import { InvoiceStatusBadge } from './invoice-status-badge';
import { PaymentHistoryList } from './payment-history-list';
import { MockPDFButton } from './mock-pdf-button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';
import { Receipt, Calendar, User, Package } from 'lucide-react';

interface InvoiceDetailCardProps {
  factura: Factura;
  clienteNombre?: string;
  activoNombre?: string;
  onRecordPayment?: () => void;
}

export function InvoiceDetailCard({
  factura,
  clienteNombre,
  activoNombre,
  onRecordPayment,
}: InvoiceDetailCardProps) {
  const balance = computeInvoiceBalance(factura);

  return (
    <div className="space-y-4">
      {/* Header Card */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <CardTitle className="flex items-center gap-2">
                <Receipt className="h-5 w-5" />
                {factura.numero}
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                {factura.observaciones || 'Sin observaciones'}
              </p>
            </div>
            <InvoiceStatusBadge estado={factura.estado} />
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Cliente</p>
              <p className="font-medium">{clienteNombre || factura.clienteId}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Package className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Activo</p>
              <p className="font-medium">{activoNombre || factura.activoId}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Fecha Emisión</p>
              <p className="font-medium">
                {format(new Date(factura.fechaEmision), 'dd MMM yyyy', { locale: es })}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Fecha Vencimiento</p>
              <p className="font-medium">
                {format(new Date(factura.fechaVencimiento), 'dd MMM yyyy', { locale: es })}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Items Tables */}
      {factura.manoObra.length > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Mano de Obra</CardTitle>
          </CardHeader>
          <CardContent>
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
                {factura.manoObra.map((item, idx) => (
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
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {factura.repuestos.length > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Repuestos</CardTitle>
          </CardHeader>
          <CardContent>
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
                {factura.repuestos.map((item, idx) => (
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
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Balance Summary */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Resumen de Pago</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total Factura</span>
            <span className="font-medium">{formatCurrency(factura.total)}</span>
          </div>
          <Separator />
          <div className="flex justify-between">
            <span className="text-muted-foreground">Monto Pagado</span>
            <span className="font-medium text-green-600">
              {formatCurrency(balance.montoPagado)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Monto Pendiente</span>
            <span className="font-medium text-red-600">
              {formatCurrency(balance.montoPendiente)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Porcentaje Pagado</span>
            <span className="font-medium">{balance.porcentajePagado}%</span>
          </div>

          {/* Payment Button (if not fully paid or anulado) */}
          {factura.estado !== 'pagado' && factura.estado !== 'anulado' && onRecordPayment && (
            <div className="pt-4">
              <button
                onClick={onRecordPayment}
                className="w-full bg-primary text-primary-foreground rounded-lg px-4 py-2 font-medium hover:bg-primary/80 transition-colors"
              >
                Registrar Pago
              </button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Payment History */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Historial de Pagos</CardTitle>
        </CardHeader>
        <CardContent>
          <PaymentHistoryList pagos={factura.pagos} />
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <MockPDFButton label="Descargar Factura PDF" />
      </div>
    </div>
  );
}