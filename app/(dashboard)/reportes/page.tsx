/**
 * Reports Page
 * Three report templates with mock export functionality
 * Based on Fase 4 - Dashboard Gerencial
 */

'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Download, FileText, FileSpreadsheet } from 'lucide-react';
import { toast } from 'sonner';
import { 
  useDashboardStore,
  useDashboardInitialized,
} from '@/stores/dashboard-store';
import { useKanbanStore } from '@/stores/kanban-store';
import { useCRMStore } from '@/stores/crm-store';
import { formatDate, formatCurrency } from '@/lib/formatters';
import type { OrdenServicio } from '@/types';

type ReportTab = 'sales' | 'productivity' | 'inventory';

export default function ReportesPage() {
  const [activeTab, setActiveTab] = useState<ReportTab>('sales');
  
  const initialized = useDashboardInitialized();
  
  // Initialize stores on mount
  useEffect(() => {
    useDashboardStore.getState().initialize();
    useKanbanStore.getState().initialize();
    useCRMStore.getState().initialize();
  }, []);
  
  // Get data from stores
  const orders = useKanbanStore((state) => state.orders);
  const clients = useCRMStore((state) => state.clients);
  const assets = useCRMStore((state) => state.assets);
  
  // Mock export handlers
  const handleExportPDF = () => {
    toast.success('Export PDF simulado', {
      description: 'El archivo PDF se generaría con los datos del reporte actual',
    });
  };
  
  const handleExportExcel = () => {
    toast.success('Export Excel simulado', {
      description: 'El archivo Excel se generaría con los datos del reporte actual',
    });
  };
  
  // Sales report data - approved orders with cotizacion
  const salesData = orders
    .filter(o => o.estadoAprobacion === 'aprobado' && o.cotizacion)
    .map(order => {
      const client = clients.find(c => c.id === order.clienteId);
      const asset = assets.find(a => a.id === order.activoId);
      return {
        date: formatDate(order.fechaAprobacion || order.fechaRecepcion),
        client: client?.nombre || 'N/A',
        asset: asset?.nombre || 'N/A',
        total: order.cotizacion?.total || 0,
        paymentMethod: order.metodoPago || 'pendiente',
      };
    })
    .slice(0, 20);
  
  // Productivity report data - completed orders by technician
  const productivityData = orders
    .filter(o => o.fechaFinTrabajo && o.tecnicoAsignadoId)
    .reduce((acc, order) => {
      const techId = order.tecnicoAsignadoId!;
      const existing = acc.find(d => d.techId === techId);
      
      if (existing) {
        existing.ordersCount++;
        existing.revenue += order.cotizacion?.total || 0;
        existing.totalTime += Math.floor(
          (new Date(order.fechaFinTrabajo!).getTime() - new Date(order.fechaRecepcion).getTime()) / (1000 * 60)
        );
      } else {
        // Find technician name from mock users (simplified)
        const techNames: Record<string, string> = {
          'user-005': 'José Martínez',
          'user-006': 'Pedro Sánchez',
          'user-007': 'Luis Ramírez',
        };
        acc.push({
          techId,
          techName: techNames[techId] || 'Técnico',
          ordersCount: 1,
          revenue: order.cotizacion?.total || 0,
          totalTime: Math.floor(
            (new Date(order.fechaFinTrabajo!).getTime() - new Date(order.fechaRecepcion).getTime()) / (1000 * 60)
          ),
        });
      }
      return acc;
    }, [] as Array<{
      techId: string;
      techName: string;
      ordersCount: number;
      revenue: number;
      totalTime: number;
    }>)
    .map(d => ({
      ...d,
      avgTime: Math.floor(d.totalTime / d.ordersCount),
    }));
  
  // Inventory report - mock data summary
  const inventoryData = [
    { category: 'Filtros', parts: 15, stockTotal: 45, minValue: 850, value: 2500 },
    { category: 'Frenos', parts: 12, stockTotal: 36, minValue: 1200, value: 3500 },
    { category: 'Motor', parts: 18, stockTotal: 54, minValue: 2000, value: 5800 },
    { category: 'Eléctrico', parts: 8, stockTotal: 24, minValue: 650, value: 1800 },
    { category: 'Suspensión', parts: 10, stockTotal: 30, minValue: 900, value: 2700 },
    { category: 'Accesorios', parts: 20, stockTotal: 60, minValue: 400, value: 1200 },
  ];
  
  if (!initialized) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Cargando reportes...</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Reportes</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleExportPDF}>
            <FileText className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button variant="outline" size="sm" onClick={handleExportExcel}>
            <FileSpreadsheet className="h-4 w-4 mr-2" />
            Export Excel
          </Button>
        </div>
      </div>
      
      {/* Report Tabs */}
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as ReportTab)}>
        <TabsList>
          <TabsTrigger value="sales">Ventas</TabsTrigger>
          <TabsTrigger value="productivity">Productividad</TabsTrigger>
          <TabsTrigger value="inventory">Inventario</TabsTrigger>
        </TabsList>
        
        {/* Sales Report */}
        <TabsContent value="sales">
          <Card>
            <CardHeader>
              <CardTitle>Reporte de Ventas - Cotizaciones Aprobadas</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Activo</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead>Método de Pago</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {salesData.map((row, index) => (
                    <TableRow key={index}>
                      <TableCell>{row.date}</TableCell>
                      <TableCell>{row.client}</TableCell>
                      <TableCell>{row.asset}</TableCell>
                      <TableCell className="text-right">{formatCurrency(row.total)}</TableCell>
                      <TableCell>{row.paymentMethod}</TableCell>
                    </TableRow>
                  ))}
                  {salesData.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center text-muted-foreground">
                        No hay ventas en este período
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Productivity Report */}
        <TabsContent value="productivity">
          <Card>
            <CardHeader>
              <CardTitle>Reporte de Productividad - Técnicos</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Técnico</TableHead>
                    <TableHead className="text-center">Órdenes</TableHead>
                    <TableHead className="text-center">Tiempo Prom.</TableHead>
                    <TableHead className="text-right">Ingresos</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {productivityData.map((row) => (
                    <TableRow key={row.techId}>
                      <TableCell>{row.techName}</TableCell>
                      <TableCell className="text-center">{row.ordersCount}</TableCell>
                      <TableCell className="text-center">
                        {Math.floor(row.avgTime / 60)}h {row.avgTime % 60}m
                      </TableCell>
                      <TableCell className="text-right">{formatCurrency(row.revenue)}</TableCell>
                    </TableRow>
                  ))}
                  {productivityData.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center text-muted-foreground">
                        No hay datos de productividad
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Inventory Report */}
        <TabsContent value="inventory">
          <Card>
            <CardHeader>
              <CardTitle>Reporte de Inventario - Stock por Categoría</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Categoría</TableHead>
                    <TableHead className="text-center">Repuestos</TableHead>
                    <TableHead className="text-center">Stock Total</TableHead>
                    <TableHead className="text-right">Valor Mín.</TableHead>
                    <TableHead className="text-right">Valor Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inventoryData.map((row) => (
                    <TableRow key={row.category}>
                      <TableCell>{row.category}</TableCell>
                      <TableCell className="text-center">{row.parts}</TableCell>
                      <TableCell className="text-center">{row.stockTotal}</TableCell>
                      <TableCell className="text-right">{formatCurrency(row.minValue)}</TableCell>
                      <TableCell className="text-right">{formatCurrency(row.value)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}